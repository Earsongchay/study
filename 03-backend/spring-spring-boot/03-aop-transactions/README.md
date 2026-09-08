# 03 — AOP, Proxies, and Transactions

Spring implements many cross-cutting features with proxies: transactions, method security, caching, async execution, and aspects.

```mermaid
sequenceDiagram
    participant C as Caller
    participant P as Spring proxy
    participant S as Service
    participant DB as Database
    C->>P: createTask()
    P->>DB: BEGIN
    P->>S: createTask()
    S-->>P: result
    P->>DB: COMMIT
    P-->>C: result
```

```java
@Transactional
public TaskResult create(CreateTaskCommand command) {
    // all database work forms one unit
}
```

## Transaction rules

- Put transaction boundaries around application use cases, normally public service methods.
- Runtime exceptions roll back by default; checked exceptions do not unless configured.
- Keep transactions short; avoid slow network calls inside them.
- Use `readOnly = true` as an optimization hint, not a security control.
- Understand propagation (`REQUIRED` is default) and isolation before changing them.

**ខ្មែរ:** `@Transactional` ប្រើ proxy ដើម្បីបើក transaction មុន method ហើយ commit/rollback ក្រោយ method។ គួរដាក់នៅ service/use-case boundary និងកុំហៅ external API យូរៗនៅក្នុង transaction។

## The self-invocation trap

When one method calls another method on `this`, the call does not cross the proxy. Therefore annotations such as `@Transactional`, `@Async`, or `@Cacheable` on the inner method may not run. Move the boundary, split the collaborator, or use programmatic APIs when appropriate.

## Practice

- [ ] Cause a runtime exception and verify rollback.
- [ ] Reproduce self-invocation and explain why the proxy is bypassed.
- [ ] Decide whether an email send belongs inside a database transaction.

## Interview check

Why might `@Transactional` appear correct in code yet not start a transaction at runtime?

