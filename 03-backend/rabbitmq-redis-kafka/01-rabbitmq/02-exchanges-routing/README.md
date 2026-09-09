# RabbitMQ 02 — Exchanges, Bindings, and Routing

## Exchange types

| Type | Match rule | Typical use |
|---|---|---|
| Direct | routing key equals binding key | command type or exact destination |
| Topic | dot-separated wildcard match | domain events by category |
| Fanout | ignores routing key | broadcast to every bound queue |
| Headers | header predicates | unusual multi-attribute routing |

### Direct

Publishing with `payment.authorize` routes to queues bound with exactly `payment.authorize`. It is explicit and easy to reason about.

### Topic

Topic wildcards:

- `*` matches exactly one word;
- `#` matches zero or more words.

With keys such as `appointment.created.fr`:

- `appointment.*.fr` matches one action in France;
- `appointment.#` matches all appointment messages;
- `#.created.*` matches created events across domains and locations.

Design a routing-key grammar before publishing. Changing word positions later breaks bindings.

### Fanout

Each bound queue receives a copy. Consumers competing on the same queue share work; independent queues each receive their own copy.

```mermaid
flowchart LR
    X{Fanout exchange} --> QA[Audit queue]
    X --> QE[Email queue]
    QA --> A1[Audit consumer 1]
    QA --> A2[Audit consumer 2]
    QE --> E[Email consumer]
```

Audit consumers compete; the email queue gets an independent copy.

## Topology ownership

Choose one policy:

- application declares its required exchanges, queues, and bindings idempotently;
- platform automation declares topology before deployment;
- a dedicated topology module owns declarations.

Avoid two teams declaring the same queue name with incompatible arguments. RabbitMQ rejects inequivalent redeclarations.

## Queue kinds

- **Quorum queue:** replicated, consensus-based default for durable critical work.
- **Classic queue:** useful for cases that do not need quorum semantics; understand its availability/durability trade-offs.
- **Stream:** append-oriented RabbitMQ data structure for repeatable consumption; do not assume it is operationally identical to Kafka.

## Alternate and dead-letter exchanges

An alternate exchange catches messages that cannot be routed by the primary exchange. A dead-letter exchange receives messages rejected without requeue, expired, exceeding queue length, or otherwise dead-lettered. These solve different problems.

## Priority and delay

Priority queues add CPU/memory cost and can starve low-priority messages. Prefer separate queues and reserved consumer capacity when priority is business-critical.

RabbitMQ core TTL plus dead-letter routing can model delay buckets. For arbitrary per-message delay, consider the delayed-message plugin only after checking operational support, or use application scheduling. Never keep a consumer sleeping while holding an unacknowledged delivery.

## Spring declaration example

```java
@Bean
DirectExchange ordersExchange() {
    return ExchangeBuilder.directExchange("orders.commands").durable(true).build();
}

@Bean
Queue ordersQueue() {
    return QueueBuilder.durable("orders.created.q")
        .quorum()
        .deadLetterExchange("orders.dlx")
        .build();
}

@Bean
Binding ordersBinding(Queue ordersQueue, DirectExchange ordersExchange) {
    return BindingBuilder.bind(ordersQueue)
        .to(ordersExchange)
        .with("order.created");
}
```

## Exercises

1. Design topic keys for healthcare appointment events without embedding personal data.
2. Route urgent and normal notifications while ensuring normal work cannot starve forever.
3. Decide who owns topology in a system with independent team deployments.
4. Explain why adding a second consumer to one queue does not broadcast a second copy.

