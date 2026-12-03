# Lesson 4 — Modules & Reusability

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Build reusable infrastructure components.

## 1. Core concepts

Modules package resources behind inputs and outputs. Root calls child modules; providers are configured intentionally. Design small modules around coherent responsibilities, not every single resource.

## 2. Guided lab

Move local_file into `modules/lab-file/main.tf`; expose filename/content variables and output path. Call module twice with distinct names and paths. Run init and plan, inspect module addresses. Avoid moving existing real resources without planned state migration.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Create a Terraform module.
- [ ] Pass input variables into a module.
- [ ] Return outputs from a module.
- [ ] Create modules for networking and compute.
- [ ] Call modules from a root configuration.
- [ ] Organize a project into clear files and directories.

**📺 YouTube search:** `terraform modules tutorial` · `terraform project structure`

**🤖 AI prompts:**

- *"Help me split this Terraform config into network and compute modules. Hints first."*
- *"Review my module inputs and outputs. Are they clear and reusable?"*

## 4. Troubleshooting exercise

Module move proposes destroy/create: compare resource addresses and use reviewed moved blocks when appropriate.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Root vs child module?
2. What makes module reusable?
3. Why inspect plan after refactor?

<details>
<summary>Answer guide (open after attempting)</summary>

Entry point vs called package; typed inputs and stable outputs; prevent replacement.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://developer.hashicorp.com/terraform/docs
