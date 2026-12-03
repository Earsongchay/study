# 3. Alerting

[Course index](README.md)

**Objective:** Detect important failures and notify the appropriate person.

## Tutorial

Alert rule evaluates expression, for duration reduces noise. Alertmanager routes/groups notifications. Create /etc/prometheus/lab-rules.yml.

```yaml
groups:
  - name: lab
    rules:
      - alert: NodeExporterDown
        expr: up{job="node"} == 0
        for: 1m
        labels:
          severity: warning
        annotations:
          summary: Node exporter unavailable
```

## Verify and troubleshoot

Add rule_files entry to prometheus.yml, promtool check rules/config, restart. Install Alertmanager, configure private receiver route and Prometheus alerting target localhost:9093. Stop exporter, observe pending/firing, restart and resolve. Test authorized notification receiver without committing credentials. Disk alert expression avail/size*100 < 10; do not fill disk.

## Practice checklist

- [ ] Understand alert rules and alert states.
- [ ] Configure an alert for high CPU usage.
- [ ] Configure an alert for low disk space.
- [ ] Configure an alert for a service or target being unavailable.
- [ ] Explore Alertmanager routing and receivers.
- [ ] Trigger a test alert and verify the notification path.
- [ ] Review alert quality and reduce noisy alerts.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
