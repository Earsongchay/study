# 02 — DNS and Using Cloudflare With a Domain Bought Elsewhere

## 1. The normal setup

Assume you bought:

```text
example.com
```

from Namecheap, GoDaddy, Porkbun, or another registrar.

You can still use Cloudflare as authoritative DNS.

```mermaid
flowchart LR
    R[Registrar] -->|"delegate nameservers"| CF[Cloudflare DNS]
    CF --> A["A api -> 203.0.113.10"]
    CF --> C["CNAME www -> host.example"]
    U[User] --> CF
```

The registrar remains responsible for ownership/renewal. Cloudflare becomes responsible for answering authoritative DNS queries.

## 2. Setup steps

1. Create/add the domain in Cloudflare.
2. Cloudflare scans/imports DNS records. Review them carefully.
3. Cloudflare gives you two authoritative nameservers, for example:

```text
alice.ns.cloudflare.com
bob.ns.cloudflare.com
```

4. Open your registrar dashboard.
5. Replace the registrar's current nameservers with the Cloudflare-assigned nameservers.
6. Wait for delegation to propagate.
7. Verify the Cloudflare zone becomes active.
8. Recheck website, API, email, verification, and other records.
9. Enable DNSSEC when the setup is stable and follow Cloudflare's registrar instructions if a DS record is required.

Do not blindly delete old MX/TXT records during migration. A website may still work while email silently breaks.

## 3. DNS record types you should know

### A

Maps a hostname to IPv4.

```text
A  api.example.com  203.0.113.10
```

### AAAA

Maps a hostname to IPv6.

```text
AAAA  api.example.com  2001:db8::10
```

### CNAME

Maps one hostname to another hostname.

```text
CNAME  www.example.com  example.pages.dev
```

### MX

Routes email.

```text
MX  example.com  mail.provider.com  priority=10
```

### TXT

Stores text metadata. Common uses:

- domain ownership verification;
- SPF;
- DKIM-related records;
- DMARC;
- vendor verification.

## 4. Orange cloud vs gray cloud

Cloudflare DNS records can be **proxied** or **DNS-only** for supported record types.

### Proxied — orange cloud

```text
User -> Cloudflare -> origin
```

Cloudflare's reverse proxy is in the HTTP/HTTPS path.

Useful for public web apps and APIs when you want Cloudflare's edge capabilities.

### DNS-only — gray cloud

```text
User -> DNS answer -> origin directly
```

Cloudflare answers DNS, but it does not proxy the application connection.

Use DNS-only when the protocol/service should connect directly or the integration requires it.

## 5. Example production zone

```text
example.com          CNAME  web-host.example      Proxied
www.example.com      CNAME  example.com           Proxied
api.example.com      A      203.0.113.10           Proxied
admin.example.com    CNAME  <tunnel>.cfargotunnel.com  Proxied/Tunnel
mail.example.com     A      198.51.100.20          DNS only
example.com          MX     mail.example.com       DNS record
example.com          TXT    "v=spf1 ..."           DNS record
```

Mail-related records are a classic place where beginners make mistakes. Do not assume every hostname should be orange-cloud proxied.

## 6. Root/apex domain

The apex is:

```text
example.com
```

A subdomain is:

```text
www.example.com
api.example.com
```

Cloudflare supports CNAME flattening behavior at the zone apex, which is useful when your hosting platform gives you a hostname rather than a fixed IP.

## 7. TTL

TTL means how long recursive resolvers may cache a DNS answer.

```text
TTL = 300 seconds
```

does not mean all clients will refresh at exactly five minutes, but it is the caching policy of the record response.

During migrations, shorter TTLs can reduce the duration of stale answers, but Cloudflare proxied records abstract some of this because visitors receive Cloudflare addresses.

## 8. DNSSEC

DNSSEC helps resolvers verify that DNS answers are authentic and were not modified in transit.

Conceptually:

```text
DNS root
  -> .com
     -> example.com
        -> signed DNS records
```

With a registrar different from your DNS provider, enabling DNSSEC may involve publishing a DS record at the registrar. Follow the exact Cloudflare workflow for your zone.

A bad DS configuration can make the entire domain appear broken to validating resolvers, so treat DNSSEC changes carefully.

## 9. Migration checklist

Before switching nameservers, inventory:

```text
[ ] A / AAAA
[ ] CNAME
[ ] MX
[ ] TXT
[ ] SPF
[ ] DKIM
[ ] DMARC
[ ] verification records
[ ] subdomains
[ ] API endpoints
[ ] staging/admin domains
[ ] third-party SaaS records
```

Then verify after cutover:

```bash
nslookup example.com
nslookup api.example.com
```

On Linux/macOS, `dig` is usually more powerful:

```bash
dig example.com
dig NS example.com
dig MX example.com
dig TXT example.com
```

## 10. Common mistakes

1. Changing A records at the registrar after Cloudflare is authoritative. Once Cloudflare owns authoritative DNS, edit the records in Cloudflare.
2. Deleting mail records during DNS migration.
3. Proxying a service that should remain DNS-only.
4. Thinking nameserver propagation and HTTP cache are the same thing.
5. Enabling DNSSEC at one side but not completing the chain at the registrar.
6. Pointing both `www` and apex incorrectly and creating redirect loops.
7. Leaving forgotten DNS records that expose the origin IP.

## Interview check

Explain this sentence:

> "I bought the domain from Namecheap, delegated authoritative DNS to Cloudflare, proxied the web/API records through Cloudflare, and left the mail host DNS-only."

If you can explain every part, you understand the core DNS model.
