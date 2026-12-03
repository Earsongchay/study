# 3. Portfolio Project 3 — Kubernetes Application Platform

[Course index](README.md)

**Objective:** Demonstrate application deployment, orchestration, and monitoring.


## Learning session — 25–40 minutes

**Recall (2 min):** Why does Service need matching selectors?

<details><summary>Check recall</summary>

It routes to selected healthy endpoints.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Deploy two services through Helm and verify frontend reaches backend.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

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


## Independent challenge — transfer the skill

Break backend selector, diagnose and fix; demonstrate rollback.

<details><summary>Worked solution and expected evidence</summary>

Inspect service, EndpointSlices, Pod labels/readiness; restore correct selector; verify /api/ through frontend; helm history and rollback with actual revision.
</details>

## Common misconception and corrective example

Avoid calling localhost from frontend to reach another Pod; use backend Service DNS.

## Retrieval quiz — answer before opening

Why Helm? Why readiness probe? How debug rollout?

<details><summary>Answers with explanations</summary>

Reusable releases; traffic gating; rollout status/events/logs.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 2](./02-portfolio-project-2-aws-infrastructure-automation.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
