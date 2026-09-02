# Stage 13 — Performance, Security, and Observability

## Goal

Operate Go services using measurements, safe defaults, useful telemetry, and evidence-driven optimization.

## English explanation

Performance work begins with a service-level symptom and measurements. Benchmarks compare local code; profiles show where CPU, memory, blocking, mutex contention, and goroutines go under representative load. Observability connects requests across logs, metrics, and traces. Security is a boundary property throughout the design.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Performance ត្រូវចាប់ផ្តើមពី metric និង evidence មិនមែន guess។ Benchmark វាស់ function; profile បង្ហាញ CPU, memory, block, mutex និង goroutine។ Observability ភ្ជាប់ log, metric, trace។ Security ត្រូវអនុវត្តគ្រប់ boundary។

## Evidence loop

```mermaid
flowchart TD
    S["User-visible symptom/SLO"] --> M["Measure"]
    M --> P["Profile and find bottleneck"]
    P --> C["Make one change"]
    C --> V["Verify under representative load"]
    V --> S
```

## Operational toolkit

- `go test -bench=. -benchmem` for repeatable microbenchmarks;
- `net/http/pprof` on a protected internal listener;
- CPU, heap, allocation, goroutine, mutex, and block profiles;
- structured logs with stable fields and no secrets;
- RED metrics: rate, errors, duration; saturation for pools/queues;
- traces across HTTP, database, and downstream boundaries;
- `go vet`, `govulncheck`, dependency review, fuzzing, and race testing.

## What developers often miss

1. Optimize end-to-end latency/cost, not only nanoseconds in a benchmark.
2. Benchmark results need multiple runs and statistical comparison.
3. Pooling can retain too much memory and make ownership unsafe.
4. Fewer allocations do not automatically mean faster or clearer code.
5. Profiling endpoints expose sensitive operational data; never publish them openly.
6. Logs must not contain tokens, medical data, passwords, or raw request bodies.
7. Metrics labels must have bounded cardinality; never label by user/request ID.
8. Readiness should fail before shutdown drain and during dependency conditions that make serving unsafe.
9. Rate limiting, body limits, timeouts, TLS, output encoding, and authorization are independent controls.
10. Container CPU limits affect scheduler behavior and latency; load-test realistic deployment settings.

## Exercises

- [ ] Benchmark two implementations and compare with `benchstat`.
- [ ] Capture CPU and heap profiles under load and explain the top nodes.
- [ ] Add safe logs, RED metrics, trace propagation, and protected pprof.
- [ ] Run `govulncheck ./...` and document dependency decisions.

## Interview checks

- Benchmark versus profile?
- What creates high-cardinality metrics?
- How do you expose pprof safely?
- Which signals prove a performance improvement?

