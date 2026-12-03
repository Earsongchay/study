# 4. Documentation & GitHub Presentation

[Course index](README.md)

**Objective:** Make projects understandable and easy for another engineer to review.


## Learning session — 25–40 minutes

**Recall (2 min):** What makes a lab reproducible?

<details><summary>Check recall</summary>

Versions, prerequisites, exact steps, expected results and cleanup.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Write README and sanitized diagram; clone into fresh directory.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

README should explain problem, architecture, prerequisites, versions, setup, verification, rollback, cleanup, security and limitations. Add diagram matching actual system.

```mermaid
flowchart LR
  Dev --> GitLab
  GitLab --> Runner
  Runner --> Registry
  Registry --> VPS
  VPS --> Nginx
```

## Verify and troubleshoot

Create .env.example with placeholders, ignore .env/keys/state/plans. Review git diff --cached and secret scan; rotate exposed secrets. Clone clean and follow README. Include actual output, not invented metrics. Specify health status/body and previous immutable rollback tag.

## Practice checklist

- [ ] Publish clean repositories on GitHub.
- [ ] Write a README for each project.
- [ ] Include architecture diagrams.
- [ ] Explain prerequisites and setup steps.
- [ ] Document environment variables without exposing secrets.
- [ ] Include example pipeline runs, dashboards, or terminal output where useful.
- [ ] Add troubleshooting notes and known limitations.
- [ ] Verify that another person can follow the instructions.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Have another clean environment (or separate clone) follow README and log missing assumptions.

<details><summary>Worked solution and expected evidence</summary>

Check install versions, env placeholders, config, health/rollback/cleanup; correct gaps and repeat. Remove secrets before publish.
</details>

## Common misconception and corrective example

Removing a secret from latest commit doesn't revoke it; rotate exposed credentials and review history.

## Retrieval quiz — answer before opening

Why env.example? Why cleanup? Why disclose limitations?

<details><summary>Answers with explanations</summary>

Placeholder inputs; cost and leftover resources; truthful scope.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 3](./03-portfolio-project-3-kubernetes-application-platform.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
