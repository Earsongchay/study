# 1. Kubernetes Architecture & Setup

[Course index](README.md)

**Objective:** Understand the Kubernetes cluster and its main components.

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
