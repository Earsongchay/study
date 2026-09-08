# 17 — Advanced Spring: Choose by Workload

## Application events

Use events to decouple secondary reactions inside a process. `@TransactionalEventListener(AFTER_COMMIT)` prevents a consumer from acting on data that later rolls back, but it is still not durable. Use an outbox for reliable cross-system delivery.

## Async and scheduling

`@Async` also uses proxies and needs a bounded, named executor. Propagate security/trace context intentionally. Scheduled jobs need distributed coordination when multiple replicas run.

## Caching

`@Cacheable` improves repeated reads but introduces invalidation, staleness, stampedes, and key design. A local cache differs per replica; Redis can be shared but adds a network dependency.

## Messaging

Assume at-least-once delivery unless proven otherwise. Consumers must be idempotent. Define retry, dead-letter, ordering, schema compatibility, and observability policies.

```mermaid
flowchart LR
    Transaction --> Outbox[(Outbox row)] --> Relay --> Broker --> Consumer --> Idempotency[(Processed key)]
```

## Batch

Spring Batch fits large restartable jobs with readers, processors, writers, checkpoints, and job metadata. Do not model a million-row import as one HTTP transaction.

## Reactive

WebFlux is useful for high-concurrency I/O when the entire path is non-blocking. It is not automatically faster. Blocking JPA/JDBC calls must not run on event-loop threads. MVC with virtual threads may be a simpler option for many blocking workloads.

## Native images

GraalVM native images can improve startup and memory, but add build time and closed-world/AOT constraints. Measure whether serverless/scale-to-zero needs justify it.

**ខ្មែរ:** Advanced feature នីមួយៗដោះស្រាយ workload ផ្សេងគ្នា។ កុំប្រើ reactive, Kafka, cache ឬ microservice ដោយគ្រាន់តែទំនើប; ជ្រើសតាម bottleneck និង operational need ពិតប្រាកដ។

## Practice

- [ ] Implement an after-commit in-process event and describe its failure window.
- [ ] Design an idempotent message consumer.
- [ ] Explain why `@Async` self-invocation fails.

## Interview check

When would you choose MVC with blocking persistence over WebFlux, and when would you not?

