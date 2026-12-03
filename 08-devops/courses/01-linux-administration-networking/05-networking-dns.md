# Lesson 5 — Networking & DNS

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Understand how servers communicate and learn to diagnose network problems.

## 1. Network model
Ethernet/Wi-Fi transports frames on a link; IP routes packets; TCP provides reliable ordered streams; UDP sends datagrams; HTTP is application protocol; TLS encrypts/authenticates connections. A socket is address + port + protocol. DNS usually uses UDP/TCP 53.

## 2. IPv4 and subnetting
IPv4 is 32 bits. CIDR /24 leaves 8 host bits: 2^8=256 addresses, typically 254 usable. /26 leaves 6: 64 addresses, typically 62 usable. For 192.168.10.64/26 network=.64, broadcast=.127, hosts=.65–.126. /31 and /32 have special uses.
```bash
ip -br addr
ip route
ip route get 1.1.1.1
```
Default route is used when no more-specific route matches. Private ranges: 10/8, 172.16/12, 192.168/16. NAT may translate private addresses for internet access.

## 3. Connectivity
```bash
sudo apt install -y iputils-ping traceroute dnsutils curl
ping -c 3 1.1.1.1
traceroute example.com
ss -lntp
curl -v --connect-timeout 5 https://example.com
```
Ping uses ICMP; firewalls may block it even when HTTPS works. ss -lntp lists listening TCP ports and processes when permitted. curl -v shows DNS, TCP, TLS and HTTP details.

## 4. DNS
Recursive resolver queries authoritative servers; caches honor TTL. A=IPv4, AAAA=IPv6, CNAME=alias, MX=mail, TXT=text, NS=nameserver.
```bash
dig example.com A
dig example.com AAAA
dig example.com NS
dig +short example.com
getent hosts example.com
cat /etc/resolv.conf
```
NOERROR with answer means record returned; NXDOMAIN means name does not exist; SERVFAIL indicates resolver/server failure. getent uses system resolver rules including hosts file.

## 5. Local HTTP experiment
```bash
mkdir -p ~/devops-lab/network
cd ~/devops-lab/network
echo 'network lab' > index.html
python3 -m http.server 8081 --bind 127.0.0.1
```
In second terminal: curl -i http://127.0.0.1:8081; ss -lntp | grep 8081. Expect HTTP 200 and network lab. Ctrl+C stops server; repeat curl and expect refused.

## Exercise and solution
Find subnet boundaries for 10.0.0.128/27; diagnose a site that resolves but returns 502.
<details><summary>Solution</summary>

/27 leaves 5 bits: 32 addresses, network .128, broadcast .159, usable .129–.158. HTTP 502 proves an HTTP gateway responded; inspect upstream health, proxy configuration and error logs. DNS resolution alone does not prove app health.
</details>

## Review quiz

1. How many addresses in /26?
2. What is a gateway?
3. What distinguishes DNS failure from HTTP 502?

<details>
<summary>Answer guide (open after attempting)</summary>

64 total; next hop for other networks; DNS cannot resolve while 502 is an HTTP response from a gateway.

</details>

## Completion checklist

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/
