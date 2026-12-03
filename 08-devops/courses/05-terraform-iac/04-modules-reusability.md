# 4. Modules & Reusability

[Course index](README.md)

**Objective:** Build reusable infrastructure components.


## Learning session — 25–40 minutes

**Recall (2 min):** How do Ansible roles and Terraform modules differ?

<details><summary>Check recall</summary>

Roles organize configuration tasks; modules package declared infrastructure resources.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Call local-file module twice and inspect state addresses.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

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


## Independent challenge — transfer the skill

Rename module one to first without replacing its managed file.

<details><summary>Worked solution and expected evidence</summary>

Rename module block and add moved { from = module.one; to = module.first } with HCL attributes on separate lines; plan should show move without destructive change.
</details>

## Common misconception and corrective example

Moving code alone changes addresses; use reviewed moved blocks to preserve state mapping.

## Retrieval quiz — answer before opening

Root vs child? What is a module output? Why review after refactor?

<details><summary>Answers with explanations</summary>

Entry vs called package; exposed value; detect replacement.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 3](./03-state-management.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
