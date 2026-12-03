# Lesson 2 — Portfolio Project 2 — AWS Infrastructure Automation

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Demonstrate the ability to provision and explain cloud infrastructure as code.

## 1. Core concepts

Cloud IaC portfolio demonstrates networking, identities, compute, reproducibility and costs. Choose smallest architecture meeting requirements; optional ALB/NAT/RDS may introduce unnecessary charges.

## 2. Guided lab

Create Terraform repo with VPC/subnets, security groups and budgeted compute; CI validates and plans, manual protected apply. Include architecture diagram, expected cost assumptions, outputs and destroy instructions. Verify from clean state in sandbox and remove all resources.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Design an AWS architecture for a sample application.
- [ ] Use Terraform to create a VPC and subnets.
- [ ] Configure security groups and IAM permissions.
- [ ] Provision compute resources.
- [ ] Add a load balancer if appropriate for the project and budget.
- [ ] Configure monitoring and useful outputs.
- [ ] Add GitLab CI/CD validation and plan steps.
- [ ] Document cost considerations and cleanup instructions.

**📺 YouTube search:** `terraform aws project` · `aws architecture diagram tool`

**🤖 AI prompts:**

- *"Review my Terraform repo structure and README for clarity."*
- *"Ask me to explain my AWS design decisions and challenge weak points."*

## 4. Troubleshooting exercise

Plan shows unexpected replacement or cost: stop, inspect state and diff, fix architecture, re-plan before apply.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Why these subnets?
2. How prevent state leakage?
3. How demonstrate cleanup?

<details>
<summary>Answer guide (open after attempting)</summary>

Explain routing/isolation; private encrypted state and limited access; verify remaining resources and billing.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.github.com/en
