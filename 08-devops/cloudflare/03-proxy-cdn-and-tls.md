# 03 — Proxy, CDN, Cache, and TLS

## 1. Cloudflare proxy in one picture

```mermaid
flowchart LR
    U[Browser] -->|HTTPS| CF[Cloudflare Edge]
    CF -->|HTTPS recommended| O[Origin]
```

There are two TLS connections to reason about:

1. visitor → Cloudflare;
2. Cloudflare → origin.

This is why TLS configuration at Cloudflare and TLS configuration on your server are related but not identical.

## 2. TLS modes

For production origins, prefer **Full (strict)** when possible.

```text
Visitor --HTTPS--> Cloudflare --HTTPS + cert validation--> Origin
```

The origin should present a valid certificate trusted by Cloudflare. This may be a normal public CA certificate or a Cloudflare Origin CA certificate, depending on your architecture.

Avoid designing around Flexible mode for normal production apps because Cloudflare→origin would be unencrypted HTTP.

## 3. Why Full (strict) matters

Without origin certificate verification, you can encrypt traffic but still fail to verify that Cloudflare is talking to the intended origin.

Security requires both:

```text
confidentiality + identity verification
```

## 4. CDN and caching

A CDN reduces work and latency by serving cacheable responses from edge locations.

```mermaid
sequenceDiagram
    participant U1 as User A
    participant CF as Cloudflare Edge
    participant O as Origin
    participant U2 as User B

    U1->>CF: GET /logo.png
    CF->>O: cache miss
    O-->>CF: logo.png
    CF-->>U1: logo.png
    U2->>CF: GET /logo.png
    CF-->>U2: cached logo.png
```

Static assets are the easiest case:

```text
/_next/static/*
/assets/*
/images/*
*.css
*.js
*.woff2
```

Dynamic HTML and APIs require careful cache rules.

## 5. Dangerous cache mistake

Imagine:

```http
GET /api/me
Cookie: SESSION=abc
```

If you accidentally cache a personalized response and serve it to another user, that is a serious data leak.

Never think:

> "Caching everything makes the app faster."

Think:

> "Is this representation safe to reuse for another request?"

## 6. Good cache candidates

Usually safer:

```text
versioned static assets
public images
public immutable files
public anonymous documentation
public product/catalog data when explicitly designed for shared caching
```

Usually bypass or carefully control:

```text
/auth/*
/api/me
patient data
checkout/payment
admin pages
responses using session cookies
private APIs
```

## 7. Cache headers

Your origin can communicate cache intent with headers such as:

```http
Cache-Control: public, max-age=60, s-maxage=300
```

or

```http
Cache-Control: private, no-store
```

Cloudflare Cache Rules can override or refine behavior, but origin cache headers should still express the application contract clearly.

## 8. WAF and rate limiting

A Web Application Firewall can block or challenge requests matching security rules before they reach your app.

Examples:

```text
suspicious exploit payload
known malicious IP behavior
unwanted countries for an internal-only surface
specific paths under attack
```

Rate limiting is useful for expensive or abuse-prone endpoints:

```text
POST /login
POST /otp/resend
POST /password-reset
POST /api/search
```

But edge rate limiting does not replace application-level business limits. For example, OTP attempts should also be enforced server-side against the account/challenge, not only per IP.

## 9. Protecting the origin

If your DNS record is proxied but anyone can still connect directly to the origin IP, attackers may bypass Cloudflare protections.

Common strategies:

- Cloudflare Tunnel, so the origin needs no public inbound HTTP port;
- firewall origin ingress to expected Cloudflare traffic where appropriate;
- Authenticated Origin Pulls for supported architectures;
- avoid leaking origin IP in old DNS, mail, logs, or unrelated services;
- separate mail and web infrastructure if necessary.

## 10. Nginx behind Cloudflare

Typical architecture:

```mermaid
flowchart LR
    U[User] --> CF[Cloudflare]
    CF --> N[Nginx]
    N --> F[Next.js]
    N --> A[API]
```

Nginx may still be valuable for:

- routing to local services;
- app-specific limits;
- serving files;
- local TLS/origin termination;
- request buffering;
- maintenance pages.

Cloudflare and Nginx are not necessarily competitors; they often operate at different layers.

## 11. Real client IP

Because Cloudflare is a reverse proxy, your server sees Cloudflare connecting to it. Configure your framework/proxy to trust Cloudflare's client-IP headers **only when the request really came through trusted Cloudflare infrastructure**.

Never blindly trust arbitrary forwarded IP headers directly from the public internet.

## What developers often miss

1. HTTPS to Cloudflare does not prove HTTPS to the origin.
2. `Full` and `Full (strict)` are not the same guarantee.
3. Cache bugs can become security bugs.
4. WAF cannot understand every business authorization rule.
5. Rate limiting by IP alone is weak for NAT, IPv6, distributed attackers, and account-specific abuse.
6. A proxied hostname does not automatically make the origin unreachable directly.
7. Forwarded client IP headers require a trust boundary.

## Exercises

- [ ] Explain the two TLS connections.
- [ ] Classify ten routes in your app as cacheable, non-cacheable, or conditional.
- [ ] Design a login rate-limit strategy using both Cloudflare and your backend.
- [ ] Draw how an attacker could bypass Cloudflare if your origin IP and port remain public.
