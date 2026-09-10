# Senior Spring Boot Interview — 30 Questions and Answers

## 1. How would you design a money-transfer endpoint?

Accept source, destination, amount, currency, and an idempotency key. Authenticate the caller, authorize ownership, validate limits, then atomically debit, credit, and record the transfer inside a database transaction. Return a durable reference and explicit status. Publish integration events through an outbox rather than making the database and broker one fragile operation.

## 2. What does `@Transactional` do?

Spring normally applies transactions through a proxy around a bean method. It opens or joins a transaction, commits on success, and by default rolls back for unchecked exceptions. Database engine behavior and transaction manager configuration still determine actual guarantees.

## 3. Why may `@Transactional` fail on self-invocation?

A call from one method to another on the same instance bypasses the Spring proxy, so the annotation on the inner method is not intercepted. Put the transactional boundary on the externally invoked service method or move the behavior to another proxied bean.

## 4. What should the transaction boundary contain?

One business invariant that must commit or roll back together. Avoid remote HTTP calls inside long database transactions because locks remain held and the remote result cannot be rolled back. Persist intent/state, commit, and coordinate external work with messages or workflows.

## 5. Explain isolation anomalies.

Dirty reads observe uncommitted data, non-repeatable reads see a row change between reads, and phantoms see new matching rows. Lost updates/write skew can violate business rules. Choose isolation and explicit locking based on the invariant, not by always selecting the highest level.

## 6. Optimistic versus pessimistic locking?

Optimistic locking uses a version and rejects conflicting updates; it works when conflicts are uncommon and retries are safe. Pessimistic locking takes database locks before modification; it can protect hot financial rows but reduces concurrency and can deadlock. Atomic conditional updates are often simpler for balances.

## 7. How can an atomic balance update work?

Execute an update like `balance = balance - :amount` with conditions for account ID, version/status, currency, and sufficient balance. Check that exactly one row changed. This avoids a read-then-write race, though ledger-based accounting is preferred for auditable systems.

## 8. How do you implement idempotency?

Scope the key to the authenticated client/operation, store a request fingerprint and outcome under a unique constraint, and create it in the same transaction as the operation. Same key plus same request returns the original result; same key with different data returns a conflict. Define retention explicitly.

## 9. Why is exactly-once delivery usually misleading?

Brokers, networks, and consumers can retry. Build effectively-once business behavior using at-least-once delivery, stable event IDs, idempotent consumers, unique constraints, and replay-safe handlers. Broker guarantees alone do not cover database side effects.

## 10. What is the transactional outbox pattern?

Write the business change and an outbox row in the same local database transaction. A relay publishes unpublished rows and marks/checkpoints them. Consumers deduplicate. This prevents “DB committed but event lost,” at the cost of eventual delivery and relay operations.

## 11. Kafka versus RabbitMQ versus REST?

REST fits immediate request/response. RabbitMQ is strong for work queues and flexible routing. Kafka is strong for durable ordered event streams, replay, and multiple consumers. Choose from delivery semantics, ordering, retention, throughput, and operations—not popularity.

## 12. How would you model payment status?

Use an explicit state machine: for example `PENDING → PROCESSING → COMPLETED`, with controlled branches to `FAILED`, `EXPIRED`, or `REVERSED`. Validate transitions centrally and record actor, time, reason, and previous/new state. Avoid allowing arbitrary status updates through generic CRUD.

## 13. What is a Saga?

A Saga coordinates local transactions across services using events or an orchestrator and compensating actions. Compensation is a new business action, not database rollback. Use it only when a workflow truly spans independently owned services; a single database transaction is simpler when boundaries allow it.

## 14. How would you secure a Spring Boot resource server?

Validate issuer, signature, audience, expiry, and scopes/claims; map them to application authorities carefully. Apply endpoint and method-level controls, then check resource ownership/domain policy inside the use case. Deny by default and test privilege escalation.

## 15. JWT versus server session?

JWTs enable distributed verification but make revocation and stale claims harder and can leak if stored poorly. Server sessions centralize revocation and sensitive token handling but require shared session availability at scale. Browser applications often benefit from an HttpOnly BFF session while services use short-lived tokens internally.

## 16. How do you protect against CSRF?

CSRF matters when browsers automatically attach credentials such as cookies. Use suitable `SameSite`, CSRF tokens for mutations, origin checks where appropriate, and avoid unsafe GET operations. CORS is not a CSRF defense.

## 17. Derived query, JPQL, native SQL, Specification, or QueryDSL?

Derived methods fit simple stable queries. JPQL handles entity-oriented explicit queries. Native SQL is appropriate for database-specific/complex optimized queries. Specifications compose dynamic predicates but can become awkward. QueryDSL gives type-safe complex dynamic queries. Pick the simplest option that remains readable and measurable.

## 18. What causes the JPA N+1 problem?

Loading a collection of parents and then lazily accessing a relation can execute one additional query per parent. Detect it through SQL metrics/tests and fix with deliberate fetch joins, entity graphs, projections, or batch fetching. Avoid making every relation eager, which creates different performance problems.

## 19. Entity versus DTO?

Entities model persistence identity and transactional behavior; API DTOs model an external contract. Returning entities couples the API to the database model, risks lazy-loading/serialization problems, and may expose fields. Map at the application boundary and use projections for read-heavy endpoints.

## 20. Offset versus cursor pagination?

Offset is simple and supports page numbers but becomes slow at large offsets and can shift under concurrent inserts. Cursor/keyset pagination uses a stable ordered tuple such as `(created_at, id)`, performs well, and provides consistent forward navigation. The database needs a matching composite index.

## 21. How would you design database indexes?

Start from actual query filters, joins, ordering, and cardinality. Put equality columns before range/order columns when appropriate and confirm with execution plans. Every index costs storage and write work, so do not index each column independently by habit.

## 22. How do you handle API errors?

Use a global exception mapper to produce stable codes, status, safe message, field violations, timestamp, and correlation/reference ID. Separate validation, authorization, conflict, unavailable dependency, and unexpected failures. Never expose stack traces or sensitive database text.

## 23. Retry or circuit breaker?

Retry transient failures only when the operation is idempotent or protected by idempotency, with bounded exponential backoff and jitter. Circuit breakers stop repeatedly calling a failing dependency. Timeouts, bulkheads, metrics, and a defined fallback are equally important.

## 24. How do you make configuration secure?

Use typed `@ConfigurationProperties` with validation, separate environment-specific values, and retrieve secrets from a secret manager or protected environment—not Git. Rotate secrets and avoid printing configuration objects that contain credentials.

## 25. What should be logged?

Use structured logs with timestamp, level, service, trace/correlation ID, safe actor/reference IDs, action, outcome, and duration. Never log passwords, tokens, OTPs, PINs, full card/account details, or unnecessary PII. Audit records should be protected and distinct from diagnostic logs.

## 26. How would you add observability?

Collect RED metrics—rate, errors, duration—plus business metrics such as pending-age and reversal rate. Propagate distributed traces, use structured logs, define SLOs, and alert on user-impacting symptoms. High-cardinality customer IDs should not become metric labels.

## 27. Unit test versus integration test?

Unit tests cover domain rules quickly without Spring. Integration tests verify persistence, transactions, security, serialization, and messaging with real infrastructure through Testcontainers. A smaller number of end-to-end/contract tests validate system boundaries. Avoid loading the full context for every test.

## 28. How would you test concurrent transfers?

Use a real database and start concurrent operations against the same source account. Assert no negative balance, no lost update, correct ledger totals, stable idempotent results, and expected conflict/retry behavior. In-memory databases may not reproduce production locking semantics.

## 29. Layered versus hexagonal architecture?

Layered architecture organizes by technical layer and is simple initially. Hexagonal architecture keeps domain/use cases independent of frameworks behind ports and adapters, which improves testing and protects core rules. Use boundaries where complexity warrants them; duplicating interfaces for trivial CRUD adds ceremony.

## 30. How would you review a Spring Boot banking service?

I trace business invariants, transaction and lock boundaries, authorization/ownership, idempotency, event consistency, query plans, error semantics, sensitive data, tests, and observability. I also simulate partial failures: timeout after commit, duplicate messages, broker outage, concurrent requests, and deployment during active traffic.

