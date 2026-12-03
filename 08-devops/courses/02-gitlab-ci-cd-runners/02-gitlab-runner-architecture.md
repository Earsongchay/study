# Lesson 2 — GitLab Runner Architecture

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand how GitLab Runner receives and executes CI/CD jobs.

## 1. Core concepts

GitLab coordinates jobs; runners poll for eligible work and execute with an executor. Instance/group/project describe runner scope, not isolation. Shell shares the host; Docker starts a job container but is not a complete security boundary. Tags control matching.

## 2. Guided lab

Draw GitLab -> runner -> executor -> job logs/artifacts. In a test project's runner UI inspect scope, tags, protected setting and whether untagged jobs run. Set a job tag deliberately different from runner tags.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Explain the relationship between GitLab, runners, jobs, and executors.
- [ ] Compare shared, group, and project runners.
- [ ] Understand Shell and Docker executors.
- [ ] Identify when runner tags are required.
- [ ] Inspect runner status and job assignment.

**📺 YouTube search:** `gitlab runner explained` · `gitlab runner executors`

**🤖 AI prompts:**

- *"Explain how a job travels from GitLab to a runner and back, using a simple diagram in text."*
- *"Compare Shell and Docker executors: when would I choose each, and what are the security risks?"*

## 4. Troubleshooting exercise

A job is stuck pending: inspect matching tags, online state, paused state, scope and protected branch constraints.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Who executes job scripts?
2. Why separate untrusted jobs?
3. Does a runner match just one of several requested tags?

<details>
<summary>Answer guide (open after attempting)</summary>

Runner executor; limit host/secret compromise; it must match all job tags.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.gitlab.com/ci/
