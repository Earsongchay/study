# 1. Monitoring Fundamentals & Prometheus

[Course index](README.md)

**Objective:** Understand metrics collection and build a basic monitoring system.


## Learning session — 25–40 minutes

**Recall (2 min):** Why is a Kubernetes Ready Pod not necessarily proof of external availability?

<details><summary>Check recall</summary>

The probe covers configured readiness, not every user-path dependency.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Scrape Node Exporter and query up, memory and CPU rate.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Metrics numeric series, logs events, traces distributed request path. Prometheus scrapes targets; counters increase except reset, gauges vary. On disposable Ubuntu install packages.

```bash
sudo apt update
sudo apt install -y prometheus prometheus-node-exporter
sudo systemctl status prometheus prometheus-node-exporter
sudo promtool check config /etc/prometheus/prometheus.yml
```

## Verify and troubleshoot

Ensure scrape_configs includes job_name: node and static_configs targets: ['localhost:9100']; preserve existing jobs. Restart Prometheus. SSH forward 9090 privately, open /targets. Query up, rate(node_cpu_seconds_total{mode="idle"}[5m]), node_memory_MemAvailable_bytes. Stop exporter, wait up=0, restart.

## Practice checklist

- [ ] Understand metrics, logs, and traces at a high level.
- [ ] Install Prometheus in a lab.
- [ ] Configure scrape targets.
- [ ] Install Node Exporter.
- [ ] Collect Linux CPU, memory, disk, and network metrics.
- [ ] Use basic PromQL queries.
- [ ] Troubleshoot a target that is down.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Stop the disposable exporter, observe up=0, restart and prove scrape recovery.

<details><summary>Worked solution and expected evidence</summary>

sudo systemctl stop prometheus-node-exporter; wait at least one scrape interval; query up{job="node"}; restart service and wait until 1. Check actual job label and target page.
</details>

## Common misconception and corrective example

up=1 proves successful scrape, not application availability. Add HTTP health checks.

## Retrieval quiz — answer before opening

Counter vs gauge? What does up=0 prove? Why rate?

<details><summary>Answers with explanations</summary>

Cumulative except resets vs current value; scrape failure; per-second counter increase.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with the next lesson.
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
