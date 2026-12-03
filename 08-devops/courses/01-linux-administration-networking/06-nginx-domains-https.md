# Lesson 6 — Nginx, Domains & HTTPS

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Host a website securely using Nginx and a domain name.

## 1. Core concepts

Nginx selects a server block using listen and host name. Static files use root; reverse proxy uses proxy_pass. DNS A/AAAA point to addresses; TLS certificates authenticate hostnames. 403 often means access denied, 404 missing route/file, 502 failed upstream.

## 2. Guided lab

On Ubuntu `sudo apt install nginx`; create a lab server block in sites-available, with `listen 80; server_name lab.example.test; root /var/www/html;` inside server braces, enable via symlink in sites-enabled. Run `sudo nginx -t && sudo systemctl reload nginx`; `curl -H 'Host: lab.example.test' http://localhost`. For real HTTPS use an owned domain, correct DNS, reachable challenge and Certbot instructions for your OS; test renewal.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Install and start Nginx.
- [ ] Configure an Nginx server block.
- [ ] Point a domain to the server using DNS records.
- [ ] Configure HTTPS with a trusted TLS certificate.
- [ ] Inspect Nginx access and error logs.
- [ ] Troubleshoot common HTTP errors such as 403, 404, and 502.
- [ ] Explain the request path from DNS lookup to the web server.

**📺 YouTube search:** `nginx server block tutorial` · `certbot nginx https`

**🤖 AI prompts:**

- *"Explain step by step what happens from typing a domain in a browser to Nginx returning a page."*
- *"Give me a 502 Bad Gateway scenario and help me troubleshoot it with hints only."*

## 4. Troubleshooting exercise

Set a lab proxy to a stopped upstream on localhost:3000. Inspect error log, curl upstream directly, restart it, and verify proxy response.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. What is a reverse proxy?
2. Why test config before reload?
3. What is the difference between 404 and 502?

<details>
<summary>Answer guide (open after attempting)</summary>

Server forwards requests upstream; avoid invalid config; missing resource versus failed upstream.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://documentation.ubuntu.com/server/
