# 5. Pipeline Artifacts, Cache & Variables

[Course index](README.md)

**Objective:** Pass build outputs between jobs and manage pipeline data safely.


## Learning session — 25–40 minutes

**Recall (2 min):** What does a lockfile describe?

<details><summary>Check recall</summary>

Exact dependency resolution for reproducible installation.
</details>

**Learn and predict (8–12 min):** Read the worked tutorial below in small sections. Before each command, say what it will change or return; execute and compare.

**Guided practice (10 min):** Run build/test twice; inspect artifact download and cache logs.

**Independent practice (10 min):** Close the tutorial and try the challenge after it. Use the answer only after attempting.

## Tutorial

Artifacts reliably pass job outputs; cache is optional acceleration. Create package.json and lockfile using npm init -y and npm install --package-lock-only. Commit both. Add pipeline.

```yaml
stages: [build, test]
build:
  image: node:22-alpine
  stage: build
  cache:
    key:
      files: [package-lock.json]
    paths: [.npm/]
  script:
    - npm ci --cache .npm
    - mkdir -p dist
    - echo ready > dist/status.txt
  artifacts:
    paths: [dist/]
test:
  image: alpine:3
  stage: test
  needs: [build]
  script:
    - cat dist/status.txt
```

## Verify and troubleshoot

Expect ready. Run twice and inspect cache. Remove artifacts to see failure. Add dummy CI variable in Settings; protected variables require protected refs, masking does not prevent malicious jobs reading secrets.

## Practice checklist

- [ ] Save and download job artifacts.
- [ ] Configure cache for dependencies.
- [ ] Compare artifacts and cache.
- [ ] Define CI/CD variables.
- [ ] Use masked and protected variables where appropriate.
- [ ] Avoid printing secrets in job logs.
- [ ] Test pipeline behavior across branches and tags.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Make test consume dist/status.txt without depending on a warm cache.

<details><summary>Worked solution and expected evidence</summary>

Save dist as artifact and use needs on build; cache only .npm keyed by lockfile.
</details>

## Common misconception and corrective example

Cache misses should slow builds, not break them. Never use cache as the only artifact transfer.

## Retrieval quiz — answer before opening

Artifact vs cache? Does masking ensure safety? Why protected variables?

<details><summary>Answers with explanations</summary>

Output handoff vs acceleration; no; restrict to protected refs.
</details>

## Spaced practice

- [ ] Today: redo the independent challenge without copying.
- [ ] Tomorrow: answer recall and quiz from memory; retry any missed command.
- [ ] In 3 days: reproduce the lab with a different name or input; explain what changed.
- [ ] In 7 days: combine this skill with [lesson 4](./04-runner-configuration-executors.md) in one short task.
- [ ] In 14 days: retest missed questions; aim for at least 80% and successful independent execution.

Record date, score, mistake, corrected explanation and next review date in [progress log](./PROGRESS.md).
