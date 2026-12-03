# 1. Ansible Fundamentals

[Course index](README.md)

**Objective:** Understand Ansible architecture and how it manages remote machines.

## Tutorial

Ansible control node uses SSH and Python on managed hosts. Install in virtual environment; create inventory.ini with [web] then lab ansible_host=YOUR_IP ansible_user=YOUR_USER. Verify SSH fingerprint.

```bash
python3 -m venv ~/ansible-lab
source ~/ansible-lab/bin/activate
pip install ansible
ansible --version
ansible -i inventory.ini web -m ping
ansible -i inventory.ini web -m command -a 'uptime'
```

## Verify and troubleshoot

Expect pong and uptime. Ansible ping tests module execution not ICMP. UNREACHABLE: check SSH, inventory, user, network. Add second host and target group.

## Practice checklist

- [ ] Install Ansible on a control machine.
- [ ] Explain control nodes, managed nodes, modules, and playbooks.
- [ ] Configure SSH access to a test Linux server.
- [ ] Create an inventory file.
- [ ] Run `ansible all -m ping` against the test inventory.
- [ ] Run basic ad-hoc commands against managed hosts.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
