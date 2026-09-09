# Kafka 02 — Producers, Keys, Batching, and Schemas

## Important producer settings

| Setting | Purpose |
|---|---|
| `acks=all` | leader waits for required in-sync replicas |
| `enable.idempotence=true` | avoids duplicates from supported producer retries per session |
| `delivery.timeout.ms` | total delivery budget |
| `request.timeout.ms` | broker request timeout |
| `linger.ms` | short wait to form larger batches |
| `batch.size` | per-partition batch target |
| compression | trades CPU for network/disk reduction |

Modern clients may choose safe defaults, but production code should understand and test effective configuration rather than rely on folklore.

## `acks=all` and minimum ISR

`acks=all` means acknowledgement after all current in-sync replicas required by broker policy have accepted the write. Pair it with an appropriate replication factor and `min.insync.replicas`. If too few replicas remain, rejecting writes protects durability but reduces availability. That is an explicit consistency/availability trade-off.

## Idempotent producer scope

Producer idempotence handles retry duplicates created by one producer session under supported configuration. It does not deduplicate:

- an application intentionally sending the event twice;
- outbox rows duplicated by business logic;
- a new producer session replaying old input;
- downstream side effects.

Keep stable event IDs and idempotent consumers.

## Keys and partitioning

Good keys represent the smallest ordering domain. A null key distributes records but gives no per-entity affinity. A low-cardinality hot key creates a hot partition. Custom partitioners become compatibility-critical code and need deterministic tests.

## Event envelope

```json
{
  "eventId": "01J...",
  "eventType": "OrderPlaced",
  "schemaVersion": 1,
  "aggregateId": "order-1001",
  "occurredAt": "2026-09-09T10:15:30Z",
  "correlationId": "request-77",
  "data": {"customerId": "customer-7", "total": 19.95}
}
```

Do not confuse envelope version with business entity version. Put trace context in headers when your tracing standard expects it, and avoid personally identifiable data unless every retention, access, deletion, and encryption requirement is satisfied.

## Async send handling

Kafka sends are asynchronous. Handle the returned future/callback, classify failures, and expose metrics. Calling `flush()` after every record destroys batching. Close the producer gracefully on shutdown.

## Schema strategy

JSON is readable but needs compatibility governance. Avro, Protobuf, and JSON Schema with a schema registry can enforce compatibility and generated types. Choose based on ecosystem, evolution needs, and operational ownership—not payload size alone.

## Exercises

1. Design an event envelope for `AppointmentRescheduled` without leaking notes.
2. Choose a key and explain its ordering and hotspot behavior.
3. Explain the durability/availability result when ISR falls below minimum.
4. Add a backward-compatible field, then propose an incompatible change and migration.

