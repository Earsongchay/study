# Capstone — Reliable Order Workflow

## Goal

Build and explain a small order system in which each technology has one justified responsibility:

- PostgreSQL: authoritative orders and transactional outbox;
- RabbitMQ: `ReserveInventory` and `SendConfirmationEmail` commands;
- Redis: order-query cache, idempotent short-term request coalescing, and rate limits;
- Kafka: retained `OrderPlaced`, `OrderConfirmed`, and `OrderCancelled` domain events;
- Spring Boot: API, outbox relay, consumers, observability, and tests.

The provided sample is a smaller learning scaffold. The assignments turn it into the full capstone.

## Architecture

```mermaid
flowchart TD
    API[Order API] --> DB[(PostgreSQL + outbox)]
    API --> RC[(Redis cache)]
    DB --> RELAY[Outbox relay]
    RELAY --> KF[(Kafka events)]
    KF --> ORCH[Order processor]
    ORCH --> RMQ[(RabbitMQ commands)]
    RMQ --> INV[Inventory worker]
    RMQ --> MAIL[Email worker]
```

## Milestones

### 1. Baseline infrastructure

Run the included Compose file, inspect every service, publish sample records, and document ports, authentication, persistence, and local-only limitations.

### 2. Order transaction and outbox

Add PostgreSQL, Flyway, `orders`, and `outbox_event`. `POST /orders` must commit both rows atomically and return without directly publishing.

Acceptance criteria:

- repeated HTTP idempotency key returns the original result;
- an order never exists without its outbox event;
- no broker dependency is required inside the database transaction.

### 3. Kafka relay and history

Publish outbox events keyed by `orderId`. Use confirmation handling, stable event IDs, and safe polling/CDC. Add an audit consumer in an independent group.

Acceptance criteria:

- restart at every relay crash point does not lose an event;
- duplicates do not create duplicate audit rows;
- events for one order preserve aggregate version order.

### 4. RabbitMQ commands

An order processor turns `OrderPlaced` into `ReserveInventory`. Configure quorum main queue, bounded retry, and quarantine. Inventory handler is idempotent.

Acceptance criteria:

- poison data reaches quarantine after policy limit;
- transient failure backs off without hot-loop requeue;
- duplicate command does not reserve twice.

### 5. Redis query cache and limiter

Cache order responses with TTL+jitter and invalidate after state changes. Add a per-customer token bucket or sliding-window limiter.

Acceptance criteria:

- database remains authoritative;
- cache failure has documented fallback and load protection;
- no correctness decision such as available inventory depends only on cached data.

### 6. Observability and failure drills

Expose metrics for outbox age, RabbitMQ oldest ready message, retry/DLQ counts, Kafka consumer lag/age, Redis hit ratio/eviction, and business order-state age. Correlate logs by order/event/message IDs.

Run drills:

1. broker unavailable during relay;
2. consumer crash after DB commit before ack/offset commit;
3. Kafka consumer rebalance during slow processing;
4. Redis flush/eviction and cache stampede;
5. invalid schema and replay after fix;
6. one-hour downstream slowdown and recovery estimate.

## Definition of done

- [ ] Architecture decision record explains why each tool exists.
- [ ] Event catalog defines key, schema, owner, retention, and classification.
- [ ] Consumers are idempotent and tested with duplicates.
- [ ] Retry is bounded and quarantine replay is safe.
- [ ] Database-to-broker writes use an outbox.
- [ ] Dashboards, alerts, and runbooks exist.
- [ ] Security uses least privilege and no local credentials in production.
- [ ] Load/failure test demonstrates recovery within the stated SLO.

## Stretch goals

- Replace polling outbox relay with CDC.
- Add a Kafka Streams revenue projection with event-time windows.
- Add Redis Cluster and test hash-slot-aware keys.
- Run a three-node RabbitMQ quorum and multi-broker Kafka environment.
- Add schema registry compatibility checks to CI.

