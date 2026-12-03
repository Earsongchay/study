# 6. Helm & Basic RBAC

[Course index](README.md)

**Objective:** Package Kubernetes applications and control access to cluster resources.


## Learning session — 25–40 minutes

**Recall (2 min):** What is a namespace?

<details><summary>Check recall</summary>

Scope for many Kubernetes resources and policies.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Render chart, install, upgrade and rollback; create read-only service account.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

Helm chart packages templates, release is installed instance. RBAC grants verbs on resources through role/binding. Install Helm CLI.

```bash
helm create lab-web
helm lint ./lab-web
helm template lab-web ./lab-web
helm upgrade --install lab-web ./lab-web -n devops-lab
helm history lab-web -n devops-lab
kubectl -n devops-lab create serviceaccount reader
kubectl -n devops-lab create role pod-reader --verb=get,list,watch --resource=pods
kubectl -n devops-lab create rolebinding reader --role=pod-reader --serviceaccount=devops-lab:reader
kubectl auth can-i list pods -n devops-lab --as=system:serviceaccount:devops-lab:reader
kubectl auth can-i delete pods -n devops-lab --as=system:serviceaccount:devops-lab:reader
```

## Verify and troubleshoot

Expect yes/no with authorized impersonation. Change replicaCount, upgrade, helm rollback lab-web 1 -n devops-lab. Add services read access, not secrets. Uninstall release after lab.

## Practice checklist

- [ ] Install Helm.
- [ ] Create a Helm chart.
- [ ] Configure chart values.
- [ ] Install and upgrade a release.
- [ ] Roll back a Helm release.
- [ ] Understand Roles, ClusterRoles, and bindings.
- [ ] Create a limited-permission service account in a lab.
- [ ] Troubleshoot a failed Helm deployment.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Allow service account to list pods and services but not secrets or delete pods.

<details><summary>Worked solution and expected evidence</summary>

Edit Role resources to pods/services and verbs get,list,watch. Use authorized kubectl auth can-i checks as service account; expect list pods/services yes, list secrets/delete pods no.
</details>

## Common misconception and corrective example

Helm template reveals rendered output; inspect it before debugging cluster or deleting release.

## Retrieval quiz — answer before opening

Chart vs release? Role vs ClusterRole? RoleBinding scope?

<details><summary>Answers with explanations</summary>

Package vs installed instance; namespace vs cluster-defined permissions; namespace.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 5](./05-reliability-resource-management.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
