# 3. Services & Application Networking

[Course index](README.md)

**Objective:** Expose workloads and understand how services communicate.


## Learning session — 25–40 minutes

**Recall (2 min):** Why should you not rely on Pod IP?

<details><summary>Check recall</summary>

Replacement can change IP.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Expose web deployment and verify port-forward and internal DNS.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Service provides stable virtual address and DNS; ClusterIP internal, NodePort exposes node port, LoadBalancer provider integration. Ingress needs controller. Create service.yaml.

```yaml
apiVersion: v1
kind: Service
metadata:
  name: web
  namespace: devops-lab
spec:
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 80
```

## Verify and troubleshoot

Apply; kubectl -n devops-lab get svc,endpointslices; port-forward svc/web 8080:80; curl localhost:8080. Test in-cluster DNS using kubectl -n devops-lab run curl-lab --rm -it --restart=Never --image=curlimages/curl -- curl http://web. Change selector to wrong, inspect empty endpoints, restore.

## Practice checklist

- [ ] Create a ClusterIP Service.
- [ ] Test communication between Pods.
- [ ] Create NodePort or LoadBalancer examples where supported.
- [ ] Understand service selectors and endpoints.
- [ ] Configure Ingress using a suitable controller.
- [ ] Route traffic to an application.
- [ ] Troubleshoot a Service with no healthy endpoints.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Break service selector, diagnose empty endpoints and restore traffic.

<details><summary>Worked solution and expected evidence</summary>

Change selector to app: wrong in service.yaml; apply; inspect EndpointSlices and pod labels; restore app: web, reapply and curl.
</details>

## Common misconception and corrective example

Service exists even with zero endpoints; inspect labels and readiness.

## Retrieval quiz — answer before opening

ClusterIP vs NodePort? What is targetPort? Does Ingress work alone?

<details><summary>Answers with explanations</summary>

Internal vs node port; backend container port; needs controller.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 2](./02-pods-deployments-replicasets.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
