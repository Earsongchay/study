# 1. Ansible Fundamentals

[Course index](README.md)

**Objective:** Understand Ansible architecture and how it manages remote machines.


## Learning session — 25–40 minutes

**Recall (2 min):** Why verify SSH host fingerprints?

<details><summary>Check recall</summary>

To authenticate the managed host.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Connect with SSH, then run Ansible ping and uptime.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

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


## Independent challenge — transfer the skill

Target only the web group and obtain distribution facts without a playbook.

<details><summary>Worked solution and expected evidence</summary>

ansible -i inventory.ini web -m setup -a 'filter=ansible_distribution*'; expect one result per matching host.
</details>

## Common misconception and corrective example

UNREACHABLE is usually connection or authentication; test SSH independently before editing playbooks.

## Retrieval quiz — answer before opening

What is a control node? Is ping ICMP? What is inventory?

<details><summary>Answers with explanations</summary>

Machine running Ansible; no, module execution; hosts and group definitions.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with the next lesson.
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
