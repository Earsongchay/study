# 4. Storage & Databases

[Course index](README.md)

**Objective:** Understand common AWS storage and managed database services.


## Learning session — 25–40 minutes

**Recall (2 min):** What persists after deleting a Linux process?

<details><summary>Check recall</summary>

Files on persistent storage, not process memory.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Upload/download dummy object, verify cmp, inspect bucket privacy.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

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


## Independent challenge — transfer the skill

Choose storage for uploaded images, OS disk and PostgreSQL database; define access boundaries.

<details><summary>Worked solution and expected evidence</summary>

S3 for objects, EBS for boot disk, RDS for managed DB; private S3, scoped roles, encrypted disk, DB SG only app SG. Clean up versions and snapshots.
</details>

## Common misconception and corrective example

Never format an unidentified EBS device. Verify device, attachment and absence of needed data first.

## Retrieval quiz — answer before opening

Object vs block? Is encryption authorization? Why private DB subnet?

<details><summary>Answers with explanations</summary>

Keyed objects vs disk; no; reduce network exposure.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with [lesson 3](./03-vpc-networking.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
