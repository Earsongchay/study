# 09 — Spring Data Queries: Derived, JPQL, Native, and More

Choose the simplest query style that stays readable and performs correctly.

| Style | Best fit | Main trade-off |
|---|---|---|
| Repository method | Simple fixed filters | Names become unreadable for complex logic |
| JPQL `@Query` | Explicit entity-oriented joins/projections | Coupled to entity model |
| Native SQL | DB-specific feature or carefully tuned report | Coupled to database dialect |
| Projection | Read-only subset/summary | Another contract to maintain |
| Specification | Composable optional filters | Verbose; count/fetch details matter |
| Querydsl | Large type-safe dynamic query codebase | Code generation and dependency |
| `EntityManager`/Criteria | Fine programmatic control | More ceremony |

## 1. Derived query

```java
Page<TaskEntity> findByStatusAndTitleContainingIgnoreCase(
        TaskStatus status, String title, Pageable pageable);
```

Use it when the method reads like a sentence. Stop when names become logic puzzles.

## 2. JPQL

```java
@Query("""
    select t from TaskEntity t
    where (:status is null or t.status = :status)
      and lower(t.title) like lower(concat('%', :text, '%'))
    """)
Page<TaskEntity> search(@Param("status") TaskStatus status,
                        @Param("text") String text,
                        Pageable pageable);
```

JPQL queries entities and their fields, not raw table/column names.

## 3. Native SQL

```java
@Query(value = """
    select * from tasks
    where search_vector @@ websearch_to_tsquery('simple', :text)
    """, nativeQuery = true)
List<TaskEntity> fullTextSearch(@Param("text") String text);
```

Use native SQL for capabilities such as PostgreSQL full-text search, window functions, CTE-heavy reports, or measured tuning. Bind values—never concatenate user input.

## 4. Projection

```java
interface TaskSummary {
    UUID getId();
    String getTitle();
}
```

**ខ្មែរ:** Query សាមញ្ញប្រើ derived method។ Query ច្បាស់លាស់លើ entity ប្រើ JPQL។ ប្រើ native SQL ពេលត្រូវការ feature ជាក់លាក់របស់ database។ Filter ដែលអាចផ្សំគ្នាប្រើ Specification។

## Pagination traps

- Always add stable ordering, usually including a unique tie-breaker.
- `Page` performs a count query; use `Slice` when total count is unnecessary.
- Offset pagination slows/degrades at deep pages; keyset pagination fits feeds and large datasets.
- Fetch-joining a collection with pageable queries can duplicate rows and break counts.
- Native pageable queries may need an explicit `countQuery`.

## Decision rule

Start derived → move to JPQL when clarity drops → use projection for read models → use Specification/Querydsl for dynamic composition → use native SQL when database power or measured performance justifies it.

## Practice

- [ ] Implement the same filter as derived, JPQL, and Specification queries.
- [ ] Compare `Page` and `Slice` SQL.
- [ ] Add a native aggregate query and map it to a projection.

## Interview check

When is native SQL the better engineering choice rather than a failure to use JPA properly?

