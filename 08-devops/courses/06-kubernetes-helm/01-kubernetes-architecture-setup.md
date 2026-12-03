# 1. Kubernetes Architecture & Setup

[Course index](README.md)

**Objective:** Understand the Kubernetes cluster and its main components.


## Learning session — 25–40 minutes

**Recall (2 min):** What is the difference between container and VM?

<details><summary>Check recall</summary>

Container shares host kernel; VM has guest kernel.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Create kind cluster, inspect nodes, namespaces and system pods.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Kubernetes reconciles desired state: API server accepts requests, etcd stores state, scheduler selects node, controllers reconcile, kubelet runs pods. Install Docker runtime, kind, kubectl for your OS.

```bash
docker info
kind create cluster --name devops
kubectl config current-context
kubectl get nodes
kubectl get pods -A
kubectl create namespace devops-lab
```

## Verify and troubleshoot

Expect kind-devops context and Ready node. Inspect describe node capacity/conditions. If connection refused check runtime and context. Keep cluster until course ends; kind delete cluster --name devops afterward.

## Practice checklist

- [ ] Install Minikube or another local Kubernetes environment.
- [ ] Learn the role of the control plane and worker nodes.
- [ ] Understand the API server, scheduler, controller manager, and etcd.
- [ ] Learn how `kubectl` communicates with a cluster.
- [ ] Inspect cluster nodes and namespaces.
- [ ] Review Kubernetes resource YAML structure.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Explain how an unscheduled Pod gets onto a node, then locate its assigned node.

<details><summary>Worked solution and expected evidence</summary>

API server persists desired state, scheduler chooses node, kubelet runs container. kubectl get pods -A -o wide shows node.
</details>

## Common misconception and corrective example

If kubectl fails, check context/runtime before rebuilding cluster.

## Retrieval quiz — answer before opening

Control plane vs node? What is etcd? Why check context?

<details><summary>Answers with explanations</summary>

Coordinates vs executes; state store; avoid changing wrong cluster.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with the next lesson.
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
