# 3. Portfolio Project 3 — Kubernetes Application Platform

[Course index](README.md)

**Objective:** Demonstrate application deployment, orchestration, and monitoring.

## Tutorial

Create two Helm deployments/services frontend/backend using course 06. Backend serves static response; frontend Nginx proxies backend service DNS. Mount ConfigMap at /etc/nginx/conf.d/default.conf.

```nginx
server {
    listen 80;
    location /api/ {
        proxy_pass http://backend:80/;
    }
}
```

## Verify and troubleshoot

Deploy local kind namespace, port-forward frontend, curl /api/. Add probes/resources, monitoring from course 07. Upgrade/rollback and break backend selector; inspect EndpointSlices and restore. Acceptance both ready, frontend reaches backend, rollback verified.

## Practice checklist

- [ ] Prepare a local or suitable cloud Kubernetes cluster.
- [ ] Deploy a multi-service application.
- [ ] Package deployments with Helm.
- [ ] Configure Services and Ingress.
- [ ] Configure resource requests, limits, and health probes.
- [ ] Add Prometheus and Grafana monitoring.
- [ ] Demonstrate a rolling update and rollback.
- [ ] Document troubleshooting examples and architecture.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
