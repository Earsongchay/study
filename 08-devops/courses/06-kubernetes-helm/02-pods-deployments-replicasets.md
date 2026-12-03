# 2. Pods, Deployments & ReplicaSets

[Course index](README.md)

**Objective:** Deploy containers and maintain the desired number of application instances.

## Tutorial

Pod smallest scheduling unit; Deployment manages ReplicaSets which maintain replicas. Create web.yaml.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
  namespace: devops-lab
spec:
  replicas: 2
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: nginx
          image: nginx:alpine
          ports:
            - containerPort: 80
```

## Verify and troubleshoot

kubectl apply -f web.yaml; kubectl -n devops-lab rollout status deployment/web; get deploy,rs,pods. Delete one named pod; observe replacement. Scale to 3. Set image nginx=nginx:nonexistent, inspect describe/events, rollout undo. Selector must match labels.

## Practice checklist

- [ ] Create and inspect a Pod.
- [ ] View Pod logs and events.
- [ ] Create a Deployment.
- [ ] Scale a Deployment up and down.
- [ ] Understand ReplicaSets.
- [ ] Update an application image.
- [ ] Roll back a Deployment.
- [ ] Troubleshoot a Pod that cannot start.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
