# Lesson 5 — Pipeline Artifacts, Cache & Variables

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Pass build outputs between jobs and manage pipeline data safely.

## 1. Core concepts

Artifacts are saved job outputs; cache speeds repeat work and is not a reliable handoff. CI variables provide configuration; masked means redacted in logs when supported, protected limits availability on protected refs. Neither prevents malicious jobs reading available secrets.

## 2. Guided lab

Build a dummy `dist/app.txt`, set `artifacts: {paths: [dist/]}`, then a test job uses `needs` with artifacts. Cache a dependency directory keyed by lockfile; compare pipeline logs on a second run. Set a harmless test variable and observe protected-branch behavior without echoing it.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Save and download job artifacts.
- [ ] Configure cache for dependencies.
- [ ] Compare artifacts and cache.
- [ ] Define CI/CD variables.
- [ ] Use masked and protected variables where appropriate.
- [ ] Avoid printing secrets in job logs.
- [ ] Test pipeline behavior across branches and tags.

**📺 YouTube search:** `gitlab ci artifacts vs cache` · `gitlab ci variables masked protected`

**🤖 AI prompts:**

- *"Explain the difference between artifacts and cache with a real Node or Python example."*
- *"Review my pipeline for any place where a secret could leak into logs."*

## 4. Troubleshooting exercise

A downstream job has no build file: check needs/dependencies, artifact paths and expiry. Cache misses should not break correct builds.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Cache vs artifact?
2. Can masking guarantee secrecy?
3. Why use a lockfile cache key?

<details>
<summary>Answer guide (open after attempting)</summary>

Speed vs reliable output handoff; no; invalidate when dependencies change.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.gitlab.com/ci/
