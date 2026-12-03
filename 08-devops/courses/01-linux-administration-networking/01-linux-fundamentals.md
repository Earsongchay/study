# Lesson 1 — Linux Fundamentals

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand the Linux environment and navigate the command line.


## Learning session — 25–40 minutes

**Recall (2 min):** What directory are you in? Predict what cd .. changes.

<details><summary>Check recall</summary>

pwd prints current location; cd .. moves to its parent.
</details>

**Learn and predict (8–12 min):** Read the worked tutorial below in small sections. Before each command, say what it will change or return; execute and compare.

**Guided practice (10 min):** Navigate to /etc, inspect files, return home; make two files under ~/devops-lab/fundamentals and search them.

**Independent practice (10 min):** Close the tutorial and try the challenge after it. Use the answer only after attempting.

## Setup: Linux on your Mac
Use an Ubuntu Server VM (ARM64 on Apple Silicon, AMD64 on Intel). Allocate 2 CPUs, 2–4 GB RAM and 20 GB disk. Install Ubuntu from its server ISO, create a normal user, and enable OpenSSH during installation if desired. A Docker container is fine for basic commands but not a replacement for a systemd server VM. On the VM:
```bash
uname -s
cat /etc/os-release
whoami
sudo apt update
sudo apt install -y man-db manpages nano vim
```
Expect Linux and Ubuntu in the first two outputs. If sudo is missing in a minimal container, check whoami; root does not need sudo. Do not run everyday exercises as root.

## 1. Filesystem and paths
Linux has one directory tree rooted at /. A mounted disk appears somewhere in that tree, rather than as a Windows drive letter.
| Path | Purpose | Example |
|---|---|---|
| /etc | Host configuration | /etc/ssh/sshd_config |
| /var | Changing service data | /var/log |
| /home | Normal users' home directories | /home/student |
| /usr | Installed software and libraries | /usr/bin |
| /tmp | Temporary data | temporary files |
| /proc | Kernel/process information | /proc/cpuinfo |
| /dev | Device interfaces | /dev/null |
| /root | Root user's home | root's private files |

An absolute path begins with /. A relative path starts at your working directory. ~ expands to your home; . means current directory; .. means parent.
```bash
pwd
cd /etc
pwd
ls
cd ..
pwd
cd ~
ls -lah
```
Expect /etc then /. ls -l gives details, -a includes hidden files, -h makes sizes readable. Options may combine: -lah. macOS BSD commands differ from GNU commands; use Linux for this course.

## 2. Create and manipulate files
```bash
mkdir -p ~/devops-lab/fundamentals/logs
cd ~/devops-lab/fundamentals
touch notes.txt
printf 'INFO ready\nERROR timeout\nINFO retry\n' > logs/app.log
cp logs/app.log logs/backup.log
mv notes.txt study.txt
ls -l logs
cat logs/app.log
head -n 2 logs/app.log
tail -n 1 logs/app.log
```
mkdir -p creates parents; touch creates an empty file or updates timestamps; cp copies; mv renames or moves. > overwrites, >> appends. rm deletes without a trash bin. Practice safely:
```bash
pwd
rm -i logs/backup.log
```
Answer y only if the displayed file is the lab copy. Avoid sudo rm and recursive deletion until you understand the target.

## 3. Search with find and grep
find traverses directories; grep searches text. Syntax: find START TEST ACTION; grep OPTIONS PATTERN FILE.
```bash
find . -type f -name '*.log'
grep -n ERROR logs/app.log
grep -in error logs/app.log
grep -R -n INFO logs
find . -type f -name '*.log' -exec grep -nH ERROR {} +
grep ERROR logs/app.log | wc -l
```
Expected: grep -n prints 2:ERROR timeout; wc -l prints 1. Quote globs to prevent the shell expanding them. -exec runs a command on matching paths; {} represents paths and + batches them. A pipe transfers stdout, not filenames. grep exits 1 when there is no match, not necessarily an error.

## 4. Manuals and shell streams
```bash
man grep
grep --help
man 5 passwd
ls /nonexistent 2> errors.txt
cat errors.txt
printf 'a\nb\na\n' | sort | uniq -c
```
In man use /pattern to search, n for next, q to quit. Section 1 is commands, 5 file formats, 8 administration. stdout is descriptor 1, stderr 2, stdin 0. The last pipeline prints counts 2 for a and 1 for b. Use command -v grep to find the executable.

## 5. Edit files
Run nano study.txt, type text, Ctrl+O then Enter to save, Ctrl+X to exit. In vim study.txt, press i to insert, Esc then :wq Enter to save and quit; :q! quits without saving. Verify with cat.

## Independent exercise and solution
Create ~/devops-lab/fundamentals/reports, copy app.log there, find ERROR recursively, append a new line, count errors and rename the report.
<details><summary>Solution</summary>

```bash
cd ~/devops-lab/fundamentals
mkdir -p reports
cp logs/app.log reports/report.log
printf 'ERROR retry failed\n' >> reports/report.log
grep -Rn ERROR reports
grep -c ERROR reports/report.log
mv reports/report.log reports/incident.log
```
Expected count: 2. Verify with ls reports.
</details>

## Review quiz

1. What is the difference between /etc and /var?
2. Why quote '*.log' in find?
3. What does a pipe transmit?

<details>
<summary>Answer guide (open after attempting)</summary>

Configuration vs changing data; prevent shell expansion; stdout of the left command to stdin of the right.

</details>

## Completion checklist

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/


## Independent challenge — transfer the skill

Without notes, create a log with two ERROR lines and one INFO line; locate it by filename, then count matches.

<details><summary>Worked solution and expected evidence</summary>

printf 'ERROR one\nINFO ready\nERROR two\n' > ~/devops-lab/fundamentals/review.log; find ~/devops-lab/fundamentals -name 'review.log'; grep -c ERROR ~/devops-lab/fundamentals/review.log prints 2.
</details>

## Common misconception and corrective example

Confusing pipe and -exec: a pipe transmits text, whereas -exec receives matched paths. Try grep -n ERROR file versus find . -name '*.log' -exec grep -n ERROR {} +.

## Retrieval quiz — answer before opening

Why does find need a quoted glob? What does > do? What does grep exit 1 mean?

<details><summary>Answers with explanations</summary>

Quoting prevents shell expansion; > truncates/replaces file content; exit 1 means no matching line, not a syntax failure.
</details>

## Spaced practice

- [ ] Today: redo the independent challenge without copying.
- [ ] Tomorrow: answer recall and quiz from memory; retry any missed command.
- [ ] In 3 days: reproduce the lab with a different name or input; explain what changed.
- [ ] In 7 days: combine this skill with the next lesson in one short task.
- [ ] In 14 days: retest missed questions; aim for at least 80% and successful independent execution.

Record date, score, mistake, corrected explanation and next review date in [progress log](./PROGRESS.md).
