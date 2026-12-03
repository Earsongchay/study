# 4. Modules & Reusability

[Course index](README.md)

**Objective:** Build reusable infrastructure components.

## Tutorial

Modules package resources behind inputs/outputs. Create modules/lab-file/main.tf.

```hcl
terraform {
  required_providers {
    local = {
      source = "hashicorp/local"
    }
  }
}
variable "filename" { type = string }
variable "content" { type = string }
resource "local_file" "this" {
  filename = var.filename
  content = var.content
}
output "path" { value = local_file.this.filename }
```

## Verify and troubleshoot

In root call module "one" { source = "./modules/lab-file" (newline) filename = "one.txt" (newline) content = "one" }; repeat for two with distinct path. init, plan, apply, state list; expect module.one.local_file.this. Destroy. Use moved block when renaming existing addresses.

## Practice checklist

- [ ] Create a Terraform module.
- [ ] Pass input variables into a module.
- [ ] Return outputs from a module.
- [ ] Create modules for networking and compute.
- [ ] Call modules from a root configuration.
- [ ] Organize a project into clear files and directories.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
