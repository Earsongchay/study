# Lesson 5 — Load Balancing, DNS & Monitoring

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand how applications receive traffic and how AWS resources are monitored.

## 1. Core concepts

An ALB routes HTTP using listeners, rules and healthy targets; Route 53 provides DNS; CloudWatch collects metrics, logs and alarms. Load balancers, hosted zones and logs can cost money.

## 2. Guided lab

Draw client -> DNS -> ALB -> target group -> EC2. In a budgeted sandbox create an ALB only if needed; otherwise practice with architecture and existing EC2 CloudWatch metrics. If created, verify target health, listener and SG chain, then delete ALB and associated resources. Configure a test alarm only after checking pricing.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Understand Application Load Balancers.
- [ ] Create a basic load balancer lab if budget permits.
- [ ] Configure target groups and health checks.
- [ ] Learn the purpose of Route 53.
- [ ] Understand DNS records and routing policies.
- [ ] Explore CloudWatch metrics, logs, and alarms.
- [ ] Troubleshoot an unhealthy target in a test environment.

**📺 YouTube search:** `aws application load balancer tutorial` · `aws cloudwatch alarms`

**🤖 AI prompts:**

- *"Explain how an ALB, target groups and health checks work together."*
- *"My target is unhealthy. Walk me through how to diagnose it with hints only."*

## 4. Troubleshooting exercise

Target unhealthy: inspect health path, port, security group and app response; check that HTTP success matcher is correct.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What is target group?
2. DNS vs load balancer?
3. Metric vs alarm?

<details>
<summary>Answer guide (open after attempting)</summary>

Backend set; name resolution vs request distribution; observed value vs evaluation/notification.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.aws.amazon.com/
