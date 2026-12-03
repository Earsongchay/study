# 6. Terraform with AWS & GitLab CI/CD

[Course index](README.md)

**Objective:** Provision AWS infrastructure through a controlled workflow.


## Learning session — 25–40 minutes

**Recall (2 min):** What is IAM least privilege?

<details><summary>Check recall</summary>

Only required actions and resources for the role.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Validate sandbox VPC code, review plan, apply only after cost/identity checks.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Use authorized temporary AWS credentials and verify sts identity. Create fresh Terraform project.

```hcl
terraform {
  required_providers {
    aws = {
      source = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}
provider "aws" { region = "ap-southeast-1" }
resource "aws_vpc" "lab" {
  cidr_block = "10.30.0.0/16"
}
resource "aws_subnet" "lab" {
  vpc_id = aws_vpc.lab.id
  cidr_block = "10.30.1.0/24"
}
```

## Verify and troubleshoot

init/fmt/validate/plan/apply, inspect console, destroy. CI validation uses init -backend=false, fmt -check, validate; protected plan/apply with remote state, federated identity, restricted short-lived plan artifact and manual approval. Change subnet CIDR, inspect replacement plan, revert.

## Practice checklist

- [ ] Provision a VPC and subnets with Terraform.
- [ ] Provision security groups and EC2 resources.
- [ ] Add variables and outputs for the infrastructure.
- [ ] Create reusable modules.
- [ ] Add Terraform formatting and validation to GitLab CI/CD.
- [ ] Add a plan stage for review.
- [ ] Protect credentials and state.
- [ ] Use approval controls before applying infrastructure changes.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Design a CI flow with review and manual apply without permanent AWS keys.

<details><summary>Worked solution and expected evidence</summary>

Validate with init -backend=false, fmt -check, validate; use scoped temporary federated role for protected plan/apply, private short-lived plan artifact, manual approval, serialized state writes; destroy and verify inventory.
</details>

## Common misconception and corrective example

A failed apply can still create resources; inspect state and cloud inventory before retrying.

## Retrieval quiz — answer before opening

Why protect plan? Why manual apply? What if destroy fails?

<details><summary>Answers with explanations</summary>

May contain secrets; control mutations; reconcile remaining resources.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 5](./05-lifecycle-import-environment-management.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
