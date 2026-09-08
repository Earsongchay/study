# 08 — Hands-On Lab

Build this progressively instead of trying every Cloudflare feature at once.

## Lab target

```mermaid
flowchart LR
    U[Browser] --> CF[Cloudflare]
    CF --> T[Tunnel]
    T --> D[cloudflared]
    D --> APP[Local app :3000]
```

Then add Access for a second hostname.

## Part 1 — Domain and DNS

1. Use a domain you control.
2. Add it to Cloudflare.
3. Review imported DNS records.
4. Change nameservers at your registrar to the two assigned by Cloudflare.
5. Wait until the zone is active.
6. Verify with:

```bash
nslookup -type=ns example.com
```

or:

```bash
dig NS example.com
```

Expected result: authoritative delegation ultimately points to Cloudflare nameservers.

## Part 2 — Run a local app

Example:

```bash
npx serve -l 3000
```

or use any Next.js/Go/Spring app already running on:

```text
http://localhost:3000
```

Confirm locally before adding Cloudflare:

```bash
curl http://localhost:3000
```

## Part 3 — Create Cloudflare Tunnel

Using the current Cloudflare Zero Trust dashboard, create a named tunnel and install/run `cloudflared` using the command Cloudflare provides for your platform.

Route a public hostname such as:

```text
lab.example.com
```

to:

```text
http://localhost:3000
```

Important: the exact CLI/dashboard flow can evolve, so use Cloudflare's current generated install command rather than copying old tokens or credentials from tutorials.

## Part 4 — Test the request path

```bash
curl -I https://lab.example.com
```

Then stop the local app.

What should happen?

```text
DNS still works
Cloudflare still answers
Tunnel connector may still be healthy
but cloudflared cannot reach localhost:3000
=> origin/service failure
```

Restart the app and verify recovery.

This teaches an important lesson: Cloudflare availability does not imply origin availability.

## Part 5 — Add a private admin service

Run another local service:

```text
http://localhost:4000
```

Route:

```text
admin.example.com -> localhost:4000
```

Then create a Cloudflare Access application/policy so only your chosen identity can access it.

Request flow:

```text
Browser
 -> Cloudflare
 -> Access login/policy
 -> Tunnel
 -> localhost:4000
```

## Part 6 — Docker version

Conceptual compose file:

```yaml
services:
  web:
    image: your-web-image
    expose:
      - "3000"

  cloudflared:
    image: cloudflare/cloudflared:latest
    command: tunnel --no-autoupdate run --token ${TUNNEL_TOKEN}
    restart: unless-stopped
```

Store `TUNNEL_TOKEN` outside Git.

If `cloudflared` must reach the service by Docker DNS, configure the tunnel service target as something like:

```text
http://web:3000
```

not `localhost:3000`, because localhost inside the `cloudflared` container refers to that container itself.

## Part 7 — Security experiment

Compare these two architectures.

### Public port

```text
Internet -> VPS:443 -> Nginx -> App
```

Check:

```bash
sudo ss -lntp
```

### Tunnel-only service

```text
Cloudflare <- outbound cloudflared -> private app
```

Check whether the app itself requires a public listening port.

## Part 8 — Cache experiment

Create a public static file:

```text
/assets/demo.txt
```

Request it multiple times and inspect response headers and Cloudflare cache behavior.

Then create a personalized endpoint and make sure it is not accidentally shared-cached.

The lesson is not “force everything into cache.” The lesson is learning to identify which responses are safe to reuse.

## Part 9 — Failure drills

Test these one by one:

```text
[ ] stop app
[ ] stop cloudflared
[ ] point tunnel to wrong port
[ ] break DNS hostname
[ ] create an Access policy that denies you
[ ] temporarily use an invalid origin target
```

For each failure, record:

```text
What does DNS return?
Can Cloudflare edge be reached?
Does Tunnel show healthy?
Can cloudflared reach the service?
What HTTP status/error appears?
Which log proves the problem?
```

## Completion criteria

You understand this lab when you can explain the entire request without saying only “Cloudflare forwards it.”

You should be able to trace:

```text
browser
 -> DNS lookup
 -> Cloudflare edge
 -> Access/WAF/rules
 -> tunnel
 -> cloudflared connector
 -> local network
 -> application port
 -> response back through the same logical path
```
