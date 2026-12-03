# Lesson 3 — Install & Register a Self-Hosted Runner

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Set up your own runner on a Linux server and connect it to GitLab.

## 1. Core concepts

Runner installation sets up the service; registration links the runner to GitLab with a runner authentication token. Current workflows create a runner in GitLab first; avoid legacy registration-token tutorials. Treat tokens as secrets.

## 2. Guided lab

Use GitLab official install instructions for VM OS and architecture. Create a project runner in Settings > CI/CD > Runners, then `sudo gitlab-runner register` with the displayed URL/authentication token, choosing a lab executor. Check `sudo gitlab-runner status`, `sudo gitlab-runner verify` and `sudo journalctl -u gitlab-runner`. Run a tagged echo job. Remove only the lab runner when done.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Prepare a Linux VM or VPS for the runner.
- [ ] Install GitLab Runner.
- [ ] Register the runner using the current GitLab registration workflow.
- [ ] Connect the runner to a test project.
- [ ] Run a simple pipeline job on the self-hosted runner.
- [ ] Verify runner status and inspect service logs.
- [ ] Unregister and re-register a test runner to understand its lifecycle.

**📺 YouTube search:** `gitlab runner install register` · `gitlab runner authentication token`

**🤖 AI prompts:**

- *"Walk me through the current GitLab Runner registration workflow and how it differs from older tutorials."*
- *"My runner shows offline. Give me a step-by-step checklist to diagnose it."*

## 4. Troubleshooting exercise

Runner is offline: check service logs, outbound HTTPS/DNS, clock and token validity. Never paste token into notes.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Where is runner authentication configured?
2. Does verify prove jobs work?
3. Why use dedicated host?

<details>
<summary>Answer guide (open after attempting)</summary>

GitLab runner creation and runner config; no, run a job; isolate execution.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.gitlab.com/ci/
