# Lesson 4 — SSH & Server Security

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Secure remote server access and apply basic host security.

## 1. Core concepts

SSH proves server identity through host keys and authenticates clients via keys or passwords. Private keys stay with the client. Firewall rules filter network traffic; cloud security groups are separate. Keep console access and a second session during changes.

## 2. Guided lab

Generate a lab key with `ssh-keygen -t ed25519 -f ~/.ssh/devops_lab`; copy the public key using `ssh-copy-id -i ~/.ssh/devops_lab.pub USER@HOST` where available. Verify a fresh key login. On the VM, inspect `sudo sshd -T`, `sudo ss -lntp`, and `sudo ufw status`. Allow your actual SSH port/source before enabling UFW; validate changes with `sudo sshd -t`, reload ssh, verify a second connection before closing the first.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Generate an SSH key pair.
- [ ] Configure SSH key-based authentication.
- [ ] Connect to a VPS using SSH.
- [ ] Review SSH server settings and apply basic hardening in a lab.
- [ ] Configure UFW firewall rules.
- [ ] Inspect listening ports using `ss`.
- [ ] Test access after changing firewall rules; keep a recovery route so you do not lock yourself out.
- [ ] Review user access and remove accounts or keys that are no longer needed.

**📺 YouTube search:** `ssh key authentication setup ubuntu` · `ufw firewall tutorial`

**🤖 AI prompts:**

- *"Review my sshd_config and tell me which hardening settings matter most and why."*
- *"Walk me through a safe order for changing SSH and firewall settings so I don't lock myself out."*

## 4. Troubleshooting exercise

SSH fails after a firewall update. Use VM console, verify listening socket, firewall and cloud security group; restore the known-good rule. Do not disable passwords until keys and recovery are tested.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What is shared with a server, public or private key?
2. What does ss -lntp show?
3. Why keep a second session?

<details>
<summary>Answer guide (open after attempting)</summary>

Public key; listening TCP sockets and processes when permitted; prevent lockout.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/
