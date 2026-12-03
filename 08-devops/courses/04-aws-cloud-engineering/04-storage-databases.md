# Lesson 4 — Storage & Databases

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand common AWS storage and managed database services.

## 1. Core concepts

S3 stores objects, EBS block volumes, EFS shared files; RDS manages relational databases. Encryption, backup, access controls and retention are separate concerns. S3 versioning retains old versions with cost.

## 2. Guided lab

Create private lab S3 bucket with public access blocked, upload a dummy object and inspect encryption/versioning. Use a least-privilege role to read it. Compare EBS and RDS using architecture notes; provision a small RDS instance only after pricing and cleanup plan. Empty all versions and delete bucket.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Create an S3 bucket.
- [ ] Upload and retrieve objects.
- [ ] Review bucket policies and public access settings.
- [ ] Understand storage classes and lifecycle rules.
- [ ] Learn the purpose of Amazon RDS.
- [ ] Understand database subnet groups and security group access.
- [ ] Avoid leaving paid database resources running after a lab.

**📺 YouTube search:** `aws s3 bucket policy` · `aws rds tutorial`

**🤖 AI prompts:**

- *"Review my S3 bucket policy and tell me if anything is publicly exposed."*
- *"Explain how an EC2 app connects to RDS securely, including subnets and security groups."*

## 4. Troubleshooting exercise

S3 access denied: check identity policy, bucket policy, encryption key permission and explicit deny. Never make bucket public to fix it.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Object vs block?
2. Why private DB subnet?
3. Does encryption replace authorization?

<details>
<summary>Answer guide (open after attempting)</summary>

Keyed objects vs disk blocks; reduce exposure; no.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.aws.amazon.com/
