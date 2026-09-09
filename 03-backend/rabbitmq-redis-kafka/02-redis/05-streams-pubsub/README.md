# Redis 05 — Pub/Sub and Streams

## Pub/Sub

Redis Pub/Sub broadcasts messages to clients subscribed at that moment. It does not persist messages for disconnected subscribers and has no acknowledgement or replay. This is good for disposable live signals such as UI refresh hints, presence, and typing notifications.

If missing a message causes incorrect business state, Pub/Sub alone is the wrong contract.

## Streams

Redis Streams persist ordered entries under IDs such as `milliseconds-sequence`. Basic commands:

```bash
XADD orders * type created orderId order-1001
XRANGE orders - + COUNT 10
XGROUP CREATE orders fulfillment 0 MKSTREAM
XREADGROUP GROUP fulfillment worker-1 COUNT 10 BLOCK 5000 STREAMS orders '>'
XACK orders fulfillment <entry-id>
```

A consumer group tracks delivered-but-unacknowledged entries in a pending entries list (PEL). Consumers can inspect pending work and claim stale entries from failed workers.

## Streams versus Kafka

| Dimension | Redis Streams | Kafka |
|---|---|---|
| Operational footprint | small for existing Redis users | dedicated streaming platform |
| Partition model | one stream key; scale via app sharding | native topic partitions |
| Retention | explicit trimming, memory-sensitive | time/size retention, disk-centric |
| Consumer progress | group PEL and acknowledgements | offsets per group |
| Ecosystem | Redis clients | Connect, Streams, broad event ecosystem |
| Best fit | moderate local stream/workflow | high-scale retained event backbone |

Redis Streams can be reliable, but putting an unbounded durable history in expensive memory is usually a poor capacity choice. Trim only after defining recovery and consumer requirements.

## Recovery

The group must handle:

- new messages using `>`;
- pending messages after consumer failure;
- minimum idle time before claiming;
- idempotency on reclaimed delivery;
- maximum delivery count and quarantine;
- stream trimming that does not remove required history too early.

## Exercises

1. Choose Pub/Sub or Streams for notifications, cache invalidation, payment commands, and presence.
2. Create two consumers in one group and observe work distribution.
3. Kill one consumer with pending messages, inspect `XPENDING`, and reclaim safely.
4. Define a trimming policy from traffic rate, average entry bytes, and recovery window.

