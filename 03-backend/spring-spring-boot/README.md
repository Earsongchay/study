# Spring and Spring Boot: Zero to Production

An English + Khmer course for a mid-level developer who wants to understand **why Spring works**, not only memorize annotations. The course starts with the Spring Framework, then builds a production-style Spring Boot REST API.

## Baseline

- Java 21 LTS
- Spring Boot 3.5.x (a mature production line; notes call out Boot 4 differences)
- Maven, PostgreSQL, Flyway, Spring Data JPA, Spring Security, Actuator
- One evolving example: a task-management API

Spring Boot 4.1 is also stable as of the 2026-09-08 review. It requires Java 17+ and Spring Framework 7. The course uses Boot 3.5 so the example remains compatible with the broad Boot 3 ecosystem while teaching concepts that transfer to Boot 4.

## Mental model

```mermaid
flowchart LR
    Java["Java application"] --> Spring["Spring Framework: object lifecycle + infrastructure"]
    Spring --> Boot["Spring Boot: conventions + auto-configuration"]
    Boot --> App["Production application"]
```

**English:** Spring is the foundation: IoC container, dependency injection, AOP, transactions, MVC, and integrations. Spring Boot is an opinionated setup layer that chooses sensible defaults and makes a Spring application executable.

**ខ្មែរ:** Spring ជាគ្រឹះដែលគ្រប់គ្រង object, dependency injection, transaction និង web request។ Spring Boot ជាស្រទាប់ដែលរៀបចំ default configuration និង dependency ឱ្យយើងអាចចាប់ផ្តើម application បានលឿន។

## Curriculum

| Stage | Topic | Outcome |
|---:|---|---|
| 00 | [Java and web prerequisites](00-prerequisites/README.md) | Refresh the Java needed by Spring |
| 01 | [Why Spring exists](01-spring-mental-model/README.md) | Understand coupling, IoC, DI, beans |
| 02 | [Core container](02-core-container/README.md) | Use configuration, scopes, lifecycle |
| 03 | [AOP and transactions](03-aop-transactions/README.md) | Understand proxies and boundaries |
| 04 | [Spring Boot fundamentals](04-spring-boot-fundamentals/README.md) | Read auto-configuration instead of treating it as magic |
| 05 | [Configuration and profiles](05-configuration-profiles/README.md) | Safely externalize typed configuration |
| 06 | [Web MVC and REST](06-web-mvc-rest/README.md) | Build controllers and HTTP contracts |
| 07 | [Service layer](07-service-layer/README.md) | Place use cases and transaction boundaries correctly |
| 08 | [JPA and persistence](08-jpa-persistence/README.md) | Model entities without common ORM traps |
| 09 | [Queries](09-queries/README.md) | Choose derived, JPQL, native, projection, Criteria |
| 10 | [Specifications](10-specifications/README.md) | Compose dynamic filters safely |
| 11 | [Validation and errors](11-validation-errors/README.md) | Return stable, useful API failures |
| 12 | [Security](12-security/README.md) | Secure endpoints with JWT and method authorization |
| 13 | [Testing](13-testing/README.md) | Use unit, slice, integration, and container tests |
| 14 | [Architecture](14-architecture/README.md) | Compare layered, hexagonal, clean, modular monolith |
| 15 | [Popular dependencies](15-popular-dependencies/README.md) | Know what to add—and what not to add |
| 16 | [Production operations](16-production/README.md) | Observe, tune, deploy, and shut down safely |
| 17 | [Advanced Spring](17-advanced/README.md) | Events, async, cache, messaging, batch, reactive |
| 18 | [Capstone and interview](18-capstone-interview/README.md) | Run the project and prove understanding |

## How to study

1. Read one stage in order.
2. Type the small examples rather than copying them.
3. Run the capstone after stages 04, 08, 12, and 14.
4. Complete each exercise before reading more.
5. Explain the stage aloud in English or Khmer. If you cannot explain it simply, revisit the mental model.

## Runnable code

The complete API is in [`examples/task-api`](examples/task-api/README.md). It deliberately uses ports and adapters while keeping Spring at the edges. The same domain can later be used with another database or delivery mechanism.

```bash
cd 03-backend/spring-spring-boot/examples/task-api
./mvnw test                 # if you generated Maven wrapper
mvn test                    # with local Maven
mvn spring-boot:run
```

## Definition of done

- [ ] Explain bean creation, injection, proxying, and auto-configuration
- [ ] Build a validated REST API with correct HTTP semantics
- [ ] Choose the appropriate Spring Data query style
- [ ] Identify N+1, lazy loading, transaction, pagination, and locking risks
- [ ] Secure an API as an OAuth2 resource server
- [ ] Test each architectural boundary
- [ ] Draw both layered and hexagonal versions of an application
- [ ] Operate the application with migrations, metrics, logs, and graceful shutdown

## References

- [Spring Framework reference](https://docs.spring.io/spring-framework/reference/)
- [Spring Boot reference](https://docs.spring.io/spring-boot/reference/)
- [Spring Data JPA reference](https://docs.spring.io/spring-data/jpa/reference/)
- [Spring Security reference](https://docs.spring.io/spring-security/reference/)
- [Spring Guides](https://spring.io/guides)

Last reviewed: 2026-09-08 · Confidence: learning

