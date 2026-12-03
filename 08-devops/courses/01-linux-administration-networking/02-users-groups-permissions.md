# Lesson 2 — Users, Groups & Permissions

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Manage server accounts and control access to files and directories.


## Learning session — 25–40 minutes

**Recall (2 min):** What is the difference between a file and a directory?

<details><summary>Check recall</summary>

A directory contains entries and requires traversal permission to access them.
</details>

**Learn and predict (8–12 min):** Read the worked tutorial below in small sections. Before each command, say what it will change or return; execute and compare.

**Guided practice (10 min):** Create a lab file, set 640, inspect ls -l, then add group write with chmod g+w.

**Independent practice (10 min):** Close the tutorial and try the challenge after it. Use the answer only after attempting.

## 1. Identity and ownership
Every process runs as a UID and groups. /etc/passwd contains account metadata; /etc/shadow contains restricted password hashes; /etc/group contains group definitions. Use account tools rather than editing these files.
```bash
whoami
id
getent passwd "$(whoami)"
getent group sudo
```
Root UID 0 bypasses many discretionary permissions. sudo executes an authorized command as another user and logs activity.

## 2. Create users and groups (disposable Ubuntu VM)
```bash
sudo groupadd labteam
sudo useradd -m -s /bin/bash labuser
sudo usermod -aG labteam labuser
id labuser
getent passwd labuser
```
-m creates home; -s selects shell; -aG appends supplementary groups. Without -a, -G replaces supplementary groups. No password is needed for sudo -u testing.

## 3. Permissions
ls -l displays type plus owner/group/other rwx triplets. r=4,w=2,x=1. 640 means rw-r-----; 755 means rwxr-xr-x. On directories, r lists names, x traverses, w permits entry changes (usually with x).
```bash
mkdir -p ~/devops-lab/permissions
cd ~/devops-lab/permissions
touch demo.txt
chmod 640 demo.txt
ls -l demo.txt
chmod g+w demo.txt
stat demo.txt
```
Expect -rw-rw---- after adding group write. umask removes permission bits from defaults; 022 commonly yields files 644 and directories 755. chown changes owner/group; chmod changes mode.

## 4. Shared directory
```bash
sudo install -d -o root -g labteam -m 2770 /srv/labteam
sudo -u labuser touch /srv/labteam/test.txt
ls -ld /srv/labteam
ls -l /srv/labteam
sudo chown labuser:labteam /srv/labteam/test.txt
```
Expect drwxrws--- and group labteam. The leading 2 sets setgid, inheriting group for new files. Existing sessions may need re-login after group changes. For collaborative file writes, use appropriate umask (002) or default ACLs.

## 5. Limited sudo
Use sudo visudo -f /etc/sudoers.d/devops-lab on the VM. Add a narrowly scoped harmless command rule:
```text
labuser ALL=(root) /usr/bin/id
```
This rule requires authentication by default; test authorization using sudo -l -U labuser from your administrator account. Validate sudo visudo -c. Do not grant unrestricted commands to a service user. Remove the lab rule with sudo rm /etc/sudoers.d/devops-lab after validation.

## Exercise
Create a private file owned by labuser, allow labteam read but not write, verify with a second lab user.
<details><summary>Solution</summary>

```bash
sudo useradd -m -s /bin/bash labreader
sudo usermod -aG labteam labreader
sudo -u labuser sh -c 'echo hello > /srv/labteam/private.txt'
sudo chmod 640 /srv/labteam/private.txt
sudo -u labreader cat /srv/labteam/private.txt
sudo -u labreader sh -c 'echo fail >> /srv/labteam/private.txt'
```
Expected: hello then permission denied. Clean up only lab files and users with sudo rm -r /srv/labteam, sudo userdel -r labreader, sudo userdel -r labuser, sudo groupdel labteam.
</details>

## Review quiz

1. What does 750 mean?
2. Why use -aG?
3. What does directory setgid do?

<details>
<summary>Answer guide (open after attempting)</summary>

Owner rwx, group r-x, others none; append without dropping groups; new files inherit the directory group.

</details>

## Completion checklist

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/


## Independent challenge — transfer the skill

A report must be readable by the owner and group, writable only by the owner and inaccessible to others. Set and verify its mode.

<details><summary>Worked solution and expected evidence</summary>

chmod 640 report; ls -l should show -rw-r-----; use stat to inspect owner/group.
</details>

## Common misconception and corrective example

If a file is readable but cannot be opened, check execute permission on parent directories with namei -l on Linux.

## Retrieval quiz — answer before opening

What does 750 mean? Why not chmod 777? What does -aG preserve?

<details><summary>Answers with explanations</summary>

Owner rwx, group r-x, others none; 777 grants unnecessary access; -a appends instead of replacing supplementary groups.
</details>

## Spaced practice

- [ ] Today: redo the independent challenge without copying.
- [ ] Tomorrow: answer recall and quiz from memory; retry any missed command.
- [ ] In 3 days: reproduce the lab with a different name or input; explain what changed.
- [ ] In 7 days: combine this skill with [lesson 1](./01-linux-fundamentals.md) in one short task.
- [ ] In 14 days: retest missed questions; aim for at least 80% and successful independent execution.

Record date, score, mistake, corrected explanation and next review date in [progress log](./PROGRESS.md).
