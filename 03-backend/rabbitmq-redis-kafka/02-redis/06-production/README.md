# Redis 06 — Replication, Cluster, Memory, and Production

## Replication and failover

Redis replication is normally asynchronous. A primary can acknowledge a write before a replica receives it; failover can therefore lose acknowledged writes. `WAIT` can request replica acknowledgement but does not turn Redis into a linearizable consensus database.

Sentinel monitors primary/replica deployments and coordinates failover. Redis Cluster shards keys across 16,384 hash slots and provides replica-based availability. Clients must follow redirects and understand topology changes.

## Cluster implications

- multi-key commands require keys in the same slot;
- hash tags intentionally colocate keys: `order:{1001}:header` and `order:{1001}:lines`;
- one hot hash tag can overload a shard;
- resharding consumes network and CPU;
- replicas scale some reads only if stale reads are acceptable;
- failover is not instantaneous or lossless.

## Memory engineering

Budget for more than logical payload:

- key and value object overhead;
- allocator fragmentation;
- replication/AOF buffers;
- client output buffers;
- copy-on-write during snapshots/rewrite;
- temporary memory during failover or resharding.

Track used memory, resident memory, fragmentation, evictions, expirations, hit ratio, command latency, blocked clients, replication lag, persistence health, and rejected connections.

## Latency troubleshooting

1. Check slow log and latency monitor.
2. Look for big keys and commands returning unbounded collections.
3. Inspect network round trips and missing pipelining.
4. Check CPU saturation and noisy neighbors.
5. Inspect fork/copy-on-write and disk persistence pauses.
6. Check client connection-pool exhaustion and timeouts.

Never run a destructive big-key scan or delete during an incident without understanding production impact.

## Security

- private networking and firewall rules;
- TLS when data crosses trust boundaries;
- ACL users per service with command/key restrictions;
- protected administrative commands;
- secrets outside source control;
- audit configuration and regular patching;
- separate instances/clusters for incompatible trust and eviction needs.

## Backup and recovery

If data matters, copy persistence artifacts to independent storage and test restore into an isolated environment. Document recovery point objective (acceptable data loss) and recovery time objective (acceptable downtime). A cache still needs a cold-start plan even if it needs no backup.

## Exercises

1. State the possible loss window during asynchronous failover.
2. Capacity-plan 20 million keys averaging 400 logical bytes with a justified overhead margin.
3. Design separate deployments for cache, sessions, and Streams.
4. Write a runbook for sudden eviction growth and falling cache hit ratio.

