# Lesson 4 — Documentation & GitHub Presentation

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Make projects understandable and easy for another engineer to review.

## 1. Core concepts

A strong README enables independent reproduction, explains design tradeoffs and labels limitations. Diagrams should match actual system. Evidence must reflect real test runs, not invented claims.

## 2. Guided lab

Write README sections: problem, architecture, prerequisites, setup, usage, verification, rollback, cleanup, security, limitations. Include Mermaid diagram, sample env file with placeholders, and sanitized evidence. Clone into clean folder and follow steps.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Publish clean repositories on GitHub.
- [ ] Write a README for each project.
- [ ] Include architecture diagrams.
- [ ] Explain prerequisites and setup steps.
- [ ] Document environment variables without exposing secrets.
- [ ] Include example pipeline runs, dashboards, or terminal output where useful.
- [ ] Add troubleshooting notes and known limitations.
- [ ] Verify that another person can follow the instructions.

**📺 YouTube search:** `github readme best practices` · `architecture diagram for readme`

**🤖 AI prompts:**

- *"Review my project README as if you were a hiring manager."*
- *"Check my repo for any secrets or sensitive values I forgot to remove."*

## 4. Troubleshooting exercise

A reader cannot reproduce: check missing versions, credentials, assumptions and prerequisites; revise README and retest.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What belongs in .env.example?
2. Why include cleanup?
3. Why note limitations?

<details>
<summary>Answer guide (open after attempting)</summary>

Names/placeholders only; prevent cost and leftover state; establish honest scope.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.github.com/en
