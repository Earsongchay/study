# 2. EC2 & Linux on AWS

[Course index](README.md)

**Objective:** Launch, access, and manage virtual servers in AWS.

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
