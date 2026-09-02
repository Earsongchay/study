# Stage 14 — Architecture and Senior Go Engineering

## Goal

Design evolvable services, concurrency ownership, data consistency, rollout, and team boundaries without ceremonial complexity.

## English explanation

Senior Go architecture starts with business invariants and failure modes, then chooses the smallest boundaries that protect them. A modular monolith is often the best first deployment. Hexagonal ideas can help when ports correspond to real volatile boundaries, but one interface per function and layers full of pass-through code add cost without isolation.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Senior architecture ចាប់ផ្តើមពី business invariant, failure mode និង ownership។ ជ្រើសរើស boundary តូចបំផុតដែលការពារបញ្ហា។ Modular monolith ជាជម្រើសល្អសម្រាប់ដំបូង។ Hexagonal architecture មានប្រយោជន៍ពេល port តំណាង boundary ពិត—not interface គ្រប់ function។

## Production request architecture

```mermaid
flowchart TD
    API["Transport DTO"] --> UC["Use case"]
    UC --> DOM["Domain rules"]
    UC --> PORT["Small outbound port"]
    AD["Postgres adapter"] --> PORT
    UC --> EVT["Transactional outbox"]
    EVT --> WORK["Bounded worker"]
```

## Senior decision checklist

1. What invariant must never break?
2. Who owns each mutable state and goroutine?
3. Where is the transaction/idempotency boundary?
4. What happens on timeout when outcome is unknown?
5. Which operations can be retried safely?
6. How is overload bounded and signaled?
7. What telemetry proves correctness and capacity?
8. How will schema/API changes roll out compatibly?
9. What is the rollback or forward-fix strategy?
10. Which team owns the service and on-call response?

## Patterns worth knowing

- functional options for genuinely optional construction settings;
- decorator/middleware for cross-cutting boundaries;
- strategy via small behavior interfaces;
- transactional outbox for database change + event publication;
- worker pools/semaphores for bounded parallelism;
- circuit breaking only with measured failure policy;
- dependency injection through explicit constructors.

## What developers often miss

1. Package count is not architecture quality; dependency direction and ownership matter.
2. Repositories should express domain-needed persistence, not imitate every table.
3. Network calls cannot join a local SQL transaction; design delivery semantics.
4. “Exactly once” is usually achieved as at-least-once delivery plus idempotent effects.
5. Backpressure is a product decision: wait, reject, degrade, or shed load.
6. Config is an input contract; validate it at startup and avoid hidden globals.
7. API/schema compatibility requires expand-migrate-contract rollout.
8. Graceful degradation must not silently violate correctness or security.
9. Framework and microservice adoption need measurable benefits.
10. Senior work includes incident review, mentoring, maintainability, and deleting complexity.

## Exercises

- [ ] Design double-booking prevention with a unique constraint and idempotency key.
- [ ] Model an outbox publisher that tolerates crashes and duplicate delivery.
- [ ] Write an ADR comparing modular monolith versus service split.
- [ ] Plan a zero-downtime column rename using expand/migrate/contract.

## Interview checks

- How do you choose package and service boundaries?
- What does exactly-once mean in practice?
- Where should interfaces live in hexagonal Go?
- How do you handle overload?

