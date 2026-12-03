# 2. GitLab Runner Architecture

[Course index](README.md)

**Objective:** Understand how GitLab Runner receives and executes CI/CD jobs.

## Tutorial

GitLab queues jobs; runners poll and execute them. Instance/group/project runners differ by scope. Shell runs on host; Docker uses a container. Tags must all match; protected runners may restrict refs. Inspect project Settings > CI/CD > Runners.

```yaml
probe:
  image: alpine:3
  tags: [lab-docker]
  script:
    - uname -a
    - whoami
    - cat /etc/os-release
```

## Verify and troubleshoot

Push this job. Pending means no eligible runner; inspect online, paused, tags and protected refs. Remove tags or register a matching runner. Docker isolation is not a guarantee; never run untrusted jobs on privileged hosts.

## Practice checklist

- [ ] Explain the relationship between GitLab, runners, jobs, and executors.
- [ ] Compare shared, group, and project runners.
- [ ] Understand Shell and Docker executors.
- [ ] Identify when runner tags are required.
- [ ] Inspect runner status and job assignment.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
