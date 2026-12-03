# 4. Logging & Troubleshooting

[Course index](README.md)

**Objective:** Use logs and metrics together to investigate application and infrastructure problems.


## Learning session — 25–40 minutes

**Recall (2 min):** What is the difference between 404 and 502?

<details><summary>Check recall</summary>

Missing resource vs gateway failure contacting upstream.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Generate a unique lab 404, find matching access log and UTC timestamp.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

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


## Independent challenge — transfer the skill

Correlate one failed lab request to its response, log entry and metric; write three-line timeline.

<details><summary>Worked solution and expected evidence</summary>

Record date -u, curl -i /nonexistent-lab, locate path in access log, compare relevant request metric if instrumented. Do not invent missing metric evidence.
</details>

## Common misconception and corrective example

A 404 can be expected client behavior; check impact and error rate rather than treating every log as incident.

## Retrieval quiz — answer before opening

Why request ID? Why not label every request ID in Loki? What is --previous?

<details><summary>Answers with explanations</summary>

Correlation; high cardinality; prior container instance logs.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 3](./03-alerting.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
