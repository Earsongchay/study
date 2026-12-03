# 6. Helm & Basic RBAC

[Course index](README.md)

**Objective:** Package Kubernetes applications and control access to cluster resources.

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
