# Lesson 1 — CI/CD Fundamentals

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand how code moves from a repository through testing, building, and deployment.

## 1. Core concepts

CI tests integrated changes; delivery keeps deployable artifacts ready; continuous deployment releases automatically. A GitLab pipeline is a DAG of jobs organized by stages; rules choose jobs and needs can bypass stage ordering.

## 2. Guided lab

In a test project create `.gitlab-ci.yml` with `stages: [test, build]`, a test job using `image: alpine:3` and `script: [echo test]`, and build job in build stage with `script: [echo build]`. Commit, observe pipeline and change test script to `exit 1`; repair. Add rules for the default branch and inspect CI Lint.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Explain continuous integration and continuous delivery/deployment.
- [ ] Identify pipelines, stages, jobs, scripts, and artifacts in `.gitlab-ci.yml`.
- [ ] Create a basic pipeline that runs when code is pushed.
- [ ] Add separate test, build, and deploy stages.
- [ ] Use job dependencies and execution rules.
- [ ] Read pipeline logs and identify why a job failed.

**📺 YouTube search:** `gitlab ci cd tutorial for beginners` · `gitlab ci rules needs`

**🤖 AI prompts:**

- *"Explain each line of my .gitlab-ci.yml and what would break if I removed it."*
- *"Give me a failing pipeline log and ask me to find the cause."*

## 4. Troubleshooting exercise

Pipeline does not appear after push: inspect YAML validation, workflow rules and branch selection.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Stage vs job?
2. Delivery vs deployment?
3. What does needs do?

<details>
<summary>Answer guide (open after attempting)</summary>

Group/order vs executable task; release-ready vs automatic production release; defines explicit dependencies.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.gitlab.com/ci/
