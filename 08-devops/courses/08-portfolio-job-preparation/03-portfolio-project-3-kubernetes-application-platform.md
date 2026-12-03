# Lesson 3 — Portfolio Project 3 — Kubernetes Application Platform

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Demonstrate application deployment, orchestration, and monitoring.

## 1. Core concepts

Kubernetes portfolio demonstrates declarative workloads, network access, health checks, resource controls, charts and observability; local cluster is sufficient to demonstrate core skills.

## 2. Guided lab

Deploy two cooperating sample services in kind/minikube with Helm, ClusterIP and appropriate ingress or port-forward. Add resource requests, probes and metrics; demonstrate rollout/rollback and inspect logs. Document local setup and cleanup; no real secrets in YAML.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Prepare a local or suitable cloud Kubernetes cluster.
- [ ] Deploy a multi-service application.
- [ ] Package deployments with Helm.
- [ ] Configure Services and Ingress.
- [ ] Configure resource requests, limits, and health probes.
- [ ] Add Prometheus and Grafana monitoring.
- [ ] Demonstrate a rolling update and rollback.
- [ ] Document troubleshooting examples and architecture.

**📺 YouTube search:** `kubernetes project for portfolio` · `helm prometheus grafana kubernetes`

**🤖 AI prompts:**

- *"Review my Kubernetes manifests and Helm chart before I publish them."*
- *"Ask me to demo a rolling update and rollback, and question each step."*

## 4. Troubleshooting exercise

Break readiness or a service selector; diagnose via describe, endpoints and logs; repair and show recovery.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Why Service?
2. Why Helm?
3. How diagnose rollout failure?

<details>
<summary>Answer guide (open after attempting)</summary>

Stable endpoint; versioned reusable deployment; status/events/logs and probes.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.github.com/en
