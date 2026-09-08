# Task API — Runnable Hexagonal Spring Boot Capstone

This project is the code companion to the course. It is deliberately small enough to understand in one sitting but uses production-shaped boundaries.

## Architecture

```text
com.earsongchay.study.task
├── domain/                  # Plain Java business model
├── application/
│   ├── port/in/             # Use cases called by inbound adapters
│   ├── port/out/            # Capabilities required from infrastructure
│   └── service/             # Use-case implementation + transactions
└── adapter/
    ├── in/web/              # HTTP DTOs, controller, error translation
    └── out/persistence/     # JPA entity, Spring Data, specifications, mapping
```

Dependency direction:

```mermaid
flowchart TD
    Web["Web adapter"] --> InputPort
    Service --> InputPort
    Service --> Domain
    Service --> OutputPort
    JpaAdapter["JPA adapter"] --> OutputPort
```

Adapters depend on ports; the application and domain do not depend on adapters.

## Requirements

- JDK 21
- Maven 3.6.3+
- Docker only when running PostgreSQL locally

## Run tests

```bash
mvn test
```

The default test/local profile uses H2 for convenience. Before trusting PostgreSQL-specific native SQL in a real project, add Testcontainers as described in stage 13.

## Run with H2

```bash
mvn spring-boot:run
```

## Run with PostgreSQL

```bash
export TASK_DB_PASSWORD='<choose-a-local-password>'
docker compose up -d
SPRING_PROFILES_ACTIVE=postgres mvn spring-boot:run
```

## Try it

Authentication is configured as an OAuth2 resource server. For early controller exploration, run tests with mock JWT support. For a live request, connect a local issuer (for example Keycloak), then set `SPRING_SECURITY_OAUTH2_RESOURCESERVER_JWT_ISSUER_URI` and `..._JWK_SET_URI`.

```bash
curl -X POST http://localhost:8080/api/tasks \
  -H 'Authorization: Bearer <access-token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Learn Spring deeply","description":"Complete the capstone"}'
```

Useful endpoints:

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create |
| GET | `/api/tasks/{id}` | Read |
| GET | `/api/tasks?text=&status=` | Specification search |
| PATCH | `/api/tasks/{id}/complete` | Complete |
| DELETE | `/api/tasks/{id}` | Delete (ADMIN) |
| GET | `/actuator/health` | Health |

## Query laboratory

`SpringDataTaskRepository` contains:

- derived method: `findByStatusOrderByCreatedAtDesc`;
- JPQL: `findCreatedBefore`;
- native SQL: `countByStatusNative`;
- interface projection: `TaskTitleView`;
- dynamic queries through `JpaSpecificationExecutor`.

Use SQL logging in the local profile to compare the generated SQL and count queries.

## Deliberate boundaries

- Web DTOs never expose JPA entities.
- `Task` contains the completion invariant and imports no Spring/JPA type.
- `TaskStore` is owned by the application boundary.
- `JpaTaskStore` maps between domain and persistence models.
- The service owns `@Transactional`; the controller does not.
- Flyway owns schema creation; Hibernate validates it.

## Next improvements

- Add an `ownerId` claim and mandatory row ownership predicates.
- Replace H2 repository verification with PostgreSQL Testcontainers.
- Add keyset pagination and stable `(created_at, id)` ordering.
- Add an outbox event, OpenAPI contract, rate limiting, and ArchUnit rules.
