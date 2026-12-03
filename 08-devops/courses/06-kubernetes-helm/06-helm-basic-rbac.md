# Lesson 6 — Helm & Basic RBAC

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Package Kubernetes applications and control access to cluster resources.

## 1. Core concepts

Helm renders templates from chart values and tracks releases; upgrade and rollback manage versions. RBAC grants verbs on resources through Roles/ClusterRoles and bindings; service accounts identify workloads.

## 2. Guided lab

`helm create lab-web`; inspect values and generated manifests; `helm template lab-web ./lab-web`; adjust image/ports to match lab app; `helm upgrade --install lab-web ./lab-web -n devops-lab`; inspect history and test rollback. Create namespaced read-only Role and RoleBinding for lab SA; use `kubectl auth can-i` with authorized impersonation.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Install Helm.
- [ ] Create a Helm chart.
- [ ] Configure chart values.
- [ ] Install and upgrade a release.
- [ ] Roll back a Helm release.
- [ ] Understand Roles, ClusterRoles, and bindings.
- [ ] Create a limited-permission service account in a lab.
- [ ] Troubleshoot a failed Helm deployment.

**📺 YouTube search:** `helm chart tutorial` · `kubernetes rbac explained`

**🤖 AI prompts:**

- *"Review my Helm values.yaml and Deployment template for mistakes."*
- *"Help me create a read-only service account for one namespace. Hints first."*

## 4. Troubleshooting exercise

Helm upgrade fails: inspect rendered YAML, release status, events and previous revision; avoid deleting unrelated resources.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Chart vs release?
2. Role vs ClusterRole?
3. What does RoleBinding scope?

<details>
<summary>Answer guide (open after attempting)</summary>

Package vs installed instance; namespace vs cluster-defined permissions; namespace access.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://kubernetes.io/docs/
