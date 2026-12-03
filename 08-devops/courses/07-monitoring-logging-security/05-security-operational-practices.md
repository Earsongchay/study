# Lesson 5 — Security & Operational Practices

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Apply practical security controls to servers and workloads.

## 1. Core concepts

Defense in depth combines access control, patching, network restrictions, secrets management, secure images and backups. Least privilege is scoped to required tasks; scans inform risk but are not proof of safety.

## 2. Guided lab

Review lab `ss -lntp`, firewall, SSH settings and users. Scan a sample image with an approved tool such as Trivy following official install instructions; classify findings by severity/exploitability and update base image. Back up a dummy config and restore to a different path. Record controls and exceptions.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Review SSH hardening and account access.
- [ ] Review firewall rules and exposed ports.
- [ ] Apply least-privilege access where practical.
- [ ] Review secret handling in CI/CD and deployment configuration.
- [ ] Check for outdated packages and known vulnerabilities using appropriate tools.
- [ ] Review container image sources and avoid unnecessary privileges.
- [ ] Document backup requirements and recovery steps.

**📺 YouTube search:** `linux server security checklist` · `container image vulnerability scanning trivy`

**🤖 AI prompts:**

- *"Review my server setup against a basic security checklist."*
- *"Explain how to scan container images for vulnerabilities and what to do with the results."*

## 4. Troubleshooting exercise

A scan reports critical CVE: verify affected package, exploitability, fixed versions and update/test plan; do not blindly ignore or claim remediation.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Why non-root containers?
2. Why restore test?
3. Does masking guarantee secrets safe?

<details>
<summary>Answer guide (open after attempting)</summary>

Reduce impact; prove backups usable; no.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://prometheus.io/docs/
