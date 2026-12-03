# 3. VPC & Networking

[Course index](README.md)

**Objective:** Understand how AWS networks isolate and connect cloud resources.


## Learning session — 25–40 minutes

**Recall (2 min):** What is the CIDR network range 10.0.0.0/24?

<details><summary>Check recall</summary>

256 addresses, provider reserves some; /24 fixes 24 network bits.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Create sandbox VPC, public/private subnets and public route table.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

VPC is logical network, subnet belongs to one AZ, route table selects next hop. Create VPC 10.20.0.0/16, public subnet 10.20.1.0/24 and private 10.20.2.0/24. Attach internet gateway; public route table 0.0.0.0/0 to IGW and associate public subnet. Private table local route only. Launch lab EC2 if budget allows.

```bash
ip addr
ip route
curl -I https://example.com
```

## Verify and troubleshoot

Public subnet alone does not assign public IP. SG stateful, NACL stateless. NAT gateway costs money; omit for basic lab. Cleanup instance, custom SG, IGW, subnets, route tables and VPC. Private outbound requires NAT or suitable endpoints.

## Practice checklist

- [ ] Understand VPCs and CIDR ranges.
- [ ] Create a VPC.
- [ ] Create public and private subnets.
- [ ] Configure route tables.
- [ ] Understand Internet Gateways and NAT Gateways.
- [ ] Configure security groups and network ACLs.
- [ ] Trace how traffic reaches an EC2 instance.
- [ ] Troubleshoot a deliberately incorrect route or security rule.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Draw packet path from public instance to internet and explain why private subnet cannot use the same route automatically.

<details><summary>Worked solution and expected evidence</summary>

Instance needs public address, associated route table with default IGW route, SG/NACL and IGW attachment. Private table has local route only; NAT/endpoints require explicit design.
</details>

## Common misconception and corrective example

Route table association matters more than subnet name. Check actual route before adding resources.

## Retrieval quiz — answer before opening

What defines public subnet? SG vs NACL? Why avoid NAT in small lab?

<details><summary>Answers with explanations</summary>

IGW route; stateful vs stateless; recurring costs.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input or explain a budget-limited alternative.
- [ ] In 7 days: combine with [lesson 2](./02-ec2-linux-on-aws.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
