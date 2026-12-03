# 3. Services & Application Networking

[Course index](README.md)

**Objective:** Expose workloads and understand how services communicate.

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
