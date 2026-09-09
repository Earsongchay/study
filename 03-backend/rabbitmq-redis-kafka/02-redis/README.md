# Redis Track

Redis is an in-memory data platform with atomic commands and specialized structures. It is commonly used for caching, counters, rate limiting, sessions, leaderboards, geospatial lookup, approximate statistics, Pub/Sub, and durable-ish streams.

Its speed makes incorrect designs fail impressively fast. Start with data ownership, memory bounds, eviction, durability, and failure semantics—not with `SET`.

## Lessons

1. [Mental model, keys, expiry, and persistence](01-mental-model/README.md)
2. [Choosing data structures](02-data-structures/README.md)
3. [Caching patterns and invalidation](03-caching/README.md)
4. [Atomicity, rate limiting, and locks](04-concurrency/README.md)
5. [Pub/Sub and Streams](05-streams-pubsub/README.md)
6. [Replication, Cluster, memory, and production](06-production/README.md)

## First decision

Ask whether Redis holds:

- **derived data**, safe to reconstruct from a database;
- **temporary coordination state**, where loss has a known effect;
- **authoritative data**, requiring explicit durability and recovery guarantees.

Treating authoritative data like a disposable cache is a data-loss bug. Treating every cache key like durable primary data wastes complexity.

