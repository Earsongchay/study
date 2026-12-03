# 5. Secrets, Idempotency & Reliability

[Course index](README.md)

**Objective:** Protect sensitive values and make automation safe to run repeatedly.


## Learning session — 25–40 minutes

**Recall (2 min):** What makes a module idempotent?

<details><summary>Check recall</summary>

It compares actual and desired state and changes only when needed.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Encrypt dummy secret with Vault, run check mode then actual twice.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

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


## Independent challenge — transfer the skill

Replace shell mkdir and repeated echo with state-aware directory and content tasks.

<details><summary>Worked solution and expected evidence</summary>

Use file state directory and copy content with mode; run twice and confirm changed=0 when state unchanged; remove dummy secret with file state absent.
</details>

## Common misconception and corrective example

Vault passwords and decrypted runtime data remain sensitive. Do not use diff on secret tasks.

## Retrieval quiz — answer before opening

Does check mode prove success? Does Vault redact runtime output? Why no_log?

<details><summary>Answers with explanations</summary>

No, support varies; no; reduces task output exposure.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with [lesson 4](./04-roles-reusable-automation.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
