# 1. Portfolio Project 1 — Automated VPS Deployment

[Course index](README.md)

**Objective:** Demonstrate automated application delivery to a Linux VPS.

## Tutorial

Build repo with app/index.html, Dockerfile, GitLab pipeline, Ansible inventory/site.yml and README. Reuse course 02 immutable image pipeline and course 03 role. Nginx proxies localhost:8080. Use verified SSH and scoped registry token.

```dockerfile
FROM nginx:alpine
COPY app/index.html /usr/share/nginx/html/index.html
```

## Verify and troubleshoot

Acceptance: push triggers tests/build, manual deploy changes response, failed health check rolls back to previous tag, reboot restores service with restart policy. Capture actual curl and pipeline evidence. Clone clean and reproduce; document downtime and cleanup.

## Practice checklist

- [ ] Create or select a sample application.
- [ ] Containerize it with Docker.
- [ ] Configure a self-hosted GitLab Runner.
- [ ] Build and publish the image through GitLab CI/CD.
- [ ] Use Ansible to configure the VPS.
- [ ] Deploy the application behind Nginx.
- [ ] Configure domain and HTTPS if available.
- [ ] Document the architecture, pipeline, and recovery process.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
