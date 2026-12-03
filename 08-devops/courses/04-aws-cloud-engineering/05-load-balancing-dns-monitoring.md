# 5. Load Balancing, DNS & Monitoring

[Course index](README.md)

**Objective:** Understand how applications receive traffic and how AWS resources are monitored.

## Tutorial

ALB listener routes to healthy targets. In sandbox create two lab EC2 instances with nginx in separate AZs, target group HTTP:80 health /, register both. Create ALB only after cost review, two public subnets, SG allows client IP on 80, target SG allows ALB SG.

```bash
curl -I http://ALB_DNS_NAME
# On one lab instance:
sudo systemctl stop nginx
```

## Verify and troubleshoot

Wait unhealthy target; curl ALB should still work. Route 53 alias A to ALB for owned domain (hosted zone costs); CloudWatch CPUUtilization and optional alarm. Diagnose unhealthy target via path, port, matcher, SG. Delete ALB, target group, instances, alarms, dedicated zone.

## Practice checklist

- [ ] Understand Application Load Balancers.
- [ ] Create a basic load balancer lab if budget permits.
- [ ] Configure target groups and health checks.
- [ ] Learn the purpose of Route 53.
- [ ] Understand DNS records and routing policies.
- [ ] Explore CloudWatch metrics, logs, and alarms.
- [ ] Troubleshoot an unhealthy target in a test environment.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
