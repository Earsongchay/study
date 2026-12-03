# 5. CV & Interview Preparation

[Course index](README.md)

**Objective:** Explain your practical skills clearly and prepare for entry-level technical interviews.


## Learning session — 25–40 minutes

**Recall (2 min):** Explain readiness vs liveness without notes.

<details><summary>Check recall</summary>

Readiness gates traffic; liveness restarts unhealthy containers.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Answer the sample interview questions and record errors.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Prepare 60-second introduction: web development background, actual infrastructure projects, target role. CV bullets action + technology + demonstrated outcome. Practice technical answers without notes.

```text
755: owner rwx, group/others rx
DNS A: IPv4 address
502: gateway cannot obtain valid upstream response
CI artifact: output; cache: acceleration
IAM role: temporary assumed identity
Terraform state: mapping of resources
Ansible idempotency: repeat without unwanted change
Readiness: traffic; liveness: restart
```

## Verify and troubleshoot

For incident answer symptom -> evidence -> hypothesis -> mitigation -> verification -> prevention. Score one point per accurate answer plus one per practical example. Repeat weak topics. Only claim work actually performed.

## Practice checklist

- [ ] Update your CV with relevant skills and project outcomes.
- [ ] Describe your role and technical decisions in each project.
- [ ] Practice Linux and networking questions.
- [ ] Practice Docker and GitLab CI/CD questions.
- [ ] Practice AWS and IAM questions.
- [ ] Practice Terraform and Ansible questions.
- [ ] Practice Kubernetes and monitoring questions.
- [ ] Explain how you investigate a failed deployment.
- [ ] Complete mock technical interviews.
- [ ] Prepare concise examples of problems you solved.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Explain a failed deployment in two minutes using a real lab incident and two diagnostic commands.

<details><summary>Worked solution and expected evidence</summary>

State symptom and impact, evidence from curl/logs, hypothesis, mitigation/rollback, verification and prevention. Mention actual result only.
</details>

## Common misconception and corrective example

Avoid memorized tool lists; explain reasoning, tradeoffs and recovery.

## Retrieval quiz — answer before opening

How debug 502? Why Terraform state? What makes CV bullet credible?

<details><summary>Answers with explanations</summary>

Test upstream and logs; resource mapping; real action and evidence.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 4](./04-documentation-github-presentation.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
