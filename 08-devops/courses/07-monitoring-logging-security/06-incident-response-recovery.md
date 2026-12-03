# 6. Incident Response & Recovery

[Course index](README.md)

**Objective:** Follow a structured process to investigate and recover from failures.

## Tutorial

Incident response: detect, assess impact, stabilize, diagnose, recover, learn. Stop only lab nginx, not shared production. Record UTC time and baseline.

```bash
date -u
curl -I http://localhost
sudo systemctl stop nginx
curl -v http://localhost
systemctl status nginx
sudo journalctl -u nginx -n 30
sudo ss -lntp
sudo systemctl start nginx
curl -I http://localhost
```

## Verify and troubleshoot

Expect HTTP 200 after recovery. Exporter up may remain 1 while web down; use HTTP probe. Write postmortem: impact, timeline, root cause, mitigation, verification, follow-up owner/date. Restore dummy backup and compare checksum. For 502 inspect upstream directly.

## Practice checklist

- [ ] Simulate a stopped web service.
- [ ] Simulate high CPU or low disk space in a safe lab.
- [ ] Investigate a failed container or Kubernetes workload.
- [ ] Identify symptoms, impact, and likely root cause.
- [ ] Restore service and verify recovery.
- [ ] Write an incident report with timeline, cause, resolution, and prevention.
- [ ] Test a backup restoration process.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
