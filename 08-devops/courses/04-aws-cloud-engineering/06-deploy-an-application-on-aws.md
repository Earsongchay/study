# 6. Deploy an Application on AWS

[Course index](README.md)

**Objective:** Combine AWS compute, networking, access control, and monitoring in one deployment.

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
