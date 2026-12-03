# 3. Alerting

[Course index](README.md)

**Objective:** Detect important failures and notify the appropriate person.


## Learning session — 25–40 minutes

**Recall (2 min):** What does up=0 mean?

<details><summary>Check recall</summary>

Prometheus failed to scrape that target.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Load and validate alert rule; stop exporter and observe state transitions.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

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


## Independent challenge — transfer the skill

Design an actionable disk alert without filling disk to test.

<details><summary>Worked solution and expected evidence</summary>

Use avail/size * 100 < 10 for selected filesystem, for: 5m, instance/mountpoint annotations and appropriate severity. Validate with promtool; use harmless test expression for notification.
</details>

## Common misconception and corrective example

If firing without notifications, check Alertmanager connectivity, route, silence and receiver logs.

## Retrieval quiz — answer before opening

Pending vs firing? Why for? Why group notifications?

<details><summary>Answers with explanations</summary>

Condition active but waiting vs active alert; suppress transients; reduce noise.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 2](./02-grafana-dashboards.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
