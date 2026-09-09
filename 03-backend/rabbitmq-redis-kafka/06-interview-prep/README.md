# Interview Preparation — RabbitMQ, Redis, and Kafka

Answer each scenario aloud in 3–5 minutes. State requirements and trade-offs before naming a product.

## Scenarios

1. An email worker sometimes sends duplicates after deployment. Diagnose likely delivery flow and propose a fix.
2. RabbitMQ queue depth is stable but customer delay is rising. What else do you inspect?
3. A consumer rejects and requeues malformed JSON forever. Design the retry/quarantine behavior.
4. Redis hit ratio fell from 95% to 40% after release. Give a structured investigation.
5. Thousands of requests hit PostgreSQL whenever a popular cache key expires. Fix the stampede.
6. A Redis lock holder pauses for 30 seconds although its lease is 10 seconds. What can go wrong?
7. A Kafka topic has 12 partitions and one consumer group has 30 instances. Explain utilization.
8. Kafka lag rises only on one partition. List likely causes and remedies.
9. A team changes from 12 to 24 partitions and sees same-customer records out of expected sequence. Why?
10. A producer writes PostgreSQL then publishes to Kafka. Production sometimes misses events. Fix it.
11. A Kafka transaction publishes an email command. Does that make the email exactly once? Explain.
12. Compare Redis Pub/Sub, Redis Streams, RabbitMQ, and Kafka for live notifications.
13. Design appointment booking so concurrent requests cannot double-book a slot.
14. A replay sends old profile events after new ones. How does a projection avoid reverting state?
15. Design schema evolution when five consumers deploy independently.
16. RabbitMQ confirms time out. Is it safe to retry? What must the app assume?
17. Kafka ISR drops below minimum. Should the system prefer availability or durability?
18. Redis memory is full. Explain expiration, eviction, and no-eviction behavior.
19. How do you capacity-plan a six-hour consumer outage?
20. Design observability for an order event from API through three consumers.

## Strong-answer rubric

A senior answer normally includes:

- clarification of source of truth, loss/duplicate tolerance, order scope, replay, SLO, traffic, and data sensitivity;
- a concrete failure timeline rather than only naming a pattern;
- acknowledgement that at-least-once requires idempotency;
- operational ownership: metrics, alerts, runbook, replay, capacity, security, upgrade;
- explicit rejected alternatives and trade-offs;
- awareness that broker guarantees stop at external-system boundaries.

## Short model answer: dual write

“Saving an order and publishing an event are two independent commits, so either order can leave one side without the other. I would write the order and an outbox event in one database transaction. A relay or CDC connector publishes the outbox row with a stable event ID and marks/checkpoints it after broker confirmation. Because the relay can crash after publish and before checkpoint, consumers must be idempotent. I would monitor oldest unpublished outbox age and test every crash window.”

## Practical tasks

1. Implement an idempotent RabbitMQ consumer and test duplicate delivery.
2. Implement a Redis rate limiter as one atomic script and test expiry boundaries.
3. Write a Kafka consumer that preserves correct offset behavior with partial batch failure.
4. Design an event envelope and compatibility test.
5. Create a dashboard spec with actionable thresholds derived from an SLO.

