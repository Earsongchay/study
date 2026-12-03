# 5. Load Balancing, DNS & Monitoring

[Course index](README.md)

**Objective:** Understand how applications receive traffic and how AWS resources are monitored.


## Learning session — 25–40 minutes

**Recall (2 min):** What does an HTTP health check prove?

<details><summary>Check recall</summary>

A configured endpoint returned acceptable response, not necessarily all functionality.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Design ALB across two AZs; optionally provision after cost approval and inspect health.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

ALB listener routes to healthy targets. In sandbox create two lab EC2 instances with nginx in separate AZs, target group HTTP:80 health /, register both. Create ALB only after cost review, two public subnets, SG allows client IP on 80, target SG allows ALB SG.

```bash
curl -I http://ALB_DNS_NAME
# On one lab instance:
sudo systemctl stop nginx
```

## Verify and troubleshoot

Wait unhealthy target; curl ALB should still work. Route 53 alias A to ALB for owned domain (hosted zone costs); CloudWatch CPUUtilization and optional alarm. Diagnose unhealthy target via path, port, matcher, SG. Delete ALB, target group, instances, alarms, dedicated zone.

## Practice checklist

- [ ] Understand Application Load Balancers.
- [ ] Create a basic load balancer lab if budget permits.
- [ ] Configure target groups and health checks.
- [ ] Learn the purpose of Route 53.
- [ ] Understand DNS records and routing policies.
- [ ] Explore CloudWatch metrics, logs, and alarms.
- [ ] Troubleshoot an unhealthy target in a test environment.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

One nginx target is running but unhealthy; trace cause.

<details><summary>Worked solution and expected evidence</summary>

Check health port/path/matcher, target listener, SG from ALB, route, health response. If paid lab not created, document diagram and diagnostic plan rather than claim execution.
</details>

## Common misconception and corrective example

Health check failure may be wrong path or port; do not open all inbound traffic.

## Retrieval quiz — answer before opening

DNS vs ALB? Target group? Metric vs alarm?

<details><summary>Answers with explanations</summary>

Name resolution vs routing; backend set; observed value vs evaluation.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with [lesson 4](./04-storage-databases.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
