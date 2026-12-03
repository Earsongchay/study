# 4. Configuration & Persistent Storage

[Course index](README.md)

**Objective:** Manage application configuration, sensitive values, and persistent data.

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
