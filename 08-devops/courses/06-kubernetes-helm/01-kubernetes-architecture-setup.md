# Lesson 1 — Kubernetes Architecture & Setup

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand the Kubernetes cluster and its main components.

## 1. Core concepts

Kubernetes reconciles desired state through API server, controllers and scheduler; kubelet runs pods on nodes. kubectl talks to API using a context. Local cluster is suitable for learning without cloud charges.

## 2. Guided lab

Install kind or minikube and kubectl from official instructions; create lab cluster, run `kubectl config current-context`, `kubectl get nodes -o wide`, `kubectl get pods -A`, `kubectl create namespace devops-lab`. Check context before every destructive command.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Install Minikube or another local Kubernetes environment.
- [ ] Learn the role of the control plane and worker nodes.
- [ ] Understand the API server, scheduler, controller manager, and etcd.
- [ ] Learn how `kubectl` communicates with a cluster.
- [ ] Inspect cluster nodes and namespaces.
- [ ] Review Kubernetes resource YAML structure.

**📺 YouTube search:** `kubernetes crash course` · `minikube tutorial`

**🤖 AI prompts:**

- *"Explain the Kubernetes control plane components with a simple analogy, then quiz me."*
- *"Give me 5 kubectl exploration tasks and check my commands."*

## 4. Troubleshooting exercise

kubectl connection refused: inspect current context and cluster status; verify runtime and kubeconfig.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Control plane vs worker?
2. What is reconciliation?
3. Why check context?

<details>
<summary>Answer guide (open after attempting)</summary>

Coordinates vs runs workloads; converge actual to desired; avoid wrong cluster.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://kubernetes.io/docs/
