# 4. Runner Configuration & Executors

[Course index](README.md)

**Objective:** Configure how jobs run and control which jobs a runner accepts.


## Learning session — 25–40 minutes

**Recall (2 min):** What is the difference between a VM and a container?

<details><summary>Check recall</summary>

VM has its own guest kernel; container shares host kernel.
</details>

**Learn and predict (8–12 min):** Read the worked tutorial below in small sections. Before each command, say what it will change or return; execute and compare.

**Guided practice (10 min):** Compare /etc/os-release and whoami in shell and Docker jobs.

**Independent practice (10 min):** Close the tutorial and try the challenge after it. Use the answer only after attempting.

## Tutorial

Register separate Docker runner after installing Docker Engine on disposable host. Inspect config.toml privately; retain generated token/URL. concurrency limits jobs globally, limit per runner. Tags configured in GitLab.

```toml
concurrent = 2
[[runners]]
  name = "lab-docker"
  executor = "docker"
  limit = 1
  [runners.docker]
    image = "alpine:3"
    privileged = false
```

## Verify and troubleshoot

This is an excerpt, not a replacement. Restart runner service; compare uname and /etc/os-release in shell vs Docker jobs. Test two sleep jobs with limit=1. Avoid privileged mode and host socket mounts.

## Practice checklist

- [ ] Inspect and explain the important sections of `config.toml`.
- [ ] Configure and test the Shell executor.
- [ ] Configure and test the Docker executor.
- [ ] Configure runner tags and match them in `.gitlab-ci.yml`.
- [ ] Review concurrent job settings.
- [ ] Test what happens when a job requests a tag no runner has.
- [ ] Troubleshoot a runner that is offline or unable to pick up jobs.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Configure concurrency for two total jobs but only one job per lab Docker runner.

<details><summary>Worked solution and expected evidence</summary>

Set concurrent=2 globally and limit=1 for that runner; keep generated config and verify with two sleep jobs.
</details>

## Common misconception and corrective example

If image pull fails, check registry auth, network and architecture before changing executor.

## Retrieval quiz — answer before opening

Where are tags configured? What does privileged imply? What is limit?

<details><summary>Answers with explanations</summary>

GitLab UI/API; elevated container access risks host compromise; per-runner concurrency cap.
</details>

## Spaced practice

- [ ] Today: redo the independent challenge without copying.
- [ ] Tomorrow: answer recall and quiz from memory; retry any missed command.
- [ ] In 3 days: reproduce the lab with a different name or input; explain what changed.
- [ ] In 7 days: combine this skill with [lesson 3](./03-install-register-a-self-hosted-runner.md) in one short task.
- [ ] In 14 days: retest missed questions; aim for at least 80% and successful independent execution.

Record date, score, mistake, corrected explanation and next review date in [progress log](./PROGRESS.md).
