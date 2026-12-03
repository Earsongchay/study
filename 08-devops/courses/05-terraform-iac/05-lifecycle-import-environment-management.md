# 5. Lifecycle, Import & Environment Management

[Course index](README.md)

**Objective:** Manage changes to existing infrastructure safely.


## Learning session — 25–40 minutes

**Recall (2 min):** What happens if a generated file changes outside Terraform?

<details><summary>Check recall</summary>

Drift may appear in the next plan.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Create local file, edit it manually, inspect plan and refresh-only.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Drift means actual differs from desired. Apply local_file, edit generated file, plan; inspect refresh-only. Rename resource lab to renamed and add moved block.

```hcl
moved {
  from = local_file.lab
  to = local_file.renamed
}
```

## Verify and troubleshoot

Plan should show move if config unchanged. prevent_destroy guards planned deletion while rule exists, not backup. Import existing owned AWS VPC by declaring matching resource and import block with to=aws_vpc.lab and id="vpc-REPLACE"; reconcile plan before apply. Separate environments by state/credentials. Never approve unexpected destroy.

## Practice checklist

- [ ] Understand resource lifecycle settings.
- [ ] Review a Terraform plan before applying changes.
- [ ] Learn how to import existing infrastructure.
- [ ] Understand workspaces and their appropriate use cases.
- [ ] Practice changing a resource and reviewing the proposed plan.
- [ ] Identify destructive changes before applying them.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Explain how to adopt an existing sandbox VPC without creating a duplicate.

<details><summary>Worked solution and expected evidence</summary>

Declare matching aws_vpc, add import block with to = aws_vpc.lab and id = actual VPC ID, review plan, reconcile configuration; apply only intended import/change. Use owned lab resource only.
</details>

## Common misconception and corrective example

A lifecycle rule is not recovery: removed configuration or external deletion can bypass it.

## Retrieval quiz — answer before opening

Import vs create? Is prevent_destroy backup? Why separate state?

<details><summary>Answers with explanations</summary>

Adopt vs provision; no; isolate environments and credentials.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 4](./04-modules-reusability.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
