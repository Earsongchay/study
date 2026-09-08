# 09 — Troubleshooting Cheat Sheet

Use this order when Cloudflare-backed traffic fails.

## 1. Check DNS

```bash
nslookup example.com
nslookup api.example.com
```

or:

```bash
dig example.com
dig api.example.com
dig NS example.com
```

Ask:
- Are the authoritative nameservers correct?
- Does the hostname exist?
- Is it proxied or DNS-only as intended?

## 2. Check HTTPS from outside

```bash
curl -I https://example.com
curl -v https://api.example.com/health
```

Ask:
- Does TLS succeed?
- Is there a redirect loop?
- What HTTP status is returned?

## 3. Check origin locally

On the server:

```bash
curl http://localhost:3000
curl http://localhost:8080/health
```

If local origin fails, Cloudflare cannot fix the application.

## 4. Check listening ports

```bash
ss -lntp
```

or on some systems:

```bash
netstat -lntp
```

Common mistake:

```text
app listens on 127.0.0.1:3000
cloudflared is in another container
```

The connector may not be able to reach that loopback interface.

## 5. Docker networking mistake

Inside `cloudflared` container:

```text
localhost = cloudflared container
```

not your `web` container.

Use the Docker service name when both share a Docker network:

```text
http://web:3000
```

## 6. Tunnel status

Check whether:
- `cloudflared` process/container is running;
- the tunnel/connector is healthy;
- credentials/token are valid;
- configured hostname points to the correct service;
- local DNS/network allows cloudflared outbound connectivity.

## 7. TLS origin problems

If using direct proxied origin traffic:

```text
Browser HTTPS succeeds to Cloudflare
but Cloudflare cannot validate/reach origin HTTPS
```

Review:
- SSL/TLS mode;
- origin certificate validity;
- hostname on certificate;
- firewall;
- port 443 reachability.

Prefer fixing the origin and using Full (strict), not weakening TLS as a permanent workaround.

## 8. Redirect loop

Classic causes:
- origin forces HTTPS but believes Cloudflare request is HTTP;
- conflicting redirects at hosting platform and Cloudflare;
- old Flexible-style setup assumptions;
- `www` → apex and apex → `www` rules fighting each other.

Trace with:

```bash
curl -IL https://example.com
```

## 9. Cache confusion

If users see old content:

Ask:
- Browser cache?
- Cloudflare cache?
- upstream CDN/host cache?
- application cache?
- Redis?
- stale database read?

Do not purge everything before you identify the layer.

## 10. Access denial

If an internal app works locally but Cloudflare denies access, inspect:
- Access application hostname;
- allow/deny policy order;
- identity-provider account;
- group/email match;
- service-token headers for machines.

## Debugging mental model

```text
DNS works?
  ↓
Cloudflare reachable?
  ↓
Cloudflare policy allows request?
  ↓
Tunnel/origin connection healthy?
  ↓
Reverse proxy healthy?
  ↓
Application healthy?
  ↓
Database/dependency healthy?
```

Always find the first broken layer.
