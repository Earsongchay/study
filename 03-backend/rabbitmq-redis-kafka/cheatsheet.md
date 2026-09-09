# RabbitMQ, Redis, and Kafka Cheat Sheet

## Fast selection

| Need | Start with | Reason |
|---|---|---|
| One job handled by one worker | RabbitMQ | queues, acknowledgements, routing, per-message retry |
| Request/reply work orchestration | RabbitMQ | command-oriented delivery |
| Hot cache, counter, rate limiter, lock | Redis | in-memory structures and atomic commands |
| Ephemeral live broadcast | Redis Pub/Sub | lowest conceptual overhead when loss is acceptable |
| Small durable work stream | Redis Streams | persisted stream + consumer groups |
| Replayable company event history | Kafka | retained partitioned log |
| Many independent consumers | Kafka | each group owns its position |
| Stateful stream transformations | Kafka Streams | partitioned processing and local state stores |

## Reliability controls

| Concern | RabbitMQ | Redis | Kafka |
|---|---|---|---|
| Producer confirmation | publisher confirms | command reply / `WAIT` limitations | `acks=all`, idempotence |
| Consumer progress | ack/nack | stream PEL + `XACK` | committed offsets |
| Retry | retry queue / delayed pattern | sorted set or stream reclaim | retry topic or seek/backoff |
| Poison data | DLX/DLQ | quarantine stream | dead-letter topic |
| Ordering | queue, constrained by consumers/redelivery | stream entry order | per partition |
| Replay | awkward after ack | retained stream range | native retention and offsets |
| Replication | quorum queues | primary/replica or cluster | partition replicas |

## RabbitMQ commands

```bash
rabbitmqctl list_queues name messages_ready messages_unacknowledged consumers
rabbitmqctl list_exchanges name type durable
rabbitmqctl list_bindings source_name destination_name routing_key
rabbitmq-diagnostics status
rabbitmq-diagnostics check_running
```

Remember: exchange routes; queue stores; binding connects; routing key is compared by the exchange; consumer acknowledgement releases a delivery.

## Redis commands

```bash
redis-cli -a coursepass PING
redis-cli -a coursepass INFO memory
redis-cli -a coursepass --bigkeys
redis-cli -a coursepass SLOWLOG GET 10
redis-cli -a coursepass XINFO GROUPS orders
redis-cli -a coursepass MEMORY USAGE cache:order:1001
```

Safe key convention: `<environment>:<service>:<entity>:<id>`, for example `prod:booking:slot:123`.

## Kafka commands

```bash
docker compose exec kafka /opt/kafka/bin/kafka-topics.sh \
  --bootstrap-server localhost:9092 --list
docker compose exec kafka /opt/kafka/bin/kafka-consumer-groups.sh \
  --bootstrap-server localhost:9092 --all-groups --describe
docker compose exec kafka /opt/kafka/bin/kafka-topics.sh \
  --bootstrap-server localhost:9092 --topic orders.v1 --describe
```

Remember: a topic is split into partitions; ordering exists per partition; a consumer group divides partitions among its members; offsets are positions, not acknowledgements that delete data.

## Retry decision

```text
transient and attempt < limit -> backoff + retry
invalid payload/schema         -> quarantine immediately
business rejection             -> record outcome; usually no technical retry
unknown side effect            -> query by idempotency key before retry
```

## Production checklist

- [ ] Requirement states durability, replay, order, throughput, and maximum delay.
- [ ] Producer and consumer timeouts are finite.
- [ ] Messages have ID, type, schema version, occurred-at time, and correlation ID.
- [ ] Consumers are idempotent.
- [ ] Retry is bounded and does not block healthy traffic forever.
- [ ] DLQ/quarantine has an owner, alert, inspection, and safe replay process.
- [ ] Payload size is capped; blobs live in object storage.
- [ ] Authentication, TLS, least privilege, and secret rotation are configured.
- [ ] Dashboards show throughput, errors, oldest age/lag, saturation, disk, and memory.
- [ ] Restore/failover has been tested, not merely documented.

