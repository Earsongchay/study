# Spring Messaging Lab

This runnable Spring Boot application demonstrates the client-side shape of all three systems:

- POST creates an `OrderPlaced` event;
- Redis stores a short-lived JSON projection;
- RabbitMQ receives a routed work message and acknowledges it after listener success;
- Kafka receives a keyed retained event and tracks group progress.

It deliberately has no business database. The capstone asks you to add PostgreSQL and a transactional outbox before treating publication as reliable business behavior.

## Requirements

- Docker Desktop with Compose
- Java 21+
- Maven 3.9+

## Run

```bash
docker compose up -d
mvn spring-boot:run
```

Wait for the application log to show port 8080, then:

```bash
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -d '{"orderId":"order-1001","customerId":"customer-7","total":19.95}'

curl -i http://localhost:8080/api/orders/order-1001
curl http://localhost:8080/actuator/health
```

The logs should show one RabbitMQ delivery and one Kafka record. Post the same order ID again to discuss why transport-level and business-level idempotency are separate concerns.

## Inspect

RabbitMQ UI: `http://localhost:15672`, user/password `course/course`.

```bash
docker compose exec redis redis-cli -a coursepass --no-auth-warning \
  GET course:order:order-1001

docker compose exec kafka /opt/kafka/bin/kafka-topics.sh \
  --bootstrap-server localhost:9092 --topic course.orders.v1 --describe

docker compose exec kafka /opt/kafka/bin/kafka-consumer-groups.sh \
  --bootstrap-server localhost:9092 --group course-order-audit --describe
```

## Failure experiments

1. Stop the app, POST is unavailable, then inspect retained Redis/Kafka/RabbitMQ data.
2. Start only the infrastructure, publish with CLI, then start the app and watch consumption.
3. Throw in a listener before completion and inspect RabbitMQ redelivery/Kafka replay.
4. Stop Redis and observe that this simple scaffold fails the request. Decide whether your real use case should fail open or closed.
5. Stop Kafka during POST. This exposes the dual-write problem the outbox lesson solves.

## Cleanup

```bash
docker compose down
```

To also remove all local broker data:

```bash
docker compose down -v
```

The second command is destructive and intended only for this disposable lab.

