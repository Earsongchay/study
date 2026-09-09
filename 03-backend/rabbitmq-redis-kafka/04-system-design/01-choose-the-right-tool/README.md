# System Design 01 — Choose the Right Tool

## Comparison

| Dimension | RabbitMQ | Redis | Kafka |
|---|---|---|---|
| Primary model | routed queues | in-memory structures | partitioned retained log |
| Natural semantic | command/job | state/cache/coordination | event/fact stream |
| Consumption | normally removes/acks queue item | command-specific; Pub/Sub/Streams | offset advances; data retained |
| Routing | rich exchange/binding model | channels/keys; app conventions | topics + partitions |
| Replay | not primary queue model | Streams range if retained | first-class by offsets/retention |
| Independent subscribers | separate queues | Pub/Sub subscribers or Stream groups | consumer groups |
| Ordering | queue delivery with caveats | structure/stream order | per partition |
| Storage orientation | memory/disk broker queues | primarily memory | disk log + page cache |
| Typical payload | small work message | small values/state | small-to-medium event record |

## Decision tree

```mermaid
flowchart TD
    A{"What is the requirement?"} -->|hot state / atomic structure| R[Redis]
    A -->|one owner should perform work| Q[RabbitMQ]
    A -->|retain and replay facts| K[Kafka]
    K -->|latest query response needed| M[Build a materialized view]
    Q -->|business DB changed too| O[Use transactional outbox]
```

## Examples

| Requirement | Choice | Why |
|---|---|---|
| Resize uploaded images | RabbitMQ | competing workers, per-job completion/retry |
| Cache doctor profile | Redis | derived hot state with TTL |
| Enforce DB uniqueness | database | durable consistency belongs with source of truth |
| Broadcast live typing | Redis Pub/Sub | ephemeral signal |
| Audit order events for one year | Kafka | retention and replay |
| Rebuild search index | Kafka/CDC | replayable change history |
| Delay one email 30 seconds | RabbitMQ delay topology/scheduler | per-command scheduling |
| Count requests per API key | Redis | atomic counters with expiry |

## Combining tools intentionally

A system may use all three, but each addition creates deployment, security, observability, backup, upgrade, and on-call cost. A valid combined design might use:

- PostgreSQL as source of truth;
- RabbitMQ for email jobs;
- Redis for hot read cache and rate limits;
- Kafka for domain-event history and independent analytics/fraud consumers.

Do not send the same event everywhere “just in case.” Define the owner and contract of each copy.

## Evaluation template

```text
Requirement:
Data owner/source of truth:
Command, event, ephemeral signal, or state:
Delivery and duplication tolerance:
Ordering scope:
Replay/retention:
Peak rate and payload:
Maximum delay/backlog:
Failure behavior:
Chosen technology:
Rejected alternatives and why:
```

## Exercises

1. Choose tools for a healthcare booking platform: slot cache, appointment fact history, reminder command, online presence, double-booking prevention.
2. Remove one infrastructure product from the design and explain the trade-off.
3. Find a case where a plain database table plus worker is sufficient.
4. Defend or reject Redis Streams instead of RabbitMQ for a moderate job queue.

