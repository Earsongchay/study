# 3. VPC & Networking

[Course index](README.md)

**Objective:** Understand how AWS networks isolate and connect cloud resources.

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
