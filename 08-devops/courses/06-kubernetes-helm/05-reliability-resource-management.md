# 5. Reliability & Resource Management

[Course index](README.md)

**Objective:** Configure workloads to recover from failures and use cluster resources responsibly.


## Learning session — 25–40 minutes

**Recall (2 min):** What does an HTTP 200 health endpoint prove?

<details><summary>Check recall</summary>

Endpoint is responsive according to its checks.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Apply resources and probes, inspect rollout and events.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Requests guide scheduling, limits constrain runtime; memory limit may OOM kill. Readiness controls traffic, liveness restarts, startup delays other probes. Add under nginx container in web.yaml.

```yaml
          resources:
            requests:
              cpu: 50m
              memory: 32Mi
            limits:
              cpu: 200m
              memory: 128Mi
          readinessProbe:
            httpGet:
              path: /
              port: 80
          livenessProbe:
            httpGet:
              path: /
              port: 80
          startupProbe:
            httpGet:
              path: /
              port: 80
            failureThreshold: 30
            periodSeconds: 2
```

## Verify and troubleshoot

Apply and rollout status. Change readiness path /missing, observe not ready and stalled rollout, describe pod, rollout undo. kubectl top requires metrics server. Avoid liveness depending on external DB: outages could restart healthy app instances.

## Practice checklist

- [ ] Configure resource requests and limits.
- [ ] Add liveness and readiness probes.
- [ ] Learn startup probes.
- [ ] Practice rolling updates and rollbacks.
- [ ] Inspect resource usage.
- [ ] Understand restart policies and Pod lifecycle.
- [ ] Simulate an application failure and observe recovery.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Make readiness fail without stopping the process, then recover.

<details><summary>Worked solution and expected evidence</summary>

Set readiness path /missing (nginx returns 404), apply; new pods running but not Ready, inspect rollout; rollback or restore path, verify endpoints.
</details>

## Common misconception and corrective example

Using external DB in liveness can trigger unnecessary restart storms.

## Retrieval quiz — answer before opening

Readiness vs liveness? CPU request? Memory limit breach?

<details><summary>Answers with explanations</summary>

Traffic vs restart; scheduling reservation; possible OOM kill.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 4](./04-configuration-persistent-storage.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
