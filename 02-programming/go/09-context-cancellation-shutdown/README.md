# Stage 09 — Context, Cancellation, and Graceful Shutdown

## Goal

Propagate deadlines and cancellation across request work, and stop a process without losing control of in-flight operations.

## English explanation

`context.Context` carries cancellation, deadlines, and request-scoped metadata across API boundaries. It should be the first parameter, not stored in long-lived structs, and not used as a bag of optional business arguments.

Cancellation is cooperative: closing `ctx.Done()` does not forcibly stop code. Every blocking operation and loop must observe it or call an API that does.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

`context.Context` ផ្ទុក cancellation, deadline និង request-scoped metadata។ ដាក់ជា parameter ទីមួយ ហើយកុំ store ក្នុង long-lived struct។ Cancellation មិនសម្លាប់ goroutine ភ្លាមទេ; code ត្រូវ listen `ctx.Done()` ឬប្រើ API ដែលគាំទ្រ context។

## Shutdown sequence

```mermaid
sequenceDiagram
    participant OS
    participant Main
    participant HTTP
    participant Work
    OS->>Main: SIGTERM
    Main->>HTTP: Stop accepting requests
    HTTP->>Work: Wait for in-flight work
    Main->>Work: Cancel at deadline
    Main->>OS: Exit
```

```go
ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
defer stop()

go func() {
	if err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Error("server failed", "error", err)
		stop()
	}
}()

<-ctx.Done()
shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
defer cancel()
if err := server.Shutdown(shutdownCtx); err != nil {
	return fmt.Errorf("shutdown HTTP server: %w", err)
}
```

## What developers often miss

1. Always call a returned cancel function to release timers/resources.
2. Do not replace a cancelled request context with `Background()` deep in the call chain.
3. Database and HTTP calls need context-aware methods and explicit timeouts.
4. Context values are for cross-cutting request data, not required domain parameters.
5. Shutdown order matters: fail readiness, stop intake, drain, close dependencies, exit.
6. Kubernetes termination grace must exceed the application's drain deadline.
7. Background jobs need their own lifecycle context and supervisor.

## Exercises

- [ ] Make a slow worker stop within 100 ms of cancellation.
- [ ] Add client, server, database, and shutdown timeouts with different budgets.
- [ ] Test shutdown while a request is in flight.

## Interview checks

- Why is cancellation cooperative?
- Why should context not be stored in a struct?
- What is the correct graceful-shutdown order?

