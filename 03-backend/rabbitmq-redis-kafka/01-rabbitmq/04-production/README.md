# RabbitMQ 04 — Production Topology and Operations

## Cluster design

Run an odd number of nodes for consensus-based queues, commonly three, spread across failure domains with low, predictable latency. Replication improves availability; it is not a backup. An operator mistake or bad message can propagate to every replica.

Use quorum queues for important durable workflows. Understand the write quorum and what happens when a majority is unavailable. Avoid stretching one cluster across distant regions; use federation, shovel, or application-level regional designs according to recovery objectives.

## Capacity

Measure:

- publish and delivery rates;
- ready and unacknowledged message counts;
- age of oldest message;
- consumer utilization;
- confirm and acknowledgement latency;
- connection/channel count;
- memory and disk alarms;
- file descriptors and network throughput;
- quorum health and leader distribution.

Queue length alone is ambiguous. Ten million tiny messages with a one-hour SLA differ from 1,000 ten-megabyte messages with a one-second SLA.

## Flow control

RabbitMQ protects itself with memory/disk alarms and connection flow control. When publishers are blocked, the application should expose this through metrics and apply bounded timeouts. Never turn off safety limits merely to remove an alert.

Keep payloads small. Put large files in object storage and send a validated reference plus checksum and expiry policy.

## Security

- use TLS for clients and inter-node traffic where required;
- create separate users per application and environment;
- grant configure/write/read permissions only for required resources;
- isolate environments using separate clusters or carefully controlled virtual hosts;
- disable/default guest access outside local development;
- rotate credentials and audit management access;
- never include credentials or sensitive medical data in logs.

## Upgrade discipline

Read the official upgrade path for the exact current and target versions. Enable required feature flags, back up definitions and application data where relevant, rehearse on production-like traffic, and verify client compatibility. Rolling upgrades still change cluster risk and require rollback planning.

## Troubleshooting sequence

1. Is the node and cluster healthy?
2. Are publishers connected and receiving confirms?
3. Is routing producing messages in the expected queue?
4. Are messages ready or unacknowledged?
5. Are consumers connected, blocked, or repeatedly failing?
6. Is a memory/disk alarm active?
7. Did a deployment change topology arguments, credentials, TLS, or schema?

## Production review questions

- What data loss is acceptable?
- Which queues are quorum queues and why?
- What is maximum tolerated queue age?
- Can consumers process duplicates safely?
- Who owns each DLQ and how is replay authorized?
- What happens when downstream capacity is half of normal for two hours?
- Are definitions, policies, and permissions managed as code?

## Exercises

1. Design a three-node deployment across availability zones and identify quorum-loss behavior.
2. Define an alert using oldest-message age instead of only queue length.
3. Set a payload limit and object-storage handoff design.
4. Write a runbook for a growing unacknowledged count.

