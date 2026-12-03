# Lesson 4 — Logging & Troubleshooting

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Use logs and metrics together to investigate application and infrastructure problems.

## 1. Core concepts

Logs explain discrete events while metrics show trends. Correlate timestamps, request IDs and deployment revisions; avoid logging secrets. Centralized logging collects and indexes/labels logs; Loki indexes labels rather than full log content.

## 2. Guided lab

Run `journalctl -u nginx --since '15 minutes ago'`, inspect nginx error log, `docker logs --since 10m CONTAINER`, `kubectl -n devops-lab logs DEPLOYMENT_POD --previous` where relevant. Generate a lab 404 and record matching timestamp/metric. Optionally configure Loki with supported collector.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Review Linux logs with `journalctl`.
- [ ] Inspect Nginx access and error logs.
- [ ] Collect and inspect Docker container logs.
- [ ] Explore centralized logging concepts and a lab implementation.
- [ ] Inspect Kubernetes events and workload logs.
- [ ] Correlate a service failure with relevant metrics and logs.
- [ ] Write a short troubleshooting timeline.

**📺 YouTube search:** `grafana loki logging` · `docker logs kubernetes logs troubleshooting`

**🤖 AI prompts:**

- *"Give me a log excerpt from a failing service and ask me to find the cause."*
- *"Explain how to correlate a metric spike with logs, step by step."*

## 4. Troubleshooting exercise

App shows errors but logs absent: inspect container selection, previous logs, time zone, collector connectivity and log level.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Why use request ID?
2. Why avoid high-cardinality labels?
3. What does --previous retrieve?

<details>
<summary>Answer guide (open after attempting)</summary>

Correlate events; cost/performance; previous container instance logs.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://prometheus.io/docs/
