# 00 — Messaging and Distributed-System Foundations

## 1. Start with the business requirement

Do not begin with “we need Kafka.” Begin with facts:

- Must work be performed now or may it happen later?
- Is each item processed by one worker or observed by many independent consumers?
- Must old events be replayed?
- How long must data remain available?
- Is order required globally, per customer, or not at all?
- What happens when a consumer, network, or broker fails?
- What throughput, latency, payload size, and recovery time are required?

RabbitMQ, Redis, and Kafka optimize different answers.

## 2. Synchronous and asynchronous communication

In a synchronous HTTP call, the caller and callee must usually be available at the same time. The caller waits for a response and directly experiences the callee’s latency.

In asynchronous communication, a producer hands a message or event to infrastructure. A consumer can process it later. This provides temporal decoupling, buffering, and independent scaling, but introduces eventual consistency and new failure modes.

```mermaid
sequenceDiagram
    participant P as Producer
    participant B as Broker
    participant C as Consumer
    P->>B: publish
    B-->>P: accepted
    Note over P: request can finish
    B->>C: deliver later
    C-->>B: acknowledge/progress
```

Asynchronous does not automatically mean faster. It moves waiting and creates a queue that must be operated.

## 3. Commands, events, and state

| Kind | Meaning | Example | Natural home |
|---|---|---|---|
| Command | Request one owner to do something | `ChargePayment` | Queue/RabbitMQ |
| Event | Immutable fact that happened | `OrderPlaced` | Kafka topic |
| Ephemeral notification | Live signal; missing it may be acceptable | “typing…” | Redis Pub/Sub |
| Materialized state | Latest queryable value | product cache | Redis/database |

A message name should expose its semantics. `OrderPlaced` is a past-tense fact. `PlaceOrder` asks for work. Treating them as interchangeable produces unclear ownership.

## 4. Delivery semantics

- **At-most-once:** no retry after uncertainty. Messages may be lost but are not redelivered by the transport.
- **At-least-once:** retry until success is known. Messages may be delivered more than once. This is the common practical choice.
- **Exactly-once processing effect:** the externally visible business effect occurs once. A broker alone cannot guarantee this across a database, email provider, and payment gateway.

At-least-once plus an idempotent consumer is the default reliable design.

```text
messageId = order-1001:payment-requested:v1

transaction:
  if processed_message contains messageId: return success
  apply business change
  insert messageId into processed_message
commit
```

The deduplication record and business update must share the same transaction when possible.

## 5. Ordering

Global ordering is expensive and rarely required. Identify the smallest ordering key:

- events for the same aggregate: key by `orderId`;
- account ledger operations: key by `accountId`;
- unrelated orders: can be processed concurrently.

RabbitMQ preserves queue delivery order under limited conditions, but multiple consumers, redelivery, and priorities can change observed completion order. Kafka orders records only inside one partition. Redis Streams order entries in a stream, while parallel consumers may finish out of order.

## 6. Backpressure and overload

When arrival rate exceeds processing rate, lag grows. A broker buffers the difference; it does not repeal capacity limits.

$$\text{backlog growth per second}=\lambda_{in}-\lambda_{out}$$

If 1,000 jobs/s arrive and consumers handle 800 jobs/s, the backlog grows by 200/s. After one hour it contains 720,000 extra jobs. You must scale, shed load, reduce work, or accept increasing delay.

Useful controls include bounded queues, producer quotas, consumer concurrency, RabbitMQ prefetch, Kafka pause/resume, circuit breakers, and admission control.

## 7. Failure matrix

| Failure | Question to answer |
|---|---|
| Producer crashes before publish | Was business data already committed? |
| Producer times out after publish | Did the broker accept the message? Can retry duplicate it? |
| Consumer crashes during work | Who detects it and when is work retried? |
| Poison message | How many retries? Where does it go afterward? |
| Broker node fails | What replication and acknowledgement policy exists? |
| Network partition | Which side remains writable and what consistency is lost? |
| Disk fills | Is publishing blocked, rejected, or silently endangered? |

## 8. Core reliability patterns

- durable broker data plus publisher acknowledgement;
- manual consumer acknowledgement after successful processing;
- bounded retry with exponential backoff and jitter;
- dead-letter/quarantine path with alerting and replay tooling;
- idempotent consumers;
- transactional outbox for database-to-broker consistency;
- correlation IDs and trace context;
- schema compatibility and explicit event ownership.

## Common mistakes

- Using a message broker as a database without retention and query requirements.
- Assuming a successful client call means every downstream effect completed.
- Retrying non-idempotent operations blindly.
- Alerting only on broker uptime instead of lag, queue age, failures, and disk.
- Putting sensitive personal data in events forever.
- Sharing one consumer group when two teams need independent copies.

## Exercises

1. Classify these as command, event, notification, or state: `SendOtp`, `AppointmentBooked`, online-presence heartbeat, doctor availability cache.
2. A payment consumer commits the payment then crashes before acknowledgement. Describe the duplicate risk and an idempotency key.
3. Calculate one-hour backlog growth for 350 incoming and 275 processed messages per second.
4. Define the ordering key for appointment events in a multi-location clinic system.
5. Write a failure matrix for an email-notification worker.

## Exit check

You are ready for the product tracks when you can explain why “at-least-once delivery” requires application design rather than only broker configuration.

