# 04 — Cloudflare Tunnel

## 1. What Tunnel is

Cloudflare Tunnel lets a private machine create an **outbound** connection to Cloudflare.

Instead of:

```text
Internet -> public IP -> open port 443 -> server
```

use:

```text
private server -> outbound cloudflared -> Cloudflare
                                ^
                                |
                         users arrive here
```

This is useful when you do not want to expose inbound ports or cannot easily port-forward.

Khmer mental model:

> Tunnel មិនមែន Cloudflare ចូលមក server របស់យើងទេ។ `cloudflared` នៅក្នុង server របស់យើង connect ចេញទៅ Cloudflare មុន។ ដូច្នេះ server អាច private ហើយមិនបាច់បើក inbound port សម្រាប់ web app។

## 2. Request flow

```mermaid
sequenceDiagram
    participant U as User
    participant C as Cloudflare Edge
    participant T as Cloudflare Tunnel
    participant D as cloudflared
    participant A as Local App

    D->>T: persistent outbound connections
    U->>C: GET https://admin.example.com
    C->>T: route request to tunnel
    T->>D: request through tunnel
    D->>A: http://localhost:3000
    A-->>D: response
    D-->>C: response
    C-->>U: HTTPS response
```

## 3. Example use cases

### Home lab

```text
admin.example.com
  -> Cloudflare
  -> Tunnel
  -> Raspberry Pi / PC
  -> localhost:3000
```

### Private server in a VPS

```text
api.example.com
  -> Cloudflare
  -> Tunnel
  -> Docker host
  -> nginx:80
  -> api:8080
```

### Internal tools

```text
jenkins.example.com
  -> Cloudflare Access
  -> Tunnel
  -> Jenkins private network
```

## 4. Named tunnel concept

A production setup normally uses a named/managed tunnel rather than a temporary quick tunnel.

Conceptually:

```text
Tunnel: production-web
Connector: cloudflared instance #1
Connector: cloudflared instance #2
Hostname: app.example.com
Service: http://nginx:80
```

Multiple `cloudflared` replicas/connectors can provide resilience so one connector process or host is not a single point of failure.

## 5. Example local configuration concept

A locally managed configuration commonly looks conceptually like:

```yaml
tunnel: YOUR_TUNNEL_ID
credentials-file: /etc/cloudflared/YOUR_TUNNEL_ID.json

ingress:
  - hostname: app.example.com
    service: http://localhost:3000

  - hostname: api.example.com
    service: http://localhost:8080

  - service: http_status:404
```

Cloudflare's dashboard-managed workflow can store routing/configuration centrally instead. Follow the current Cloudflare workflow for the type of tunnel you create.

## 6. Docker example

A common pattern:

```yaml
services:
  app:
    image: my-app
    expose:
      - "3000"

  cloudflared:
    image: cloudflare/cloudflared:latest
    command: tunnel --no-autoupdate run --token ${TUNNEL_TOKEN}
    restart: unless-stopped
```

Notice that the application does not need:

```yaml
ports:
  - "3000:3000"
```

for public internet access if only `cloudflared` needs to reach it over the Docker network.

Do not commit the tunnel token.

## 7. Tunnel vs port forwarding

### Traditional

```text
Router/VPS firewall
     |
open :443
     |
Nginx
     |
App
```

You must maintain a public inbound path.

### Tunnel

```text
App <- cloudflared -> Cloudflare
```

No public inbound application port is required for the tunneled service.

## 8. Tunnel vs VPN

Tunnel is not simply a generic VPN replacement.

For publishing an application:

```text
public hostname -> specific internal service
```

Cloudflare Tunnel is excellent.

For private network access, Cloudflare Zero Trust also supports network-routing patterns, but that is a broader design than publishing one HTTP hostname.

## 9. Tunnel + Nginx

You can still keep Nginx:

```mermaid
flowchart LR
    CF[Cloudflare] --> T[cloudflared]
    T --> N[Nginx]
    N --> WEB[Next.js :3000]
    N --> API[Go/Spring :8080]
```

Or route hostnames directly:

```text
app.example.com -> localhost:3000
api.example.com -> localhost:8080
```

Whether Nginx is useful depends on whether you need local reverse-proxy behavior, shared routing, buffering, static files, or other origin concerns.

## 10. High availability

Bad production architecture:

```text
Cloudflare -> one cloudflared process -> one server
```

If that process/server dies, the application is unavailable.

Stronger architecture:

```mermaid
flowchart TD
    CF[Cloudflare]
    CF --> C1[cloudflared A]
    CF --> C2[cloudflared B]
    C1 --> S[service/network]
    C2 --> S
```

Run multiple connectors where the workload's availability requires it.

Remember: redundant tunnels do not fix an application or database that is itself a single point of failure.

## 11. Security boundary

Tunnel removes a large class of public-origin exposure, but still secure:

- the Cloudflare account;
- tunnel credentials/tokens;
- the host running `cloudflared`;
- service-to-service permissions;
- application auth;
- Zero Trust policies;
- secrets and CI/CD.

If an attacker steals a powerful tunnel token, that is an infrastructure credential incident.

## 12. When I would use Tunnel

Strong candidates:

- admin dashboard;
- internal Grafana;
- home lab;
- small VPS where you want no inbound app ports;
- private Kubernetes/services;
- staging environment;
- SSH/private service access through a Zero Trust design.

For a high-volume production public system, Tunnel can still be valid, but decide based on architecture, availability, observability, operations, and network requirements rather than because Tunnel is fashionable.

## What developers often miss

1. Tunnel traffic starts with outbound connector connections.
2. Tunnel does not eliminate application authentication.
3. A single `cloudflared` instance can be a single point of failure.
4. Tunnel tokens are secrets.
5. Publishing an app and granting staff private-network access are different Zero Trust problems.
6. You do not need to expose Docker service ports publicly merely because the service is reachable by `cloudflared` internally.

## Exercises

- [ ] Expose a local demo app through a test tunnel.
- [ ] Draw where the public inbound firewall disappears compared with traditional port forwarding.
- [ ] Design a two-connector production deployment.
- [ ] Put an internal admin app behind Tunnel + Access rather than making it fully public.
