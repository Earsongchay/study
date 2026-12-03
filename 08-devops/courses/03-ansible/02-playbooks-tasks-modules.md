# Lesson 2 — Playbooks, Tasks & Modules

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Write playbooks that automate common server administration tasks.

## 1. Core concepts

Playbooks describe desired state in YAML; tasks use modules such as apt, copy, user and service. Idempotent modules avoid unnecessary changes. become escalates privileges; prefer modules over shell commands.

## 2. Guided lab

Create a playbook targeting web, `become: true`, tasks using `ansible.builtin.apt` with name nginx and state present, `ansible.builtin.service` with name nginx and state started/enabled true. Run `ansible-playbook -i inventory.ini site.yml --syntax-check`, execute, repeat and compare changed counts.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Create a playbook with multiple tasks.
- [ ] Install and update packages.
- [ ] Create users, groups, directories, and files.
- [ ] Manage services with Ansible modules.
- [ ] Use `become` for privilege escalation.
- [ ] Run playbooks with check mode where supported.
- [ ] Troubleshoot syntax and task failures.

**📺 YouTube search:** `ansible playbook tutorial` · `ansible become check mode`

**🤖 AI prompts:**

- *"Turn these manual setup steps into a playbook, but let me write it first and review mine."*
- *"Here is my failed playbook output. Help me understand the error with hints only."*

## 4. Troubleshooting exercise

A package task fails permission denied: review become, sudo access and task output; do not run everything as root unnecessarily.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What is a play vs task?
2. Why apt module over apt command?
3. What is become?

<details>
<summary>Answer guide (open after attempting)</summary>

Host-level plan vs action; idempotence; privilege escalation.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.ansible.com/
