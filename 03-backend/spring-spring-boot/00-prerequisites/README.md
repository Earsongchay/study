# 00 — Java and Web Prerequisites

## What you need

You do not need to be a Java expert, but Spring code assumes you understand classes and interfaces, records, exceptions, generics, annotations, lambdas, collections, streams, immutability, HTTP, JSON, SQL, and Maven.

```java
public record CreateTaskCommand(String title) {}

public interface CreateTaskUseCase {
    TaskResult create(CreateTaskCommand command);
}
```

- `record` is ideal for immutable commands and DTOs.
- An interface defines a boundary; Spring can inject its implementation.
- Prefer constructor injection and `final` dependencies.

**ខ្មែរ:** មុនរៀន Spring ត្រូវយល់ Java class/interface, record, exception, generic, annotation និង HTTP/SQL ជាមុន។ Interface កំណត់កិច្ចសន្យា រីឯ implementation បំពេញការងារពិត។

## Request lifecycle prerequisite

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    participant D as Database
    C->>S: HTTP request + JSON
    S->>D: SQL
    D-->>S: Rows
    S-->>C: HTTP status + JSON
```

Know the intent of `GET`, `POST`, `PUT`, `PATCH`, and `DELETE`; common status codes; headers; idempotency; and the difference between authentication and authorization.

## Tooling

Install JDK 21 and run `java -version`. Maven follows the lifecycle `validate → compile → test → package → verify → install`. The effective dependency versions normally come from the Spring Boot parent/BOM.

## Common misses

- Comparing objects with `==` instead of `.equals()`.
- Using mutable DTOs everywhere when records would be clearer.
- Catching `Exception` and hiding failures.
- Treating HTTP as remote function calls and returning `200` for every outcome.
- Not understanding SQL before asking JPA to generate it.

## Practice

- [ ] Write a Java record, interface, implementation, and JUnit test without Spring.
- [ ] Explain idempotency for `PUT` versus `POST`.
- [ ] Draw how JSON becomes a Java object and later an SQL row.

## Interview check

Why is depending on an interface useful even when there is currently only one implementation?

