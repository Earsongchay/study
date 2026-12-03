# Lesson 5 — Secrets, Idempotency & Reliability

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Protect sensitive values and make automation safe to run repeatedly.

## 1. Core concepts

Idempotency means repeated application converges without unwanted changes. Ansible Vault encrypts data at rest, not every runtime output. check mode previews supported modules; diff can expose secrets. Use no_log on sensitive tasks and restrict permissions.

## 2. Guided lab

Create a dummy vault file with `ansible-vault create group_vars/web/vault.yml` (create directory first and move conflicting group_vars file if necessary). Use a harmless value in a no_log task. Run `ansible-playbook --check` and two actual runs; compare results. Never commit vault password.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Encrypt sensitive variables using Ansible Vault.
- [ ] Run a playbook more than once and verify that it does not make unnecessary changes.
- [ ] Understand idempotency and identify non-idempotent tasks.
- [ ] Add basic validation and failure handling.
- [ ] Troubleshoot SSH, privilege escalation, and module errors.
- [ ] Keep secrets and private keys out of source control.

**📺 YouTube search:** `ansible vault tutorial` · `ansible idempotency`

**🤖 AI prompts:**

- *"Is this task idempotent? Explain why or why not, and how to fix it."*
- *"Explain how to use Ansible Vault in a team without sharing the password insecurely."*

## 4. Troubleshooting exercise

A command task always reports changed: replace with a state-aware module or define accurate changed_when and guards. Check secret output redaction.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Does check mode guarantee success?
2. Does Vault protect runtime logs?
3. What does idempotent mean?

<details>
<summary>Answer guide (open after attempting)</summary>

No; no; repeat without unwanted state changes.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.ansible.com/
