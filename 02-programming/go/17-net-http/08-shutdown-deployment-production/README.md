# Lesson 08 — Shutdown, Deployment, and Production Checklist

## Goal

Start, supervise, drain, and deploy an HTTP process without abandoning work or hiding failures.

## English explanation

The composition root owns process lifecycle. It loads and validates configuration, constructs dependencies, starts servers/background workers, listens for fatal errors or operating-system signals, changes readiness, drains work within a deadline, closes dependencies, and exits.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

`main` ជា owner របស់ process lifecycle។ វា validate config, create dependency, start server/worker, listen signal, បិទ readiness, drain request, close dependency និង exit តាមលំដាប់។

## Shutdown lifecycle

```mermaid
sequenceDiagram
    participant O as Orchestrator
    participant A as Application
    participant L as Load balancer
    participant R as Requests
    O->>A: SIGTERM
    A->>L: Readiness false
    L-->>A: Stop new traffic
    A->>R: Drain with deadline
    A->>A: Cancel workers and close dependencies
    A-->>O: Exit
```

```go
rootCtx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
defer stop()

errCh := make(chan error, 1)
go func() {
	err := server.ListenAndServe()
	if !errors.Is(err, http.ErrServerClosed) { errCh <- err }
}()

select {
case <-rootCtx.Done():
case err := <-errCh:
	return fmt.Errorf("HTTP server: %w", err)
}

ready.Store(false)
shutdownCtx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
defer cancel()
return server.Shutdown(shutdownCtx)
```

## Production checklist

- explicit server and client timeouts;
- liveness, readiness, and startup semantics;
- configuration validation before accepting traffic;
- connection/database/worker limits and overload policy;
- graceful termination aligned with platform grace period;
- migrations compatible across old and new versions;
- structured logs, metrics, traces, alerts, and runbooks;
- minimal non-root container with patched base/toolchain;
- reproducible build and dependency vulnerability checks;
- load test with realistic CPU/memory/network limits;
- rollback or safe forward-fix plan.

## What developers often miss

1. `Shutdown` does not automatically wait for every custom goroutine or hijacked connection.
2. Readiness must fail early enough for load balancers to stop routing.
3. The platform grace period must exceed drain and cleanup budgets.
4. Background workers need their own cancellation and completion tracking.
5. A server startup failure must terminate/signal the process supervisor.
6. Rolling deployments run old and new binaries simultaneously; API/schema changes must be compatible.
7. Liveness should not restart a process for every temporary dependency failure.
8. Containerizing does not set safe application resource bounds automatically.

## Exercises

- [ ] Test shutdown during an in-flight request.
- [ ] Track and stop a background worker and a WebSocket separately.
- [ ] Define Kubernetes probe behavior and termination timing.
- [ ] Simulate a rolling schema migration.

## Interview checks

- Difference between liveness and readiness?
- What does `Server.Shutdown` wait for?
- How do you coordinate deployment grace and application deadlines?

