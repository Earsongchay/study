# Kafka 03 — Consumer Groups, Offsets, Rebalancing, and Lag

## Group model

Each partition is assigned to at most one active consumer within a group. Different groups independently consume the same topic.

```mermaid
flowchart TB
    T["Topic: 4 partitions"] --> G1["Group A: 2 consumers"]
    T --> G2["Group B: 4 consumers"]
    G1 --> A1["A1: partitions 0,1"]
    G1 --> A2["A2: partitions 2,3"]
    G2 --> B["one partition per consumer"]
```

Consumer instances beyond partition count are idle for that topic group. One consumer can process multiple partitions.

## Poll loop contract

The consumer polls records, processes them, and commits progress. If processing exceeds `max.poll.interval.ms`, the coordinator may consider the consumer failed and reassign partitions. The old consumer may still be finishing work, creating concurrent duplicate effects.

Keep poll processing bounded, tune fetch/batch size, move work to controlled executors only with careful offset tracking, and use pause/resume for backpressure.

## Offset commit choices

- commit before processing: at-most-once risk;
- process then commit: at-least-once with duplicates on crash;
- commit per record: simpler but lower throughput;
- commit per batch: efficient but replay may repeat part of batch;
- Kafka transaction: atomic input offsets plus Kafka output records under specific conditions.

Spring acknowledgement modes must be understood in relation to listener type and transaction configuration. Never choose an enum name without testing crash points.

## Rebalancing

Rebalances occur when membership or subscriptions change and when partitions are added. They pause or move work. Cooperative protocols reduce stop-the-world movement, and static membership can reduce unnecessary rebalances for stable instances. Consumers must clean up/revoke partition work safely.

## Lag

Lag is approximately log-end offset minus committed/processed position. It is workload, not time. A lag of one million may be seconds or days. Also measure record age and estimated time to catch up.

$$\text{catch-up time} \approx \frac{\text{backlog}}{\text{processing rate}-\text{arrival rate}}$$

If processing does not exceed arrival rate, the consumer never catches up.

## Poison records

A failing record can block its partition. Use bounded retry with backoff, classify permanent failures, publish to a dead-letter topic with original metadata, and commit/advance only according to the documented loss/replay contract.

## Exercises

1. Explain what happens when a third consumer joins a two-partition topic group.
2. Draw crash points for process-then-commit.
3. Calculate catch-up time for 900k records, arrival 2k/s, processing 5k/s.
4. Design retry without blocking healthy records for hours while preserving necessary key order.

