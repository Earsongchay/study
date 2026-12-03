# 6. Terraform with AWS & GitLab CI/CD

[Course index](README.md)

**Objective:** Provision AWS infrastructure through a controlled workflow.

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
