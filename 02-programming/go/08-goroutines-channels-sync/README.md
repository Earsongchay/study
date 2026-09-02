# Stage 08 — Goroutines, Channels, and Synchronization

## Goal

Create concurrent work with ownership, bounds, synchronization, error propagation, and leak prevention.

## English explanation

A goroutine is a function executing concurrently, scheduled by the Go runtime over OS threads. A channel communicates typed values and can synchronize events. A mutex protects shared state. Choose the mechanism that makes ownership clearest; “use channels everywhere” is not idiomatic senior engineering.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Goroutine ជា function ដែល run concurrently ហើយ Go runtime schedule លើ OS threads។ Channel ផ្ញើ typed value និង synchronize។ Mutex ការពារ shared state។ ជ្រើសរើសតាម ownership: channel សម្រាប់ transfer/workflow; mutex សម្រាប់ state តូចដែល share។

## Bounded worker pool

```mermaid
flowchart LR
    P["Producer"] --> J["jobs channel"]
    J --> W1["Worker 1"]
    J --> W2["Worker 2"]
    W1 --> R["results"]
    W2 --> R
```

```go
func worker(ctx context.Context, jobs <-chan Job, results chan<- Result) {
	for {
		select {
		case <-ctx.Done():
			return
		case job, ok := <-jobs:
			if !ok { return }
			result := process(job)
			select {
			case results <- result:
			case <-ctx.Done(): return
			}
		}
	}
}
```

Rules:

- the sender that owns production normally closes the channel;
- receivers do not close channels merely because they are finished;
- a close broadcasts “no more values,” it does not cancel arbitrary work;
- use `sync.WaitGroup` to wait for goroutines, not to communicate errors;
- bound goroutines, queues, request sizes, and downstream concurrency.

## What developers often miss

1. Every goroutine needs a known exit path and owner.
2. An unbuffered channel synchronizes sender and receiver; buffered capacity changes timing, not correctness requirements.
3. Sending to or closing a closed channel panics; receiving from a closed channel returns immediately.
4. A nil channel blocks forever and can intentionally disable a `select` case.
5. `select` chooses among ready cases pseudo-randomly; it is not priority scheduling.
6. Concurrent map access needs ownership or synchronization.
7. `go test -race` observes executed paths only; absence of a report is not proof.
8. Atomics need a documented invariant; a mutex is often clearer.
9. Unlimited goroutines move backpressure failure into memory, connections, or downstream services.

## Exercises

- [ ] Build a fixed-size worker pool with cancellation and first-error return.
- [ ] Create a race, detect it, and fix it once with a mutex and once with ownership.
- [ ] Demonstrate a goroutine leak caused by a blocked send.

## Interview checks

- Concurrency versus parallelism?
- Who closes a channel?
- Channel versus mutex?
- How do you prove a goroutine can terminate?

