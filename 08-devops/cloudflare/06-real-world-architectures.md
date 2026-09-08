# 06 — Real-World Cloudflare Architectures

## 1. Small SaaS on one VPS

```mermaid
flowchart LR
    U[Users] --> CF[Cloudflare]
    CF --> VPS[VPS public IP]
    VPS --> N[Nginx]
    N --> WEB[Next.js]
    N --> API[Spring Boot / Go]
    API --> DB[(PostgreSQL)]
```

Use:
- Cloudflare DNS
- proxied records
- Full (strict) TLS
- WAF / rate limiting
- cache static assets
- firewall/restrict origin where practical

Good for a small production system, but the VPS and database may still be single points of failure.

## 2. SaaS with Tunnel

```mermaid
flowchart LR
    U[Users] --> CF[Cloudflare]
    CF --> T[Cloudflare Tunnel]
    T --> C1[cloudflared A]
    T --> C2[cloudflared B]
    C1 --> N[Nginx / services]
    C2 --> N
    N --> APP[Application]
    APP --> DB[(PostgreSQL)]
```

Benefits:
- no public inbound app port required;
- origin IP is not the normal HTTP ingress;
- easy pairing with Access for private surfaces.

Still plan for app/database redundancy separately.

## 3. Frontend on Vercel + API elsewhere

```text
www.example.com -> Cloudflare -> Vercel
api.example.com -> Cloudflare -> AWS/VPS API
```

This is very common. DNS and edge policy can remain centralized while origins differ.

Be careful not to add unnecessary double caching or conflicting redirects between Cloudflare and the hosting platform.

## 4. AWS-style production

```mermaid
flowchart LR
    U[Users] --> CF[Cloudflare]
    CF --> ALB[AWS ALB]
    ALB --> APP1[App instance A]
    ALB --> APP2[App instance B]
    APP1 --> RDS[(RDS)]
    APP2 --> RDS
```

Cloudflare is the public edge. AWS still owns regional load balancing and application infrastructure.

## 5. Kubernetes

```text
User
 -> Cloudflare
 -> Tunnel or public load balancer
 -> Kubernetes ingress/gateway
 -> service
 -> pods
```

Cloudflare does not replace Kubernetes service discovery or internal cluster networking.

## 6. Internal operations

```mermaid
flowchart LR
    STAFF[Staff] --> ACCESS[Cloudflare Access]
    ACCESS --> T[Tunnel]
    T --> G[Grafana]
    T --> J[Jenkins]
    T --> A[Admin UI]
```

This is one of the highest-value Cloudflare patterns: reduce forgotten public admin surfaces.

## 7. Healthcare-style architecture example

```mermaid
flowchart TD
    PAT[Patient browser] --> CF[Cloudflare edge]
    DOC[Doctor browser] --> CF
    CF --> WEB[Web frontend]
    CF --> API[API gateway]
    API --> AUTH[Identity/Auth]
    API --> SVC[Business services]
    SVC --> DB[(PostgreSQL)]
    SVC --> REDIS[(Redis)]

    OPS[Operations staff] --> ACCESS[Cloudflare Access]
    ACCESS --> T[Tunnel]
    T --> MON[Grafana/internal tools]
```

Cloudflare can help with public edge security, but sensitive-data authorization, audit trails, encryption, retention, and application security still live deeper in the system.

## 8. Choosing a pattern

| Situation | Good starting pattern |
|---|---|
| Personal app | Cloudflare + managed host |
| One VPS | Cloudflare proxy + Nginx |
| Home lab | Tunnel + Access |
| Private admin tool | Access + Tunnel |
| Public API | Proxy + TLS + WAF + app rate limits |
| Multi-instance SaaS | Cloudflare + regional LB + multiple app instances |
| Kubernetes | Cloudflare + ingress/gateway or Tunnel |

## 9. Design questions

Before deploying, answer:

1. Is the origin publicly reachable?
2. If Cloudflare is bypassed, what protections remain?
3. Where does TLS terminate?
4. What is cached?
5. Which endpoints are abuse-prone?
6. Which apps should not be public?
7. Is `cloudflared` redundant?
8. Is the app redundant?
9. Is the database redundant/backed up?
10. How will you observe failures at each layer?
