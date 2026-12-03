# Lesson 3 — Alerting

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Detect important failures and notify the appropriate person.

## 1. Core concepts

Alert rules evaluate expressions; a for duration reduces transient noise. Alertmanager groups, routes and silences notifications. Good alerts are actionable, include context and prioritize user impact.

## 2. Guided lab

Add lab rule `expr: up == 0` with `for: 1m`, labels severity and annotations. Validate using promtool. Configure a private test receiver without committing credentials. Stop only lab exporter; observe pending/firing, restart and verify resolution. Add disk and CPU rules with appropriate thresholds.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Understand alert rules and alert states.
- [ ] Configure an alert for high CPU usage.
- [ ] Configure an alert for low disk space.
- [ ] Configure an alert for a service or target being unavailable.
- [ ] Explore Alertmanager routing and receivers.
- [ ] Trigger a test alert and verify the notification path.
- [ ] Review alert quality and reduce noisy alerts.

**📺 YouTube search:** `alertmanager tutorial` · `grafana alerting tutorial`

**🤖 AI prompts:**

- *"Help me write alert rules for high CPU, low disk and a down target. Let me try first."*
- *"Explain what makes an alert noisy and how to fix it."*

## 4. Troubleshooting exercise

Alert fires but no notification: check rule state, Alertmanager connectivity, routes, silences and receiver logs.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Pending vs firing?
2. Why use for?
3. Why group alerts?

<details>
<summary>Answer guide (open after attempting)</summary>

Waiting vs active; reduce transient noise; avoid notification storms.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://prometheus.io/docs/
