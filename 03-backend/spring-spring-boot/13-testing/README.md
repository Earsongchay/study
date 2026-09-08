# 13 — Testing Strategy

Use the smallest test that proves the behavior. A huge `@SpringBootTest` suite is slow and often hides design problems.

| Test | Tool | Proves |
|---|---|---|
| Domain/unit | JUnit, AssertJ, Mockito/fakes | Pure rules and orchestration |
| MVC slice | `@WebMvcTest` + MockMvc | HTTP mapping, validation, security |
| JPA slice | `@DataJpaTest` | mapping and queries |
| Integration | `@SpringBootTest` | component wiring/use cases |
| Real infrastructure | Testcontainers | PostgreSQL-specific behavior/migrations |
| Architecture | ArchUnit | dependency boundaries |

```mermaid
flowchart BT
    Unit["Many fast unit tests"] --> Slice["Focused slice tests"]
    Slice --> Integration["Fewer integration tests"]
    Integration --> E2E["Few end-to-end tests"]
```

```java
@Test
void createsTaskThroughPort() {
    var repository = new InMemoryTaskRepository();
    var service = new CreateTaskService(repository, Clock.fixed(INSTANT, UTC));

    var result = service.create(new CreateTaskCommand("Learn Spring"));

    assertThat(result.title()).isEqualTo("Learn Spring");
}
```

**ខ្មែរ:** ជ្រើស test តូចបំផុតដែលបញ្ជាក់ behavior បាន។ Domain/service test មិនគួរចាប់ផ្តើម Spring។ Repository query ត្រូវ test ជាមួយ database ដែលដូច production ដោយ Testcontainers។

## Important misses

- H2 SQL behavior differs from PostgreSQL; do not trust it for native queries or migration compatibility.
- Mock collaborators you own at architectural boundaries, not every internal line.
- Avoid random sleeps in async tests; wait for an observable condition.
- Security tests must cover ownership, not only roles.
- Tests need deterministic time and IDs; inject `Clock` and generators.

## Practice

- [ ] Unit-test the use case with a fake port.
- [ ] Write a MockMvc validation test.
- [ ] Run Flyway and one native query against PostgreSQL Testcontainers.

## Interview check

Why can a repository test pass on H2 but fail in PostgreSQL production?

