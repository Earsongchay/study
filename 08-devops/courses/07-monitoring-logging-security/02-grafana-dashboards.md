# Lesson 2 — Grafana Dashboards

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Turn collected metrics into useful operational dashboards.

## 1. Core concepts

Grafana queries data sources and visualizes series. Dashboards should answer operational questions: availability, saturation, latency and errors. Units and legends matter; excessive cardinality increases cost.

## 2. Guided lab

Connect Grafana to lab Prometheus using reachable URL. Create CPU usage panel with `100 * (1 - avg by(instance)(rate(node_cpu_seconds_total{mode="idle"}[5m])))`; memory percentage from available/total; disk availability and network throughput panels. Set units and instance filter. Export sanitized dashboard JSON.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Install Grafana.
- [ ] Connect Prometheus as a data source.
- [ ] Create CPU and memory panels.
- [ ] Create disk and network panels.
- [ ] Add useful labels and dashboard descriptions.
- [ ] Build a dashboard that helps identify a resource bottleneck.

**📺 YouTube search:** `node exporter grafana dashboard` · `grafana dashboard tutorial`

**🤖 AI prompts:**

- *"Review my dashboard layout: what would help an on-call engineer most?"*
- *"Explain which panel types fit CPU, disk, and network data."*

## 4. Troubleshooting exercise

Panel shows no data: run query in Prometheus, check data source URL, time range and labels.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Why not plot raw CPU counter?
2. Why label units?
3. What is cardinality?

<details>
<summary>Answer guide (open after attempting)</summary>

Cumulative not utilization; interpret values; number of distinct series/label combinations.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://prometheus.io/docs/
