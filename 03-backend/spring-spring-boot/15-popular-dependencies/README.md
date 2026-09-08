# 15 — Popular Spring Dependencies and When to Use Them

Do not collect dependencies by popularity. Add one when it owns a clear requirement.

| Dependency/project | Purpose | Watch out for |
|---|---|---|
| Spring Web MVC | Servlet REST/web apps | Blocking request model |
| WebFlux/Reactor | Reactive streams and non-blocking I/O | Do not mix blocking JPA into event loop |
| Spring Data JPA | ORM repositories | Hidden SQL/N+1 |
| Spring Data JDBC | Simpler aggregate persistence | Fewer ORM capabilities |
| Validation | Jakarta Bean Validation | Not a replacement for domain/DB rules |
| Spring Security | AuthN/AuthZ | Defaults and filter ordering matter |
| OAuth2 Resource Server | JWT/opaque access-token validation | Validate issuer/audience |
| Actuator + Micrometer | Health, metrics, observations | Protect endpoints; control cardinality |
| Flyway/Liquibase | Versioned schema migration | Never edit an applied migration |
| Testcontainers | Real dependency tests | Container startup/runtime cost |
| Springdoc OpenAPI | Generate OpenAPI/UI | Document semantics, not annotations only |
| MapStruct | Compile-time mapping | Too many trivial mapping layers |
| Lombok | Boilerplate reduction | Hidden generated code/tooling coupling |
| Resilience4j | Retry, circuit breaker, rate limiter | Retrying non-idempotent calls |
| Caffeine/Redis | Local/distributed caching | Invalidation and stale data |
| Spring Kafka/AMQP | Messaging | Delivery semantics and idempotent consumers |
| Spring Modulith | Module boundaries/events/tests | It does not fix bad domain boundaries |
| Spring Batch | Restartable bulk jobs | Different mental model from request APIs |
| OpenFeign/HTTP interfaces | Declarative clients | Timeouts, errors, observability still required |

**ខ្មែរ:** កុំបន្ថែម dependency ព្រោះវាពេញនិយម។ បន្ថែមតែពេលមាន requirement ច្បាស់ និងយល់ពី operational cost របស់វា។ Spring Boot BOM គ្រប់គ្រង version ដែលត្រូវគ្នា ដូច្នេះកុំ pin version រៀងៗខ្លួនដោយគ្មានហេតុផល។

## Build hygiene

- Inspect `mvn dependency:tree`.
- Keep runtime and test dependencies scoped correctly.
- Use the Boot dependency-management BOM.
- Track CVEs and update supported release lines.
- Remove unused starters; each can activate auto-configuration.

## Practice

- [ ] Explain why MVC + JPA is coherent and WebFlux + JPA is often not.
- [ ] Choose between local Caffeine and Redis for two application replicas.
- [ ] Add one dependency, inspect its transitive graph, then justify it.

## Interview check

Why can adding a starter change application behavior even when your source code does not change?

