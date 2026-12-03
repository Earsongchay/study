# Lesson 6 — Deploy an Application on AWS

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Combine AWS compute, networking, access control, and monitoring in one deployment.

## 1. Core concepts

A cloud deployment combines identity, network, compute, storage, app configuration and observability. Least privilege, cost control, repeatability and recovery matter more than service count.

## 2. Guided lab

Deploy a small sample web app on one sandbox EC2 instance, with restricted access and health endpoint. Record architecture, deployment commands, restart procedure, and estimated costs. If exposing publicly use controlled domain/TLS. Verify app, reboot/recover, and terminate all resources including volumes, snapshots, IPs and logs as appropriate.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Design a simple architecture for a sample application.
- [ ] Deploy the application to EC2.
- [ ] Configure network access using security groups.
- [ ] Connect a domain if available.
- [ ] Enable HTTPS using an appropriate architecture.
- [ ] Configure basic CloudWatch monitoring.
- [ ] Document the architecture and security choices.
- [ ] Delete or stop resources that are no longer needed.

**📺 YouTube search:** `deploy web app on aws ec2` · `aws architecture diagram beginner`

**🤖 AI prompts:**

- *"Review my AWS architecture for security, cost and single points of failure."*
- *"Help me write a cleanup checklist so nothing keeps charging me after the lab."*

## 4. Troubleshooting exercise

After reboot app is unavailable: inspect service enablement, logs, environment, port and security groups. Document root cause.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Which parts are billable?
2. Where should secrets live?
3. What proves recovery?

<details>
<summary>Answer guide (open after attempting)</summary>

Check region/service pricing; managed secrets/temporary roles; health checks and successful request after restoration.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.aws.amazon.com/
