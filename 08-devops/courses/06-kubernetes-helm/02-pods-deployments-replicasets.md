# Lesson 2 — Pods, Deployments & ReplicaSets

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Deploy containers and maintain the desired number of application instances.

## 1. Core concepts

Pod is smallest scheduling unit; Deployment manages ReplicaSets, which manage replica count. Controllers replace failed pods; pod IPs are ephemeral. Declarative YAML is preferred for repeatable deployments.

## 2. Guided lab

`kubectl -n devops-lab create deployment web --image=nginx:alpine --replicas=2`; inspect `get deploy,rs,pods -n devops-lab`; export a clean declarative manifest (remove generated fields) and use apply. Delete one lab pod and observe replacement; scale to 3.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Create and inspect a Pod.
- [ ] View Pod logs and events.
- [ ] Create a Deployment.
- [ ] Scale a Deployment up and down.
- [ ] Understand ReplicaSets.
- [ ] Update an application image.
- [ ] Roll back a Deployment.
- [ ] Troubleshoot a Pod that cannot start.

**📺 YouTube search:** `kubernetes deployment tutorial` · `kubernetes rollout rollback`

**🤖 AI prompts:**

- *"Explain Deployment → ReplicaSet → Pod, then quiz me."*
- *"My pod is in CrashLoopBackOff. Give me a step-by-step debugging checklist using kubectl."*

## 4. Troubleshooting exercise

Set a nonexistent image tag; inspect `kubectl describe pod` and events, then restore known-good image.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Deployment vs ReplicaSet?
2. Why not rely on pod IP?
3. What happens when pod deleted?

<details>
<summary>Answer guide (open after attempting)</summary>

Rollout controller vs replica manager; ephemeral; controller replaces it.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://kubernetes.io/docs/
