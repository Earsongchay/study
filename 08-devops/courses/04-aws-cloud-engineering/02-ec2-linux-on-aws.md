# Lesson 2 — EC2 & Linux on AWS

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Launch, access, and manage virtual servers in AWS.

## 1. Core concepts

EC2 is virtual compute; AMIs define starting images, EBS persists block data, security groups are stateful firewalls. Instance roles provide AWS credentials. Stopping instances may leave charged volumes or IPs.

## 2. Guided lab

In sandbox, choose low-cost instance after pricing check, attach minimal role if needed, restrict SSH to your IP or use authorized Session Manager. Connect, run `uname -a`, `df -h`, install lab nginx, inspect status. Terminate and verify volumes/public IP resources are removed.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Launch an EC2 instance using a suitable low-cost option.
- [ ] Select and understand an Amazon Machine Image.
- [ ] Connect to the instance securely.
- [ ] Configure security group rules.
- [ ] Install and run a web server on EC2.
- [ ] Review instance status checks and system logs.
- [ ] Stop or terminate lab resources when finished.

**📺 YouTube search:** `aws ec2 tutorial` · `aws security groups explained`

**🤖 AI prompts:**

- *"Before I start this EC2 lab, list every resource that can cost money and how to delete it."*
- *"I can't SSH into my EC2 instance. Give me a troubleshooting checklist."*

## 4. Troubleshooting exercise

SSH timeout: inspect instance state, route, public IP, security group, NACL and host firewall. Use console/SSM if configured.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. AMI vs instance?
2. Does stop remove EBS?
3. Why instance role?

<details>
<summary>Answer guide (open after attempting)</summary>

Image vs running VM; no; temporary credentials without hardcoded keys.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.aws.amazon.com/
