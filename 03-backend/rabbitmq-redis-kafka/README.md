# RabbitMQ, Redis, and Kafka: From First Principles to Production

This course teaches three systems that are often placed in the same architecture diagram but solve different problems. You will operate each one from the command line, use it from Spring Boot, reason about failure, and finish with a small event-driven order system.

The course targets a mid-level developer. Basic Java, HTTP, Docker, and Spring Boot knowledge is assumed. Everything specific to messaging, caching, and event streaming is explained from scratch.

## What you will be able to do

- explain queues, logs, streams, partitions, consumer groups, acknowledgements, persistence, replication, and backpressure;
- choose RabbitMQ, Redis, Kafka, a database, or a combination for a real requirement;
- build reliable Spring Boot producers and consumers;
- design idempotency, retry, dead-letter, cache invalidation, and transactional-outbox flows;
- secure, observe, capacity-plan, deploy, and troubleshoot all three systems;
- recognize dangerous claims such as “exactly once means the email is sent exactly once.”

## Course map

| Stage | Lessons | Outcome |
|---|---:|---|
| Foundations | 1 | Shared distributed-systems vocabulary |
| RabbitMQ | 4 | Work queues and flexible message routing |
| Redis | 6 | Data structures, cache patterns, coordination, and streams |
| Kafka | 6 | Durable event logs, consumer groups, and stream processing |
| System design | 3 | Tool selection and cross-system reliability |
| Capstone | 1 | An order workflow using all three intentionally |
| Interview prep | 1 | Production scenarios and answer rubrics |

## Learning path

```mermaid
flowchart TD
    F["Distributed-system foundations"] --> RQ["RabbitMQ track"]
    F --> RD["Redis track"]
    F --> KF["Kafka track"]
    RQ --> SD["System design"]
    RD --> SD
    KF --> SD
    SD --> C["Order-system capstone"]
    C --> I["Interview scenarios"]
```

Read the three product tracks in any order after Foundations. Do System Design and the Capstone last.

## Folder structure

```text
rabbitmq-redis-kafka/
├── 00-foundations/
├── 01-rabbitmq/
├── 02-redis/
├── 03-kafka/
├── 04-system-design/
├── 05-capstone/
├── 06-interview-prep/
├── examples/spring-messaging-lab/
└── cheatsheet.md
```

Every lesson contains a mental model, concrete examples, production guidance, mistakes developers commonly make, and exercises. Commands use Docker Compose so Windows developers do not need native broker installations.

## Quick start

Requirements: Docker Desktop, Java 21+, and Maven 3.9+.

```bash
cd 03-backend/rabbitmq-redis-kafka/examples/spring-messaging-lab
docker compose up -d
mvn spring-boot:run
```

Then create an event:

```bash
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -d '{"orderId":"order-1001","customerId":"customer-7","total":19.95}'

curl http://localhost:8080/api/orders/order-1001
```

The demo publishes the same domain event to RabbitMQ and Kafka and caches its latest representation in Redis. This is educational—not a recommendation to publish every event to both brokers.

## Local endpoints

| Service | Address | Credentials |
|---|---|---|
| Application | `http://localhost:8080` | none |
| RabbitMQ AMQP | `localhost:5672` | `course/course` |
| RabbitMQ UI | `http://localhost:15672` | `course/course` |
| Redis | `localhost:6379` | password `coursepass` |
| Kafka | `localhost:9092` | local plaintext only |

Never reuse these educational credentials in a deployed environment.

## Recommended study routine

1. Predict what will happen before running a command.
2. Run the happy path.
3. Stop a consumer or broker and observe the failure.
4. Explain which data is durable and who owns progress.
5. Complete the exercises without copying the solution.
6. Write one production decision and its trade-off in your own words.

## Version baseline

The material was reviewed on 2026-09-09 against RabbitMQ 4.x, Redis 8.x, Kafka 4.x in KRaft mode, and Spring Boot 4.1. Patch versions change frequently; the mental models and configuration decisions matter more than memorizing a version number.

## Authoritative references

- [RabbitMQ documentation](https://www.rabbitmq.com/docs)
- [Redis documentation](https://redis.io/docs/latest/)
- [Apache Kafka documentation](https://kafka.apache.org/documentation/)
- [Spring AMQP](https://spring.io/projects/spring-amqp)
- [Spring Data Redis](https://spring.io/projects/spring-data-redis)
- [Spring for Apache Kafka](https://spring.io/projects/spring-kafka)

## Review

- Last reviewed: 2026-09-09
- Confidence target: production-ready understanding after completing the capstone and failure drills

