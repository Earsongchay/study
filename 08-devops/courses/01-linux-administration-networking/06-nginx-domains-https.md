# Lesson 6 — Nginx, Domains & HTTPS

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Host a website securely using Nginx and a domain name.

## 1. Request path
Browser -> DNS -> TCP -> TLS (HTTPS) -> HTTP -> Nginx -> static file or upstream app. Nginx selects server block by address/port and hostname. A reverse proxy hides backend topology and forwards requests.

## 2. Static site
```bash
sudo apt install -y nginx
sudo mkdir -p /var/www/devops-lab
echo '<h1>DevOps lab</h1>' | sudo tee /var/www/devops-lab/index.html
sudo tee /etc/nginx/sites-available/devops-lab >/dev/null <<'EOF'
server {
    listen 80;
    server_name lab.example.test;
    root /var/www/devops-lab;
    index index.html;
    location / {
        try_files $uri $uri/ =404;
    }
}
EOF
sudo ln -s /etc/nginx/sites-available/devops-lab /etc/nginx/sites-enabled/devops-lab
sudo nginx -t
sudo systemctl reload nginx
curl -i -H 'Host: lab.example.test' http://127.0.0.1/
```
Expected 200 and DevOps lab. .test is reserved for local testing; no public DNS needed.

## 3. Reverse proxy
In another terminal start Python HTTP server from ~/devops-lab/network (create index.html if absent) on 127.0.0.1:8081. Replace location block in devops-lab config:
```nginx
location / {
    proxy_pass http://127.0.0.1:8081;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```
Run sudo nginx -t && sudo systemctl reload nginx; curl with Host header. Stop backend and expect 502. Inspect sudo tail -n 30 /var/log/nginx/error.log. Restart backend.

## 4. Real domain and TLS (optional paid VPS/domain)
Use a domain you control. Create A record to VPS IPv4 and AAAA only if IPv6 works. Set server_name to actual domain. Permit TCP 80/443 in host and provider firewalls; verify public HTTP. For Ubuntu package-based Certbot:
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d YOUR_DOMAIN
sudo certbot renew --dry-run
curl -I https://YOUR_DOMAIN
```
Replace domain; use current Certbot installation guidance if packages differ. ACME validates control of domain; certificates expire and need renewal. Do not request a certificate for lab.example.test. Verify hostname, expiry and redirect.

## 5. Troubleshooting table
| Symptom | Inspect |
|---|---|
| 403 | File ownership, directory traversal, index |
| 404 | Host selection, root, location, file path |
| 502 | Backend listening, proxy_pass, error log |
| TLS error | DNS, certificate hostname/expiry, port 443 |
| Reload fails | nginx -t and journalctl -u nginx |

## Exercise and solution
Host /health returning 200 without upstream. Add exact location inside server:
```nginx
location = /health {
    default_type text/plain;
    return 200 "ok\n";
}
```
Test config, reload, curl -H 'Host: lab.example.test' http://127.0.0.1/health. Expect ok even if backend stopped. Clean up lab site symlink/config and reload; remove public DNS/cert only if dedicated to lab.

## Review quiz

1. What is a reverse proxy?
2. Why test config before reload?
3. What is the difference between 404 and 502?

<details>
<summary>Answer guide (open after attempting)</summary>

Server forwards requests upstream; avoid invalid config; missing resource versus failed upstream.

</details>

## Completion checklist

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/
