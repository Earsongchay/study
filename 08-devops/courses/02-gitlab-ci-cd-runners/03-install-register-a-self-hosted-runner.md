# 3. Install & Register a Self-Hosted Runner

[Course index](README.md)

**Objective:** Set up your own runner on a Linux server and connect it to GitLab.


## Learning session — 25–40 minutes

**Recall (2 min):** What does SSH host verification protect against?

<details><summary>Check recall</summary>

Connecting to an impersonated server.
</details>

**Learn and predict (8–12 min):** Read the worked tutorial below in small sections. Before each command, say what it will change or return; execute and compare.

**Guided practice (10 min):** Install on dedicated VM, register with authentication token and run tagged whoami job.

**Independent practice (10 min):** Close the tutorial and try the challenge after it. Use the answer only after attempting.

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


## Independent challenge — transfer the skill

Diagnose an offline runner without re-registering first.

<details><summary>Worked solution and expected evidence</summary>

Check systemctl status, journalctl, outbound HTTPS/DNS, token validity and GitLab runner state; run verify then a real job.
</details>

## Common misconception and corrective example

Never paste token in notes; rotate exposed tokens and remove retired runners.

## Retrieval quiz — answer before opening

Registration token vs authentication token? Why dedicated VM? Does verify prove a job succeeds?

<details><summary>Answers with explanations</summary>

Legacy creation workflow vs runner credential; isolation; no.
</details>

## Spaced practice

- [ ] Today: redo the independent challenge without copying.
- [ ] Tomorrow: answer recall and quiz from memory; retry any missed command.
- [ ] In 3 days: reproduce the lab with a different name or input; explain what changed.
- [ ] In 7 days: combine this skill with [lesson 2](./02-gitlab-runner-architecture.md) in one short task.
- [ ] In 14 days: retest missed questions; aim for at least 80% and successful independent execution.

Record date, score, mistake, corrected explanation and next review date in [progress log](./PROGRESS.md).
