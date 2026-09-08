# 08 — JPA, Hibernate, and Persistence

JPA is a specification. Hibernate is the common implementation. Spring Data JPA builds repository abstractions on top; it does not remove the need to understand SQL, transactions, and the persistence context.

```mermaid
flowchart LR
    Repository["Spring Data repository"] --> EM["JPA EntityManager"] --> Hibernate --> JDBC --> PostgreSQL
```

## Entity lifecycle

Entities can be transient, managed, detached, or removed. Inside a persistence context, Hibernate uses dirty checking: changes to a managed entity can become SQL at flush/commit.

```java
@Entity
@Table(name = "tasks")
class TaskEntity {
    @Id UUID id;
    @Version long version;
    @Column(nullable = false, length = 200) String title;
}
```

**ខ្មែរ:** JPA ជាស្តង់ដារ, Hibernate ជា implementation, និង Spring Data JPA ជួយបង្កើត repository។ Entity ដែល managed អាច update DB ដោយ dirty checking នៅពេល flush/commit។

## Production rules

- Use Flyway/Liquibase for schema changes; use `ddl-auto=validate` in production.
- Default collections to lazy; fetch exactly what a use case needs.
- Detect N+1 with SQL logs/tests and fix with fetch joins, entity graphs, or projections.
- Put indexes behind actual filter, join, and ordering patterns.
- Use `@Version` for optimistic locking where concurrent edits matter.
- Never base entity equality on mutable fields. Be careful with generated IDs.

## Relationships

Owning side controls the foreign key. `cascade = ALL` and `orphanRemoval = true` have strong delete/write consequences; use them only when child lifecycle truly belongs to the aggregate. Avoid exposing bidirectional graphs to Jackson.

## Practice

- [ ] Observe SQL for insert, update, and a lazy relationship.
- [ ] Reproduce N+1, then fix it using a projection or entity graph.
- [ ] Add a concurrent update test using `@Version`.

## Interview check

What is the difference between `save`, flush, and transaction commit, and when does SQL actually run?

