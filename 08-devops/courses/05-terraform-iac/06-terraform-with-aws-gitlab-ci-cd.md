# Lesson 6 — Terraform with AWS & GitLab CI/CD

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Provision AWS infrastructure through a controlled workflow.

## 1. Core concepts

IaC pipelines validate and plan on changes; apply should use reviewed plan, protected environment and temporary scoped credentials. Terraform creates cloud resources that may cost money even after a failed apply.

## 2. Guided lab

Build a sandbox VPC with Terraform and explicit CIDR inputs; add outputs, run fmt/validate/plan. In GitLab use versioned Terraform environment, protected manual apply and CI identity federation when configured. Treat plan artifact as sensitive and short-lived. Run destroy in sandbox, verify AWS inventory afterward.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Provision a VPC and subnets with Terraform.
- [ ] Provision security groups and EC2 resources.
- [ ] Add variables and outputs for the infrastructure.
- [ ] Create reusable modules.
- [ ] Add Terraform formatting and validation to GitLab CI/CD.
- [ ] Add a plan stage for review.
- [ ] Protect credentials and state.
- [ ] Use approval controls before applying infrastructure changes.

**📺 YouTube search:** `terraform gitlab ci pipeline` · `terraform plan approval pipeline`

**🤖 AI prompts:**

- *"Help me design a GitLab pipeline with fmt, validate, plan and a manual apply."*
- *"Review how my pipeline handles AWS credentials and state."*

## 4. Troubleshooting exercise

Apply partially fails: inspect state and cloud inventory, correct root cause and re-plan; never blindly reapply destructive changes.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Why restrict apply?
2. Can plan expose secrets?
3. What after failed destroy?

<details>
<summary>Answer guide (open after attempting)</summary>

Controls changes; yes; inspect remaining cloud resources and resolve dependencies.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://developer.hashicorp.com/terraform/docs
