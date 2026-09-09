# Kafka Track

Kafka is a distributed append-only log and event-streaming platform. Producers append records to topic partitions. Kafka retains them according to policy, and consumer groups independently track offsets. Reading does not delete records.

## Lessons

1. [Topics, partitions, records, and KRaft](01-mental-model/README.md)
2. [Producer reliability, keys, batching, and schemas](02-producers/README.md)
3. [Consumer groups, offsets, rebalancing, and lag](03-consumers/README.md)
4. [Delivery semantics and transactions](04-delivery-transactions/README.md)
5. [Kafka Streams, Connect, and schema evolution](05-streams-connect-schema/README.md)
6. [Replication, capacity, security, and operations](06-production/README.md)

## Kafka is a log, not a giant queue

```mermaid
flowchart LR
    P1[Producer] --> T["Topic: orders"]
    T --> A["Group: fulfillment"]
    T --> B["Group: analytics"]
    T --> C["Group: fraud"]
```

Each group reads its own copy at its own pace. Within a group, partitions are divided among active consumers.

