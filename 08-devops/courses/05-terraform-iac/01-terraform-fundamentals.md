# 1. Terraform Fundamentals

[Course index](README.md)

**Objective:** Understand Terraform's workflow and configuration language.

## Tutorial

Terraform declares desired resources, provider calls APIs, state maps addresses to objects. Install Terraform CLI. Create fresh main.tf.

```hcl
terraform {
  required_providers {
    local = {
      source = "hashicorp/local"
      version = "~> 2.5"
    }
  }
}
resource "local_file" "lab" {
  filename = "${path.module}/hello.txt"
  content = "Hello Terraform\n"
}
```

## Verify and troubleshoot

Run terraform init, fmt, validate, plan, apply (review yes), cat hello.txt, state list. Change content and plan. Destroy after lab. Commit .terraform.lock.hcl; ignore .terraform/, *.tfstate*, plans and secret tfvars.

## Practice checklist

- [ ] Install Terraform.
- [ ] Configure the AWS provider.
- [ ] Understand providers, resources, and data sources.
- [ ] Create a basic Terraform configuration.
- [ ] Use `terraform init`, `fmt`, `validate`, and `plan`.
- [ ] Apply a small lab configuration.
- [ ] Destroy lab resources when finished.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
