# 3. Variables, Templates & Handlers

[Course index](README.md)

**Objective:** Make playbooks reusable and configure services from templates.


## Learning session — 25–40 minutes

**Recall (2 min):** Why is the second identical playbook run expected to change nothing?

<details><summary>Check recall</summary>

Desired state has already been reached.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Render index.html from a variable, override title and verify HTTP.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Variables separate data from behavior; Jinja renders templates; handlers run when notified by changed task. Create group_vars/web.yml with site_title: Lab. Create templates/index.html.j2 containing <h1>{{ site_title }}</h1>. Replace copy task.

```yaml
    - name: Render page
      ansible.builtin.template:
        src: templates/index.html.j2
        dest: /var/www/html/index.html
        mode: '0644'
```

## Verify and troubleshoot

Run playbook, change title, rerun and curl. HTML needs no reload. For nginx config task notify Reload nginx after validating config; play-level handlers list name Reload nginx and service name nginx state reloaded. Override with -e site_title=Preview. Facts describe hosts; extra vars have high precedence.

## Practice checklist

- [ ] Define playbook and inventory variables.
- [ ] Use variable precedence in a small example.
- [ ] Create a Jinja2 template.
- [ ] Generate an Nginx configuration from a template.
- [ ] Use handlers to restart a service only when configuration changes.
- [ ] Separate environment-specific values from task logic.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Change a configuration template twice: first alter content, then repeat unchanged. Predict handler behavior.

<details><summary>Worked solution and expected evidence</summary>

A changed template notifies its handler; repeat should not notify. For nginx config validate full configuration before reload; HTML-only changes do not require reload.
</details>

## Common misconception and corrective example

A missing handler usually means task did not change or notification name differs.

## Retrieval quiz — answer before opening

Facts vs vars? When is handler notified? Which has high precedence?

<details><summary>Answers with explanations</summary>

Discovered host data vs supplied data; when notifying task changes; extra vars.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with [lesson 2](./02-playbooks-tasks-modules.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
