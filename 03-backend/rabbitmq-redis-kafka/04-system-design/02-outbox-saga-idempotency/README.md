# System Design 02 — Outbox, Saga, Inbox, and Idempotency

## The dual-write problem

An API saves an order in PostgreSQL and publishes `OrderPlaced`. Either order creates inconsistency:

- database commit succeeds, publish fails: order exists but consumers never hear it;
- publish succeeds, database rolls back: consumers see a fact that is not true.

A distributed transaction across every system is rarely available or desirable.

## Transactional outbox

Write domain state and an outbox row in one local database transaction.

```mermaid
sequenceDiagram
    participant A as API
    participant D as Database
    participant P as Outbox publisher/CDC
    participant B as Broker
    A->>D: transaction: order + outbox
    D-->>A: commit
    P->>D: read change
    P->>B: publish event
    B-->>P: confirm
    P->>D: mark sent/checkpoint
```

Publication can duplicate after uncertainty, so consumers remain idempotent. Preserve aggregate order by ordering outbox records and partitioning/keying consistently.

Example schema:

```sql
create table outbox_event (
  event_id uuid primary key,
  aggregate_type varchar(100) not null,
  aggregate_id varchar(100) not null,
  aggregate_version bigint not null,
  event_type varchar(100) not null,
  payload jsonb not null,
  occurred_at timestamptz not null,
  published_at timestamptz,
  unique (aggregate_type, aggregate_id, aggregate_version)
);
```

## Inbox/idempotent consumer

Within the consumer’s database transaction:

1. insert `(consumer_name, event_id)` into a unique table;
2. if duplicate, return success;
3. apply business state change;
4. commit;
5. acknowledge/commit broker progress.

Do not mark processed before the business update. Keep deduplication records at least as long as duplicate/replay risk, or use durable business uniqueness/version constraints.

## Sagas

A saga coordinates multiple local transactions with messages and compensating actions.

- **Choreography:** services react to events; low central coupling but flow becomes harder to see.
- **Orchestration:** one coordinator sends commands and tracks state; clearer workflow but coordinator is important infrastructure.

Compensation is a new business action, not time travel. Refunding a captured payment does not erase the fact that it was charged.

## Saga state machine

```text
PENDING_PAYMENT -> PAID -> RESERVING_STOCK -> CONFIRMED
       |            |             |
       v            v             v
PAYMENT_FAILED   REFUNDING   RELEASING_STOCK
```

Persist state, expected step/event IDs, deadlines, attempts, and manual-review status. Every command and response needs stable correlation.

## Exercises

1. Identify every crash window in the outbox publisher.
2. Design an inbox constraint for two handlers that consume the same event.
3. Define compensation for appointment booking plus payment.
4. Decide when a simple synchronous transaction is better than a saga.

