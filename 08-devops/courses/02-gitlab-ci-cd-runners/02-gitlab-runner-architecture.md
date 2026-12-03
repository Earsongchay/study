# 2. GitLab Runner Architecture

[Course index](README.md)

**Objective:** Understand how GitLab Runner receives and executes CI/CD jobs.


## Learning session — 25–40 minutes

**Recall (2 min):** Where does a CI script actually execute?

<details><summary>Check recall</summary>

On the runner's executor, not in the GitLab coordinator.
</details>

**Learn and predict (8–12 min):** Read the worked tutorial below in small sections. Before each command, say what it will change or return; execute and compare.

**Guided practice (10 min):** Run probe with a matching tag, then a mismatched tag.

**Independent practice (10 min):** Close the tutorial and try the challenge after it. Use the answer only after attempting.

## Tutorial

GitLab queues jobs; runners poll and execute them. Instance/group/project runners differ by scope. Shell runs on host; Docker uses a container. Tags must all match; protected runners may restrict refs. Inspect project Settings > CI/CD > Runners.

```yaml
probe:
  image: alpine:3
  tags: [lab-docker]
  script:
    - uname -a
    - whoami
    - cat /etc/os-release
```

## Verify and troubleshoot

Push this job. Pending means no eligible runner; inspect online, paused, tags and protected refs. Remove tags or register a matching runner. Docker isolation is not a guarantee; never run untrusted jobs on privileged hosts.

## Practice checklist

- [ ] Explain the relationship between GitLab, runners, jobs, and executors.
- [ ] Compare shared, group, and project runners.
- [ ] Understand Shell and Docker executors.
- [ ] Identify when runner tags are required.
- [ ] Inspect runner status and job assignment.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

A runner is online but job pending; list four possible eligibility failures.

<details><summary>Worked solution and expected evidence</summary>

Scope, tags, protected ref restrictions, paused/untagged settings; also available capacity.
</details>

## Common misconception and corrective example

An online runner is not necessarily eligible; inspect job tags and runner settings together.

## Retrieval quiz — answer before opening

Shell vs Docker? Does a runner match one tag or all? What is a project runner?

<details><summary>Answers with explanations</summary>

Host process vs container; all requested tags; runner scoped to project.
</details>

## Spaced practice

- [ ] Today: redo the independent challenge without copying.
- [ ] Tomorrow: answer recall and quiz from memory; retry any missed command.
- [ ] In 3 days: reproduce the lab with a different name or input; explain what changed.
- [ ] In 7 days: combine this skill with [lesson 1](./01-ci-cd-fundamentals.md) in one short task.
- [ ] In 14 days: retest missed questions; aim for at least 80% and successful independent execution.

Record date, score, mistake, corrected explanation and next review date in [progress log](./PROGRESS.md).
