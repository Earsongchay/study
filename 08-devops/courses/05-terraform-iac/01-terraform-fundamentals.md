# 1. Terraform Fundamentals

[Course index](README.md)

**Objective:** Understand Terraform's workflow and configuration language.


## Learning session — 25–40 minutes

**Recall (2 min):** What is desired state in Ansible?

<details><summary>Check recall</summary>

The configuration you intend the system to converge toward.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Create local_file, inspect plan, apply, then edit content and plan again.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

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


## Independent challenge — transfer the skill

Create a second local file with a new resource address and unique filename; predict plan before apply.

<details><summary>Worked solution and expected evidence</summary>

Add resource "local_file" "second" with filename = "second.txt" and content = "practice" on separate lines. Plan should add one resource when original unchanged; apply and verify file, destroy both.
</details>

## Common misconception and corrective example

Do not delete state to resolve a provider installation error; check init and lockfile.

## Retrieval quiz — answer before opening

Provider vs resource? Plan vs apply? Why commit lockfile?

<details><summary>Answers with explanations</summary>

API integration vs managed object; preview vs execute; reproducible provider selection.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with the next lesson.
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
