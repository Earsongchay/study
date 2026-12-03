# 4. Configuration & Persistent Storage

[Course index](README.md)

**Objective:** Manage application configuration, sensitive values, and persistent data.


## Learning session — 25–40 minutes

**Recall (2 min):** What persists when a Pod is replaced?

<details><summary>Check recall</summary>

External persistent volume data, if mounted and retained.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Create dummy config/secret, PVC and a lab pod mounting /data.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

## Tutorial

ConfigMap nonsecret config; Secret base64 not encryption; PVC requests PV storage. Create dummy config and secret via kubectl -n devops-lab create configmap lab-config --from-literal=MODE=lab and create secret generic lab-secret --from-literal=token=dummy. Inspect storageclass. Create PVC.

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: lab-data
  namespace: devops-lab
spec:
  accessModes: [ReadWriteOnce]
  resources:
    requests:
      storage: 1Gi
```

## Verify and troubleshoot

Apply if default storage class exists. Create single pod with nginx, volumeMounts name data mountPath /data, volumes name data persistentVolumeClaim claimName lab-data. exec write marker, delete/recreate pod, read marker. Use envFrom configMapRef for config. Pending PVC: describe, events, class. Delete disposable PVC only after verification.

## Practice checklist

- [ ] Create and mount a ConfigMap.
- [ ] Create and use a Kubernetes Secret.
- [ ] Understand why base64 encoding is not encryption.
- [ ] Create a PersistentVolumeClaim.
- [ ] Understand PersistentVolumes and storage classes.
- [ ] Mount persistent storage into a workload.
- [ ] Verify that application data survives Pod replacement.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.


## Independent challenge — transfer the skill

Write marker to volume, replace pod and prove marker survives.

<details><summary>Worked solution and expected evidence</summary>

kubectl -n devops-lab exec POD -- sh -c 'echo marker > /data/test'; delete only pod, recreate same manifest/PVC; exec cat /data/test. If no provisioner, document prerequisite.
</details>

## Common misconception and corrective example

Do not delete a PVC to repair a Pending pod without checking data retention.

## Retrieval quiz — answer before opening

ConfigMap vs Secret? PVC vs PV? Base64 vs encryption?

<details><summary>Answers with explanations</summary>

Nonsecret vs sensitive; request vs volume; encoding not encryption.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 3](./03-services-application-networking.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
