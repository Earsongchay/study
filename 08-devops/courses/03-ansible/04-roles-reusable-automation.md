# Lesson 4 — Roles & Reusable Automation

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Organize automation into reusable components.

## 1. Core concepts

Roles organize defaults, tasks, handlers, files, templates and vars. Defaults are intentionally easy to override. Collections package related modules and plugins. Keep environment-specific data outside roles.

## 2. Guided lab

Run `ansible-galaxy role init roles/webserver`; move install tasks into tasks/main.yml and handler into handlers/main.yml; add defaults and template. Include role in site.yml. Rebuild another disposable host with same role and different variable.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Create an Ansible role.
- [ ] Organize tasks, handlers, templates, files, and defaults.
- [ ] Create separate roles for common server components.
- [ ] Apply multiple roles from one playbook.
- [ ] Reuse roles across two test servers.

**📺 YouTube search:** `ansible roles explained` · `ansible galaxy role structure`

**🤖 AI prompts:**

- *"Give me a role structure for Nginx + Docker + UFW and explain each folder."*
- *"Review how I split my playbook into roles. What would you change?"*

## 4. Troubleshooting exercise

Role works on one host only: inspect host-specific paths, variables and distribution assumptions; check role search path.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What belongs in defaults?
2. Why roles?
3. What is a collection?

<details>
<summary>Answer guide (open after attempting)</summary>

Overrideable inputs; reusable organization; distribution of modules/plugins/roles.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.ansible.com/
