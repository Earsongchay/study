# Lesson 5 — Reliability & Resource Management

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Configure workloads to recover from failures and use cluster resources responsibly.

## 1. Core concepts

Requests guide scheduling; limits constrain runtime; memory limit breach may cause OOM kill. Readiness controls traffic, liveness restarts unhealthy containers, startup protects slow startup. Deployments support rollout history and rollback.

## 2. Guided lab

Add resource requests/limits and HTTP readiness/liveness probes to web deployment, with correct port/path and conservative thresholds. Apply, inspect rollout status; change image, inspect history, run `kubectl -n devops-lab rollout undo deployment/web`. Verify curl through service.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Configure resource requests and limits.
- [ ] Add liveness and readiness probes.
- [ ] Learn startup probes.
- [ ] Practice rolling updates and rollbacks.
- [ ] Inspect resource usage.
- [ ] Understand restart policies and Pod lifecycle.
- [ ] Simulate an application failure and observe recovery.

**📺 YouTube search:** `kubernetes probes liveness readiness` · `kubernetes requests limits`

**🤖 AI prompts:**

- *"Explain the difference between liveness, readiness and startup probes with examples."*
- *"What happens when a container exceeds its memory limit? Let me guess first."*

## 4. Troubleshooting exercise

Use a wrong readiness path and observe pods running but not ready; inspect events, correct path, verify endpoints.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Readiness vs liveness?
2. CPU request vs limit?
3. Why startup probe?

<details>
<summary>Answer guide (open after attempting)</summary>

Traffic vs restart; scheduling vs runtime cap; avoid premature liveness failures.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://kubernetes.io/docs/
