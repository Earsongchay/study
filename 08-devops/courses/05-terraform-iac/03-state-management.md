# 3. State Management

[Course index](README.md)

**Objective:** Understand how Terraform tracks infrastructure and how to protect state.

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
