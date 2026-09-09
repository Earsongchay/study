# RabbitMQ 01 — Mental Model and First Queue

## Components

| Component | Responsibility |
|---|---|
| Connection | Long-lived TCP connection to a broker node |
| Channel | Lightweight virtual session multiplexed over a connection |
| Exchange | Routes published messages according to type and bindings |
| Queue | Stores deliveries until consumed/expired/dead-lettered |
| Binding | Routing rule between exchange and queue/exchange |
| Consumer | Subscription receiving deliveries from a queue |
| Virtual host | Namespace and permission boundary |

Create few long-lived connections and multiple channels. Do not create a TCP connection for every message. A channel should not be concurrently used by unrelated threads unless the client library explicitly supports the pattern.

## Message path

1. Producer opens a connection and channel.
2. Producer declares or expects topology.
3. Producer publishes to an exchange with a routing key.
4. The exchange evaluates bindings.
5. Matching queues accept the message.
6. A consumer receives a delivery.
7. The consumer completes work and acknowledges it.

If no binding matches, a message may be returned to the publisher when `mandatory` is used, or otherwise dropped. Publisher confirms answer whether the broker accepted responsibility; they do not mean a consumer completed the job.

## Durability has three parts

A durable exchange survives broker restart. A durable queue survives restart. A persistent message asks the broker to persist it. Reliable publishing needs all relevant pieces plus publisher confirms and an appropriate replicated queue.

Durable does not mean indestructible: a single-node disk failure can still lose data. For critical workloads use quorum queues across failure domains.

## Acknowledgement modes

- **Auto acknowledgement:** delivery is considered handled as soon as sent. Fast but can lose work if the consumer crashes.
- **Manual acknowledgement:** application sends `ack` after successful work.
- **Negative acknowledgement:** `nack/reject` either requeues or discards/dead-letters.

Acknowledging before a database commit risks loss. Acknowledging after commit can cause redelivery if the consumer crashes in between. Therefore the handler must be idempotent.

## Prefetch

Prefetch limits unacknowledged deliveries in flight per consumer/channel. A huge value can let one consumer hoard work and consume memory. A value of 1 improves fairness for slow, uneven jobs but may reduce throughput. Tune from processing latency and concurrency; do not copy a universal number.

Approximate starting point:

$$\text{prefetch} \approx \text{consumer concurrency} \times \text{messages processed during one network round trip}$$

Measure memory, utilization, and tail latency while tuning.

## First lab

Start the infrastructure from the example folder:

```bash
docker compose up -d rabbitmq
docker compose ps
```

Open `http://localhost:15672`, log in with `course/course`, inspect Exchanges and Queues, then start the Spring app and publish an order. Watch ready and unacknowledged counts while pausing the application.

## Common mistakes

- Believing the default exchange is “no exchange”; it is a special direct exchange.
- Confusing message acknowledgement with publisher confirmation.
- Requeueing a permanently invalid message forever.
- Setting unlimited consumer concurrency and exhausting the downstream database.
- Depending on queue creation order between independently deployed services.

## Exercises

1. Draw the state transitions of a message from publish through ack.
2. Stop the consumer after delivery but before ack. Predict and observe redelivery.
3. Explain which settings must survive restart.
4. Compare prefetch 1 and 100 for jobs taking random 10–1,000 ms.

