# Kafka 05 — Streams, Connect, and Schema Evolution

## Kafka Streams

Kafka Streams is a Java library embedded in your application. It supports stateless transformations and stateful operations such as joins, aggregations, windows, and tables. State stores are local for speed and backed by changelog topics for recovery.

Key concepts:

- `KStream`: record/change stream;
- `KTable`: latest value per key with changelog semantics;
- repartition topic: created when an operation needs a different key distribution;
- state store: local query/processing state;
- window and grace: how event-time records are grouped and how late data is handled.

Repartitioning costs network, storage, and latency. Choose keys early and inspect the generated topology.

## Event time

Real events arrive late and out of order. Define:

- timestamp source;
- window size and type;
- grace period for late records;
- suppression/update behavior;
- retention longer than window plus grace;
- correction semantics after a result was emitted.

## Kafka Connect

Connect runs reusable source and sink connectors with distributed task management and offset storage. It is appropriate for standard integration with databases, object stores, and search systems. Custom business logic usually belongs in an application or stream processor, not a chain of fragile transforms.

For database change events, CDC tools can populate Kafka from transaction logs. The transactional outbox keeps only intended integration events in a dedicated table rather than publishing every database change as a public contract.

## Schema compatibility

| Mode | New reader reads old data | Old reader reads new data | Typical implication |
|---|---|---|---|
| Backward | yes | not required | upgrade consumers first |
| Forward | not required | yes | upgrade producers first |
| Full | yes | yes | safest, more restrictive |

Adding an optional field with a default is commonly compatible. Renaming/removing fields or changing their type is often not. Treat schemas as owned APIs: review, test, document, and deprecate them.

## Exercises

1. Model an hourly appointment count with event-time windows and late arrivals.
2. Explain when a `groupBy` causes repartitioning.
3. Choose Connect/CDC versus custom consumer for a search index.
4. Plan a migration from `fullName` to `firstName` + `lastName` without breaking old consumers.

