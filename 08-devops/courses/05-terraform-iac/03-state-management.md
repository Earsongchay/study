# Lesson 3 — State Management

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand how Terraform tracks infrastructure and how to protect state.

## 1. Core concepts

State is critical and may contain secrets. Remote backends share state and may support locking; access controls and versioning matter. Do not edit state casually or run concurrent applies.

## 2. Guided lab

Use local example `terraform state list` and `terraform state show`. Study S3 backend configuration with versioning, encryption and supported locking; provision only a budgeted private sandbox bucket if needed. Migrate with `terraform init -migrate-state` only after backup and review.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Inspect a Terraform state file in a local lab.
- [ ] Understand the relationship between configuration and state.
- [ ] Learn why state files can contain sensitive information.
- [ ] Configure remote state storage.
- [ ] Understand state locking and concurrent operations.
- [ ] Never commit state files or secrets to a public repository.
- [ ] Practice safe state backup and recovery concepts.

**📺 YouTube search:** `terraform state explained` · `terraform remote state s3 locking`

**🤖 AI prompts:**

- *"What could go wrong if two people run terraform apply at the same time?"*
- *"Explain why state files contain secrets and how to protect them."*

## 4. Troubleshooting exercise

Lock contention: identify active run and wait; force-unlock only after verifying no active writer. Recover from versioned backup in isolated lab.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Why lock state?
2. Can state contain credentials?
3. Why never delete state to fix drift?

<details>
<summary>Answer guide (open after attempting)</summary>

Prevent concurrent writes; yes; orphaning/duplicate resources.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://developer.hashicorp.com/terraform/docs
