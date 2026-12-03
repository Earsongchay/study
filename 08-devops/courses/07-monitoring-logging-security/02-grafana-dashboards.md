# 2. Grafana Dashboards

[Course index](README.md)

**Objective:** Turn collected metrics into useful operational dashboards.


## Learning session — 25–40 minutes

**Recall (2 min):** What is the difference between a metric and a log?

<details><summary>Check recall</summary>

Numeric time series vs discrete event record.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Create CPU, memory, disk and network panels using the provided PromQL.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Grafana visualizes data sources. Install from official package repo, enable grafana-server, SSH tunnel port 3000, change initial password. Add Prometheus URL http://localhost:9090 if same host, Save & test. Create panels.

```promql
100 * (1 - avg by(instance)(rate(node_cpu_seconds_total{mode="idle"}[5m])))
100 * (1 - node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)
100 * (1 - node_filesystem_avail_bytes{mountpoint="/"} / node_filesystem_size_bytes{mountpoint="/"})
rate(node_network_receive_bytes_total[5m])
```

## Verify and troubleshoot

Set first three units percent, network bytes/sec; legends instance/device. Export sanitized JSON. No data: query directly in Prometheus, inspect time range, labels and URL.

## Practice checklist

- [ ] Install Grafana.
- [ ] Connect Prometheus as a data source.
- [ ] Create CPU and memory panels.
- [ ] Create disk and network panels.
- [ ] Add useful labels and dashboard descriptions.
- [ ] Build a dashboard that helps identify a resource bottleneck.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

A CPU panel displays steadily increasing seconds instead of utilization. Correct it.

<details><summary>Worked solution and expected evidence</summary>

Use 100 * (1 - avg by(instance)(rate(node_cpu_seconds_total{mode="idle"}[5m]))); choose percent unit and check query in Prometheus first.
</details>

## Common misconception and corrective example

No data often means time range, datasource or label mismatch, not broken visualization.

## Retrieval quiz — answer before opening

Why use rate? Why label units? What is cardinality?

<details><summary>Answers with explanations</summary>

Counters are cumulative; correct interpretation; number of distinct series/label combinations.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 1](./01-monitoring-fundamentals-prometheus.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
