# Lesson 2 — Users, Groups & Permissions

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Manage server accounts and control access to files and directories.

## 1. Core concepts

A UID identifies a user; GIDs identify groups. Permissions are owner/group/other; r=4,w=2,x=1. Directory x means traversal; directory w affects creation/deletion. sudo grants selected elevated actions; use visudo for policy edits. setgid on a directory inherits its group.

## 2. Guided lab

On a disposable Ubuntu VM: `sudo groupadd labteam`; `sudo useradd -m -s /bin/bash labuser`; `sudo usermod -aG labteam labuser`; `sudo install -d -o root -g labteam -m 2770 /srv/labteam`; `sudo -u labuser touch /srv/labteam/test`; `ls -ld /srv/labteam`; `id labuser`. Compare chmod 640 and 644 on a lab file; inspect ownership with `stat`.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Create, modify, and delete Linux users.
- [ ] Create groups and add users to groups.
- [ ] Inspect file ownership and permissions.
- [ ] Change permissions using `chmod`.
- [ ] Change ownership using `chown`.
- [ ] Configure and test `sudo` access.
- [ ] Create a shared directory with group-based permissions.

**📺 YouTube search:** `linux users and groups tutorial` · `chmod chown explained`

**🤖 AI prompts:**

- *"Explain rwx and numeric permissions (755, 644) with a real server example, then test me."*
- *"Give me a scenario where two teams need a shared folder, and let me design the permissions. Hints only."*

## 4. Troubleshooting exercise

A group member cannot write to a shared folder. Check id, directory traversal, group ownership and whether a new login is needed. Never fix it with chmod 777.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What does 750 mean?
2. Why use -aG?
3. What does directory setgid do?

<details>
<summary>Answer guide (open after attempting)</summary>

Owner rwx, group r-x, others none; append without dropping groups; new files inherit the directory group.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/
