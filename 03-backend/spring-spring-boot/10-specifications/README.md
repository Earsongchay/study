# 10 — Dynamic Queries with Specifications

A Specification represents a reusable predicate. It is useful when filters are optional and combinable.

```java
public final class TaskSpecifications {
    public static Specification<TaskEntity> hasStatus(TaskStatus status) {
        return (root, query, cb) -> status == null
                ? cb.conjunction()
                : cb.equal(root.get("status"), status);
    }

    public static Specification<TaskEntity> titleContains(String text) {
        return (root, query, cb) -> text == null || text.isBlank()
                ? cb.conjunction()
                : cb.like(cb.lower(root.get("title")), "%" + text.toLowerCase() + "%");
    }
}
```

```java
var spec = Specification
        .where(TaskSpecifications.hasStatus(filter.status()))
        .and(TaskSpecifications.titleContains(filter.text()));
return repository.findAll(spec, pageable);
```

The repository extends `JpaSpecificationExecutor<TaskEntity>`.

```mermaid
flowchart LR
    Request --> StatusPredicate
    Request --> TextPredicate
    Request --> DatePredicate
    StatusPredicate --> Combined["AND / OR specification"]
    TextPredicate --> Combined
    DatePredicate --> Combined
    Combined --> SQL
```

**ខ្មែរ:** Specification បំបែក filter នីមួយៗជា predicate ដែលអាចផ្សំដោយ `and/or`។ វាសមស្របសម្រាប់ search form ដែល field ជាច្រើនអាចមានឬអត់។

## Design advice

- Parse and validate request values before building predicates.
- Use the generated JPA metamodel if string field names become risky.
- Keep authorization/tenant predicates mandatory; do not depend on the caller remembering them.
- Avoid giant generic builders that expose arbitrary entity properties.
- Inspect the count query and execution plan for real datasets.
- Do not fetch-join collections blindly in a pageable specification.

## When not to use it

For a stable, complicated report, explicit JPQL/native SQL is easier to understand. For a large type-safe query surface, Querydsl may be cleaner. For two fixed filters, a derived method is enough.

## Practice

- [ ] Add optional status, title, and created-date filters.
- [ ] Combine one group with `OR` and the rest with `AND`.
- [ ] Enforce an `ownerId` predicate that callers cannot omit.

## Interview check

How can a flexible Specification API accidentally become a data-access security problem?

