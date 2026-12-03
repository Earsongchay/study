# 4. Runner Configuration & Executors

[Course index](README.md)

**Objective:** Configure how jobs run and control which jobs a runner accepts.

## Tutorial

Register separate Docker runner after installing Docker Engine on disposable host. Inspect config.toml privately; retain generated token/URL. concurrency limits jobs globally, limit per runner. Tags configured in GitLab.

```toml
concurrent = 2
[[runners]]
  name = "lab-docker"
  executor = "docker"
  limit = 1
  [runners.docker]
    image = "alpine:3"
    privileged = false
```

## Verify and troubleshoot

This is an excerpt, not a replacement. Restart runner service; compare uname and /etc/os-release in shell vs Docker jobs. Test two sleep jobs with limit=1. Avoid privileged mode and host socket mounts.

## Practice checklist

- [ ] Inspect and explain the important sections of `config.toml`.
- [ ] Configure and test the Shell executor.
- [ ] Configure and test the Docker executor.
- [ ] Configure runner tags and match them in `.gitlab-ci.yml`.
- [ ] Review concurrent job settings.
- [ ] Test what happens when a job requests a tag no runner has.
- [ ] Troubleshoot a runner that is offline or unable to pick up jobs.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
