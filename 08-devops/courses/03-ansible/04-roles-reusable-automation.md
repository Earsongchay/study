# 4. Roles & Reusable Automation

[Course index](README.md)

**Objective:** Organize automation into reusable components.


## Learning session — 25–40 minutes

**Recall (2 min):** Which parts of a playbook depend on environment?

<details><summary>Check recall</summary>

Inventory, host addresses, credentials and configurable values.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Refactor the previous web tasks into role webserver and verify output.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Roles package tasks, defaults, templates, handlers. Run mkdir -p roles; ansible-galaxy role init roles/webserver. Move tasks list into roles/webserver/tasks/main.yml, templates into templates/, defaults into defaults/main.yml.

```yaml
- hosts: web
  become: true
  roles:
    - webserver
```

## Verify and troubleshoot

Run syntax-check and playbook. Create inventories/dev/hosts.ini and group_vars/web.yml for environment data; run with -i inventories/dev/hosts.ini. Add common role creating /srv/app and list before webserver. Re-run to verify idempotency.

## Practice checklist

- [ ] Create an Ansible role.
- [ ] Organize tasks, handlers, templates, files, and defaults.
- [ ] Create separate roles for common server components.
- [ ] Apply multiple roles from one playbook.
- [ ] Reuse roles across two test servers.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Add role common with /srv/app and make webserver title differ between two lab inventories.

<details><summary>Worked solution and expected evidence</summary>

Place file task in roles/common/tasks/main.yml; list common before webserver; use inventory-specific group_vars/web.yml with site_title; verify each host page.
</details>

## Common misconception and corrective example

If role not found, check roles path and directory layout, not SSH.

## Retrieval quiz — answer before opening

What goes in role defaults? Why roles? What is a collection?

<details><summary>Answers with explanations</summary>

Overrideable values; reuse; packaged related plugins/modules/roles.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with [lesson 3](./03-variables-templates-handlers.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
