# Kafka 06 — Replication, Capacity, Security, and Operations

## Replication

Each partition has a leader and follower replicas. Producers and consumers work through the leader; followers replicate. A replication factor of three is common for important data, but durability also depends on in-sync replica policy, acknowledgements, rack placement, unclean leader election policy, disk, and operator procedures.

KRaft controllers form the metadata quorum. Plan controller failure domains and monitor quorum health separately from data traffic.

## Capacity dimensions

- ingress and egress bytes/sec, including replication;
- records/sec and average/max record size;
- retention time/size and compression;
- partition count and leaders per broker;
- consumer groups and fan-out read amplification;
- disk throughput, capacity, and recovery bandwidth;
- network headroom during broker loss;
- page-cache behavior and JVM/native memory;
- rebalance and partition movement time.

Capacity must still work during a broker failure. A cluster at 80–90% steady-state utilization may have no safe failure headroom.

## Monitoring

Track under-replicated/offline partitions, ISR shrink/expand, request latency/errors, produce/fetch throughput, controller/quorum health, disk use, partition skew, consumer lag and record age, rebalance frequency, and failed authentication/authorization.

Alert on user impact and risk, not every transient metric movement. A flat lag can still be bad if it represents two hours of old data.

## Security

- encrypt with TLS;
- authenticate clients using supported mechanisms;
- authorize topic/group/transactional-ID operations with least privilege;
- separate production and non-production;
- protect schema registry and Connect workers too;
- prevent secret values and personal data from entering logs;
- apply quotas to contain abusive producers/consumers;
- plan key/certificate rotation.

## Topic governance

Document owner, purpose, schema, key, partition count rationale, retention/compaction, expected rate/size, data classification, producers, consumer groups, SLO, and deletion process. Avoid one “events” topic for unrelated domains.

## Incident approach

For rising lag:

1. identify affected partitions/groups and record age;
2. compare arrival and processing rates;
3. find hot partitions, poison records, rebalances, or downstream slowdown;
4. protect downstream dependencies before scaling consumers;
5. estimate catch-up time;
6. decide whether replay, skip, quarantine, or capacity increase matches the business contract.

## Exercises

1. Capacity-plan retention for 20 MB/s, replication factor 3, seven days, plus headroom.
2. Design ACLs for one producer and two independent consumer groups.
3. Write a runbook for one hot partition.
4. Explain why adding brokers does not automatically redistribute existing partitions.

