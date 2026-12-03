# 6. Incident Response & Recovery

[Course index](README.md)

**Objective:** Follow a structured process to investigate and recover from failures.


## Learning session — 25–40 minutes

**Recall (2 min):** What does a green exporter metric prove?

<details><summary>Check recall</summary>

Metrics endpoint is reachable, not necessarily web app healthy.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Stop only lab nginx, capture impact, status and logs; restore.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Incident response: detect, assess impact, stabilize, diagnose, recover, learn. Stop only lab nginx, not shared production. Record UTC time and baseline.

```bash
date -u
curl -I http://localhost
sudo systemctl stop nginx
curl -v http://localhost
systemctl status nginx
sudo journalctl -u nginx -n 30
sudo ss -lntp
sudo systemctl start nginx
curl -I http://localhost
```

## Verify and troubleshoot

Expect HTTP 200 after recovery. Exporter up may remain 1 while web down; use HTTP probe. Write postmortem: impact, timeline, root cause, mitigation, verification, follow-up owner/date. Restore dummy backup and compare checksum. For 502 inspect upstream directly.

## Practice checklist

- [ ] Simulate a stopped web service.
- [ ] Simulate high CPU or low disk space in a safe lab.
- [ ] Investigate a failed container or Kubernetes workload.
- [ ] Identify symptoms, impact, and likely root cause.
- [ ] Restore service and verify recovery.
- [ ] Write an incident report with timeline, cause, resolution, and prevention.
- [ ] Test a backup restoration process.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Write a postmortem for a 502 with nginx active and upstream stopped; include prevention.

<details><summary>Worked solution and expected evidence</summary>

Identify request failure, curl upstream, inspect proxy error log, restart upstream, verify external HTTP, document timeline and add upstream health check/alert. Label simulated incident.
</details>

## Common misconception and corrective example

Don't assume dashboard green means users are fine. Verify external request path.

## Retrieval quiz — answer before opening

Mitigation vs root cause? What proves recovery? What makes good follow-up?

<details><summary>Answers with explanations</summary>

Reduce impact vs underlying cause; user-path check; actionable owner/date/validation.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 5](./05-security-operational-practices.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
