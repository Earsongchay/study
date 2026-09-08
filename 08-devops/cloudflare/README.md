# Cloudflare — From Zero to Real-World Infrastructure

Cloudflare is easiest to understand as a **network layer that can sit between users and your infrastructure**.

It can be your authoritative DNS provider, reverse proxy, CDN, TLS edge, DDoS protection layer, WAF, rate limiter, Zero Trust access layer, and secure ingress through Cloudflare Tunnel. It is **not automatically your web host or database**.

> Khmer mental model: Cloudflare ជាស្រទាប់នៅមុខ server របស់យើង។ User មក Cloudflare មុន ហើយ Cloudflare ទើបបញ្ជូន request ទៅ origin/server។ វាអាចគ្រប់គ្រង DNS, HTTPS, cache, security និង tunnel បាន។

## What you will learn

```text
08-devops/cloudflare/
├── README.md
├── 01-mental-model.md
├── 02-dns-and-domain.md
├── 03-proxy-cdn-and-tls.md
├── 04-cloudflare-tunnel.md
├── 05-zero-trust-access.md
├── 06-real-world-architectures.md
├── 07-security-production-checklist.md
├── 08-hands-on-lab.md
├── 09-troubleshooting-cheatsheet.md
└── resources.md
```

## Recommended learning order

1. **Mental model** — registrar vs DNS vs hosting vs origin vs Cloudflare.
2. **DNS and domains** — A, AAAA, CNAME, MX, TXT, nameservers, DNSSEC, orange/gray cloud.
3. **Proxy/CDN/TLS** — what actually happens to an HTTP request.
4. **Tunnel** — expose private services without opening inbound ports.
5. **Zero Trust / Access** — protect internal tools behind identity checks.
6. **Real-world architectures** — VPS, Docker, Kubernetes, home lab, SaaS, APIs.
7. **Production security** — protect origin, TLS, WAF, rate limits, secrets.
8. **Hands-on lab** — build the architecture yourself.
9. **Troubleshooting** — debug DNS, TLS, tunnel, cache, and proxy problems.

## The architecture we will build toward

```mermaid
flowchart LR
    U["Users worldwide"] --> DNS["Cloudflare DNS"]
    DNS --> EDGE["Cloudflare Edge\nTLS + CDN + WAF + DDoS"]
    EDGE --> ORIGIN["Origin / Load Balancer"]
    ORIGIN --> APP["Application"]
    APP --> DB[("PostgreSQL")]
    APP --> REDIS[("Redis")]

    ADMIN["Developer / Staff"] --> ACCESS["Cloudflare Access"]
    ACCESS --> EDGE

    PRIVATE["Private server"] -->|"outbound cloudflared"| EDGE
```

Another common version removes the public origin completely:

```mermaid
flowchart LR
    U[User] --> CF["Cloudflare Edge"]
    CF --> T["Cloudflare Tunnel"]
    T --> C["cloudflared"]
    C --> N["Nginx / App :3000"]
    N --> DB[(Database)]
```

## A practical product map

| Need | Cloudflare feature |
|---|---|
| Domain resolves to your service | DNS |
| Hide origin IP for HTTP traffic | Proxy / Tunnel |
| HTTPS for visitors | Universal SSL / TLS |
| HTTPS Cloudflare → origin | Full (strict) TLS |
| Faster static assets | CDN / Cache |
| Block common web attacks | WAF |
| Limit abusive API/login traffic | Rate limiting |
| Block large DDoS traffic before origin | DDoS protection |
| Publish localhost/private server | Cloudflare Tunnel |
| Login wall for admin/internal apps | Cloudflare Access |
| Run code at Cloudflare edge | Workers |
| Object storage | R2 |
| Static/full-stack edge deployment | Pages / Workers platform |

## Important distinction

Buying a domain and hosting an application are separate things.

```text
Registrar     = owns/renews example.com for you
DNS provider  = says where example.com should go
Cloudflare    = can provide DNS + proxy/security/CDN
Hosting/VPS   = machine/platform where your app actually runs
Origin        = server Cloudflare eventually contacts
```

For example:

```text
Domain registrar: Namecheap
DNS:              Cloudflare
Frontend:         Vercel
API:              AWS / VPS
Database:         Supabase / RDS
Protection:       Cloudflare
```

The domain does **not** need to be purchased from Cloudflare for Cloudflare to manage its DNS.

## Goal of this module

By the end you should be able to look at a production architecture and answer:

- Where is DNS authoritative?
- Which records are proxied and why?
- What is the public origin attack surface?
- Where does TLS terminate?
- Is Cloudflare-to-origin traffic encrypted and verified?
- What is cached and what must never be cached?
- How do private/admin services get exposed safely?
- Where should rate limiting and WAF rules live?
- How would the system behave if `cloudflared`, the origin, or one region fails?

## Review

- Last reviewed: 2026-09-08
- Confidence: learning
