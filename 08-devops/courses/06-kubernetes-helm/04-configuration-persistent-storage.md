# Lesson 4 — Configuration & Persistent Storage

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Manage application configuration, sensitive values, and persistent data.

## 1. Core concepts

ConfigMaps hold non-sensitive configuration; Secrets store sensitive values, base64 is not encryption; restrict RBAC and enable encryption at rest as appropriate. PVC requests storage, PV supplies it, StorageClass provisions it.

## 2. Guided lab

Create ConfigMap with `kubectl -n devops-lab create configmap app-config --from-literal=MODE=lab`. Create dummy Secret without real credentials. Mount config in sample workload. Inspect `kubectl get storageclass`; create PVC using supported class and mount at /data; write marker and replace pod to verify persistence.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Create and mount a ConfigMap.
- [ ] Create and use a Kubernetes Secret.
- [ ] Understand why base64 encoding is not encryption.
- [ ] Create a PersistentVolumeClaim.
- [ ] Understand PersistentVolumes and storage classes.
- [ ] Mount persistent storage into a workload.
- [ ] Verify that application data survives Pod replacement.

**📺 YouTube search:** `kubernetes configmap secret` · `kubernetes persistent volume claim`

**🤖 AI prompts:**

- *"Explain why Kubernetes Secrets are not encrypted by default and what to do about it."*
- *"Review my PVC and Deployment YAML for storage mistakes."*

## 4. Troubleshooting exercise

PVC Pending: inspect describe/events, storage class, access mode, capacity and topology. Never delete PVC with important data as a quick fix.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. ConfigMap vs Secret?
2. PVC vs PV?
3. Does base64 encrypt?

<details>
<summary>Answer guide (open after attempting)</summary>

Non-sensitive vs sensitive; claim vs volume; no.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://kubernetes.io/docs/
