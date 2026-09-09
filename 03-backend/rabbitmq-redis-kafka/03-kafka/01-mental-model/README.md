# Kafka 01 — Topics, Partitions, Records, and KRaft

## Core components

| Component | Meaning |
|---|---|
| Record | key, value, headers, timestamp, and metadata |
| Topic | named stream/category of records |
| Partition | ordered append-only log and unit of parallelism |
| Offset | monotonically increasing position inside a partition |
| Broker | server storing partition replicas |
| Producer | chooses topic/partition and appends records |
| Consumer group | logical subscriber whose members share partitions |
| Controller quorum | KRaft metadata consensus plane |

Kafka 4 uses KRaft rather than ZooKeeper. Metadata controllers and data brokers can share a process for local development but production roles and sizing should follow availability and scale requirements.

## Record journey

1. Producer serializes key and value.
2. The partitioner chooses a partition, commonly by key hash.
3. The leader appends the record.
4. Followers replicate it.
5. Required acknowledgements determine producer success.
6. Consumers fetch batches and process records.
7. Each group stores its offsets.

## Ordering

Kafka guarantees order within a partition, not across a topic. Key all events for an aggregate by the same stable ID when per-aggregate order matters. More partitions increase potential parallelism but do not make one hot key parallel.

Partition count is an architectural choice: it affects throughput, consumer parallelism, failover work, metadata, file handles, and future key distribution. Increasing partitions can change key-to-partition mapping for standard partitioners and therefore disturb ordering assumptions across the change.

## Retention and compaction

- **Delete policy:** keep data by time and/or size.
- **Compaction:** retain the latest record per key eventually; tombstones represent deletion.
- **Both:** compact keys while also bounding history.

Compaction is not immediate, and it does not provide arbitrary queries. A compacted topic can rebuild latest state for keyed entities.

## Offset is not message identity

Offset identifies a record position in one partition. Business idempotency should use a stable event/message ID because a replay, republish, or migration can produce a new offset.

## Local lab

```bash
docker compose up -d kafka
docker compose exec kafka /opt/kafka/bin/kafka-topics.sh \
  --bootstrap-server localhost:9092 --create \
  --topic experiments --partitions 3 --replication-factor 1
```

Produce keyed records, consume them while printing key/partition/offset, and verify same-key order. The single-node replication factor is for local learning only.

## Common mistakes

- Treating a topic as one globally ordered sequence.
- Using random keys when entity order matters.
- Creating a consumer group ID per application instance and accidentally broadcasting every event.
- Believing a committed offset deletes a record.
- Keeping large binary payloads inside Kafka.
- Treating log compaction as an immediate unique-key database.

## Exercises

1. Choose keys for appointment, payment, and user-profile events.
2. Explain why 20 consumers in one group cannot fully utilize a 12-partition topic.
3. Compare delete retention and compaction for an audit history and a customer-state topic.
4. Predict the consequences of increasing a topic from 12 to 24 partitions.

