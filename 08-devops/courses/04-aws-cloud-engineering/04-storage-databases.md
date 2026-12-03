# 4. Storage & Databases

[Course index](README.md)

**Objective:** Understand common AWS storage and managed database services.

## Tutorial

S3 object storage, EBS block disk, RDS managed relational DB. Create unique private S3 bucket with public access blocked and default encryption. Replace YOUR_BUCKET.

```bash
echo hello > lab.txt
aws s3 cp lab.txt s3://YOUR_BUCKET/lab.txt
aws s3 ls s3://YOUR_BUCKET/
aws s3 cp s3://YOUR_BUCKET/lab.txt downloaded.txt
cmp lab.txt downloaded.txt
aws s3 rm s3://YOUR_BUCKET/lab.txt
```

## Verify and troubleshoot

Delete all versions/delete markers then bucket. EBS: attach small encrypted volume in same AZ, inspect lsblk; never format unknown disk; detach/delete. RDS: private subnet group, SG allows DB port only from app SG, encryption/backups, managed secret. Optional paid lab only after pricing; delete DB and unwanted snapshots.

## Practice checklist

- [ ] Create an S3 bucket.
- [ ] Upload and retrieve objects.
- [ ] Review bucket policies and public access settings.
- [ ] Understand storage classes and lifecycle rules.
- [ ] Learn the purpose of Amazon RDS.
- [ ] Understand database subnet groups and security group access.
- [ ] Avoid leaving paid database resources running after a lab.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
