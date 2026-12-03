# 3. Install & Register a Self-Hosted Runner

[Course index](README.md)

**Objective:** Set up your own runner on a Linux server and connect it to GitLab.

## Tutorial

Prepare disposable Ubuntu VM. Install GitLab Runner from official package repository (review repository setup script before running). In GitLab create project runner, set tag lab-shell, obtain authentication token, not legacy registration token.

```bash
sudo apt install gitlab-runner
sudo gitlab-runner register
sudo gitlab-runner status
sudo gitlab-runner verify
sudo journalctl -u gitlab-runner -n 30
```

## Verify and troubleshoot

Enter GitLab URL/token and shell executor. Never commit token. Run job tagged lab-shell with script: [whoami]. Expect gitlab-runner user. Offline: inspect outbound HTTPS, DNS, service. Retire runner in UI and unregister matching local name.

## Practice checklist

- [ ] Prepare a Linux VM or VPS for the runner.
- [ ] Install GitLab Runner.
- [ ] Register the runner using the current GitLab registration workflow.
- [ ] Connect the runner to a test project.
- [ ] Run a simple pipeline job on the self-hosted runner.
- [ ] Verify runner status and inspect service logs.
- [ ] Unregister and re-register a test runner to understand its lifecycle.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
