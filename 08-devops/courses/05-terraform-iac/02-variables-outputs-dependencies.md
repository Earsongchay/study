# 2. Variables, Outputs & Dependencies

[Course index](README.md)

**Objective:** Make infrastructure configurations reusable and understandable.

## Tutorial

Inputs parameterize; locals compute; outputs expose attributes. References infer dependency. Extend previous configuration.

```hcl
variable "message" {
  type = string
  default = "hello"
}
locals {
  formatted = "${var.message}\n"
}
resource "local_file" "first" {
  filename = "${path.module}/first.txt"
  content = local.formatted
}
resource "local_file" "second" {
  filename = "${path.module}/second.txt"
  content = local_file.first.content
}
output "file_path" {
  value = local_file.second.filename
}
```

## Verify and troubleshoot

terraform plan -var='message=lab'; apply same; output; cat second.txt. Use terraform.tfvars for nonsecret inputs. Sensitive outputs may still exist in state. Destroy.

## Practice checklist

- [ ] Define input variables.
- [ ] Use variable types and validation.
- [ ] Define outputs.
- [ ] Use local values.
- [ ] Reference data sources.
- [ ] Understand implicit and explicit dependencies.
- [ ] Separate configuration values from reusable resource definitions.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
