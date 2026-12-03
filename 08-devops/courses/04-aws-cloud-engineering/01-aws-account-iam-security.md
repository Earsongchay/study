# 1. AWS Account, IAM & Security

[Course index](README.md)

**Objective:** Understand AWS access management and establish safe account practices.


## Learning session — 25–40 minutes

**Recall (2 min):** What does least privilege mean?

<details><summary>Check recall</summary>

Grant only required actions on required resources.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Enable MFA and budget alerts, verify temporary CLI identity.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

AWS account isolates resources; IAM policies define actions/resources/conditions, explicit deny wins. Enable root MFA, avoid root keys, create budget alerts (not spending caps), use authorized IAM Identity Center temporary role. Install AWS CLI v2.

```bash
aws configure sso --profile lab
aws sso login --profile lab
aws sts get-caller-identity --profile lab
export AWS_PROFILE=lab
```

## Verify and troubleshoot

Expect account and assumed role ARN. Example least privilege policy: Allow s3:GetObject on arn:aws:s3:::YOUR_BUCKET/*; ListBucket needs separate bucket ARN/action. DeleteObject is implicitly denied. Diagnose AccessDenied via caller, action, resource, boundaries and explicit deny.

## Practice checklist

- [ ] Set up an AWS account.
- [ ] Enable multi-factor authentication for the root account.
- [ ] Configure a billing budget and billing alerts.
- [ ] Learn IAM users, groups, roles, and policies.
- [ ] Apply least-privilege permissions in a lab.
- [ ] Understand access keys and why they must be protected.
- [ ] Review the AWS shared responsibility model.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Design read access to a single lab bucket, without deletion access.

<details><summary>Worked solution and expected evidence</summary>

Allow s3:GetObject on arn:aws:s3:::YOUR_BUCKET/*; if listing needed add s3:ListBucket on bucket ARN. No DeleteObject permission. Test only authorized dummy data.
</details>

## Common misconception and corrective example

Avoid granting AdministratorAccess to fix AccessDenied; inspect caller, action, resource and policy conditions.

## Retrieval quiz — answer before opening

User vs role? Does budget cap spending? What wins explicit deny?

<details><summary>Answers with explanations</summary>

Persistent principal vs assumed temporary identity; no; explicit deny.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with the next lesson.
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
