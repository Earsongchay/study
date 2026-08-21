# Nginx from Scratch — English + ភាសាខ្មែរ

> A beginner-to-interview guide for understanding, configuring, and troubleshooting Nginx.
>
> មេរៀនពីកម្រិតដំបូងរហូតដល់ការត្រៀមសម្ភាសន៍ ដើម្បីយល់ កំណត់រចនាសម្ព័ន្ធ និងដោះស្រាយបញ្ហា Nginx។

## Learning goals | គោលដៅសិក្សា

After this guide, I should be able to:

- explain what Nginx does and where it fits in a web system;
- explain its master/worker and event-driven architecture;
- serve static files and reverse-proxy an application;
- configure virtual hosts, HTTPS, WebSocket, caching, rate limiting, and load balancing;
- safely test, reload, monitor, and troubleshoot Nginx;
- answer common junior-to-mid-level interview questions.

ក្រោយរៀនមេរៀននេះ ខ្ញុំគួរតែអាច៖

- ពន្យល់ថា Nginx ធ្វើអ្វី និងស្ថិតនៅកន្លែងណាក្នុងប្រព័ន្ធ Web;
- ពន្យល់ស្ថាបត្យកម្ម master/worker និង event-driven;
- បម្រើ static files និងធ្វើ reverse proxy ទៅ application;
- កំណត់ virtual hosts, HTTPS, WebSocket, caching, rate limiting និង load balancing;
- សាកល្បង reload តាមដាន និងដោះស្រាយបញ្ហា Nginx ដោយសុវត្ថិភាព;
- ឆ្លើយសំណួរសម្ភាសន៍កម្រិត junior ដល់ mid-level។

---

## 1. What is Nginx? | Nginx ជាអ្វី?

**English:** Nginx (pronounced “engine-x”) is software that commonly sits between clients and application servers. It can serve files itself or forward requests to another service.

**ខ្មែរ:** Nginx (អានថា “engine-x”) គឺជា software ដែលជាទូទៅស្ថិតនៅចន្លោះ client និង application server។ វាអាចបម្រើ file ដោយខ្លួនឯង ឬបញ្ជូន request ទៅ service ផ្សេងទៀត។

Its main jobs are:

| Role | English | ភាសាខ្មែរ |
|---|---|---|
| Web server | Serves HTML, CSS, JavaScript, images, and other files | បម្រើ HTML, CSS, JavaScript, រូបភាព និង file ផ្សេងៗ |
| Reverse proxy | Receives a client request and forwards it to a backend | ទទួល request ពី client ហើយបញ្ជូនទៅ backend |
| Load balancer | Distributes traffic across multiple backend instances | ចែក traffic ទៅ backend ច្រើន instance |
| TLS termination | Handles HTTPS encryption so the app may receive internal HTTP | គ្រប់គ្រង HTTPS encryption ហើយអាចបញ្ជូន HTTP ខាងក្នុងទៅ app |
| Cache | Stores reusable responses to reduce backend work and latency | រក្សាទុក response ដែលប្រើឡើងវិញ ដើម្បីកាត់បន្ថយការងារ backend និង latency |
| Gateway controls | Applies limits, redirects, headers, access rules, and logging | អនុវត្ត rate limit, redirect, header, access rule និង logging |

### Where it fits | វាស្ថិតនៅកន្លែងណា?

```text
Browser / Mobile App
        │ HTTPS
        ▼
      Nginx
        │ HTTP or HTTPS on a private network
        ├──► Application instance 1
        ├──► Application instance 2
        └──► Static files
```

Nginx is **not usually the business application**. Authentication rules, booking logic, payments, and database transactions normally remain in the application.

Nginx **ជាទូទៅមិនមែនជា business application ទេ**។ Authentication rules, booking logic, payment និង database transaction គួរតែនៅក្នុង application។

---

## 2. Forward proxy vs reverse proxy | Forward proxy និង reverse proxy

This difference is a favorite interview question.

| | Forward proxy | Reverse proxy |
|---|---|---|
| Represents | Clients | Servers |
| Hidden side | Hides client identity/topology from the internet | Hides backend identity/topology from clients |
| Typical user | Company network, VPN-like access, filtering | Website or API infrastructure |
| Request direction | Client → proxy → internet | Internet → proxy → backend |

**English memory rule:** a forward proxy acts for the client; a reverse proxy acts for the server.

**ចំណាំងាយៗ:** forward proxy តំណាងឱ្យ client; reverse proxy តំណាងឱ្យ server។

---

## 3. Why Nginx handles many connections | ហេតុអ្វី Nginx អាចទទួល connection ច្រើន?

Nginx uses a **master process** and one or more **worker processes**.

- The **master process** reads configuration, binds ports, and manages workers.
- **Worker processes** accept connections and process requests.
- Workers use an **event-driven, non-blocking model**. One worker can manage many connections without creating one operating-system thread per connection.
- `worker_processes auto;` normally selects a worker count based on available CPU cores.

Nginx ប្រើ **master process** និង **worker process** មួយ ឬច្រើន៖

- **master process** អាន configuration, បើក port និងគ្រប់គ្រង worker;
- **worker process** ទទួល connection និងដំណើរការ request;
- worker ប្រើរបៀប **event-driven និង non-blocking** ដូច្នេះ worker មួយអាចគ្រប់គ្រង connection ច្រើន ដោយមិនចាំបាច់បង្កើត thread មួយសម្រាប់ connection នីមួយៗ;
- `worker_processes auto;` ជាទូទៅកំណត់ចំនួន worker តាម CPU core ដែលមាន។

### Graceful reload | Reload ដោយមិនផ្តាច់ request កំពុងដំណើរការ

When Nginx reloads successfully, the master starts new workers with the new configuration and asks old workers to finish existing requests before exiting. This is why a reload is preferred over a hard restart.

ពេល reload ជោគជ័យ master នឹងបង្កើត worker ថ្មីជាមួយ configuration ថ្មី ហើយឱ្យ worker ចាស់បញ្ចប់ request ដែលកំពុងដំណើរការ មុនពេលបិទ។ ដូច្នេះ reload ល្អជាង restart ដាច់ខាត។

---

## 4. Install and essential commands | ដំឡើង និង command សំខាន់ៗ

### Ubuntu/Debian

```bash
sudo apt update
sudo apt install nginx
sudo systemctl enable --now nginx
```

### Commands to remember | Command ដែលត្រូវចងចាំ

```bash
# Show version
nginx -v

# Show version, build flags, and compiled modules
nginx -V

# Test configuration syntax and referenced files
sudo nginx -t

# Gracefully apply valid configuration
sudo systemctl reload nginx

# Start, stop, restart, and inspect the service
sudo systemctl start nginx
sudo systemctl stop nginx
sudo systemctl restart nginx
sudo systemctl status nginx

# Follow service logs on systemd
sudo journalctl -u nginx -f
```

**Safe deployment habit | ទម្លាប់ deploy ដែលមានសុវត្ថិភាព:**

```bash
sudo nginx -t && sudo systemctl reload nginx
```

Never reload blindly. If `nginx -t` fails, fix the error first.

កុំ reload ដោយមិន test។ បើ `nginx -t` បរាជ័យ ត្រូវកែ error ជាមុនសិន។

Common paths vary by installation:

| Purpose | Common path |
|---|---|
| Main configuration | `/etc/nginx/nginx.conf` |
| Debian/Ubuntu site definitions | `/etc/nginx/sites-available/` |
| Enabled site symlinks | `/etc/nginx/sites-enabled/` |
| Extra configuration | `/etc/nginx/conf.d/*.conf` |
| Access log | `/var/log/nginx/access.log` |
| Error log | `/var/log/nginx/error.log` |
| Default static root | `/var/www/html` |

Always confirm paths with `nginx -V` and the installed package layout.

ត្រូវពិនិត្យ path ពិតប្រាកដដោយ `nginx -V` និង package layout របស់ម៉ាស៊ីន។

---

## 5. Configuration structure | រចនាសម្ព័ន្ធ configuration

Nginx configuration consists of **directives**. A simple directive ends with `;`; a block directive contains `{ ... }`.

Nginx configuration ផ្សំឡើងពី **directive**។ simple directive បញ្ចប់ដោយ `;` ហើយ block directive មាន `{ ... }`។

```nginx
# Main context
user nginx;
worker_processes auto;

events {
    worker_connections 1024;
}

http {
    include       /etc/nginx/mime.types;
    default_type  application/octet-stream;

    server {
        listen 80;
        server_name example.com;

        location / {
            root /var/www/example;
            index index.html;
        }
    }
}
```

### Context hierarchy | លំដាប់ context

| Context | Purpose | ភាសាខ្មែរ |
|---|---|---|
| Main | Global process settings | កំណត់ process ទូទាំង Nginx |
| `events` | Connection-processing settings | កំណត់ការគ្រប់គ្រង connection |
| `http` | Shared HTTP/HTTPS settings | កំណត់រួមសម្រាប់ HTTP/HTTPS |
| `server` | One virtual server/site | website ឬ virtual server មួយ |
| `location` | Rules for matching request URIs | rule សម្រាប់ URI ដែលត្រូវគ្នា |
| `upstream` | Named group of backend servers | ក្រុម backend server |

Some directives inherit from a parent context, but inheritance differs by module. Check the directive’s official documentation instead of assuming.

Directive ខ្លះអាច inherit ពី parent context ប៉ុន្តែ rule មិនដូចគ្នាគ្រប់ module ទេ។ ត្រូវពិនិត្យ official documentation របស់ directive នីមួយៗ។

---

## 6. How Nginx chooses a server and location | របៀបដែល Nginx ជ្រើស server និង location

For an HTTP request, think in this order:

1. Match the destination IP and `listen` port.
2. Select a `server` using the request’s `Host` header and `server_name`.
3. If no name matches, use the default server for that address/port.
4. Inside that server, select a `location` using the URI path.

សម្រាប់ HTTP request ត្រូវគិតតាមលំដាប់៖

1. ផ្គូផ្គង destination IP និង `listen` port;
2. ជ្រើស `server` តាម `Host` header និង `server_name`;
3. បើគ្មានឈ្មោះត្រូវគ្នា ប្រើ default server របស់ address/port នោះ;
4. ក្នុង server នោះ ជ្រើស `location` តាម URI path។

### Location matching essentials | របៀបផ្គូផ្គង location

```nginx
location = /health { return 200 "ok\n"; }  # Exact match
location ^~ /assets/ { ... }               # Preferred prefix; skip regex checks
location /api/ { ... }                     # Prefix match
location ~ \.php$ { ... }                  # Case-sensitive regex
location ~* \.(jpg|png)$ { ... }           # Case-insensitive regex
```

Practical selection rule:

1. Nginx remembers the longest matching prefix.
2. An exact `=` match wins immediately.
3. If the longest prefix uses `^~`, Nginx uses it without testing regex locations.
4. Otherwise, Nginx checks regex locations in configuration order; the first match wins.
5. If no regex matches, Nginx uses the remembered longest prefix.

Rule សម្រាប់ចងចាំ៖ exact `=` ឈ្នះមុនគេ; បន្ទាប់មកពិនិត្យ longest prefix; `^~` អាចបញ្ឈប់ការពិនិត្យ regex; regex ត្រូវពិនិត្យតាមលំដាប់ដែលសរសេរ។

---

## 7. Serve a static website | បម្រើ static website

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name example.com www.example.com;

    root /var/www/example;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

For `/images/logo.png`, `root /var/www/example;` makes Nginx look for `/var/www/example/images/logo.png`.

សម្រាប់ `/images/logo.png`, `root /var/www/example;` ធ្វើឱ្យ Nginx ស្វែងរក file នៅ `/var/www/example/images/logo.png`។

### `root` vs `alias` | ភាពខុសគ្នា

```nginx
location /images/ {
    root /data;
}
# /images/a.png -> /data/images/a.png

location /images/ {
    alias /data/pictures/;
}
# /images/a.png -> /data/pictures/a.png
```

`root` appends the full URI; `alias` replaces the matched location prefix. Trailing slashes matter with `alias`.

`root` បន្ថែម URI ទាំងមូល; `alias` ជំនួស prefix ដែលផ្គូផ្គង។ trailing slash សំខាន់ណាស់សម្រាប់ `alias`។

### Single-page application fallback

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

This lets client-side routes such as `/appointments/123` load `index.html`. Do not use this fallback for API paths, or an unknown API URL may return HTML with status 200.

វាអនុញ្ញាតឱ្យ client-side route ដូចជា `/appointments/123` បើក `index.html`។ កុំប្រើ fallback នេះលើ API path ព្រោះ API មិនស្គាល់អាចត្រឡប់ HTML ជាមួយ status 200។

---

## 8. Reverse proxy an application | ធ្វើ reverse proxy ទៅ application

Assume a Spring Boot or Node.js app listens on `127.0.0.1:8080`:

```nginx
server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;

        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_connect_timeout 5s;
        proxy_read_timeout 60s;
        proxy_send_timeout 60s;
    }
}
```

Header meanings:

| Header | Meaning |
|---|---|
| `Host` | Original public host requested by the client |
| `X-Real-IP` | Direct client IP seen by Nginx |
| `X-Forwarded-For` | Chain of proxy/client IP addresses |
| `X-Forwarded-Proto` | Original scheme, usually `http` or `https` |

The application must trust forwarded headers **only from known proxies**. Otherwise, a client can spoof them.

Application ត្រូវ trust forwarded headers **តែពី proxy ដែលស្គាល់ប៉ុណ្ណោះ**។ បើមិនដូច្នោះ client អាចក្លែង header ទាំងនេះបាន។

### The `proxy_pass` trailing-slash trap | បញ្ហា trailing slash

```nginx
location /api/ {
    proxy_pass http://backend;
}
# /api/users -> backend receives /api/users

location /api/ {
    proxy_pass http://backend/;
}
# /api/users -> backend receives /users
```

Without a URI part, the original URI is generally preserved. With `/` after the upstream, the matching `/api/` prefix is replaced by `/`.

បើ `proxy_pass` គ្មាន URI ខាងក្រោយ URI ដើមត្រូវបានរក្សាទុក។ បើមាន `/` ខាងក្រោយ upstream នោះ prefix `/api/` ត្រូវជំនួសដោយ `/`។

---

## 9. Load balancing | ការចែក traffic

```nginx
upstream app_backend {
    least_conn;

    server 10.0.0.11:8080 max_fails=3 fail_timeout=30s;
    server 10.0.0.12:8080 max_fails=3 fail_timeout=30s;
    server 10.0.0.13:8080 backup;

    keepalive 32;
}

server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://app_backend;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Common methods:

| Method | Behavior | Good fit |
|---|---|---|
| Round robin (default) | Rotates requests among servers | Similar stateless instances |
| `least_conn` | Chooses the server with fewer active connections | Requests with different durations |
| `ip_hash` | Maps a client IP consistently to a server | Basic affinity, with limitations |
| Weighted | Gives stronger servers more requests, e.g. `weight=3` | Unequal server capacity |

Prefer stateless applications and shared session storage over sticky sessions when possible.

បើអាច គួរឱ្យ application ជា stateless និងប្រើ shared session storage ជំនួស sticky session។

**Important:** passive failure handling in open-source Nginx is not the same as advanced active health checking. Understand which edition/modules your system uses.

**សំខាន់:** passive failure handling ក្នុង open-source Nginx មិនដូច advanced active health check ទេ។ ត្រូវដឹងថាប្រព័ន្ធប្រើ edition/module មួយណា។

---

## 10. HTTPS and TLS termination | HTTPS និង TLS termination

Production certificates are commonly issued and renewed by an ACME client such as Certbot. Nginx then serves HTTPS:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name example.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name example.com;

    ssl_certificate     /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**English:** TLS termination centralizes certificate management and removes encryption work from the application tier, but internal traffic still needs protection when the network is not trusted.

**ខ្មែរ:** TLS termination ធ្វើឱ្យការគ្រប់គ្រង certificate នៅកន្លែងតែមួយ និងកាត់បន្ថយការងារ encryption របស់ application ប៉ុន្តែ internal traffic នៅតែត្រូវការការការពារ បើ network មិនគួរឱ្យទុកចិត្ត។

Do not copy an old “perfect TLS config” forever. TLS recommendations change; validate production settings against current security guidance and your compatibility requirements.

កុំ copy TLS config ចាស់ហើយប្រើរហូត។ Recommendation ផ្នែក TLS អាចផ្លាស់ប្តូរ ដូច្នេះត្រូវពិនិត្យ security guidance ថ្មី និង browser/client ដែលត្រូវ support។

---

## 11. WebSocket proxying | WebSocket

`Upgrade` and `Connection` are hop-by-hop headers, so they must be handled explicitly:

```nginx
http {
    map $http_upgrade $connection_upgrade {
        default upgrade;
        ''      close;
    }

    server {
        listen 80;
        server_name ws.example.com;

        location /socket/ {
            proxy_pass http://127.0.0.1:8080;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection $connection_upgrade;
            proxy_set_header Host $host;
            proxy_read_timeout 60s;
        }
    }
}
```

If an idle WebSocket closes repeatedly, inspect timeouts and make the application send ping frames when appropriate.

បើ idle WebSocket ដាច់ញឹកញាប់ ត្រូវពិនិត្យ timeout ហើយឱ្យ application ផ្ញើ ping frame បើសមស្រប។

---

## 12. Rate limiting | កំណត់ល្បឿន request

```nginx
http {
    limit_req_zone $binary_remote_addr zone=api_per_ip:10m rate=10r/s;

    server {
        location /api/ {
            limit_req zone=api_per_ip burst=20 nodelay;
            limit_req_status 429;
            proxy_pass http://127.0.0.1:8080;
        }
    }
}
```

- `limit_req_zone` creates shared state and defines the key and rate.
- `rate=10r/s` allows an average of ten requests per second per key.
- `burst=20` permits short bursts up to the configured queue capacity.
- `nodelay` processes accepted burst requests immediately instead of spacing them out.

Rate limiting at Nginx protects infrastructure, but it does not replace application-aware controls. Login and OTP endpoints often need limits by IP **and** account/phone/email, plus distributed storage and audit events.

Rate limit នៅ Nginx ជួយការពារ infrastructure ប៉ុន្តែមិនជំនួស application-aware control ទេ។ Login និង OTP គួរកំណត់តាម IP **និង** account/phone/email ព្រមទាំង shared storage និង audit event។

Be careful behind a CDN or another proxy: `$remote_addr` may be the proxy IP until the real-IP module is configured with trusted proxy ranges.

ត្រូវប្រយ័ត្នពេលនៅក្រោយ CDN ឬ proxy ផ្សេង ព្រោះ `$remote_addr` អាចជា IP របស់ proxy រហូតដល់កំណត់ real-IP module និង trusted proxy range ត្រឹមត្រូវ។

---

## 13. Caching and compression | Cache និង compression

### Static asset caching

```nginx
location /assets/ {
    root /var/www/example;
    expires 1y;
    add_header Cache-Control "public, immutable";
    try_files $uri =404;
}
```

Use long immutable caching only for versioned or content-hashed filenames such as `app.a1b2c3.js`.

ប្រើ immutable cache រយៈពេលវែង តែសម្រាប់ filename ដែលមាន version ឬ content hash ដូចជា `app.a1b2c3.js`។

### Proxy response caching

```nginx
http {
    proxy_cache_path /var/cache/nginx
        levels=1:2
        keys_zone=api_cache:10m
        max_size=1g
        inactive=60m
        use_temp_path=off;

    server {
        location /public-api/ {
            proxy_cache api_cache;
            proxy_cache_valid 200 1m;
            add_header X-Cache-Status $upstream_cache_status;
            proxy_pass http://127.0.0.1:8080;
        }
    }
}
```

Never cache private, authenticated, personalized, or medical responses until the cache key and bypass rules are deliberately designed and tested.

កុំ cache response ដែល private, authenticated, personalized ឬ medical ទាល់តែ cache key និង bypass rule ត្រូវបាន design និង test យ៉ាងច្បាស់។

### Compression

```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css application/json application/javascript image/svg+xml;
```

Avoid compressing already-compressed formats such as JPEG, PNG, ZIP, and most video formats.

---

## 14. Logs and observability | Log និងការតាមដាន

```nginx
log_format upstream_timing
    '$remote_addr - $host "$request" $status '
    'request_time=$request_time '
    'upstream=$upstream_addr '
    'connect=$upstream_connect_time '
    'header=$upstream_header_time '
    'response=$upstream_response_time '
    'request_id=$request_id';

access_log /var/log/nginx/access.log upstream_timing;
error_log  /var/log/nginx/error.log warn;
```

Useful variables:

| Variable | Meaning |
|---|---|
| `$status` | Final HTTP response status |
| `$request_time` | Total request time seen by Nginx |
| `$upstream_connect_time` | Time to connect to the backend |
| `$upstream_header_time` | Time until upstream response headers arrive |
| `$upstream_response_time` | Time spent receiving the upstream response |
| `$upstream_addr` | Backend address selected |

**Diagnosis example:** high `$request_time` plus high `$upstream_response_time` usually points toward the backend. High total time with low upstream time may indicate client/network transfer, buffering, or Nginx-side work.

**ឧទាហរណ៍:** បើ `$request_time` និង `$upstream_response_time` ខ្ពស់ទាំងពីរ បញ្ហាភាគច្រើននៅ backend។ បើ total time ខ្ពស់ ប៉ុន្តែ upstream time ទាប អាចពាក់ព័ន្ធ client/network, buffering ឬការងារនៅ Nginx។

Do not log secrets, passwords, access tokens, session cookies, or sensitive health data.

កុំ log secret, password, access token, session cookie ឬ sensitive health data។

---

## 15. Security baseline | មូលដ្ឋានសុវត្ថិភាព

- Keep Nginx and the operating system patched.
- Expose only required ports, normally 80 and 443.
- Run workers as a non-root user; the master may need privileges to bind low ports.
- Restrict configuration and private-key file permissions.
- Reject or safely handle unexpected hostnames using an explicit default server.
- Set request-body and timeout limits appropriate for the application.
- Add security headers deliberately; understand their effect before enabling them.
- Do not expose internal status endpoints publicly.
- Trust real-IP and forwarded headers only from known proxies.
- Test configuration, automate certificate renewal, and monitor renewal failure.
- Remember: Nginx is one security layer, not a replacement for secure application code.

ជំហានមូលដ្ឋាន៖ update Nginx/OS, បើកតែ port ចាំបាច់, ឱ្យ worker រត់ជា non-root, ការពារ private key, កំណត់ default server, កំណត់ body size និង timeout, កុំ expose status endpoint, trust proxy តែដែលស្គាល់, test certificate renewal និងរក្សាសុវត្ថិភាពនៅ application ផងដែរ។

Example default server:

```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;
    return 404;
}
```

`server_tokens off;` reduces version disclosure in some responses, but hiding a version is not a substitute for patching.

`server_tokens off;` កាត់បន្ថយការបង្ហាញ version ប៉ុន្តែមិនអាចជំនួសការធ្វើ security patch បានទេ។

---

## 16. Common status codes and troubleshooting | ដោះស្រាយបញ្ហា

| Symptom | Likely meaning | What to check |
|---|---|---|
| `400 Bad Request` | Malformed request, invalid headers, HTTP/HTTPS mismatch | Client request, protocol, header sizes |
| `403 Forbidden` | Access or filesystem permission denied | `root`/`alias`, directory execute permission, SELinux/AppArmor, rules |
| `404 Not Found` | No matching resource or wrong path mapping | `server_name`, `location`, `root`, `alias`, `try_files` |
| `413 Content Too Large` | Body exceeds configured limit | `client_max_body_size` |
| `429 Too Many Requests` | Rate limit rejected request | `limit_req` rate, burst, real client IP |
| `499` | Client closed the connection before Nginx replied | Client timeout/cancel, slow backend; Nginx-specific code |
| `502 Bad Gateway` | Nginx could not get a valid upstream response | Backend down, wrong host/port, DNS, socket permission, protocol mismatch |
| `503 Service Unavailable` | Service unavailable or explicitly limited | Upstream availability, maintenance config, connection limiting |
| `504 Gateway Timeout` | Upstream did not respond within the configured time | Slow backend, dependency, `proxy_read_timeout` |

### Troubleshooting sequence | លំដាប់ដោះស្រាយ

```bash
# 1. Validate configuration
sudo nginx -t

# 2. Inspect effective configuration, including included files
sudo nginx -T

# 3. Inspect service and logs
sudo systemctl status nginx
sudo tail -f /var/log/nginx/error.log

# 4. Confirm listening ports
sudo ss -ltnp

# 5. Test Nginx locally with the expected Host header
curl -v -H 'Host: api.example.com' http://127.0.0.1/

# 6. Test the backend directly from the Nginx host
curl -v http://127.0.0.1:8080/health

# 7. Inspect DNS and TLS when relevant
dig api.example.com
curl -vk https://api.example.com/health
```

Do not “fix” a 504 only by increasing the timeout. First identify why the backend is slow.

កុំ “កែ” 504 ដោយគ្រាន់តែបន្ថែម timeout។ ត្រូវរកមូលហេតុដែល backend យឺតជាមុន។

---

## 17. Docker example | ឧទាហរណ៍ Docker

```yaml
services:
  nginx:
    image: nginx:stable-alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - app

  app:
    image: my-app:latest
    expose:
      - "8080"
```

Inside a Compose network, use the service DNS name, not `localhost`:

```nginx
upstream backend {
    server app:8080;
}
```

Inside the Nginx container, `127.0.0.1` refers to the Nginx container itself—not the `app` container.

ក្នុង Nginx container, `127.0.0.1` សំដៅទៅ Nginx container ខ្លួនឯង មិនមែន `app` container ទេ។

`depends_on` controls startup order but does not guarantee the application is ready. Add health checks and application retry behavior where needed.

---

## 18. Complete practical configuration | Configuration អនុវត្តពេញលេញ

This example combines HTTP redirect, HTTPS termination, static assets, an API upstream, WebSocket support, forwarded headers, and useful logs.

```nginx
worker_processes auto;

events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;

    log_format upstream_timing
        '$remote_addr - $host "$request" $status '
        'rt=$request_time uct=$upstream_connect_time '
        'uht=$upstream_header_time urt=$upstream_response_time';

    access_log /var/log/nginx/access.log upstream_timing;
    error_log  /var/log/nginx/error.log warn;

    map $http_upgrade $connection_upgrade {
        default upgrade;
        ''      close;
    }

    upstream api_backend {
        least_conn;
        server app-1:8080;
        server app-2:8080;
        keepalive 32;
    }

    server {
        listen 80;
        listen [::]:80;
        server_name example.com;
        return 301 https://$host$request_uri;
    }

    server {
        listen 443 ssl;
        listen [::]:443 ssl;
        server_name example.com;

        ssl_certificate     /etc/nginx/tls/fullchain.pem;
        ssl_certificate_key /etc/nginx/tls/privkey.pem;
        ssl_protocols TLSv1.2 TLSv1.3;

        root /var/www/frontend;
        client_max_body_size 10m;

        location /assets/ {
            try_files $uri =404;
            expires 1y;
            add_header Cache-Control "public, immutable";
        }

        location /api/ {
            proxy_pass http://api_backend;
            proxy_http_version 1.1;
            proxy_set_header Connection "";
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_connect_timeout 5s;
            proxy_read_timeout 60s;
        }

        location /socket/ {
            proxy_pass http://api_backend;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection $connection_upgrade;
            proxy_set_header Host $host;
        }

        location / {
            try_files $uri $uri/ /index.html;
        }
    }
}
```

Treat this as a learning example, not a copy-paste production standard. Production values depend on traffic, network, application behavior, Nginx build, and security requirements.

នេះជាឧទាហរណ៍សម្រាប់រៀន មិនមែន production standard ដែល copy-paste បានគ្រប់ប្រព័ន្ធទេ។ តម្លៃ production អាស្រ័យលើ traffic, network, application, Nginx build និង security requirement។

---

## 19. Interview questions and short answers | សំណួរសម្ភាសន៍ និងចម្លើយខ្លី

### 1. What is Nginx?

**EN:** An event-driven web server and proxy commonly used for static content, reverse proxying, TLS termination, load balancing, caching, and traffic controls.

**KH:** ជា web server និង proxy បែប event-driven ដែលប្រើសម្រាប់ static content, reverse proxy, TLS termination, load balancing, caching និងគ្រប់គ្រង traffic។

### 2. Why put Nginx in front of an application?

**EN:** To centralize TLS, serve static files efficiently, hide backend topology, add load balancing, apply limits and headers, and improve logging and resilience.

**KH:** ដើម្បីគ្រប់គ្រង TLS នៅកន្លែងតែមួយ បម្រើ static file លឿន លាក់ backend topology ចែក traffic កំណត់ limit/header និងធ្វើ logging/resilience ឱ្យប្រសើរ។

### 3. Web server vs application server?

**EN:** A web server mainly handles HTTP connections, static files, and proxying. An application server executes business logic and usually talks to databases and other services.

**KH:** web server គ្រប់គ្រង HTTP connection, static file និង proxy ជាចម្បង។ application server ដំណើរការ business logic ហើយភ្ជាប់ database/service ផ្សេងៗ។

### 4. Forward proxy vs reverse proxy?

**EN:** A forward proxy represents clients to servers; a reverse proxy represents servers to clients.

**KH:** forward proxy តំណាងឱ្យ client ទៅ server; reverse proxy តំណាងឱ្យ server ទៅ client។

### 5. Explain Nginx’s process model.

**EN:** The master reads configuration and manages lifecycle. Event-driven workers process many connections concurrently.

**KH:** master អាន configuration និងគ្រប់គ្រង lifecycle; worker បែប event-driven ដំណើរការ connection ច្រើនក្នុងពេលតែមួយ។

### 6. What is a server block?

**EN:** A virtual server definition selected mainly by address/port and `server_name`.

**KH:** ជា virtual server ដែលត្រូវជ្រើសតាម address/port និង `server_name` ជាចម្បង។

### 7. What is a location block?

**EN:** A set of rules selected from the request URI inside a server block.

**KH:** ជាក្រុម rule ដែលត្រូវជ្រើសតាម request URI នៅក្នុង server block។

### 8. How does Nginx choose a virtual host?

**EN:** It first matches the listening address and port, then the HTTP `Host` against `server_name`; otherwise it uses that address/port’s default server.

**KH:** វាផ្គូផ្គង listen address/port មុន បន្ទាប់មក `Host` ជាមួយ `server_name`; បើមិនត្រូវ ប្រើ default server របស់ address/port នោះ។

### 9. What is the difference between `root` and `alias`?

**EN:** `root` appends the URI to a base directory; `alias` replaces the matched location prefix with another path.

**KH:** `root` បន្ថែម URI ទៅ base directory; `alias` ជំនួស location prefix ដោយ path ផ្សេង។

### 10. What does `try_files` do?

**EN:** It checks candidate filesystem paths in order and internally redirects or returns the final fallback if none exists.

**KH:** វាពិនិត្យ filesystem path តាមលំដាប់ ហើយធ្វើ internal redirect ឬត្រឡប់ fallback ចុងក្រោយ បើរកមិនឃើញ។

### 11. Why pass `X-Forwarded-Proto`?

**EN:** So the backend knows whether the original client used HTTP or HTTPS, which affects redirects, secure cookies, and generated URLs.

**KH:** ដើម្បីឱ្យ backend ដឹងថា client ដើមប្រើ HTTP ឬ HTTPS ដែលប៉ះពាល់ដល់ redirect, secure cookie និង URL ដែលបង្កើត។

### 12. Why use `$proxy_add_x_forwarded_for`?

**EN:** It appends the current client address to the existing proxy chain instead of blindly replacing it. The app must still trust only known proxy hops.

**KH:** វាបន្ថែម client address ទៅ proxy chain ដែលមានស្រាប់ ជំនួសការលុបតម្លៃចាស់។ App នៅតែត្រូវ trust តែ proxy ដែលស្គាល់។

### 13. Difference between reload and restart?

**EN:** A graceful reload applies valid configuration using new workers while old workers finish active requests. A restart stops and starts the service and is more disruptive.

**KH:** graceful reload ប្រើ worker ថ្មី ខណៈ worker ចាស់បញ្ចប់ request។ restart បិទហើយបើក service ឡើងវិញ ដូច្នេះអាចរំខានច្រើនជាង។

### 14. What causes 502 vs 504?

**EN:** `502` usually means connection failure or an invalid upstream response. `504` means the upstream did not respond within the allowed time.

**KH:** `502` ជាទូទៅមានន័យថាភ្ជាប់ backend មិនបាន ឬបាន response មិនត្រឹមត្រូវ។ `504` មានន័យថា backend មិនឆ្លើយទាន់ timeout។

### 15. How does load balancing work?

**EN:** An `upstream` groups backend servers. Nginx selects one using methods such as round robin, least connections, IP hash, or weights.

**KH:** `upstream` ប្រមូល backend ជាក្រុម ហើយ Nginx ជ្រើសមួយតាម round robin, least connections, IP hash ឬ weight។

### 16. Is Nginx rate limiting enough for login or OTP?

**EN:** No. It is useful at the edge, but authentication limits also need identity-aware keys, distributed counters, lockout policy, and auditing in the application/security layer.

**KH:** មិនគ្រប់គ្រាន់ទេ។ វាជួយនៅ edge ប៉ុន្តែ auth limit ត្រូវការកំណត់តាម identity, distributed counter, lockout policy និង audit នៅ application/security layer។

### 17. How do you safely deploy a config change?

**EN:** Back up or version the file, make a focused change, run `nginx -t`, reload gracefully, then check status, logs, and a health request. Roll back if validation fails.

**KH:** version/backup file, កែតែចំណុចចាំបាច់, រត់ `nginx -t`, reload, បន្ទាប់មកពិនិត្យ status, log និង health request; rollback បើ validation បរាជ័យ។

### 18. Can Nginx serve TCP or UDP traffic?

**EN:** Yes, through the `stream` context when the required modules are included in the build.

**KH:** អាច តាម `stream` context បើ build មាន module ដែលត្រូវការ។

### 19. Nginx vs an API gateway?

**EN:** Nginx provides strong proxy and traffic features. A full API gateway may additionally provide API product management, consumer credentials, policy workflows, analytics, developer portals, and richer service discovery. The boundary depends on the product and modules.

**KH:** Nginx ខ្លាំងផ្នែក proxy និង traffic។ API gateway ពេញលេញអាចមាន consumer credential, policy workflow, analytics, developer portal និង service discovery បន្ថែម។ ព្រំដែនអាស្រ័យលើ product/module។

### 20. How would you diagnose a slow request?

**EN:** Correlate access and application logs, compare total and upstream timing variables, call the backend directly, inspect resource saturation and dependencies, and check network/DNS/TLS before changing timeouts.

**KH:** ផ្គូផ្គង access log និង app log, ប្រៀបធៀប total/upstream timing, ហៅ backend ផ្ទាល់, ពិនិត្យ resource/dependency និង network/DNS/TLS មុនកែ timeout។

---

## 20. Hands-on labs | លំហាត់អនុវត្ត

### Lab 1 — Static site

- [ ] Install Nginx locally or run the official container.
- [ ] Serve an `index.html` and an image.
- [ ] Make an unknown path return 404.
- [ ] Inspect the access and error logs.

### Lab 2 — Reverse proxy

- [ ] Run a tiny application on port 8080.
- [ ] Proxy `/api/` through Nginx.
- [ ] Make the backend print `Host`, client IP, and scheme headers.
- [ ] Compare URI behavior with and without a trailing slash on `proxy_pass`.

### Lab 3 — Load balancing

- [ ] Start two app instances returning different instance names.
- [ ] Put both in an `upstream` block.
- [ ] Send repeated requests and observe round robin.
- [ ] Stop one instance and inspect responses and logs.

### Lab 4 — Troubleshooting

Intentionally create and fix each problem:

- [ ] missing semicolon → `nginx -t` failure;
- [ ] wrong upstream port → 502;
- [ ] slow backend → 504 with a short timeout;
- [ ] wrong file permission → 403;
- [ ] body larger than `client_max_body_size` → 413.

### Lab 5 — Interview rehearsal

- [ ] Draw the request flow from browser → Nginx → app → database.
- [ ] Explain reverse proxy without notes in 60 seconds.
- [ ] Explain 502 vs 504 and give a diagnostic sequence.
- [ ] Write a static-site and reverse-proxy configuration from memory.
- [ ] Review the questions again after 1 day, 1 week, and 1 month.

---

## 21. Quick cheat sheet | សន្លឹកចងចាំរហ័ស

```text
Nginx roles       static server, reverse proxy, load balancer, TLS, cache
Process model     one master + event-driven workers
Main hierarchy    http → server → location
Safe change       nginx -t && systemctl reload nginx
502               cannot get a valid response from upstream
504               upstream response timed out
499               client closed early (Nginx-specific)
Static lookup     root/alias + try_files
Proxy target      proxy_pass
Backend group     upstream
Original scheme   X-Forwarded-Proto
Client chain      X-Forwarded-For
Observe latency   request_time + upstream_*_time
```

### One-minute interview answer | ចម្លើយសម្ភាសន៍ក្នុងមួយនាទី

**English:** “Nginx is an event-driven web server and reverse proxy. I commonly place it in front of application instances to terminate TLS, serve static files, forward requests, add headers and traffic limits, and load-balance stateless backends. It uses a master process to manage configuration and worker processes that handle many connections non-blockingly. Before applying changes, I run `nginx -t`, perform a graceful reload, then verify health and logs. For failures, I distinguish gateway connection/response problems such as 502 from upstream timeouts such as 504.”

**ខ្មែរ:** “Nginx គឺជា web server និង reverse proxy បែប event-driven។ ខ្ញុំប្រើវានៅមុខ application instance ដើម្បីគ្រប់គ្រង TLS, បម្រើ static file, បញ្ជូន request, បន្ថែម header/rate limit និងចែក traffic ទៅ backend ដែល stateless។ វាមាន master process គ្រប់គ្រង configuration និង worker process ដែលទទួល connection ច្រើនបែប non-blocking។ មុនអនុវត្តការកែប្រែ ខ្ញុំរត់ `nginx -t`, graceful reload ហើយពិនិត្យ health និង log។ ពេលមានបញ្ហា ខ្ញុំបែងចែក 502 ដែលជាបញ្ហាភ្ជាប់ ឬ upstream response មិនត្រឹមត្រូវ ពី 504 ដែលជា upstream timeout។”

---

## Common mistakes and trade-offs | កំហុសដែលជួបញឹកញាប់

- Editing the wrong included file because the effective config was not checked with `nginx -T`.
- Reloading without running `nginx -t`.
- Using `localhost` for another Docker container.
- Losing or duplicating URI prefixes because of `proxy_pass` slash behavior.
- Trusting client-supplied forwarded headers.
- Caching authenticated or personalized responses.
- Treating a longer timeout as the root-cause fix.
- Using SPA fallback for API routes.
- Forgetting filesystem directory permissions, SELinux, or AppArmor.
- Assuming Nginx Community and commercial features are identical.
- Adding configuration snippets without understanding their context or module.
- Logging tokens, cookies, or sensitive personal data.

---

## References

- [Nginx Beginner’s Guide](https://nginx.org/en/docs/beginners_guide.html)
- [How Nginx processes a request](https://nginx.org/en/docs/http/request_processing.html)
- [HTTP proxy module](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)
- [Using Nginx as an HTTP load balancer](https://nginx.org/en/docs/http/load_balancing.html)
- [Configuring HTTPS servers](https://nginx.org/en/docs/http/configuring_https_servers.html)
- [WebSocket proxying](https://nginx.org/en/docs/http/websocket.html)
- [Request limiting module](https://nginx.org/en/docs/http/ngx_http_limit_req_module.html)
- [Nginx directive index](https://nginx.org/en/docs/dirindex.html)

## Review

- Last reviewed: 2026-08-21
- Confidence: learning

