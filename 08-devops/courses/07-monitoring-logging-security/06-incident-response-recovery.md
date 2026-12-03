# Lesson 6 — Incident Response & Recovery

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Follow a structured process to investigate and recover from failures.

## 1. Core concepts

Incident response prioritizes impact, stabilization, diagnosis, recovery and learning. Establish a timeline, preserve relevant evidence, communicate status and verify service from user perspective. Blameless postmortems focus on systemic fixes.

## 2. Guided lab

Stop lab nginx or scale lab deployment to zero. Record detection time, affected endpoint, evidence from metrics/logs, mitigation, recovery and follow-up. Restore and confirm curl plus alert resolution. Restore dummy backup and compare checksum. Avoid resource exhaustion on shared hosts.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Simulate a stopped web service.
- [ ] Simulate high CPU or low disk space in a safe lab.
- [ ] Investigate a failed container or Kubernetes workload.
- [ ] Identify symptoms, impact, and likely root cause.
- [ ] Restore service and verify recovery.
- [ ] Write an incident report with timeline, cause, resolution, and prevention.
- [ ] Test a backup restoration process.

**📺 YouTube search:** `incident postmortem example` · `sre incident response`

**🤖 AI prompts:**

- *"Simulate an incident: describe symptoms only, and I'll investigate."*
- *"Review my incident report and tell me what's missing."*

## 4. Troubleshooting exercise

Monitoring is green but users report errors: verify external request path, DNS/TLS, synthetic checks and application behavior; don't assume dashboard covers everything.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Mitigation vs root cause?
2. What proves recovery?
3. What makes a good follow-up?

<details>
<summary>Answer guide (open after attempting)</summary>

Reduce impact vs underlying cause; user-path checks; concrete owner/action and validation.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://prometheus.io/docs/
