# 6. Deploy an Application on AWS

[Course index](README.md)

**Objective:** Combine AWS compute, networking, access control, and monitoring in one deployment.


## Learning session — 25–40 minutes

**Recall (2 min):** How do you make an Ubuntu service survive reboot?

<details><summary>Check recall</summary>

Enable its systemd unit and verify dependencies.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Start lab app behind nginx and verify locally; test reboot if budgeted.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Deploy a lab app on EC2. Create /opt/devops-lab/index.html containing hello. Create /etc/systemd/system/devops-web.service.

```ini
[Unit]
Description=Lab web
[Service]
User=nobody
WorkingDirectory=/opt/devops-lab
ExecStart=/usr/bin/python3 -m http.server 8080 --bind 127.0.0.1
Restart=on-failure
[Install]
WantedBy=multi-user.target
```

## Verify and troubleshoot

sudo systemctl daemon-reload; sudo systemctl enable --now devops-web; curl localhost:8080. Configure Nginx location / with proxy_pass http://127.0.0.1:8080; nginx -t and reload. Reboot verify. Stop app to simulate 502, inspect journalctl, restart. Python server lab only. Terminate all dedicated AWS resources.

## Practice checklist

- [ ] Design a simple architecture for a sample application.
- [ ] Deploy the application to EC2.
- [ ] Configure network access using security groups.
- [ ] Connect a domain if available.
- [ ] Enable HTTPS using an appropriate architecture.
- [ ] Configure basic CloudWatch monitoring.
- [ ] Document the architecture and security choices.
- [ ] Delete or stop resources that are no longer needed.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Stop only lab app, show 502, recover and verify actual endpoint.

<details><summary>Worked solution and expected evidence</summary>

systemctl status devops-web; journalctl -u devops-web; curl localhost:8080; restart service; curl proxy; confirm cleanup of EC2/volumes/IPs/logs.
</details>

## Common misconception and corrective example

Do not confuse running instance with healthy app; verify proxy and upstream separately.

## Retrieval quiz — answer before opening

Where should secrets live? What proves recovery? Does terminating remove all charges?

<details><summary>Answers with explanations</summary>

Scoped roles/managed secrets; user-path verification; not always.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with [lesson 5](./05-load-balancing-dns-monitoring.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
