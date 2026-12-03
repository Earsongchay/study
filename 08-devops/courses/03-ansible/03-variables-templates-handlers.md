# 3. Variables, Templates & Handlers

[Course index](README.md)

**Objective:** Make playbooks reusable and configure services from templates.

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
