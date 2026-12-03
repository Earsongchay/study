# 2. Portfolio Project 2 — AWS Infrastructure Automation

[Course index](README.md)

**Objective:** Demonstrate the ability to provision and explain cloud infrastructure as code.


## Learning session — 25–40 minutes

**Recall (2 min):** What is Terraform state and why protect it?

<details><summary>Check recall</summary>

Mapping to actual resources; may contain secrets.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Create sandbox VPC code and reviewed plan; optionally apply within budget.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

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


## Independent challenge — transfer the skill

Explain architecture and cleanup to a reviewer, including costly optional resources.

<details><summary>Worked solution and expected evidence</summary>

Show CIDRs, routes, security groups, identity, state and cost assumptions; destroy lab resources and verify inventory; if no apply, clearly mark plan-only evidence.
</details>

## Common misconception and corrective example

A successful terraform destroy is not proof all unrelated billable resources are gone; inspect actual inventory.

## Retrieval quiz — answer before opening

Why isolate environments? Why no static keys? What happens after failed destroy?

<details><summary>Answers with explanations</summary>

Reduce blast radius; temporary scoped identity; inspect and remove remaining owned resources.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 1](./01-portfolio-project-1-automated-vps-deployment.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
