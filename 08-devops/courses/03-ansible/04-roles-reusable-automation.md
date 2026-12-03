# 4. Roles & Reusable Automation

[Course index](README.md)

**Objective:** Organize automation into reusable components.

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
