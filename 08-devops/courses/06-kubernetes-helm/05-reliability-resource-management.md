# 5. Reliability & Resource Management

[Course index](README.md)

**Objective:** Configure workloads to recover from failures and use cluster resources responsibly.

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
