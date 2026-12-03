# Lesson 1 — Portfolio Project 1 — Automated VPS Deployment

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Demonstrate automated application delivery to a Linux VPS.

## 1. Core concepts

Portfolio project should demonstrate end-to-end delivery: source, build, immutable artifact, automated host setup, deployment and rollback. Security and documentation count as much as successful demo.

## 2. Guided lab

Create small web/API app with health route and tests. Use Dockerfile, GitLab pipeline and isolated self-hosted runner; Ansible role configures sandbox VPS, Nginx proxies app; configure TLS for owned domain if available. Publish sanitized logs, architecture and rollback procedure.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Create or select a sample application.
- [ ] Containerize it with Docker.
- [ ] Configure a self-hosted GitLab Runner.
- [ ] Build and publish the image through GitLab CI/CD.
- [ ] Use Ansible to configure the VPS.
- [ ] Deploy the application behind Nginx.
- [ ] Configure domain and HTTPS if available.
- [ ] Document the architecture, pipeline, and recovery process.

**📺 YouTube search:** `devops project gitlab ansible docker` · `devops portfolio projects`

**🤖 AI prompts:**

- *"Review my project architecture and suggest what would impress a hiring manager."*
- *"Ask me questions about this project as if you were interviewing me."*

## 4. Troubleshooting exercise

Force a failed health check during deployment; rollback and document evidence. Never use actual customer data.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. How does code reach server?
2. How is secret handled?
3. How do you roll back?

<details>
<summary>Answer guide (open after attempting)</summary>

Explain pipeline/registry/deploy chain; protected scoped secrets; previous verified image/config.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.github.com/en
