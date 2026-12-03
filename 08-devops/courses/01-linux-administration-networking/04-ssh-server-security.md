# Lesson 4 — SSH & Server Security

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Secure remote server access and apply basic host security.

## 1. SSH architecture
Client initiates encrypted connection to server port 22 by default. Host key authenticates server; user key authenticates client. Verify server fingerprint through trusted console; never accept an unexpected changed key blindly.
On Ubuntu VM:
```bash
sudo apt install -y openssh-server ufw
sudo systemctl enable --now ssh
ip -br addr
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```
On Mac/client:
```bash
ssh-keygen -t ed25519 -f ~/.ssh/devops_lab
ssh -i ~/.ssh/devops_lab USER@VM_IP
```
Replace USER and VM_IP. First connection may require password and fingerprint verification. Install public key with ssh-copy-id if installed, or:
```bash
cat ~/.ssh/devops_lab.pub | ssh USER@VM_IP 'umask 077; mkdir -p ~/.ssh; cat >> ~/.ssh/authorized_keys'
ssh -o IdentitiesOnly=yes -i ~/.ssh/devops_lab USER@VM_IP
```
Never copy private key to server. Use passphrase and ssh-agent if needed.

## 2. Client configuration
Add to ~/.ssh/config on client (replace placeholders):
```text
Host devops-lab
    HostName VM_IP
    User USER
    IdentityFile ~/.ssh/devops_lab
    IdentitiesOnly yes
```
chmod 600 ~/.ssh/config; ssh devops-lab. ssh -v devops-lab diagnoses negotiation and authentication.

## 3. Harden safely
Keep VM console and two SSH sessions. Verify key-only login and sudo before disabling passwords. On VM create /etc/ssh/sshd_config.d/00-devops-lab.conf using sudoedit:
```text
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
```
```bash
sudo sshd -t
sudo sshd -T | grep -E 'permitrootlogin|passwordauthentication|kbdinteractiveauthentication'
sudo systemctl reload ssh
```
Open a fresh session before closing existing one. If effective values differ, inspect other configuration and Match blocks. Restore from console if locked out.

## 4. Firewall
UFW is a host firewall; provider security groups are additional layers. On VM allow actual client IP and SSH port before enabling:
```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow from CLIENT_IP to any port 22 proto tcp
sudo ufw status numbered
sudo ufw enable
sudo ufw status verbose
sudo ss -lntp
```
Replace CLIENT_IP; ensure console access. Allow HTTP only when needed. Do not expose admin services to the internet.

## Exercise and solution
Diagnose SSH timeout vs permission denied. Timeout suggests network path/firewall/listener; permission denied means server reached but auth failed.
<details><summary>Diagnostic commands</summary>

Client: ssh -vv devops-lab. VM console: sudo ss -lntp, sudo ufw status numbered, sudo journalctl -u ssh -n 50. Check ~/.ssh/authorized_keys ownership and mode 600, ~/.ssh mode 700. Restore known-good firewall/config through console and test fresh login.
</details>

## Review quiz

1. What is shared with a server, public or private key?
2. What does ss -lntp show?
3. Why keep a second session?

<details>
<summary>Answer guide (open after attempting)</summary>

Public key; listening TCP sockets and processes when permitted; prevent lockout.

</details>

## Completion checklist

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/
