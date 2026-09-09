# RabbitMQ Track

RabbitMQ is a message broker built around exchanges, queues, bindings, and acknowledgements. It is especially strong for commands, background jobs, selective routing, per-message control, and workflows where a consumed message normally leaves the queue.

## Mental model

```mermaid
flowchart LR
    P[Producer] --> X{Exchange}
    X -->|binding| Q1[Email queue]
    X -->|binding| Q2[Audit queue]
    Q1 --> C1[Email worker]
    Q2 --> C2[Audit worker]
```

The producer publishes to an **exchange**, not conceptually to a worker. The exchange applies routing rules and sends the message to zero or more **queues**. Consumers receive from queues and acknowledge deliveries.

## Lessons

1. [Mental model and first queue](01-mental-model/README.md)
2. [Exchanges, bindings, and routing](02-exchanges-routing/README.md)
3. [Reliability, retry, and dead lettering](03-reliability/README.md)
4. [Production topology and operations](04-production/README.md)

## When RabbitMQ fits

- distribute jobs among workers;
- route commands by type, tenant, region, or priority;
- delay/retry individual messages;
- acknowledge completion per delivery;
- request/reply when asynchronous RPC is truly justified.

It is usually not the first choice for a long-lived analytics event history with many teams replaying years of events. Kafka’s retained log fits that model better.

