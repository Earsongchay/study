# 6. Ansible with GitLab CI/CD

[Course index](README.md)

**Objective:** Run configuration management and deployment from an automated pipeline.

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
