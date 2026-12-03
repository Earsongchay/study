# Lesson 3 — Services & Application Networking

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Expose workloads and understand how services communicate.

## 1. Core concepts

Services expose stable virtual addresses using selectors and endpoints. ClusterIP internal, NodePort node ports, LoadBalancer provider integration. Ingress requires an installed controller; DNS and TLS remain separate.

## 2. Guided lab

`kubectl -n devops-lab expose deployment web --port=80 --target-port=80`; `kubectl -n devops-lab port-forward svc/web 8080:80`; curl localhost:8080 in another terminal. Inspect service selector and EndpointSlices. Create Ingress only with a suitable local controller.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Create a ClusterIP Service.
- [ ] Test communication between Pods.
- [ ] Create NodePort or LoadBalancer examples where supported.
- [ ] Understand service selectors and endpoints.
- [ ] Configure Ingress using a suitable controller.
- [ ] Route traffic to an application.
- [ ] Troubleshoot a Service with no healthy endpoints.

**📺 YouTube search:** `kubernetes services explained` · `kubernetes ingress tutorial`

**🤖 AI prompts:**

- *"Explain ClusterIP, NodePort, LoadBalancer and Ingress, and when to use each."*
- *"My Service has no endpoints. Help me find out why with hints only."*

## 4. Troubleshooting exercise

Change service selector to unmatched label in lab; inspect EndpointSlices, pod labels and readiness; restore selector.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Service vs Ingress?
2. What is targetPort?
3. Why no endpoints?

<details>
<summary>Answer guide (open after attempting)</summary>

Stable service access vs HTTP routing; pod port; selector mismatch or unavailable endpoints.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://kubernetes.io/docs/
