# RabbitMQ 03 — Reliability, Retry, and Dead Lettering

## Reliable producer

A reliable publisher combines:

1. durable/replicated target topology;
2. persistent delivery mode;
3. publisher confirms;
4. the `mandatory` flag or alternate exchange for unroutable messages;
5. bounded retry using a stable message ID;
6. transactional outbox when a database write and publish represent one business action.

Do not use AMQP transactions for every publish without measuring their cost. Confirms can be batched or asynchronous for much better throughput.

## Reliable consumer

```text
receive
  -> validate envelope and schema
  -> check idempotency record
  -> execute business transaction
  -> record processed message ID
  -> commit
  -> ack
```

If validation can never succeed, reject to quarantine. If a temporary dependency fails, send to a bounded retry path with backoff. Immediate requeue can create a hot loop that consumes CPU and hides useful work.

## Retry topology

```mermaid
flowchart TD
    M[Main queue] --> C[Consumer]
    C -->|success + ack| D[Done]
    C -->|transient failure| R[Retry queue + TTL]
    R --> M
    C -->|permanent/max attempts| Q[Quarantine queue]
```

Use separate retry buckets such as 10 seconds, 1 minute, and 10 minutes. Store attempt count and first-failure time in headers. Apply jitter at the publisher or scheduling layer so a recovered dependency is not hit by a synchronized retry storm.

## Dead-letter queues are not self-healing

A DLQ needs:

- a documented owner;
- alert threshold based on rate and age;
- enough context to diagnose without exposing secrets;
- a replay tool that preserves or replaces message IDs intentionally;
- a retention and deletion policy;
- a process for fixing code/data before replay.

Blindly moving every DLQ message back to the main queue recreates the incident.

## Consumer cancellation and shutdown

During deployment:

1. stop accepting new HTTP work if relevant;
2. stop or pause consumer intake;
3. allow in-flight handlers a bounded grace period;
4. nack/requeue unfinished deliveries;
5. close channels and connections.

The orchestrator termination grace period must exceed the application shutdown budget.

## Duplicate scenarios

| Scenario | Why duplicate occurs |
|---|---|
| Confirm response lost | producer retries an already-accepted publish |
| Consumer crash after DB commit | message was not acked |
| Ack lost | broker redelivers |
| Manual replay | operator republishes old message |

Design idempotency for all of them.

## Failure drill

Add a temporary exception before and after the business update in the sample listener. Observe redelivery and compare the result when the cache write uses the same key. Then imagine the side effect is an email: overwriting a cache entry is naturally idempotent, sending an email is not.

## Exercises

1. Design an idempotency table with message ID, handler name, status, and timestamps.
2. Choose retry categories for timeout, HTTP 400, HTTP 429, malformed JSON, and database deadlock.
3. Explain why publisher confirms do not solve the database/publish dual-write problem.
4. Write a safe operational replay checklist.

