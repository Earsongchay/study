# 2. Playbooks, Tasks & Modules

[Course index](README.md)

**Objective:** Write playbooks that automate common server administration tasks.


## Learning session — 25–40 minutes

**Recall (2 min):** What does a successful ad-hoc command prove?

<details><summary>Check recall</summary>

The controller can execute a module on the selected managed host.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Run the web playbook twice and compare changed counts.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Playbooks declare desired state; modules compare actual and desired. Create site.yml next to inventory.ini.

```yaml
- hosts: web
  become: true
  tasks:
    - ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true
        cache_valid_time: 3600
    - ansible.builtin.copy:
        content: "Ansible lab\n"
        dest: /var/www/html/index.html
        mode: '0644'
    - ansible.builtin.service:
        name: nginx
        state: started
        enabled: true
```

## Verify and troubleshoot

Run ansible-playbook -i inventory.ini site.yml --syntax-check then actual run (-K if sudo password needed). Repeat, expect changed=0 if cache valid. curl target. Add file module state directory and user module for service account.

## Practice checklist

- [ ] Create a playbook with multiple tasks.
- [ ] Install and update packages.
- [ ] Create users, groups, directories, and files.
- [ ] Manage services with Ansible modules.
- [ ] Use `become` for privilege escalation.
- [ ] Run playbooks with check mode where supported.
- [ ] Troubleshoot syntax and task failures.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Add a service user and create /srv/app owned by it; repeat.

<details><summary>Worked solution and expected evidence</summary>

Use ansible.builtin.user name appsvc system true create_home false, then ansible.builtin.file path /srv/app state directory owner appsvc mode '0755'. Second run should show no new changes from these tasks.
</details>

## Common misconception and corrective example

If permission denied, inspect become and sudo rights; do not make every path world-writable.

## Retrieval quiz — answer before opening

Why state: present? What does become do? Why not shell for every task?

<details><summary>Answers with explanations</summary>

Ensure package exists; elevate privilege; modules can track desired state.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with [lesson 1](./01-ansible-fundamentals.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
