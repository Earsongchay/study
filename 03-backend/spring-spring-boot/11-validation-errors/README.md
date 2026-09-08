# 11 — Validation and Error Handling

Validation exists at several boundaries.

| Boundary | Example |
|---|---|
| Transport shape | title must not be blank |
| Use-case rule | user may have at most 100 open tasks |
| Domain invariant | completed task cannot return to draft |
| Database invariant | unique key, foreign key, not null |

```java
record CreateTaskRequest(
        @NotBlank @Size(max = 200) String title,
        @Size(max = 2_000) String description) {}
```

Use `@Valid @RequestBody`. Translate failures centrally with `@RestControllerAdvice` and Spring's `ProblemDetail` (`application/problem+json`).

```java
@ExceptionHandler(TaskNotFoundException.class)
ProblemDetail notFound(TaskNotFoundException ex) {
    var problem = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
    problem.setTitle("Task not found");
    problem.setProperty("code", "TASK_NOT_FOUND");
    return problem;
}
```

```mermaid
flowchart LR
    Failure --> Advice --> ProblemDetail --> StableJSON["Stable JSON contract"]
```

**ខ្មែរ:** Validation មិនមានតែមួយកន្លែងទេ។ DTO ពិនិត្យ input shape, domain ពិនិត្យ invariant, database ការពារទិន្នន័យចុងក្រោយ។ Error response ត្រូវមានទម្រង់ថេរ និង code ដែល frontend អាចប្រើ។

## Common misses

- Database constraints are still required under concurrent requests.
- Never return stack traces, SQL, or internal class names to clients.
- Log unexpected errors with a correlation ID; expected 4xx failures need less noise.
- Localize human messages but keep machine-readable codes stable.
- Do not catch exceptions only to return `null` or `200`.

## Practice

- [ ] Return field-level errors for invalid input.
- [ ] Translate optimistic locking to `409 Conflict`.
- [ ] Add a trace ID to the response and logs.

## Interview check

Why must a unique database constraint exist even when the service checks for duplicates first?

