# Lesson 3 — Processes, Services & Logs

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Manage running processes and troubleshoot Linux services.


## Learning session — 25–40 minutes

**Recall (2 min):** What is the difference between a program and a running process?

<details><summary>Check recall</summary>

A program is code; a process is an executing instance with a PID.
</details>

**Learn and predict (8–12 min):** Read the worked tutorial below in small sections. Before each command, say what it will change or return; execute and compare.

**Guided practice (10 min):** Start sleep 60 in background, inspect PID using $!, then send TERM. Inspect lab service status and logs.

**Independent practice (10 min):** Close the tutorial and try the challenge after it. Use the answer only after attempting.

## 1. Processes and signals
A program is executable code; a process is a running instance with PID, memory and open files. A thread shares process resources. Linux schedules runnable tasks.
```bash
sleep 300 &
pid=$!
ps -p "$pid" -o pid,ppid,stat,cmd
jobs
kill -TERM "$pid"
ps -p "$pid"
top
```
q exits top. SIGTERM requests graceful exit; SIGKILL cannot be handled and is a last resort. Use ps -ef for all processes and pgrep -a NAME to search.

## 2. Systemd services
PID 1 is usually systemd on Ubuntu Server. A unit describes a service or other resource. start/stop change current state; enable/disable change boot behavior.
```bash
sudo apt update
sudo apt install -y nginx
systemctl status nginx --no-pager
sudo systemctl enable --now nginx
systemctl is-active nginx
systemctl is-enabled nginx
curl -I http://localhost
```
Expected active, enabled, HTTP 200. If port 80 already occupied, inspect sudo ss -lntp before proceeding.

## 3. Create your own service
```bash
sudo tee /etc/systemd/system/devops-lab.service >/dev/null <<'EOF'
[Unit]
Description=DevOps lab service
[Service]
Type=simple
ExecStart=/usr/bin/sleep infinity
User=nobody
Restart=on-failure
[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl start devops-lab
systemctl status devops-lab --no-pager
sudo journalctl -u devops-lab -n 20 --no-pager
```
daemon-reload reads changed unit definitions. Restart applies changed service settings. Logs can be filtered with --since today or -f (Ctrl+C exits).

## 4. Resource diagnostics
```bash
df -h
df -i
du -sh ~/devops-lab
free -h
uptime
ps -eo pid,comm,%mem,%cpu --sort=-%cpu | head
```
df shows filesystem capacity, du sums file sizes, df -i checks inodes. free available is more useful than free alone because cache can be reclaimed. Load average is not a CPU percentage.

## 5. Break and repair
On the disposable VM stop nginx, then curl localhost. Expect connection refused if no other listener. Inspect systemctl status nginx and journalctl -u nginx. Start nginx and verify HTTP. For invalid configuration, nginx -t reports syntax before reload.

## Exercise and solution
Make devops-lab fail by temporarily changing ExecStart to /nonexistent using sudoedit, daemon-reload and restart. Diagnose, restore and verify.
<details><summary>Solution</summary>

```bash
systemctl status devops-lab --no-pager
sudo journalctl -u devops-lab -n 30 --no-pager
sudoedit /etc/systemd/system/devops-lab.service
# restore ExecStart=/usr/bin/sleep infinity
sudo systemctl daemon-reload
sudo systemctl reset-failed devops-lab
sudo systemctl restart devops-lab
systemctl is-active devops-lab
sudo systemctl disable --now devops-lab
sudo rm /etc/systemd/system/devops-lab.service
sudo systemctl daemon-reload
```
Expected active before cleanup. A 203/EXEC error indicates executable launch failure.
</details>

## Review quiz

1. What differs between enable and start?
2. Why prefer SIGTERM to SIGKILL?
3. How do df and du differ?

<details>
<summary>Answer guide (open after attempting)</summary>

Boot vs immediate state; graceful cleanup; filesystem usage vs file/directory usage.

</details>

## Completion checklist

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/


## Independent challenge — transfer the skill

Stop only the lab nginx service; identify its state, restore it, and prove an HTTP response.

<details><summary>Worked solution and expected evidence</summary>

systemctl status nginx; sudo journalctl -u nginx -n 20; sudo systemctl start nginx; curl -I localhost should return HTTP 200 if site is healthy.
</details>

## Common misconception and corrective example

A service can be active while HTTP is broken; verify the user path with curl, not systemctl alone.

## Retrieval quiz — answer before opening

Start vs enable? Why prefer TERM? df vs du?

<details><summary>Answers with explanations</summary>

Now vs boot; graceful shutdown; filesystem capacity vs file/directory usage.
</details>

## Spaced practice

- [ ] Today: redo the independent challenge without copying.
- [ ] Tomorrow: answer recall and quiz from memory; retry any missed command.
- [ ] In 3 days: reproduce the lab with a different name or input; explain what changed.
- [ ] In 7 days: combine this skill with [lesson 2](./02-users-groups-permissions.md) in one short task.
- [ ] In 14 days: retest missed questions; aim for at least 80% and successful independent execution.

Record date, score, mistake, corrected explanation and next review date in [progress log](./PROGRESS.md).
