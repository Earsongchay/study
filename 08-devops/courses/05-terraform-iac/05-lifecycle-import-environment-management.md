# 5. Lifecycle, Import & Environment Management

[Course index](README.md)

**Objective:** Manage changes to existing infrastructure safely.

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
