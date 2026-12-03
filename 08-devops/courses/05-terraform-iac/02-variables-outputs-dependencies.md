# 2. Variables, Outputs & Dependencies

[Course index](README.md)

**Objective:** Make infrastructure configurations reusable and understandable.


## Learning session — 25–40 minutes

**Recall (2 min):** What does Terraform state map?

<details><summary>Check recall</summary>

Resource addresses to actual managed objects and attributes.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Override message and inspect both generated files and output.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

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


## Independent challenge — transfer the skill

Parameterize two filenames and ensure second content depends on first.

<details><summary>Worked solution and expected evidence</summary>

Declare typed variables first_filename and second_filename; reference var values in resources; set second content = local_file.first.content. Plan and inspect graph/outputs.
</details>

## Common misconception and corrective example

A sensitive output suppresses display, not state contents; protect state.

## Retrieval quiz — answer before opening

Input vs local? Why use reference instead of depends_on? Are sensitive outputs encrypted?

<details><summary>Answers with explanations</summary>

External value vs derived value; inferred dependency; no, state may contain value.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 1](./01-terraform-fundamentals.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
