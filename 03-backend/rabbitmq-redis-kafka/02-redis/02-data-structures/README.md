# Redis 02 — Choosing Data Structures

Redis is valuable because operations are attached to data structures. Do not serialize everything into one string and rebuild what Redis already provides.

## Structure guide

| Structure | Useful operations | Example |
|---|---|---|
| String | get/set, increment, bit operations | cache value, counter, token |
| Hash | field get/set/increment | compact object fields |
| List | push/pop/blocking pop | simple queue or recent items |
| Set | membership, union/intersection | permissions, unique tags |
| Sorted set | score ordering and ranges | leaderboard, time index |
| Stream | append, range, consumer groups | event/work stream |
| Bitmap/bitfield | compact flags/counters | daily activity |
| HyperLogLog | approximate cardinality | unique visitors |
| Geospatial | radius/distance lookup | nearby clinics |

Redis 8 distributions can include additional query and probabilistic structures. Adopt them only when their persistence, memory, client, and operational characteristics fit your platform.

## Model access patterns first

Requirement: “show the 20 doctors with the nearest available appointment.” A possible design uses:

- geo index for clinic coordinates;
- sorted set by next-available timestamp;
- authoritative source in PostgreSQL;
- short TTL and event-driven invalidation.

No single Redis structure automatically joins those dimensions. Beware of recreating a relational database badly in application code.

## Complexity and cardinality

Know the big-O behavior of commands on expected cardinality. `HGET` is cheap; returning every field of a massive hash still transfers massive data. `SMEMBERS` on an unbounded set can block and flood the network. Prefer bounded ranges and cursor scans.

## Hot keys and big keys

A **hot key** receives disproportionate traffic. A **big key** consumes large memory or takes long to delete/serialize. They are independent problems.

Mitigations:

- local near-cache for extremely hot immutable data;
- shard/copy hot read keys only with a clear invalidation plan;
- split oversized structures by time or entity;
- use lazy/unlink deletion where appropriate;
- cap collection sizes with trimming;
- apply request coalescing.

## Atomic composition

Prefer one built-in atomic command. If several dependent operations are required, use Lua/functions carefully, or optimistic transactions with `WATCH`. Scripts must be deterministic for the deployment model, bounded in time, versioned, monitored, and tested under failover.

## Exercises

1. Select structures for: unread count, unique daily users, top products, role membership, recent audit items.
2. Explain why a 500 MB hash is dangerous even when field lookup is O(1).
3. Design a sorted-set delay queue and identify reliability limitations.
4. Find two cases where PostgreSQL is a better fit than Redis.

