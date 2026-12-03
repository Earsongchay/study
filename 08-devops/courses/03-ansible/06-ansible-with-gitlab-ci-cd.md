# 6. Ansible with GitLab CI/CD

[Course index](README.md)

**Objective:** Run configuration management and deployment from an automated pipeline.


## Learning session — 25–40 minutes

**Recall (2 min):** Why use a protected CI variable?

<details><summary>Check recall</summary>

Restrict exposure to appropriately protected refs.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Run validation, configure sandbox SSH variables and run manual deployment.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

CI validates then deploys to controlled inventory. Dedicated runner must reach host. Set protected file variables SSH_PRIVATE_KEY and SSH_KNOWN_HOSTS using verified host key, restricted account.

```yaml
stages: [validate, deploy]
validate:
  image: python:3.12-slim
  stage: validate
  script:
    - pip install ansible ansible-lint
    - ansible-playbook -i inventory.ini site.yml --syntax-check
    - ansible-lint site.yml
deploy:
  image: python:3.12-slim
  stage: deploy
  script:
    - apt-get update && apt-get install -y openssh-client
    - pip install ansible
    - install -d -m 700 ~/.ssh
    - install -m 600 "$SSH_PRIVATE_KEY" ~/.ssh/id_ed25519
    - install -m 600 "$SSH_KNOWN_HOSTS" ~/.ssh/known_hosts
    - ansible-playbook -i inventory.ini site.yml
  rules:
    - if: '$CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH'
      when: manual
```

## Verify and troubleshoot

Protect default branch and pin tested dependencies. Push title change, run validate, manually deploy and curl. If SSH fails check key, user, host fingerprint and runner network; never disable verification.

## Practice checklist

- [ ] Store an Ansible project in GitLab.
- [ ] Prepare CI/CD variables for a safe test environment.
- [ ] Run syntax checks in a pipeline.
- [ ] Trigger a playbook from a deployment job.
- [ ] Deploy a Dockerized application using Ansible.
- [ ] Review logs and protect deployment credentials.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

A pipeline validates but deployment fails with host key verification; diagnose without turning it off.

<details><summary>Worked solution and expected evidence</summary>

Compare verified known_hosts file, hostname/IP and runner path; confirm file variable installed with correct permissions. Update only after independent fingerprint verification.
</details>

## Common misconception and corrective example

Laptop SSH success does not establish runner connectivity; test from the actual isolated runner.

## Retrieval quiz — answer before opening

Why manual deploy? Why pin dependencies? What is CI runner reachability?

<details><summary>Answers with explanations</summary>

Controlled approval; reproducibility; runner can connect to target over network.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with [lesson 5](./05-secrets-idempotency-reliability.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
