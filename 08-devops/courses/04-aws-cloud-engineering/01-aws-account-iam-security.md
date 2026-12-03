# Lesson 1 — AWS Account, IAM & Security

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand AWS access management and establish safe account practices.

## 1. Core concepts

AWS accounts isolate resources; IAM policies grant actions on resources subject to conditions and explicit denies. Roles supply temporary credentials. Root is exceptional; use MFA and federated access. Budgets alert but do not cap charges.

## 2. Guided lab

Enable root MFA and set a small budget alert; use an IAM Identity Center or authorized lab role. Configure CLI temporary credentials and `aws sts get-caller-identity`. Read a sample policy and identify Action, Resource, Effect. Do not create long-lived root keys.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Set up an AWS account.
- [ ] Enable multi-factor authentication for the root account.
- [ ] Configure a billing budget and billing alerts.
- [ ] Learn IAM users, groups, roles, and policies.
- [ ] Apply least-privilege permissions in a lab.
- [ ] Understand access keys and why they must be protected.
- [ ] Review the AWS shared responsibility model.

**📺 YouTube search:** `aws iam tutorial for beginners` · `aws billing budget alerts`

**🤖 AI prompts:**

- *"Review this IAM policy and tell me if it follows least privilege."*
- *"Explain the difference between IAM users, roles and policies with a real scenario."*

## 4. Troubleshooting exercise

AccessDenied: identify caller, action, resource, region, policy boundaries and explicit deny; do not grant AdministratorAccess as a shortcut.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Role vs user?
2. Does budget stop spending?
3. What wins an explicit deny?

<details>
<summary>Answer guide (open after attempting)</summary>

Temporary assumed identity vs persistent principal; no; explicit deny.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.aws.amazon.com/
