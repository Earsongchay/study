# 4. Logging & Troubleshooting

[Course index](README.md)

**Objective:** Use logs and metrics together to investigate application and infrastructure problems.

## Tutorial

Logs record events; metrics trends. Correlate UTC time, request IDs, deployment version. Generate lab 404 and inspect logs.

```bash
date -u
curl -i http://localhost/nonexistent-lab
sudo tail -n 20 /var/log/nginx/access.log
sudo journalctl -u nginx --since '10 minutes ago' --no-pager
# For a lab container:
docker logs --since 10m CONTAINER
# For a lab pod:
kubectl -n devops-lab logs POD --previous
```

## Verify and troubleshoot

Replace placeholders. --previous only if prior container exists. Centralized lab: install supported Loki/Alloy, configure collector for lab nginx logs and private Loki endpoint, add Grafana Loki source, query {job="nginx"} |= "nonexistent-lab". Avoid high-cardinality labels. Write timeline from actual evidence.

## Practice checklist

- [ ] Review Linux logs with `journalctl`.
- [ ] Inspect Nginx access and error logs.
- [ ] Collect and inspect Docker container logs.
- [ ] Explore centralized logging concepts and a lab implementation.
- [ ] Inspect Kubernetes events and workload logs.
- [ ] Correlate a service failure with relevant metrics and logs.
- [ ] Write a short troubleshooting timeline.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
