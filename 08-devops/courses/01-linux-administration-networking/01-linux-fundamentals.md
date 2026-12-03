# Lesson 1 — Linux Fundamentals

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand the Linux environment and navigate the command line.

## 1. Core concepts

Linux is a kernel plus user-space tools; a shell interprets commands. Paths beginning with / are absolute; relative paths depend on the current directory. /etc holds configuration, /var variable data, /home user files, /usr programs and libraries. Pipes pass stdout to another command; redirects write to a file. macOS has BSD tools, not GNU Linux tools; systemd and many flags differ. Use Ubuntu VM for Linux administration.

## 2. Guided lab

Run `mkdir -p ~/devops-lab/logs; cd ~/devops-lab; pwd; printf 'INFO ready\nERROR timeout\n' > logs/app.log; cp logs/app.log logs/copy.log; ls -la logs`. Then `find . -type f -name '*.log' -exec grep -n ERROR {} +` and `grep -n ERROR logs/app.log | wc -l`. Expect one matching line in app.log. Read `man grep` and `grep --help` (GNU Linux). Edit the copy with nano, then move it with mv; delete only the copy after checking pwd.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Install Ubuntu Server on a virtual machine or VPS.
- [ ] Navigate directories using `cd`, `ls`, and `pwd`.
- [ ] Create, copy, move, and delete files using `touch`, `cp`, `mv`, and `rm`.
- [ ] Search for files and text using `find` and `grep`.
- [ ] Learn how to read command manuals using `man` and `--help`.
- [ ] Practice editing files with `nano` or `vim`.

**📺 YouTube search:** `linux command line for beginners` · `vim basics tutorial`

**🤖 AI prompts:**

- *"Explain the Linux filesystem layout (/etc, /var, /home, /usr) with real examples, then give me 5 navigation tasks."*
- *"Quiz me on find and grep: give me tasks, and check my commands before showing answers."*

## 4. Troubleshooting exercise

A command says file not found. Check pwd, ls and case-sensitive spelling. If sudo is unavailable, identify the environment with `uname -s` and `cat /etc/os-release` on Linux; a minimal container may not include sudo.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What is the difference between /etc and /var?
2. Why quote '*.log' in find?
3. What does a pipe transmit?

<details>
<summary>Answer guide (open after attempting)</summary>

Configuration vs changing data; prevent shell expansion; stdout of the left command to stdin of the right.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/
