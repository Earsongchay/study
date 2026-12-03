# 2. Playbooks, Tasks & Modules

[Course index](README.md)

**Objective:** Write playbooks that automate common server administration tasks.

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
