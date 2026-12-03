# 2. Portfolio Project 2 — AWS Infrastructure Automation

[Course index](README.md)

**Objective:** Demonstrate the ability to provision and explain cloud infrastructure as code.

## Tutorial

Create infra/main.tf, variables.tf, outputs.tf, CI config, README. Reuse course 05 VPC/subnet and course 04 networking. Add IGW/routes only if public lab, restrict SG, encrypted compute, approved AMI. Use remote state and protected apply.

```bash
terraform fmt -check
terraform init
terraform validate
terraform plan
# Review before apply:
terraform apply
terraform output
# After verifying:
terraform destroy
```

## Verify and troubleshoot

Acceptance: architecture diagram, cost assumptions, verified endpoint, no leftover billable resources. Explain no NAT/ALB in budget lab; production may require private compute, HA and managed egress. Never publish state.

## Practice checklist

- [ ] Design an AWS architecture for a sample application.
- [ ] Use Terraform to create a VPC and subnets.
- [ ] Configure security groups and IAM permissions.
- [ ] Provision compute resources.
- [ ] Add a load balancer if appropriate for the project and budget.
- [ ] Configure monitoring and useful outputs.
- [ ] Add GitLab CI/CD validation and plan steps.
- [ ] Document cost considerations and cleanup instructions.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
