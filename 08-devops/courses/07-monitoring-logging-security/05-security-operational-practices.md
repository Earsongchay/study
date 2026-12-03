# 5. Security & Operational Practices

[Course index](README.md)

**Objective:** Apply practical security controls to servers and workloads.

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
