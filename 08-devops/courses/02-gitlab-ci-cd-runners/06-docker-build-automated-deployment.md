# Lesson 6 — Docker Build & Automated Deployment

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Build an application image and deploy it to a VPS through GitLab CI/CD.

## 1. Core concepts

A Dockerfile builds immutable image layers. Tag images by commit SHA and preferably deploy a digest; registry stores images. Deployment should use constrained credentials, health checks and rollback to prior immutable image.

## 2. Guided lab

Create a minimal web image with `FROM nginx:alpine` and `COPY index.html /usr/share/nginx/html/index.html`. Build locally, run on 127.0.0.1:8080, verify curl. Configure a dedicated, isolated image-building runner using an approved builder; authenticate registry with CI credentials; push commit tag. Deploy to a sandbox VPS via verified SSH host key, then check health and retain previous tag.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

**Practice exercises:**

- [ ] Create a Dockerfile for a sample application.
- [ ] Build the Docker image in a GitLab pipeline.
- [ ] Tag the image consistently.
- [ ] Push the image to a container registry.
- [ ] Configure a deployment job that connects to a VPS over SSH.
- [ ] Deploy the new image and verify the application.
- [ ] Add a basic rollback or recovery procedure.
- [ ] Review runner isolation, permissions, and security risks.

**📺 YouTube search:** `gitlab ci docker build push registry` · `gitlab ci deploy to vps ssh`

**🤖 AI prompts:**

- *"Review my Dockerfile for size, security, and caching improvements."*
- *"Help me design a simple rollback procedure for my VPS deployment. Let me propose one first."*

## 4. Troubleshooting exercise

New image responds with an error: inspect container logs and health, redeploy previous image, verify endpoint and record incident. Do not expose Docker socket to untrusted jobs.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Why use commit SHA tags?
2. What is registry vs runner?
3. What makes rollback reliable?

<details>
<summary>Answer guide (open after attempting)</summary>

Traceable versions; image store vs job executor; known previous image/config and tested health check.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://docs.gitlab.com/ci/
