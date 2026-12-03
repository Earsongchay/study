# 4. Documentation & GitHub Presentation

[Course index](README.md)

**Objective:** Make projects understandable and easy for another engineer to review.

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
