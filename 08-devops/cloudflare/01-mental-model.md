# 01 — Cloudflare Mental Model

## 1. What problem does Cloudflare solve?

Without Cloudflare, a simple deployment can look like this:

```mermaid
flowchart LR
    U[User] --> DNS[DNS provider]
    DNS --> IP["203.0.113.10"]
    IP --> N["Nginx on VPS"]
    N --> APP[Application]
```

The browser discovers your server IP through DNS and connects directly to the VPS.

That is simple, but your origin is directly exposed. Your server must handle TLS, abusive traffic, bots, DDoS traffic, caching, request filtering, and every visitor connection itself.

Cloudflare can insert its global network in front:

```mermaid
flowchart LR
    U[User] --> DNS[Cloudflare DNS]
    DNS --> EDGE["Cloudflare Edge IP"]
    EDGE -->|"proxy request"| O["Origin server"]
```

For a **proxied** DNS record, DNS usually gives the visitor Cloudflare addresses rather than your origin address. Cloudflare receives the HTTP/HTTPS request first, applies configured security/performance behavior, and then contacts your origin if needed.

## 2. The five things developers often mix up

### Registrar

A registrar is where the domain registration is managed.

Examples: Cloudflare Registrar, Namecheap, GoDaddy, Porkbun, Gandi.

If you bought `myapp.com` at another registrar, you can still use Cloudflare. You normally change the domain's authoritative nameservers at the registrar to the two nameservers Cloudflare assigned to the zone.

### Authoritative DNS

The authoritative DNS provider stores records such as:

```text
A      api.myapp.com   -> 203.0.113.10
CNAME  www.myapp.com   -> myapp.pages.dev
MX     myapp.com       -> mail provider
TXT    myapp.com       -> verification / SPF / other metadata
```

After a standard/full Cloudflare setup, these records are managed in Cloudflare DNS.

### Proxy / reverse proxy

A reverse proxy receives a request on behalf of an origin.

```text
browser -> Cloudflare -> Nginx -> app
```

Cloudflare is therefore not just “DNS” when the orange cloud is enabled. It becomes part of the request path.

### Origin

The origin is the backend system that ultimately serves the request when Cloudflare cannot or should not serve it at the edge.

It might be:

- one VPS;
- Nginx;
- an AWS Application Load Balancer;
- Kubernetes ingress;
- a Next.js server;
- a Spring Boot API;
- an object-storage endpoint;
- another managed host.

### CDN / edge

Cloudflare operates globally distributed edge locations. Cacheable content can be served closer to users instead of being fetched from your origin for every request.

```mermaid
flowchart TD
    O["Origin in Singapore"]
    O --> CF[Cloudflare network]
    CF --> PNH["Edge near Phnom Penh user"]
    CF --> PAR["Edge near Paris user"]
    CF --> NYC["Edge near New York user"]
```

## 3. Request lifecycle

Assume:

```text
https://api.example.com/products
```

and `api.example.com` is a proxied Cloudflare record.

```mermaid
sequenceDiagram
    participant B as Browser
    participant D as DNS
    participant C as Cloudflare Edge
    participant O as Origin

    B->>D: Resolve api.example.com
    D-->>B: Cloudflare anycast address
    B->>C: HTTPS GET /products
    C->>C: TLS / WAF / rules / cache decision
    alt cache hit
        C-->>B: Cached response
    else needs origin
        C->>O: Request to origin
        O-->>C: API response
        C-->>B: API response
    end
```

This gives a powerful debugging rule:

> A Cloudflare-hosted application can have separate problems at DNS, visitor→Cloudflare, Cloudflare edge processing, Cloudflare→origin, and inside the origin application.

Do not debug all of them as “the server is down.”

## 4. Cloudflare is not magic hosting

A common beginner mistake is:

> “I pointed my domain to Cloudflare, so Cloudflare hosts my backend now.”

No. In the typical proxy model, your application still runs somewhere else.

Cloudflare does have compute/storage products such as Workers, Pages, R2, D1 and others, but that is a separate architecture choice.

## 5. What Cloudflare is useful for in real projects

### Public website

```text
User
  -> Cloudflare DNS
  -> Cloudflare TLS + CDN + WAF
  -> Vercel / VPS / load balancer
  -> web app
```

### API

```text
Mobile app
  -> api.example.com
  -> Cloudflare
     - DDoS protection
     - WAF
     - rate limiting
     - TLS
  -> API gateway / Nginx
  -> Spring Boot / Go / Node
  -> DB
```

### Internal admin portal

```text
Employee
  -> admin.example.com
  -> Cloudflare Access authentication
  -> Cloudflare Tunnel
  -> private admin app
```

The admin server does not need a public inbound port.

### Home lab

```text
Internet
  -> Cloudflare
  -> Tunnel
  -> cloudflared on home machine
  -> 192.168.1.50:8080
```

This avoids router port forwarding for the published application.

## 6. What Cloudflare does not replace

Cloudflare does not automatically replace:

- application authentication and authorization;
- database security;
- backups;
- proper network segmentation;
- secure code;
- observability inside your app;
- infrastructure redundancy;
- origin patching;
- secrets management.

A WAF in front of a broken authorization model still leaves you with a broken authorization model.

## 7. Real production mental model

Think in layers:

```text
LAYER 1  Domain registration
         who controls example.com?

LAYER 2  DNS
         where should api.example.com resolve?

LAYER 3  Cloudflare edge
         TLS, proxy, cache, WAF, DDoS, rules

LAYER 4  Origin ingress
         Tunnel / firewall / load balancer / Nginx

LAYER 5  Application
         Next.js / Go / Spring Boot / etc.

LAYER 6  Data
         PostgreSQL / Redis / object storage
```

When designing or debugging, move through these layers in order.

## What developers often miss

1. The registrar and DNS provider can be different companies.
2. A Cloudflare DNS record can exist but be DNS-only; then Cloudflare's HTTP proxy protections are not in the path.
3. Proxying HTTP traffic does not automatically hide an origin IP if you leak it elsewhere.
4. Cloudflare protects traffic that actually passes through Cloudflare; direct-origin access can bypass edge controls unless you restrict the origin or use Tunnel.
5. CDN caching is a correctness decision, not only a performance switch.
6. Cloudflare TLS involves two logical connections: visitor→Cloudflare and Cloudflare→origin.

## Exercises

- [ ] Draw your current project's request path from domain to database.
- [ ] Identify registrar, authoritative DNS provider, Cloudflare edge, origin, and app runtime.
- [ ] Explain what changes when a record switches from proxied to DNS-only.
- [ ] Explain why Cloudflare cannot fix an IDOR/BOLA bug in your application authorization logic.

## Next

Continue with [02 — DNS and domain configuration](./02-dns-and-domain.md).
