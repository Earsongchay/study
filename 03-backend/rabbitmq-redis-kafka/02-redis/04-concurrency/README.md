# Redis 04 — Atomicity, Rate Limiting, and Locks

## Race conditions

This is unsafe:

```text
value = GET stock
if value > 0:
  SET stock value - 1
```

Two clients can read the same value. Prefer an atomic command or bounded Lua/function that checks and changes state together.

## Optimistic transactions

`WATCH` records keys whose changes should abort `EXEC`. The client reads, calculates, starts a transaction, queues writes, and retries if watched keys changed. It works well under low contention; high contention can cause retry storms.

## Rate limiting

| Algorithm | Properties |
|---|---|
| Fixed window counter | simple; boundary bursts |
| Sliding log | accurate; stores each event |
| Sliding-window counter | approximate and efficient |
| Token bucket | supports controlled bursts |
| Leaky bucket | smooth output rate |

A correct limiter atomically updates count/state and expiry. Define identity, limit, window, burst, clock, failure mode, and headers returned to clients. Cluster deployments require related keys in one hash slot for atomic multi-key logic.

## Distributed locks

Basic single-instance acquisition:

```text
SET lock:resource unique-token NX PX 10000
```

Release only if the stored token still matches, using an atomic script. Never `DEL` blindly: the lock may have expired and been acquired by another client.

Locks have leases. If work pauses beyond the lease, another holder can proceed while the first still acts. For operations that must reject stale holders, use a monotonically increasing **fencing token** checked by the protected resource.

```mermaid
sequenceDiagram
    participant A as Worker A
    participant R as Redis
    participant D as Protected store
    A->>R: acquire, token 41
    Note over A: long pause; lease expires
    R-->>A: lease no longer valid
    Note over D: reject writes carrying token < latest
```

Do not use a distributed lock when a database unique constraint, row lock, compare-and-set version, queue partition, or single owner solves the problem more directly.

## Idempotency keys

For HTTP creation, a short-lived Redis key can prevent duplicate concurrent work, but decide what happens if Redis loses the key while the durable business result remains. High-value operations should store idempotency status and response durably with the business transaction.

## Exercises

1. Implement a fixed-window limiter atomically and identify its boundary weakness.
2. Explain the stale-lock-owner problem and fencing-token solution.
3. Decide how to prevent double booking: Redis lock, database constraint, or both.
4. List failure behavior when Redis becomes unavailable mid-operation.

