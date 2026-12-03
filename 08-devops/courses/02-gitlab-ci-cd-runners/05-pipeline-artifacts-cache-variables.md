# 5. Pipeline Artifacts, Cache & Variables

[Course index](README.md)

**Objective:** Pass build outputs between jobs and manage pipeline data safely.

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
