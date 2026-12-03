# 1. CI/CD Fundamentals

[Course index](README.md)

**Objective:** Understand how code moves from a repository through testing, building, and deployment.


## Learning session — 25–40 minutes

**Recall (2 min):** What does a shell exit status of 1 indicate?

<details><summary>Check recall</summary>

A command reports failure; CI normally fails its job.
</details>

**Learn and predict (8–12 min):** Read the worked tutorial below in small sections. Before each command, say what it will change or return; execute and compare.

**Guided practice (10 min):** Run the sample pipeline, inspect each job, then make the test fail.

**Independent practice (10 min):** Close the tutorial and try the challenge after it. Use the answer only after attempting.

## Tutorial

CI tests changes; delivery prepares a release; deployment releases it. Stages order jobs; needs specifies dependencies. Create a GitLab test project with README.md and this .gitlab-ci.yml, commit and push. Inspect Build > Pipelines.

```yaml
stages: [test, build]
test:
  image: alpine:3
  stage: test
  script:
    - test -f README.md
build:
  image: alpine:3
  stage: build
  script:
    - mkdir -p dist
    - echo hello > dist/index.html
  artifacts:
    paths: [dist/]
```

## Verify and troubleshoot

Both jobs should pass. Rename README.md and push: test fails and build is skipped. Restore README. Add a deploy stage and job that cats dist/index.html; use needs: [build] and when: manual. Artifacts transfer build output.

## Practice checklist

- [ ] Explain continuous integration and continuous delivery/deployment.
- [ ] Identify pipelines, stages, jobs, scripts, and artifacts in `.gitlab-ci.yml`.
- [ ] Create a basic pipeline that runs when code is pushed.
- [ ] Add separate test, build, and deploy stages.
- [ ] Use job dependencies and execution rules.
- [ ] Read pipeline logs and identify why a job failed.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Add a separate lint job and a manual deploy job that reads build artifacts.

<details><summary>Worked solution and expected evidence</summary>

Use stage: test for lint; deploy stage with needs: [build], script cat dist/index.html and when: manual. Test failure blocks normal downstream jobs.
</details>

## Common misconception and corrective example

If pipeline never appears, check workflow rules and YAML lint before blaming the runner.

## Retrieval quiz — answer before opening

CI vs deployment? Stage vs job? Why needs?

<details><summary>Answers with explanations</summary>

Integrate/test vs release; grouping vs executable unit; explicit dependency.
</details>

## Spaced practice

- [ ] Today: redo the independent challenge without copying.
- [ ] Tomorrow: answer recall and quiz from memory; retry any missed command.
- [ ] In 3 days: reproduce the lab with a different name or input; explain what changed.
- [ ] In 7 days: combine this skill with the next lesson in one short task.
- [ ] In 14 days: retest missed questions; aim for at least 80% and successful independent execution.

Record date, score, mistake, corrected explanation and next review date in [progress log](./PROGRESS.md).
