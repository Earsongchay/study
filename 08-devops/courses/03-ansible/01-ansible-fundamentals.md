# Lesson 1 — Ansible Fundamentals

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand Ansible architecture and how it manages remote machines.

## 1. Core concepts

Ansible is agentless for typical Linux targets: control node connects over SSH and uses modules on managed nodes. Inventory groups hosts and defines connection variables. Ansible ping tests module execution, not ICMP.

## 2. Guided lab

Install ansible in a virtual environment or pipx; create `inventory.ini` with `[web]` and `lab ansible_host=HOST ansible_user=USER`. Run `ansible -i inventory.ini web -m ping` and `ansible -i inventory.ini web -m ansible.builtin.command -a 'uptime'`. Verify host keys first.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Install Ansible on a control machine.
- [ ] Explain control nodes, managed nodes, modules, and playbooks.
- [ ] Configure SSH access to a test Linux server.
- [ ] Create an inventory file.
- [ ] Run `ansible all -m ping` against the test inventory.
- [ ] Run basic ad-hoc commands against managed hosts.

**📺 YouTube search:** `ansible 101` · `ansible inventory ad hoc commands`

**🤖 AI prompts:**

- *"Explain control node, managed node, inventory, module and playbook using one simple example."*
- *"Give me 5 ad-hoc command tasks to practice and check my commands."*

## 4. Troubleshooting exercise

UNREACHABLE: test SSH manually, check inventory host/user, key and routing; if SSH works inspect Python availability.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What is an inventory?
2. Is Ansible ping ICMP?
3. Where does control run?

<details>
<summary>Answer guide (open after attempting)</summary>

Host/group definitions; no; control machine.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.ansible.com/
