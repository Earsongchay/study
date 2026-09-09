# Kafka 04 — Delivery Semantics and Transactions

## At-least-once baseline

The normal reliable consumer processes a record then commits its offset. A crash between effect and commit causes replay. Use a stable event ID and idempotent effect.

## Kafka transactions

A transactional producer can atomically publish records to multiple Kafka partitions and commit consumed offsets as part of one Kafka transaction. Consumers using `read_committed` hide aborted/uncommitted transactional records.

This supports exactly-once semantics for **consume from Kafka → transform → produce to Kafka** when every relevant setting and application behavior follows the protocol.

It does not atomically include a normal PostgreSQL commit, REST API, email, or payment provider. Those require application patterns such as an outbox, inbox/idempotency record, or provider idempotency key.

## Read-process-write choices

| Input | Effect | Pattern |
|---|---|---|
| Kafka | Kafka | Kafka transaction / Streams EOS |
| Database | Kafka | transactional outbox + CDC/publisher |
| Kafka | Database | DB transaction + inbox/dedup, then offset commit |
| Kafka | HTTP payment | provider idempotency key + durable attempt state |
| HTTP | Kafka | outbox if tied to business DB change |

## Retry topics

Moving a failed record to a retry topic lets the original partition continue, but later same-key records can overtake it. Decide whether that violates the domain. Options:

- block the partition with bounded backoff;
- route the key’s subsequent records consistently through ordered retry;
- store and defer dependent records;
- redesign handlers to tolerate/reconcile out-of-order events.

There is no universal retry topology.

## Event time and duplicates

Store `occurredAt` from the domain action and broker timestamp separately when necessary. Do not use arrival time to decide the latest entity state if late or replayed events are possible. Use aggregate version or domain sequence and reject/regroup stale updates.

## Exercises

1. Refute: “Kafka exactly-once guarantees a customer receives only one email.”
2. Design a Kafka-to-PostgreSQL idempotent consumer transaction.
3. Analyze ordering when a failed event moves to a retry topic.
4. Define what a consumer should do with aggregate version 8 after already applying version 9.

