# Architecture Patterns

Design patterns and approaches for structuring systems: hexagonal architecture, DDD/BDD/TDD, CQRS, sagas, and idempotency.

## Diagrams

- [Hexagonal architecture: ports and adapters](diagrams/hexagonal-architecture-ports-adapters.png)
- [Idempotency overview](diagrams/idempotency-overview.png) — `f(f(x)) = f(x)`, Idempotency-Key header, idempotent HTTP methods, bank-transfer example

## Resources

- [The Architect's Playbook: DDD, BDD, TDD, CQRS, and SAGA](resources/architects-playbook-ddd-bdd-tdd-cqrs-saga.pdf)

## Related

- [Spring Boot task-api](../../03-backend/spring-spring-boot/examples/task-api) — a runnable hexagonal example
- [RabbitMQ](../../03-backend/rabbitmq-redis-kafka/01-rabbitmq/README.md) — consumers must be idempotent
- [Payments](../../03-backend/payments/README.md) — webhooks and retries must not double-charge
