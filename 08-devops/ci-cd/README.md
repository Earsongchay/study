# CI/CD from Scratch — English + ភាសាខ្មែរ

> A beginner-to-interview guide for understanding, building, and troubleshooting CI/CD pipelines.
>
> មេរៀនពីកម្រិតដំបូងរហូតដល់ការត្រៀមសម្ភាសន៍ ដើម្បីយល់ សាងសង់ និងដោះស្រាយបញ្ហា CI/CD pipeline។

## Learning goals | គោលដៅសិក្សា

After this guide, I should be able to:

- explain what CI, Continuous Delivery, and Continuous Deployment each mean, and how they differ;
- describe the stages a pipeline runs through from commit to production;
- read and write a real GitHub Actions workflow;
- translate the same concepts to GitLab CI;
- explain caching, artifacts, secrets, environments, and deployment strategies;
- answer common junior-to-mid-level interview questions.

ក្រោយរៀនមេរៀននេះ ខ្ញុំគួរតែអាច៖

- ពន្យល់ថា CI, Continuous Delivery និង Continuous Deployment ខុសគ្នាយ៉ាងណា;
- ពិពណ៌នាដំណាក់កាលរបស់ pipeline ចាប់ពី commit រហូតដល់ production;
- អាន និងសរសេរ GitHub Actions workflow ពិតប្រាកដមួយ;
- បកប្រែគំនិតដូចគ្នាទៅ GitLab CI;
- ពន្យល់ caching, artifacts, secrets, environments និង deployment strategies;
- ឆ្លើយសំណួរសម្ភាសន៍កម្រិត junior ដល់ mid-level។

---

## 1. What is CI/CD? | CI/CD ជាអ្វី?

**English:** CI/CD is a pipeline of automated gates that code must pass through before it reaches users. Each gate (build, test, scan, deploy) either lets the change through or blocks it, so problems are caught by a machine in minutes instead of by a user in production.

**ខ្មែរ:** CI/CD គឺជា pipeline នៃ automated gate ដែល code ត្រូវឆ្លងកាត់ មុននឹងទៅដល់ user។ gate នីមួយៗ (build, test, scan, deploy) អាចអនុញ្ញាតឱ្យផ្លាស់ប្តូរនោះឆ្លងកាត់ ឬបញ្ឈប់វា ដូច្នេះបញ្ហាត្រូវបានរកឃើញដោយ machine ក្នុងរយៈពេលប៉ុន្មាននាទី ជំនួសឱ្យការឱ្យ user ជួបប្រទះនៅលើ production។

### Where it fits | វាស្ថិតនៅកន្លែងណា?

```text
Developer commits
        │
        ▼
   CI: build + test + scan   ← runs on every push/PR
        │
        ▼
   Package artifact (jar, image, bundle)
        │
        ▼
   CD: deploy to staging → (gate) → deploy to production
```

CI/CD does **not** replace code review, and it does **not** guarantee correctness — it only guarantees that whatever checks you wrote actually ran, every time, the same way.

CI/CD **មិនជំនួស** code review ទេ ហើយ **មិនធានា** ភាពត្រឹមត្រូវទាំងស្រុង — វាធានាតែថា check ដែលអ្នកសរសេរ បានរត់ជារៀងរាល់ដងដូចគ្នាប៉ុណ្ណោះ។

---

## 2. CI vs. Continuous Delivery vs. Continuous Deployment | ភាពខុសគ្នា

This distinction is the single most common point of confusion — and a favorite interview question.

| | Continuous Integration (CI) | Continuous Delivery | Continuous Deployment |
|---|---|---|---|
| What runs automatically | Build + test on every commit | CI, plus packaging into a release-ready artifact | CI + Delivery, plus the production deploy itself |
| Human step before production | Everything | A manual approval/click to release | None — a passing pipeline ships |
| Main goal | Catch integration bugs early | Always have a releasable artifact | Ship as fast as the pipeline allows |
| Risk if skipped | Merge conflicts, broken `main` | Slow, risky, manual releases | (n/a — this is the end state) |

**English memory rule:** all three start with CI. "Delivery" stops one step before prod (a human presses the button); "Deployment" removes that last button.

**ចំណាំងាយៗ:** ទាំងបីចាប់ផ្តើមពី CI ដូចគ្នា។ "Delivery" ឈប់មួយជំហានមុន production (មនុស្សត្រូវចុចប៊ូតុង); "Deployment" លុបប៊ូតុងចុងក្រោយនោះចោល។

---

## 3. Pipeline anatomy | រចនាសម្ព័ន្ធ pipeline

```mermaid
flowchart LR
    C["Commit / PR"] --> B["Build"]
    B --> T["Test\n(unit + integration)"]
    T --> S["Scan\n(lint, deps, security)"]
    S --> P["Package\nartifact / image"]
    P --> DS["Deploy: staging"]
    DS --> G{"Manual approval?"}
    G -->|"Continuous Delivery"| DP["Deploy: production"]
    G -->|"Continuous Deployment\n(no gate)"| DP
```

Everything left of "Package" is **CI**. Everything from "Package" onward is **CD**. The only difference between Delivery and Deployment is whether node `G` requires a human.

---

## 4. Worked example — a real GitHub Actions pipeline | ឧទាហរណ៍ពិតប្រាកដ

This is a complete, annotated pipeline for a Node.js API: it runs on every push and pull request, tests the code, then deploys to production only when the change lands on `main`.

```yaml
# .github/workflows/ci-cd.yml
name: CI/CD

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:                                  # (1) CI: build + test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4        # fetch the repo onto the runner
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"                    # (2) cache npm downloads between runs
      - run: npm ci                       # clean, reproducible install
      - run: npm test                     # unit + integration tests
      - run: npm run build
      - uses: actions/upload-artifact@v4   # (3) hand the build off to later jobs
        with:
          name: dist
          path: dist/

  deploy:                                 # (4) CD: only after tests pass
    needs: test
    if: github.ref == 'refs/heads/main'   # (5) only deploy from main
    runs-on: ubuntu-latest
    environment: production               # (6) can require manual approval here
    steps:
      - uses: actions/download-artifact@v4
        with:
          name: dist
          path: dist/
      - name: Deploy
        env:
          DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}   # (7) secret, never printed
        run: ./scripts/deploy.sh
```

Step-by-step:

1. **`test` job** — this is the CI part. It runs on *every* push and PR, including feature branches, so broken code is caught before merge.
2. **`cache: "npm"`** — avoids re-downloading the same dependencies on every run; the biggest lever for pipeline speed.
3. **`upload-artifact`** — the build output is packaged once and passed to the next job, instead of rebuilding it (build once, deploy the same thing everywhere).
4. **`deploy` job** — this is CD. `needs: test` means it only runs if `test` succeeded.
5. **`if: github.ref == 'refs/heads/main'`** — the deploy job is skipped entirely for pull requests; only merges to `main` can reach production.
6. **`environment: production`** — GitHub Environments can require a manual reviewer here, turning this into Continuous *Delivery*. Remove that requirement and it becomes Continuous *Deployment*.
7. **`secrets.DEPLOY_TOKEN`** — secrets are injected as environment variables at run time and are automatically masked in logs; they are never committed to the repo.

---

## 5. Worked example — the same pipeline in GitLab CI | ឧទាហរណ៍ដូចគ្នាក្នុង GitLab CI

Same Node.js API, same behavior (test on every push/MR, deploy to production only from `main`, with a manual approval gate) — this time as `.gitlab-ci.yml`.

```yaml
# .gitlab-ci.yml
stages:
  - test
  - build
  - deploy

variables:
  npm_config_cache: "$CI_PROJECT_DIR/.npm"       # (1) cache location

cache:
  key:
    files: [package-lock.json]
  paths:
    - .npm/                                       # (2) reuse npm downloads between runs

test:                                              # (3) CI: runs on every push and MR
  stage: test
  image: node:20
  script:
    - npm ci                                       # clean, reproducible install
    - npm test                                     # unit + integration tests

build:
  stage: build
  image: node:20
  needs: [test]                                    # (4) only build if tests passed
  script:
    - npm run build
  artifacts:                                       # (5) hand the build off to later stages
    paths:
      - dist/

deploy:
  stage: deploy
  image: alpine:3
  needs: [build]
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'             # (6) only deploy from main
      when: manual                                  # (7) manual gate = Continuous Delivery
  environment:
    name: production
  script:
    - ./scripts/deploy.sh                           # $DEPLOY_TOKEN comes from a CI/CD variable, never printed
```

Step-by-step (mapped to the same numbered points as the GitHub Actions example):

1. **`variables` / `cache`** — GitLab's cache is keyed explicitly (here, by `package-lock.json`'s hash) so it's only invalidated when dependencies actually change; the direct equivalent of GitHub Actions' `cache: "npm"`.
2. **`cache: paths:`** — reused across pipeline runs, same purpose as before: don't re-download what hasn't changed.
3. **`test` stage** — runs on every push and merge request, exactly like the `test` job in GitHub Actions.
4. **`needs: [test]`** — GitLab's equivalent of `needs: test`; `build` only starts once `test` succeeds.
5. **`artifacts:`** — GitLab's equivalent of `upload-artifact`/`download-artifact`; the built `dist/` is passed to `deploy` without rebuilding it.
6. **`rules: if: '$CI_COMMIT_BRANCH == "main"'`** — GitLab's equivalent of `if: github.ref == 'refs/heads/main'`.
7. **`when: manual`** — this is the one human gate. Remove it and the job runs automatically the moment `build` finishes, turning Continuous Delivery into Continuous Deployment — the exact same lever as removing GitHub's `environment` reviewer requirement.

**The concept is identical on both platforms** — CI/CD variable secrets (`$DEPLOY_TOKEN` set in GitLab's Settings → CI/CD → Variables, masked and never committed) and an `environment:` that GitLab can also require protection/approval on, just like GitHub.

---

## 6. Core concepts | គោលគំនិតស្នូល

| Concept | What it means | GitHub Actions term | GitLab CI term |
|---|---|---|---|
| Where jobs execute | A machine (VM/container) that runs your pipeline steps | Runner | Runner |
| Reusable named steps | A single unit of work in the pipeline | Job / Step | Job |
| Speed up repeat runs | Reuse downloaded dependencies instead of re-fetching | `cache` | `cache` |
| Pass files between jobs | Output of one job, input to the next | Artifact (`upload-artifact`) | Artifact (`artifacts:`) |
| Sensitive values | Injected at run time, masked in logs | Encrypted secret | CI/CD variable (masked/protected) |
| Named deploy targets with rules | e.g. staging vs. production, can require approval | Environment | Environment |
| Run the same job with variations | e.g. test against Node 18, 20, 22 in parallel | `strategy: matrix` | `parallel: matrix` |
| What starts a run | Push, PR, tag, schedule, manual | `on:` | `rules:` / `only:` |

### Config file location

```text
GitHub Actions:  .github/workflows/*.yml   (one or more files)
GitLab CI:       .gitlab-ci.yml            (one file, can include others)
Jenkins:         Jenkinsfile               (Groovy-based pipeline-as-code)
```

---

## 7. Deployment strategies | យុទ្ធសាស្ត្រ deploy

| Strategy | How it works | Trade-off |
|---|---|---|
| Rolling | Replace old instances with new ones a few at a time | Simple, but a bad release is briefly live for some users before it's fully out |
| Blue-green | Run two identical environments; switch traffic all at once | Instant rollback (switch back), but doubles infrastructure cost during the switch |
| Canary | Send a small % of traffic to the new version first, then increase | Catches bad releases with minimal blast radius, but needs good monitoring to know when to promote or abort |

**English:** none of these is universally "best" — rolling is the default for low-risk internal tools, canary is preferred when a bad release is expensive, blue-green is common when instant rollback matters more than cost.

**ខ្មែរ:** មិនមានវិធីណាដែល "ល្អបំផុត" សម្រាប់គ្រប់ករណីទេ — rolling សម្រាប់ tool ហានិភ័យទាប, canary នៅពេល release អាក្រក់មានតម្លៃថ្លៃ, blue-green នៅពេល rollback ភ្លាមៗសំខាន់ជាងតម្លៃ infrastructure។

---

## 8. Security baseline | មូលដ្ឋានសុវត្ថិភាព

- Store secrets in the platform's secret store (GitHub Secrets, GitLab CI/CD variables) — never in the repo or in plain workflow text.
- Give runners/service accounts the least privilege needed to deploy — not full admin.
- Scan dependencies and container images for known vulnerabilities as a pipeline stage, not an afterthought.
- Pin action/image versions (e.g. `actions/checkout@v4`, not `@main`) so a compromised upstream update can't silently run in your pipeline.
- Protect the `main` branch and production `environment` so only reviewed code can trigger a real deploy.
- Never `echo` or log a secret — most platforms mask known secret values automatically, but a secret concatenated into another string can leak.

ចំណុចសំខាន់៖ ដាក់ secret ក្នុង secret store របស់ platform មិនមែនក្នុង repo ទេ, ឱ្យ runner មាន permission តិចបំផុតដែលត្រូវការ, scan dependency/image រកមើល vulnerability ជាផ្នែកមួយនៃ pipeline, ចាក់ version ឱ្យច្បាស់ (កុំប្រើ `@main`), ការពារ branch/environment សំខាន់ៗ, និងកុំ log secret ជាដាច់ខាត។

---

## 9. Common mistakes and trade-offs | កំហុសដែលជួបញឹកញាប់

- Testing on a feature branch but skipping the same tests before deploy (drift between "what CI ran" and "what actually deployed").
- Rebuilding the artifact separately for staging and production instead of building once and promoting the same artifact.
- Storing secrets as plain workflow-file environment variables instead of the platform's secret store.
- No manual gate between staging and production for a system where a bad deploy is expensive — accidentally practicing Continuous Deployment without meaning to.
- Ignoring flaky tests instead of fixing them — teams start merging with tests disabled, which quietly deletes the entire safety net.
- Treating "pipeline is green" as proof of correctness rather than proof that the checks you wrote passed.
- No caching, so every run re-downloads the same dependencies and the pipeline is too slow to give fast feedback.

---

## 10. Check yourself — retrieval practice | ត្រួតពិនិត្យខ្លួនឯង

Answer each question from memory before revealing the answer.

<details>
<summary>1. What is the one-word difference between Continuous Delivery and Continuous Deployment?</summary>

A manual approval step (a human) before production. Delivery keeps it; Deployment removes it.
</details>

<details>
<summary>2. In the worked GitHub Actions example, why does the `deploy` job have `needs: test`?</summary>

So it only runs if the `test` job succeeded — a failing test blocks the deploy from ever starting.
</details>

<details>
<summary>3. Why build the artifact once and pass it between jobs instead of rebuilding it for each environment?</summary>

So the exact same tested artifact reaches production — rebuilding risks a different result (different dependency versions, a race condition, an untested code path) reaching staging vs. production.
</details>

<details>
<summary>4. A canary deployment sends 5% of traffic to a new version and error rates spike. What should the pipeline do, and why is this safer than a full rolling deploy?</summary>

Automatically (or manually) roll back / stop promoting traffic to the new version. It's safer because only 5% of users were affected, versus a rolling deploy where a much larger share of traffic could already be on the bad version before anyone notices.
</details>

<details>
<summary>5. Why should a secret never be stored directly inside a `.yml` workflow file, even in a private repo?</summary>

It becomes visible to anyone with repo read access (and stays in git history forever, even if later removed) rather than being scoped to the platform's secret store, which is masked in logs and can be rotated or restricted per environment.
</details>

<details>
<summary>6. In the GitLab CI example, which single keyword turns the `deploy` job from Continuous Deployment into Continuous Delivery?</summary>

`when: manual` on the `deploy` job's `rules:` entry — it requires a human to click "run" instead of deploying automatically the moment `build` finishes. This is the same lever as requiring an `environment` reviewer in GitHub Actions.
</details>

---

## 11. Feynman prompt | ចំណុចពន្យល់ខ្លួនឯង

Explain, out loud or in writing, the difference between Continuous Delivery and Continuous Deployment to someone who has never touched a pipeline — using no jargon. Where does the explanation stall? That stall point is what to re-read.

---

## 12. Hands-on labs | លំហាត់អនុវត្ត

### Lab 1 — Your first pipeline

- [ ] Create a repo with a trivial test suite (even one test).
- [ ] Add a GitHub Actions workflow (or a `.gitlab-ci.yml` if your repo is on GitLab) that runs on every push and runs the test.
- [ ] Push a commit that breaks the test and watch the pipeline fail.

### Lab 2 — Add a deploy stage

- [ ] Add a second job/stage that only runs after tests pass (`needs:` on both platforms).
- [ ] Make it depend on being on `main` (`if: github.ref == 'refs/heads/main'` or GitLab's `rules: if: '$CI_COMMIT_BRANCH == "main"'`).
- [ ] Add a `production` environment and require manual approval before it runs (GitHub: an `environment` reviewer; GitLab: `when: manual`).

### Lab 3 — Break it on purpose

- [ ] Remove the `needs: test` (or `needs: [test]`) line and push a commit that fails tests — confirm the deploy runs anyway.
- [ ] Put it back, then hardcode a secret directly in the YAML instead of using `secrets.*` / a CI/CD variable — check whether it appears in the log output.
- [ ] Fix both, and explain in one sentence each why they were dangerous.

### Lab 4 — Interview rehearsal

- [ ] Draw the pipeline from commit to production from memory.
- [ ] Explain CI vs. Delivery vs. Deployment without notes in 60 seconds.
- [ ] Explain rolling vs. blue-green vs. canary and when you'd pick each.
- [ ] Rewrite the GitHub Actions example from Section 4 as GitLab CI from memory, then check it against Section 5.
- [ ] **Review this again in 1 day, in 1 week, and in 1 month** — re-answer Section 10's questions cold each time before checking them.

---

## 13. Quick cheat sheet | សន្លឹកចងចាំរហ័ស

```text
CI                everything up to and including "package the artifact"
Continuous Delivery  CI + always release-ready, human clicks deploy
Continuous Deployment  CI + Delivery, no human gate — green pipeline ships
Runner            machine that executes pipeline jobs
Artifact          built output passed between jobs (build once, deploy that)
Cache             reused dependencies, biggest lever for pipeline speed
Secret            masked, injected at run time, never committed
Environment       named deploy target, can require approval
Rolling           replace instances gradually
Blue-green        two environments, instant traffic switch
Canary            small % of traffic first, then ramp up

GitHub Actions job gate   needs: <job>            GitLab CI job gate   needs: [<job>]
GitHub Actions manual gate  environment reviewer   GitLab CI manual gate  when: manual
```

### One-minute interview answer | ចម្លើយសម្ភាសន៍ក្នុងមួយនាទី

**English:** "CI/CD is a pipeline of automated gates code passes through before reaching users. Continuous Integration covers build, test, and packaging on every commit. Continuous Delivery adds automatic packaging into a release-ready artifact, with a human approving the final production release. Continuous Deployment removes that last approval — a green pipeline ships automatically. I build once and promote the same artifact through environments, cache dependencies for speed, keep secrets in the platform's secret store, and pick a deployment strategy — rolling, blue-green, or canary — based on how expensive a bad release would be."

**ខ្មែរ:** "CI/CD គឺជា pipeline នៃ automated gate ដែល code ត្រូវឆ្លងកាត់ មុននឹងទៅដល់ user។ Continuous Integration គ្របដណ្តប់ build, test និង package រាល់ commit។ Continuous Delivery បន្ថែមការ package ទុកជា artifact ត្រៀមរួច ដោយមនុស្សអនុម័តការ deploy ចុងក្រោយ។ Continuous Deployment លុបការអនុម័តនោះចោល — pipeline បើជោគជ័យ deploy ដោយស្វ័យប្រវត្តិ។ ខ្ញុំ build តែម្តង ហើយ promote artifact ដដែលឆ្លងកាត់ environment, cache dependency ដើម្បីល្បឿន, រក្សា secret ក្នុង secret store របស់ platform, និងជ្រើសយុទ្ធសាស្ត្រ deploy — rolling, blue-green ឬ canary — អាស្រ័យលើថាតើ release អាក្រក់មានតម្លៃថ្លៃប៉ុណ្ណា។"

---

## References

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [GitLab CI/CD documentation](https://docs.gitlab.com/ee/ci/)
- Humble, J. & Farley, D. — *Continuous Delivery* (Addison-Wesley, 2010)
- [The Twelve-Factor App](https://12factor.net/) — config, dependencies, and build/release/run separation
- [Flutter GitLab CI/CD with Fastlane](resources/flutter-gitlab-ci-fastlane-guide.pdf) — local PDF guide

## Review

- Last reviewed: 2026-09-14
- Confidence: learning
