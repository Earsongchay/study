# Stage 15 — Capstone and Interview Preparation

## Goal

Prove you can design, build, test, operate, and clearly explain a real Go service.

## Capstone: appointment booking API

Build a service with:

- doctors, locations, patients, availability, and appointments;
- registered and doctor-entered unregistered patients;
- UTC appointment instants plus venue IANA timezone snapshots;
- PostgreSQL migrations and transactions;
- database-enforced prevention of double booking;
- idempotent create/cancel endpoints;
- strict JSON, authentication placeholder, and object authorization;
- graceful shutdown and propagated cancellation;
- unit, integration, fuzz, race, and HTTP tests;
- structured logs, RED metrics, traces, and protected profiling;
- Docker image, CI checks, migration rollout notes, and an ADR.

## Delivery path

```mermaid
flowchart TD
    R["Requirements and invariants"] --> D["Domain model"]
    D --> A["API and persistence contracts"]
    A --> I["Incremental implementation"]
    I --> T["Tests, race, fuzz, load"]
    T --> O["Observe and harden"]
    O --> ROL["Rollout and rollback"]
```

## Suggested repository

```text
booking-api/
├── cmd/api/main.go
├── internal/booking/
├── internal/httpapi/
├── internal/postgres/
├── internal/telemetry/
├── migrations/
├── integration/
├── Dockerfile
├── go.mod
└── README.md
```

## Interview answer framework

For concept questions: **define → show example → explain mechanics → name trade-offs → cover failure → verify**.

For system design: clarify scale/security/consistency first, state invariants, select boundaries, walk through success and failure, then cover capacity, telemetry, rollout, and ownership.

## Question bank

### Language

- value, pointer, slice, map, interface, and nil semantics;
- method sets and implicit interface satisfaction;
- error wrapping, `Is/As`, defer, panic, and recover;
- generics versus interfaces versus reflection;
- escape analysis and garbage collection at a useful level.

### Concurrency

- goroutine versus OS thread; concurrency versus parallelism;
- channel ownership, close rules, buffering, and select;
- mutexes, atomics, memory visibility, and data races;
- bounded work, backpressure, leaks, cancellation, and shutdown.

### Backend and production

- HTTP timeouts, middleware order, strict input, safe errors;
- database pooling, transactions, isolation, idempotency;
- tests, fuzzing, profiling, metrics, logging, tracing;
- secure dependencies, secrets, authorization, and rollout.

## What developers often miss

1. Memorizing syntax does not prove Go fluency; explain ownership and failure behavior.
2. A concurrency answer without cancellation and bounds is incomplete.
3. A database answer without constraints/transactions is incomplete.
4. A performance answer without measurements is guessing.
5. A security answer that stops at authentication misses authorization and data exposure.
6. A system diagram without rollout, telemetry, and ownership is not an operating design.
7. “It depends” must be followed by the exact constraints and a decision.

## Final readiness checklist

- [ ] `go fmt`, `go vet`, tests, race tests, and vulnerability checks pass.
- [ ] Every goroutine has an owner, bound, and exit path.
- [ ] Every external call has a cancellation/timeout policy.
- [ ] Expected errors have stable categories and safe transport mapping.
- [ ] Database constraints protect critical invariants.
- [ ] Profiles and load tests support performance claims.
- [ ] Logs contain no secrets or sensitive health data.
- [ ] README explains run, test, migrate, observe, and shut down.
- [ ] ADRs explain important trade-offs and rollback.
- [ ] You can teach the design without reading notes.

## Mock interview task

In 90 minutes, implement an in-memory idempotent booking endpoint, add concurrent tests proving only one booking wins, explain how PostgreSQL would enforce the invariant, and describe production rollout. Prioritize correctness, cancellation, errors, and evidence over framework setup.

