# 6. Docker Build & Automated Deployment

[Course index](README.md)

**Objective:** Build an application image and deploy it to a VPS through GitLab CI/CD.


## Learning session — 25–40 minutes

**Recall (2 min):** What is the difference between a tag and an immutable image digest?

<details><summary>Check recall</summary>

Tag is a mutable name; digest identifies image content.
</details>

**Learn and predict (8–12 min):** Read the worked tutorial below in small sections. Before each command, say what it will change or return; execute and compare.

**Guided practice (10 min):** Build two images with different page text and verify both locally.

**Independent practice (10 min):** Close the tutorial and try the challenge after it. Use the answer only after attempting.

## Tutorial

Create index.html with hello and Dockerfile containing FROM nginx:alpine and COPY index.html /usr/share/nginx/html/index.html. Build locally then publish using a dedicated trusted runner with Docker access (effectively root).

```bash
docker build -t lab-web:local .
docker run --rm -d --name lab-web -p 127.0.0.1:8080:80 lab-web:local
curl http://localhost:8080
docker stop lab-web
# CI job script, with GitLab registry enabled:
echo "$CI_REGISTRY_PASSWORD" | docker login -u "$CI_REGISTRY_USER" --password-stdin "$CI_REGISTRY"
docker build -t "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHA" .
docker push "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHA"
docker logout "$CI_REGISTRY"
```

## Verify and troubleshoot

On sandbox VPS use scoped read-only registry token, pull exact tag, run container behind Nginx. Automate via verified SSH host key and protected manual deploy job. Retain prior tag, rollback by replacing container with prior image and curl. Never expose Docker socket to untrusted jobs.

## Practice checklist

- [ ] Create a Dockerfile for a sample application.
- [ ] Build the Docker image in a GitLab pipeline.
- [ ] Tag the image consistently.
- [ ] Push the image to a container registry.
- [ ] Configure a deployment job that connects to a VPS over SSH.
- [ ] Deploy the new image and verify the application.
- [ ] Add a basic rollback or recovery procedure.
- [ ] Review runner isolation, permissions, and security risks.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Deploy second version in sandbox; if health fails, return to first version.

<details><summary>Worked solution and expected evidence</summary>

Record previous immutable tag/digest, pull desired image, replace container, curl health; on failure restore previous image and verify.
</details>

## Common misconception and corrective example

Docker socket grants effectively host control. Use trusted isolated runner, never untrusted shared jobs.

## Retrieval quiz — answer before opening

Why commit tags? Why verify SSH host key? Why restrict registry credentials?

<details><summary>Answers with explanations</summary>

Traceability; remote identity; least privilege.
</details>

## Spaced practice

- [ ] Today: redo the independent challenge without copying.
- [ ] Tomorrow: answer recall and quiz from memory; retry any missed command.
- [ ] In 3 days: reproduce the lab with a different name or input; explain what changed.
- [ ] In 7 days: combine this skill with [lesson 5](./05-pipeline-artifacts-cache-variables.md) in one short task.
- [ ] In 14 days: retest missed questions; aim for at least 80% and successful independent execution.

Record date, score, mistake, corrected explanation and next review date in [progress log](./PROGRESS.md).
