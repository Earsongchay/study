# 5. Security & Operational Practices

[Course index](README.md)

**Objective:** Apply practical security controls to servers and workloads.


## Learning session — 25–40 minutes

**Recall (2 min):** What does least privilege mean for a CI runner?

<details><summary>Check recall</summary>

Access only required for its jobs, isolated from unrelated secrets and hosts.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Inspect listening ports, scan lab image and test backup extraction.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Defense in depth: least privilege, patching, network controls, secrets, image scanning and tested backups. Inspect lab host, scan image with approved Trivy installation.

```bash
sudo ss -lntp
sudo ufw status verbose
getent group sudo
apt list --upgradable
trivy image nginx:alpine
mkdir -p ~/devops-lab/backup
sudo tar -czf ~/devops-lab/backup/nginx.tgz -C /etc nginx
sudo chmod 600 ~/devops-lab/backup/nginx.tgz
sudo mkdir -p /tmp/devops-restore
sudo tar -xzf ~/devops-lab/backup/nginx.tgz -C /tmp/devops-restore
sudo diff -r /etc/nginx /tmp/devops-restore/nginx
```

## Verify and troubleshoot

Review CVE package, fixed version, exploitability; update/rescan. Protect backup, restore separately. Docker socket access effectively host control; remove unnecessary mounts. Record patch/backup cadence.

## Practice checklist

- [ ] Review SSH hardening and account access.
- [ ] Review firewall rules and exposed ports.
- [ ] Apply least-privilege access where practical.
- [ ] Review secret handling in CI/CD and deployment configuration.
- [ ] Check for outdated packages and known vulnerabilities using appropriate tools.
- [ ] Review container image sources and avoid unnecessary privileges.
- [ ] Document backup requirements and recovery steps.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Restore lab nginx archive into separate directory and verify content without replacing live configuration.

<details><summary>Worked solution and expected evidence</summary>

Create private restore dir, extract trusted archive using tar -xzf ... -C restore, compare with diff -r; protect archive permissions and clean up.
</details>

## Common misconception and corrective example

A vulnerability finding needs package/version and exploitability review; don't blindly ignore or claim it is fixed.

## Retrieval quiz — answer before opening

Why non-root containers? Why restore-test backups? Does scanner prove security?

<details><summary>Answers with explanations</summary>

Reduce compromise impact; demonstrate usability; no, scans cover known findings.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 4](./04-logging-troubleshooting.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
