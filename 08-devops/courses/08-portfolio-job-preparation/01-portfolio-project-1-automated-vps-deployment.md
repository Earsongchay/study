# 1. Portfolio Project 1 — Automated VPS Deployment

[Course index](README.md)

**Objective:** Demonstrate automated application delivery to a Linux VPS.


## Learning session — 25–40 minutes

**Recall (2 min):** Why tag each build by commit?

<details><summary>Check recall</summary>

Trace artifact to source and enable rollback.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Use earlier GitLab/Ansible tutorials to deploy one lab app.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Build repo with app/index.html, Dockerfile, GitLab pipeline, Ansible inventory/site.yml and README. Reuse course 02 immutable image pipeline and course 03 role. Nginx proxies localhost:8080. Use verified SSH and scoped registry token.

```dockerfile
FROM nginx:alpine
COPY app/index.html /usr/share/nginx/html/index.html
```

## Verify and troubleshoot

Acceptance: push triggers tests/build, manual deploy changes response, failed health check rolls back to previous tag, reboot restores service with restart policy. Capture actual curl and pipeline evidence. Clone clean and reproduce; document downtime and cleanup.

## Practice checklist

- [ ] Create or select a sample application.
- [ ] Containerize it with Docker.
- [ ] Configure a self-hosted GitLab Runner.
- [ ] Build and publish the image through GitLab CI/CD.
- [ ] Use Ansible to configure the VPS.
- [ ] Deploy the application behind Nginx.
- [ ] Configure domain and HTTPS if available.
- [ ] Document the architecture, pipeline, and recovery process.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Deploy two releases, intentionally fail a health check and restore previous version.

<details><summary>Worked solution and expected evidence</summary>

Record previous immutable image, build/publish second, deploy, check HTTP, rollback to previous on failure, verify response; record actual logs and downtime.
</details>

## Common misconception and corrective example

Avoid claiming zero downtime if replacing a single container stops service.

## Retrieval quiz — answer before opening

How does code reach VPS? Where keep secrets? Why document rollback?

<details><summary>Answers with explanations</summary>

Pipeline builds/publishes then deployment pulls; scoped protected secrets; reproducible recovery.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with the next lesson.
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
