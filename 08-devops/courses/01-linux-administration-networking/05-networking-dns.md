# Lesson 5 — Networking & DNS

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand how servers communicate and learn to diagnose network problems.

## 1. Core concepts

An IP identifies an interface; a CIDR prefix describes a network. Routing selects the next hop. DNS maps names to records; TCP establishes a connection, HTTP runs above transport and TLS protects HTTP. Diagnose from name resolution to route to port to HTTP.

## 2. Guided lab

On Linux: `ip addr`, `ip route`, `ping -c 3 1.1.1.1`, `dig example.com A`, `curl -v https://example.com`, `ss -lntp`. Calculate network and usable addresses for 192.168.10.0/24 and 192.168.10.64/26. Compare `dig` with the system resolver `getent hosts example.com`. Ping failure alone does not prove outage.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Explain IP addresses, subnet masks, gateways, ports, and routing.
- [ ] Inspect network interfaces and routes.
- [ ] Test connectivity using `ping` and `traceroute`.
- [ ] Inspect DNS records for a domain.
- [ ] Troubleshoot DNS resolution using `dig` or `nslookup`.
- [ ] Test HTTP requests using `curl`.
- [ ] Use `ss` to identify which process is listening on a port.
- [ ] Diagnose a simulated DNS or connectivity failure.

**📺 YouTube search:** `subnetting explained` · `dns explained dig`

**🤖 AI prompts:**

- *"Give me 5 subnetting problems of increasing difficulty and check my answers."*
- *"Simulate a 'website not loading' problem. Ask me what command I'd run at each step."*

## 4. Troubleshooting exercise

Name resolves but curl times out. Inspect routing and TCP reachability, firewall and target listener before blaming DNS. Compare a known working hostname.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. How many addresses in /26?
2. What is a gateway?
3. What distinguishes DNS failure from HTTP 502?

<details>
<summary>Answer guide (open after attempting)</summary>

64 total; next hop for other networks; DNS cannot resolve while 502 is an HTTP response from a gateway.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/
