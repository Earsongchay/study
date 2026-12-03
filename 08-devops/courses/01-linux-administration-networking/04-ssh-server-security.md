# Lesson 4 — SSH & Server Security

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Secure remote server access and apply basic host security.


## Learning session — 25–40 minutes

**Recall (2 min):** Why should a private key not be copied to the server?

<details><summary>Check recall</summary>

It proves client identity and must remain under client control.
</details>

**Learn and predict (8–12 min):** Read the worked tutorial below in small sections. Before each command, say what it will change or return; execute and compare.

**Guided practice (10 min):** Verify server host fingerprint in console; establish key login before changing settings.

**Independent practice (10 min):** Close the tutorial and try the challenge after it. Use the answer only after attempting.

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


## Independent challenge — transfer the skill

With console recovery available, explain and test the safe sequence for restricting SSH access without lockout.

<details><summary>Worked solution and expected evidence</summary>

Keep existing session, verify fresh key login and sudo, allow actual SSH source/port, sshd -t, reload, test new session, then close old session.
</details>

## Common misconception and corrective example

If a key fails, check client identity selection, server authorized_keys ownership/modes and journal; do not disable host verification.

## Retrieval quiz — answer before opening

Host key vs user key? Timeout vs permission denied? Why check sshd -T?

<details><summary>Answers with explanations</summary>

Server identity vs client identity; network reachability vs authentication; effective config may differ from edited file.
</details>

## Spaced practice

- [ ] Today: redo the independent challenge without copying.
- [ ] Tomorrow: answer recall and quiz from memory; retry any missed command.
- [ ] In 3 days: reproduce the lab with a different name or input; explain what changed.
- [ ] In 7 days: combine this skill with [lesson 3](./03-processes-services-logs.md) in one short task.
- [ ] In 14 days: retest missed questions; aim for at least 80% and successful independent execution.

Record date, score, mistake, corrected explanation and next review date in [progress log](./PROGRESS.md).
