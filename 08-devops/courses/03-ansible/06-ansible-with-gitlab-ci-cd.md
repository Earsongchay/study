# Lesson 6 — Ansible with GitLab CI/CD

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Run configuration management and deployment from an automated pipeline.

## 1. Core concepts

CI can lint, syntax-check and run Ansible against a controlled inventory. Production changes need protected refs, approvals and constrained credentials; verification follows deployment. SSH host key validation matters.

## 2. Guided lab

Create test pipeline stages validate and deploy. Run ansible-lint and `ansible-playbook --syntax-check` in a versioned environment. Configure lab deployment as manual with protected variables, known_hosts and a restricted deploy account. Execute against sandbox inventory and curl endpoint.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Store an Ansible project in GitLab.
- [ ] Prepare CI/CD variables for a safe test environment.
- [ ] Run syntax checks in a pipeline.
- [ ] Trigger a playbook from a deployment job.
- [ ] Deploy a Dockerized application using Ansible.
- [ ] Review logs and protect deployment credentials.

**📺 YouTube search:** `ansible gitlab ci pipeline` · `ansible lint ci`

**🤖 AI prompts:**

- *"Help me design a GitLab pipeline that lints, checks and runs my playbook safely. Hints first."*
- *"Review how I store SSH keys and Vault passwords in CI/CD variables."*

## 4. Troubleshooting exercise

CI cannot connect while laptop can: check runner network, known_hosts, inventory path and scoped variables; do not disable host key checking.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Why manual deploy?
2. Why known_hosts?
3. Why pin dependencies?

<details>
<summary>Answer guide (open after attempting)</summary>

Approval; verify remote identity; reproducibility.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.ansible.com/
