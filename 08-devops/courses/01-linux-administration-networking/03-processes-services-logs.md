# Lesson 3 — Processes, Services & Logs

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Manage running processes and troubleshoot Linux services.

## 1. Core concepts

Processes have PIDs, parents, signals and resource use. A systemd unit describes a service; start affects now, enable affects boot. journalctl filters the system journal. Disk capacity and inode exhaustion are separate issues.

## 2. Guided lab

Use `sleep 300 &`, `jobs`, `ps -ef`, `kill %1` in the same interactive shell. On Ubuntu install nginx in the lab, then `systemctl status nginx`, `sudo systemctl enable --now nginx`, `sudo journalctl -u nginx -n 30`, `df -h`, `df -i`, `du -sh /var/log`, `free -h`. Stop and restart only lab nginx; verify with `curl -I http://localhost`.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Inspect processes using `ps`, `top`, and `htop`.
- [ ] Find and stop a process safely.
- [ ] Manage services using `systemctl`.
- [ ] Enable a service to start at boot.
- [ ] Inspect system logs using `journalctl`.
- [ ] Check disk and memory usage using `df`, `du`, and `free`.
- [ ] Stop a lab service, investigate why it failed, and restore it.

**📺 YouTube search:** `systemctl journalctl tutorial` · `linux process management ps top`

**🤖 AI prompts:**

- *"Explain what systemd does at boot and how systemctl and journalctl fit together."*
- *"Create a broken-service scenario for me to diagnose with journalctl. Describe symptoms only."*

## 4. Troubleshooting exercise

Nginx won't start after a configuration change. Run `sudo nginx -t`, inspect status and logs, restore the known-good config, then verify HTTP.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What differs between enable and start?
2. Why prefer SIGTERM to SIGKILL?
3. How do df and du differ?

<details>
<summary>Answer guide (open after attempting)</summary>

Boot vs immediate state; graceful cleanup; filesystem usage vs file/directory usage.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/
