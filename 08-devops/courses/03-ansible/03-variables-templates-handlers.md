# Lesson 3 — Variables, Templates & Handlers

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Make playbooks reusable and configure services from templates.

## 1. Core concepts

Variables separate data from behavior; facts describe hosts. Jinja templates render configuration. Handlers execute on notification when a task changes, normally at end of play. Variable precedence matters.

## 2. Guided lab

Create `group_vars/web.yml` with `server_name: lab.example.test`; render a small HTML file with `ansible.builtin.template` and `{{ server_name }}`. Add a validated nginx configuration template and notify a reload handler. Run twice; change a variable and observe handler.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Define playbook and inventory variables.
- [ ] Use variable precedence in a small example.
- [ ] Create a Jinja2 template.
- [ ] Generate an Nginx configuration from a template.
- [ ] Use handlers to restart a service only when configuration changes.
- [ ] Separate environment-specific values from task logic.

**📺 YouTube search:** `ansible jinja2 templates` · `ansible handlers variables`

**🤖 AI prompts:**

- *"Explain Ansible variable precedence with a small example I can test myself."*
- *"Review my Nginx Jinja2 template and handler setup."*

## 4. Troubleshooting exercise

Handler does not run: check task changed status, exact notification name, and whether play failed before handler execution.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. When does notify fire?
2. What is a fact?
3. Why avoid hardcoded hostnames?

<details>
<summary>Answer guide (open after attempting)</summary>

On changed task; discovered host data; reusable environment configuration.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.ansible.com/
