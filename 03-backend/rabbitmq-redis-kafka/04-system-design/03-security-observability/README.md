# System Design 03 — Security, Observability, Testing, and Operations

## Message contract

Every production message/event should have enough operational identity:

- stable message/event ID;
- explicit type and schema version;
- occurred-at timestamp in UTC;
- producer/service identity;
- correlation/causation ID;
- aggregate key/version when ordered state changes matter;
- content type and safe trace headers.

Do not log full payloads by default. Log IDs and classified metadata. Redact secrets and personal/medical data.

## End-to-end observability

Monitor four layers:

| Layer | Examples |
|---|---|
| Producer | send rate, failure, confirmation latency, outbox age |
| Infrastructure | availability, replication, memory/disk, saturation |
| Consumer | process rate, error/retry, lag/oldest age, concurrency |
| Business | orders confirmed, emails sent, payments pending too long |

A green broker with a broken consumer is still an outage. A low error rate with a three-hour backlog may also be an outage.

Propagate tracing headers without treating traces as a correctness system. Broker delay should appear as its own span/link; long asynchronous flows may use span links instead of one enormous parent-child trace.

## Testing pyramid

1. Unit-test pure mapping, key selection, retry classification, and handlers.
2. Contract-test schema compatibility.
3. Integration-test against real broker versions using containers.
4. Component-test producer/consumer with failure injection.
5. End-to-end-test a small number of business flows.
6. Load-test backlog and recovery, not only steady-state throughput.
7. Rehearse broker/node loss and restore.

Mocks cannot prove acknowledgement, rebalance, TTL, partition, or failover behavior.

## Required failure tests

- duplicate delivery;
- malformed/unknown schema;
- consumer crash before and after side effect;
- broker unavailable during publish;
- producer timeout after possible acceptance;
- slow downstream and growing backlog;
- poison message and exhausted retry;
- graceful shutdown during processing;
- Redis eviction/failover;
- Kafka rebalance and RabbitMQ redelivery;
- replay of historical events into a new consumer.

## Security threat review

- unauthorized publish or consume;
- topic/queue enumeration;
- message tampering or spoofed producer;
- sensitive retention beyond legal/business need;
- oversized payload/resource exhaustion;
- decompression or deserialization attacks;
- compromised connector/plugin;
- DLQ exposing payloads to broad operators;
- replay causing duplicate financial effect.

Use authentication, least-privilege authorization, TLS, network boundaries, quotas, payload/schema validation, safe deserialization, encryption/key management when needed, audit trails, and retention controls.

## Deployment checklist

- consumers are backward compatible before producer schema changes;
- readiness does not accept traffic before dependencies/config are ready;
- shutdown drain fits orchestrator grace period;
- retry/DLQ alerts and ownership exist;
- dashboards and runbooks ship with the feature;
- capacity includes a node failure and catch-up;
- rollback does not break message compatibility;
- no secret is committed in configuration.

## Exercises

1. Define service-level indicators for an appointment-reminder pipeline.
2. Write three integration tests that mocks cannot replace.
3. Threat-model a DLQ replay endpoint.
4. Plan a backward-compatible rolling deployment for one producer and three consumers.

