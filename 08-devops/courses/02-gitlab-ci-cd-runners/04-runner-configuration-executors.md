# Lesson 4 — Runner Configuration & Executors

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Configure how jobs run and control which jobs a runner accepts.

## 1. Core concepts

config.toml controls local runner parameters such as executor and concurrency; tags and protection are configured on GitLab. Shell jobs run with host tools; Docker executor uses images. Privileged containers and mounted Docker socket can grant host-level access.

## 2. Guided lab

Inspect `/etc/gitlab-runner/config.toml` privately. Create separate lab runners tagged shell-lab and docker-lab; run `uname -a` and `whoami` in tagged jobs; Docker job specifies alpine image. Compare environment and filesystem. Test tag mismatch and restore.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Inspect and explain the important sections of `config.toml`.
- [ ] Configure and test the Shell executor.
- [ ] Configure and test the Docker executor.
- [ ] Configure runner tags and match them in `.gitlab-ci.yml`.
- [ ] Review concurrent job settings.
- [ ] Test what happens when a job requests a tag no runner has.
- [ ] Troubleshoot a runner that is offline or unable to pick up jobs.

**📺 YouTube search:** `gitlab runner config.toml` · `gitlab runner docker executor`

**🤖 AI prompts:**

- *"Review my config.toml and explain each section, including security risks."*
- *"My jobs stay pending even though the runner is online. Help me diagnose it with hints only."*

## 4. Troubleshooting exercise

A Docker job fails before script: inspect image architecture, registry access, executor logs and available disk.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What controls concurrency?
2. Why avoid privileged jobs?
3. Where are runner tags set?

<details>
<summary>Answer guide (open after attempting)</summary>

Runner config and per-runner limits; host compromise risk; GitLab runner settings.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.gitlab.com/ci/
