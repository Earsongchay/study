# Lesson 1 — Monitoring Fundamentals & Prometheus

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand metrics collection and build a basic monitoring system.

## 1. Core concepts

Metrics are numeric time series; logs record events; traces connect distributed operations. Prometheus scrapes targets and stores labeled samples. Counter increases except reset, gauge changes both ways; rate estimates counter rate.

## 2. Guided lab

Start Prometheus and Node Exporter in a disposable environment following official install docs; configure scrape target (reachable from Prometheus, not blindly localhost across containers). Verify targets and query `up`, `rate(node_cpu_seconds_total{mode="idle"}[5m])`, `node_memory_MemAvailable_bytes`. Keep endpoints private.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Understand metrics, logs, and traces at a high level.
- [ ] Install Prometheus in a lab.
- [ ] Configure scrape targets.
- [ ] Install Node Exporter.
- [ ] Collect Linux CPU, memory, disk, and network metrics.
- [ ] Use basic PromQL queries.
- [ ] Troubleshoot a target that is down.

**📺 YouTube search:** `prometheus tutorial for beginners` · `promql basics`

**🤖 AI prompts:**

- *"Write 5 PromQL practice questions for CPU, memory and disk, and check my queries."*
- *"My Prometheus target shows DOWN. Give me a troubleshooting checklist."*

## 4. Troubleshooting exercise

Target DOWN: check target address from Prometheus network, port, firewall, scrape path and exporter logs.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Counter vs gauge?
2. What does up=0 mean?
3. Why rate for counters?

<details>
<summary>Answer guide (open after attempting)</summary>

Monotonic except reset vs varying value; scrape failed; estimate per-second change.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://prometheus.io/docs/
