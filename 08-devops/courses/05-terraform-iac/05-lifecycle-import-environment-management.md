# Lesson 5 — Lifecycle, Import & Environment Management

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Manage changes to existing infrastructure safely.

## 1. Core concepts

Lifecycle rules affect create/update/destroy behavior; prevent_destroy is a guard, not backup. Import binds existing infrastructure to an address; configuration must match reality. Separate environments by state and credentials, not just names.

## 2. Guided lab

Use local lab to study `terraform plan -refresh-only` and manually modify a generated file, then inspect drift. Practice moved blocks on local resources. For AWS import use only a disposable resource and supported import ID, then reconcile config until plan is expected. Never apply unexpected destroy.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Understand resource lifecycle settings.
- [ ] Review a Terraform plan before applying changes.
- [ ] Learn how to import existing infrastructure.
- [ ] Understand workspaces and their appropriate use cases.
- [ ] Practice changing a resource and reviewing the proposed plan.
- [ ] Identify destructive changes before applying them.

**📺 YouTube search:** `terraform import` · `terraform lifecycle prevent_destroy`

**🤖 AI prompts:**

- *"Show me a plan that would destroy a resource and ask me to spot it."*
- *"Explain when to use workspaces vs separate directories for environments."*

## 4. Troubleshooting exercise

Plan wants to replace a resource after rename: inspect force-replacement fields and address changes; use appropriate moved/import blocks after backup.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Import vs create?
2. What is drift?
3. Does prevent_destroy protect all deletion paths?

<details>
<summary>Answer guide (open after attempting)</summary>

Adopt existing vs provision; actual differs from desired; no.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://developer.hashicorp.com/terraform/docs
