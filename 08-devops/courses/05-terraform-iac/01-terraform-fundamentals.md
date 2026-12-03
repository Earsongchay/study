# Lesson 1 — Terraform Fundamentals

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand Terraform's workflow and configuration language.

## 1. Core concepts

Terraform declares resources; providers implement API operations. init installs providers and configures backend; plan previews changes; apply executes. State maps configuration addresses to actual objects.

## 2. Guided lab

Start with a local-only example using a local provider and `local_file` resource (declare required provider, filename and content). Run `terraform init`, `fmt`, `validate`, `plan`, `apply`; modify content and inspect plan; `destroy` removes lab file. Keep .terraform and state out of Git.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Install Terraform.
- [ ] Configure the AWS provider.
- [ ] Understand providers, resources, and data sources.
- [ ] Create a basic Terraform configuration.
- [ ] Use `terraform init`, `fmt`, `validate`, and `plan`.
- [ ] Apply a small lab configuration.
- [ ] Destroy lab resources when finished.

**📺 YouTube search:** `terraform tutorial for beginners aws` · `terraform init plan apply`

**🤖 AI prompts:**

- *"Explain this terraform plan output line by line."*
- *"Give me a small Terraform task and review my configuration when I'm done."*

## 4. Troubleshooting exercise

Provider init fails: inspect provider source, network and lockfile; do not delete state to resolve provider errors.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What is state?
2. plan vs apply?
3. Why commit .terraform.lock.hcl?

<details>
<summary>Answer guide (open after attempting)</summary>

Mapping to resources; preview vs mutate; provider version/checksum reproducibility.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://developer.hashicorp.com/terraform/docs
