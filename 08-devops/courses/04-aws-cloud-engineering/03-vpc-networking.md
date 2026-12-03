# Lesson 3 — VPC & Networking

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand how AWS networks isolate and connect cloud resources.

## 1. Core concepts

VPC is a logical network; subnets belong to one AZ. Route tables choose paths, internet gateway provides public internet routing when addressing permits, NAT provides outbound IPv4 for private subnets and costs money. Security groups are stateful; NACLs stateless.

## 2. Guided lab

Sketch a VPC 10.20.0.0/16 with public 10.20.1.0/24 and private 10.20.2.0/24. Create VPC/subnets/route tables in sandbox; attach IGW only if needed; avoid NAT for basic lab. Inspect association and routes. Delete dependencies afterward.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Understand VPCs and CIDR ranges.
- [ ] Create a VPC.
- [ ] Create public and private subnets.
- [ ] Configure route tables.
- [ ] Understand Internet Gateways and NAT Gateways.
- [ ] Configure security groups and network ACLs.
- [ ] Trace how traffic reaches an EC2 instance.
- [ ] Troubleshoot a deliberately incorrect route or security rule.

**📺 YouTube search:** `aws vpc explained public private subnet` · `aws nat gateway internet gateway`

**🤖 AI prompts:**

- *"Describe in text the network path from the internet to an EC2 instance in a private subnet."*
- *"Give me a broken VPC scenario (wrong route or rule) and let me find the problem."*

## 4. Troubleshooting exercise

Public subnet instance has no internet: verify route to IGW, public address, security group, NACL and DNS.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What defines public subnet?
2. SG vs NACL?
3. Why avoid overlapping CIDRs?

<details>
<summary>Answer guide (open after attempting)</summary>

Route to IGW; stateful instance-level vs stateless subnet-level; ambiguous routing.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.aws.amazon.com/
