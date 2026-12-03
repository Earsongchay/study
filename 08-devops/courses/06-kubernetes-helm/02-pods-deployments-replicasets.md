# 2. Pods, Deployments & ReplicaSets

[Course index](README.md)

**Objective:** Deploy containers and maintain the desired number of application instances.


## Learning session — 25–40 minutes

**Recall (2 min):** What does reconciliation mean?

<details><summary>Check recall</summary>

Controllers attempt to make actual state match desired state.
</details>

**Learn and predict (8–12 min):** Read the tutorial below in small sections. Predict each command's effect before running it.

**Guided practice (10 min):** Apply deployment, delete one lab Pod and observe replacement.

**Independent practice (10 min):** Attempt the challenge below without copying; open solution only afterward.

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


## Independent challenge — transfer the skill

Scale to three, introduce invalid image, recover previous revision.

<details><summary>Worked solution and expected evidence</summary>

kubectl -n devops-lab scale deployment/web --replicas=3; set image deployment/web nginx=nginx:nonexistent; inspect pods/events; rollout undo deployment/web; verify rollout status.
</details>

## Common misconception and corrective example

ImagePullBackOff is image retrieval, not automatically application crash; inspect events.

## Retrieval quiz — answer before opening

Pod vs Deployment? What manages replica count? Why ephemeral IP?

<details><summary>Answers with explanations</summary>

Execution unit vs rollout controller; ReplicaSet; replacement changes IP.
</details>

## Spaced practice

- [ ] Today: redo independent challenge without notes.
- [ ] Tomorrow: answer recall and quiz, retry missed steps.
- [ ] In 3 days: repeat with a different lab input.
- [ ] In 7 days: combine with [lesson 1](./01-kubernetes-architecture-setup.md).
- [ ] In 14 days: retest; target at least 80% and independent lab success.

Record dates, scores, mistakes and next review in [progress log](PROGRESS.md).
