# 2. EC2 & Linux on AWS

[Course index](README.md)

**Objective:** Launch, access, and manage virtual servers in AWS.


## Learning session — 25–40 minutes

**Recall (2 min):** Which Linux checks show that a web service is working?

<details><summary>Check recall</summary>

systemctl status plus curl to actual endpoint.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Launch budgeted sandbox VM, restrict SSH, install nginx and verify locally.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

EC2 is virtual compute, AMI initial image, EBS persistent disk, SG stateful firewall. In sandbox console Launch instance: Ubuntu LTS architecture-compatible AMI, low-cost type after pricing check, encrypted gp3 disk, key pair, SSH only from your IP. Public subnet needs IGW route and public address.

```bash
chmod 400 lab.pem
ssh -i lab.pem ubuntu@PUBLIC_IP
sudo apt update
sudo apt install -y nginx
systemctl status nginx
curl -I http://localhost
```

## Verify and troubleshoot

Expect HTTP 200. Verify host fingerprint. Inspect EBS and metrics. SSH timeout: instance state, IP, route, SG, NACL, listener. Terminate instance, verify volumes and unused IPs removed; stopping alone may leave costs.

## Practice checklist

- [ ] Launch an EC2 instance using a suitable low-cost option.
- [ ] Select and understand an Amazon Machine Image.
- [ ] Connect to the instance securely.
- [ ] Configure security group rules.
- [ ] Install and run a web server on EC2.
- [ ] Review instance status checks and system logs.
- [ ] Stop or terminate lab resources when finished.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

SSH works but external HTTP times out. Identify what to check before changing permissions.

<details><summary>Worked solution and expected evidence</summary>

curl localhost; inspect listener, route/public address, SG port 80 restricted to authorized client, NACL and UFW; remove temporary rule when done.
</details>

## Common misconception and corrective example

Stopping compute may leave disks and IPs billable. Terminate dedicated resources and verify inventory.

## Retrieval quiz — answer before opening

AMI vs instance? Does stop remove EBS? Why instance role?

<details><summary>Answers with explanations</summary>

Image vs VM; no; temporary AWS access without static keys.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with [lesson 1](./01-aws-account-iam-security.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
