# 5. Secrets, Idempotency & Reliability

[Course index](README.md)

**Objective:** Protect sensitive values and make automation safe to run repeatedly.

## Tutorial

Vault encrypts data at rest; no_log reduces output exposure; check mode is preview only. Create secrets.yml with ansible-vault create secrets.yml, enter lab password, dummy lab_secret: example. Add vars_files: [secrets.yml] at play level.

```yaml
    - name: Write dummy secret
      no_log: true
      ansible.builtin.copy:
        content: "{{ lab_secret }}"
        dest: /tmp/devops-lab-secret
        mode: '0600'
```

## Verify and troubleshoot

Run ansible-playbook -i inventory.ini site.yml --ask-vault-pass --check, then actual twice. Never commit vault password. Replace command mkdir with file state directory to avoid repeated changed. Remove dummy file with file state absent.

## Practice checklist

- [ ] Encrypt sensitive variables using Ansible Vault.
- [ ] Run a playbook more than once and verify that it does not make unnecessary changes.
- [ ] Understand idempotency and identify non-idempotent tasks.
- [ ] Add basic validation and failure handling.
- [ ] Troubleshoot SSH, privilege escalation, and module errors.
- [ ] Keep secrets and private keys out of source control.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
