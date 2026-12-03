# 1. CI/CD Fundamentals

[Course index](README.md)

**Objective:** Understand how code moves from a repository through testing, building, and deployment.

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
