# 3. State Management

[Course index](README.md)

**Objective:** Understand how Terraform tracks infrastructure and how to protect state.


## Learning session — 25–40 minutes

**Recall (2 min):** Why should secret tfvars be ignored?

<details><summary>Check recall</summary>

They may expose credentials in Git history.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Inspect local state privately, explain remote backend and locking.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

State may contain secrets; lock prevents concurrent writers. Inspect terraform state list and state show privately. Create dedicated private versioned encrypted S3 bucket separately if budget permits. Modern Terraform supports S3 lockfile.

```hcl
terraform {
  backend "s3" {
    bucket = "YOUR_STATE_BUCKET"
    key = "lab/terraform.tfstate"
    region = "YOUR_REGION"
    use_lockfile = true
  }
}
```

## Verify and troubleshoot

Check CLI version support, substitute values, back up state securely, terraform init -migrate-state. Never embed credentials. If lock held identify active writer; force-unlock only when verified abandoned. Restore known-good version if state lost, compare inventory and plan. Destroy before deleting backend.

## Practice checklist

- [ ] Inspect a Terraform state file in a local lab.
- [ ] Understand the relationship between configuration and state.
- [ ] Learn why state files can contain sensitive information.
- [ ] Configure remote state storage.
- [ ] Understand state locking and concurrent operations.
- [ ] Never commit state files or secrets to a public repository.
- [ ] Practice safe state backup and recovery concepts.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Simulate recovery from missing state using a disposable local project, without applying while state is missing.

<details><summary>Worked solution and expected evidence</summary>

Back up state securely, move lab state aside, inspect plan without applying, restore backup and re-plan. Never use this exercise on shared or cloud state.
</details>

## Common misconception and corrective example

An unexpected create plan may mean state is missing. Stop and reconcile before applying.

## Retrieval quiz — answer before opening

Why lock state? Why version remote state? When force-unlock?

<details><summary>Answers with explanations</summary>

Prevent concurrent writes; recovery; only verified abandoned lock.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 2](./02-variables-outputs-dependencies.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
