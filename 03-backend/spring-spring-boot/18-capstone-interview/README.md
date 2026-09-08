# 18 — Capstone and Interview Preparation

## Capstone

Build and extend [`../examples/task-api`](../examples/task-api/README.md), a task API with:

- domain rules independent of Spring;
- inbound use-case ports and REST adapter;
- outbound repository port and JPA adapter;
- derived, JPQL, native, projection, and Specification query examples;
- validation and RFC 9457-style problem responses;
- stateless OAuth2 resource-server configuration;
- Flyway migrations and optimistic locking;
- unit and integration tests;
- Actuator production settings.

## Extension backlog

- [ ] Add authenticated ownership to every task query.
- [ ] Add cursor/keyset pagination ordered by `createdAt, id`.
- [ ] Add PostgreSQL Testcontainers and test the native query.
- [ ] Add an outbox event for `TaskCompleted`.
- [ ] Add Redis caching only after writing a load test.
- [ ] Add ArchUnit rules for dependency direction.
- [ ] Generate OpenAPI and a small client.
- [ ] Containerize and implement graceful deployment checks.

## Architecture review

```mermaid
flowchart TD
    REST --> UseCases["Application use cases"]
    UseCases --> Domain
    UseCases --> TaskPort["Task repository port"]
    JpaAdapter["JPA adapter"] --> TaskPort
    JpaAdapter --> PostgreSQL
```

## Interview questions

1. Spring versus Spring Boot—what does each own?
2. How does constructor injection improve design and tests?
3. Why does self-invocation break `@Transactional`?
4. When does Hibernate send SQL?
5. How do you find and fix N+1?
6. Derived query versus JPQL versus native SQL?
7. `Page` versus `Slice` versus keyset pagination?
8. What risk appears when pageable queries fetch-join collections?
9. Where should transaction boundaries live?
10. How do `401` and `403` differ?
11. Why validate JWT audience as well as signature and issuer?
12. How do you prevent object-level authorization failures?
13. When is a Specification appropriate?
14. Why test PostgreSQL behavior with PostgreSQL?
15. Layered versus hexagonal architecture?
16. What belongs in domain, application, and adapters?
17. Why is a modular monolith often a good starting point?
18. How do liveness and readiness differ?
19. How do you deploy a breaking schema change safely?
20. When is reactive programming worth its complexity?

**ខ្មែរ:** បញ្ចប់ course ពេលអ្នកអាចពន្យល់ decision និង trade-off មិនមែនត្រឹមសរសេរ annotation។ ត្រូវអាច debug proxy, SQL, security filter និង configuration ដោយប្រើ mental model។

## Final exercise

Present the capstone as if in a senior interview: describe one request end-to-end, show the dependency rule, explain query choice, identify a security threat, and propose a production rollout. Then replace one adapter without changing the domain.

