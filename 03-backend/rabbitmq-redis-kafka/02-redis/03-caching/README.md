# Redis 03 — Caching Patterns and Invalidation

## Cache-aside

```mermaid
sequenceDiagram
    participant A as Application
    participant R as Redis
    participant D as Database
    A->>R: GET key
    alt hit
        R-->>A: value
    else miss
        A->>D: query
        D-->>A: value
        A->>R: SET value + TTL
    end
```

Cache-aside is simple and common. The application owns population and invalidation. A cache miss is normal, not an error.

## Other patterns

- **Read-through:** cache abstraction loads on miss.
- **Write-through:** write cache and backing store through one abstraction; dual-write behavior still matters.
- **Write-behind:** cache acknowledges before durable store; high risk unless loss/reordering is acceptable and recovery is designed.
- **Refresh-ahead:** renew popular items before expiry.

## Invalidation strategies

1. Delete cache key after a successful database commit.
2. Publish an invalidation event through an outbox/CDC path.
3. Use short TTL as a safety bound, not the only correctness mechanism when stale data is dangerous.
4. Version keys when bulk invalidation is cheaper than deletion.

Delete-after-write is usually safer than updating the cache because the next reader reconstructs canonical state. There remains a race: a concurrent miss can read old DB state and populate after the writer deletes. Solutions include versioned values, delayed second invalidation, per-key serialization, or accepting bounded staleness.

## Stampede protection

When a popular key expires, thousands of requests may hit the database.

- add TTL jitter;
- request-coalesce so one caller loads while others wait;
- serve stale data while one request refreshes;
- prewarm truly hot keys;
- limit concurrent fallbacks;
- use negative caching briefly for legitimate not-found results.

Never cache transient authorization failure as “not found” for a long TTL.

## Cache correctness contract

For each cache, document:

| Decision | Example |
|---|---|
| Source of truth | PostgreSQL `appointment` table |
| Key/version | `v2:appointment:{id}` |
| Maximum stale age | 30 seconds |
| Miss behavior | query DB |
| Invalidation | after-commit event |
| Failure behavior | bypass cache; bounded DB load |
| Sensitive data | encrypted transport, minimum fields |

## Spring annotations

`@Cacheable`, `@CacheEvict`, and `@CachePut` are convenient but hide key construction, serialization, proxy boundaries, and transaction timing. Self-invocation may bypass the proxy. Verify that eviction happens after commit and that cache failures follow the intended policy.

## Exercises

1. Describe the stale-population race in cache-aside using a timeline.
2. Design cache behavior for doctor schedules where bookings must never double-book.
3. Add jitter to a 10-minute TTL without allowing more than 12 minutes of staleness.
4. Decide whether Redis failure should fail-open or fail-closed for product search, login sessions, and rate limits.

