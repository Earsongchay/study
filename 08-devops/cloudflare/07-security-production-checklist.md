# 07 — Production Security Checklist

Use this before calling a Cloudflare-backed deployment production-ready.

## DNS

```text
[ ] Only required records exist
[ ] Mail records were not accidentally proxied
[ ] Old origin-revealing records were removed
[ ] DNSSEC is enabled correctly if used
[ ] Staging/admin hostnames are intentional
```

## TLS

```text
[ ] Visitor HTTPS enabled
[ ] Cloudflare SSL/TLS mode uses Full (strict) where possible
[ ] Origin certificate is valid
[ ] HTTP redirects to HTTPS intentionally
[ ] No redirect loop between Cloudflare and origin
```

## Origin exposure

```text
[ ] Origin public IP exposure is understood
[ ] Direct-origin HTTP access is restricted where practical
[ ] Tunnel used for services that do not need public inbound ports
[ ] Firewall rules documented
[ ] Old DNS/history does not trivially expose origin
```

## WAF and abuse

```text
[ ] Managed WAF rules reviewed/enabled as appropriate
[ ] Login protected against abuse
[ ] OTP resend/verify protected in app and edge
[ ] Expensive search/export endpoints considered for rate limits
[ ] Custom rules tested before broad blocking
```

Do not create a rule such as “block all requests from country X” without validating business requirements, staff access, integrations, and false positives.

## Caching

```text
[ ] Static assets can cache
[ ] Authenticated/personalized endpoints do not accidentally cache
[ ] Sensitive responses use appropriate Cache-Control
[ ] Cache Rules are explicit for special cases
[ ] Purge/deployment behavior understood
```

## Tunnel

```text
[ ] Tunnel tokens/credentials are secrets
[ ] cloudflared runs as a managed/restarted service
[ ] Multiple connectors used if availability requires it
[ ] Local services are not accidentally exposed on 0.0.0.0/public ports
[ ] Tunnel monitoring exists
```

## Zero Trust

```text
[ ] Admin/staging/monitoring tools have access policy
[ ] Identity provider uses MFA
[ ] Service automation uses machine credentials, not employee passwords
[ ] Application authorization still exists behind Access
[ ] Account recovery procedures are documented
```

## Application

Cloudflare does **not** remove these requirements:

```text
[ ] authentication
[ ] object-level authorization
[ ] CSRF protections where applicable
[ ] input validation
[ ] secure session/cookie configuration
[ ] secrets management
[ ] database least privilege
[ ] backups and restore testing
[ ] audit logs
[ ] application monitoring
```

## Observability

When a user says "the site is down", determine which layer failed:

```text
1. registrar/delegation
2. authoritative DNS
3. Cloudflare edge/policy
4. Tunnel or public origin connection
5. Nginx/load balancer
6. application
7. database/dependency
```

Record at minimum:

- application request ID;
- Cloudflare request metadata/IDs useful for support/debugging;
- origin access/error logs;
- app latency/error rate;
- tunnel health if used.

## Secret rule

Never commit:

```text
Cloudflare API token
Tunnel token
Tunnel credentials JSON
Origin private key
DNS provider credentials
.env production values
```

Use a secret manager or deployment platform secret store.

## Senior-level questions

- Why is a proxied DNS record not enough to protect an origin?
- What is the difference between WAF rate limiting and business-level account rate limiting?
- How could a cache rule leak patient/user data?
- Why does Full (strict) provide a stronger origin guarantee than encrypted-but-unverified TLS?
- What happens if your only cloudflared connector dies?
- How would you migrate Cloudflare DNS without breaking email?
