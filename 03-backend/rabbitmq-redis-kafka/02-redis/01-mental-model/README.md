# Redis 01 — Mental Model, Keys, Expiry, and Persistence

## Execution model

Redis processes commands against in-memory structures with strong per-command atomicity. Modern Redis uses background I/O and other threads for selected work, but you should reason about a command as an atomic state transition. A long-running command, script, or huge key can block other clients and damage tail latency.

Network round trips often dominate tiny commands. Use pipelining to send independent commands together. A pipeline is not a transaction: commands can still be observed as separate operations unless atomicity is provided by a command, transaction, or script.

## Key design

Use stable namespaces:

```text
prod:booking:appointment:4c1...
prod:booking:doctor-slots:doctor-7:2026-09-10
prod:auth:session:abc...
```

Do not place raw email addresses, tokens, or medical details in keys. Keys appear in diagnostics and memory scans. In Redis Cluster, `{...}` is a hash tag: keys with the same tag map to the same slot, enabling multi-key operations but potentially creating hot slots.

## Expiration

`EXPIRE`/TTL is part of the data model, not cleanup decoration. Decide:

- TTL length and acceptable staleness;
- whether reads refresh expiry;
- behavior when expiry happens early/late under load;
- how to prevent many keys expiring simultaneously;
- whether a write preserves or removes TTL.

Add random jitter to large cache populations. Use `SET key value EX seconds NX` when you need conditional creation with expiry as one atomic command.

## Eviction versus expiration

Expiration removes a key because its TTL ended. Eviction removes keys under memory pressure according to `maxmemory-policy`. If the instance mixes critical coordination data and evictable cache data, an eviction policy can destroy critical state. Prefer workload isolation.

Common policies include no eviction, all-key LRU/LFU approximations, volatile-key policies, and random eviction. Choose based on ownership and recovery—not popularity.

## Persistence

- **RDB snapshots:** compact point-in-time snapshots; recovery may lose writes since the last snapshot.
- **AOF:** logs write operations; fsync policy trades latency for potential loss window.
- **Both:** can improve recovery choices but increases operational work.
- **Neither:** valid for disposable cache when cold-start impact is acceptable.

Replication is not persistence and neither is backup. Corruption, accidental deletion, or a bad script can replicate.

## Basic lab

```bash
redis-cli -a coursepass SET course:greeting hello EX 30
redis-cli -a coursepass GET course:greeting
redis-cli -a coursepass TTL course:greeting
redis-cli -a coursepass TYPE course:greeting
redis-cli -a coursepass MEMORY USAGE course:greeting
```

Run `MULTI`, queue two commands, then `EXEC`. Notice that Redis transactions group execution but do not automatically roll back earlier successful commands because a later command has a runtime type error.

## Common mistakes

- Running `KEYS *` on a large production database instead of cursor-based `SCAN`.
- Storing unbounded JSON blobs or collections in one hot key.
- Assuming an expired key disappears at the exact millisecond.
- Forgetting serialization compatibility during deployment.
- Using database numbers as strong tenant/security isolation.
- Leaving Redis reachable from the public internet.

## Exercises

1. Design safe keys for patient sessions and appointment search results.
2. Choose persistence for a disposable cache, a rate limiter, and a job stream.
3. Explain why a pipeline improves latency but not atomicity.
4. Test which writes preserve TTL and document the result.

