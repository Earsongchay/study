# 16 — Production: Observability, Performance, and Deployment

## The production loop

```mermaid
flowchart LR
    Request --> Logs --> Trace --> Metrics --> Alert --> Diagnose --> Improve
```

## Actuator and observability

Expose only necessary Actuator endpoints. Health distinguishes liveness (restart may help) from readiness (should receive traffic). Micrometer supplies metrics; tracing correlates work across services; structured logs carry trace/request IDs.

**ខ្មែរ:** Production-ready មិនមែនមានតែ build JAR បានទេ។ ត្រូវមាន migration, health check, metric, trace, structured log, timeout, graceful shutdown និង backup/recovery plan។

## Performance priorities

1. Measure latency distribution and throughput.
2. Inspect database queries and indexes.
3. Bound connection/thread pools.
4. Add timeouts to every remote call.
5. Cache only measured hot reads with an invalidation plan.
6. Load-test representative data and traffic.

Pool sizes are coupled: 200 request threads cannot all query through 10 DB connections simultaneously. Larger pools can overload the database rather than improve throughput.

## Deployment checklist

- Build one immutable artifact and inject environment configuration.
- Run Flyway as a controlled release step or safe single migration path.
- Use expand/contract migrations for zero-downtime schema changes.
- Configure graceful shutdown and platform termination grace period.
- Set CPU/memory requests and limits based on measurement.
- Handle SIGTERM; drain traffic; finish bounded in-flight work.
- Scan dependencies/images; run as non-root; keep secrets external.
- Back up and regularly test restore—not only backup creation.

## Common misses

- Metric labels with user IDs create unbounded cardinality and cost.
- Logging full request bodies can leak tokens and personal data.
- Retry storms make an unhealthy dependency worse.
- An app being alive does not mean it is ready for traffic.

## Practice

- [ ] Add health, request latency, and one business metric.
- [ ] Simulate SIGTERM and observe graceful shutdown.
- [ ] Design an expand/contract migration for renaming a column.

## Interview check

What is the difference between liveness and readiness, and what failure belongs to each?

