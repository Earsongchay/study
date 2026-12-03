# 1. AWS Account, IAM & Security

[Course index](README.md)

**Objective:** Understand AWS access management and establish safe account practices.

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
