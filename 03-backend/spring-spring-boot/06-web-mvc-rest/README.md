# 06 — Spring MVC and REST Controllers

## Request pipeline

```mermaid
flowchart LR
    Client --> Filters --> DispatcherServlet --> HandlerMapping --> Controller --> Service
    Service --> Controller --> MessageConverter --> Client
```

`DispatcherServlet` is the front controller. Handler mappings select a controller method. Argument resolvers create parameters. Jackson message converters map JSON. Validation runs before the use case when `@Valid` is present.

```java
@RestController
@RequestMapping("/api/tasks")
class TaskController {
    @PostMapping
    ResponseEntity<TaskResponse> create(@Valid @RequestBody CreateTaskRequest request) {
        var result = useCase.create(request.toCommand());
        return ResponseEntity.created(URI.create("/api/tasks/" + result.id()))
                .body(TaskResponse.from(result));
    }
}
```

**ខ្មែរ:** Controller គួរទទួល/បម្លែង HTTP input, ហៅ use case ហើយបម្លែង result ទៅ HTTP response។ កុំដាក់ business rule និង repository query នៅ controller។

## Contract decisions

- DTOs protect the API contract from entity changes.
- Use nouns in paths and HTTP methods for actions.
- Return `201` plus `Location` for creation, `204` when no body is returned.
- Pagination needs stable sorting. Cap page sizes.
- `PUT` is full replacement semantics; `PATCH` is partial change.
- Version public APIs intentionally; do not version every internal refactor.

## Common misses

- Returning JPA entities can leak fields and trigger lazy loading/recursion.
- Accepting client-controlled sort properties without an allowlist can expose internals.
- Relying only on frontend validation.
- Treating `Optional` as a request/response field.

## Practice

- [ ] Implement create, get, search, update-status, and delete endpoints.
- [ ] Add `Location` to the creation response.
- [ ] Define the exact JSON error shape before implementing exceptions.

## Interview check

Where does a servlet filter run relative to `DispatcherServlet` and a controller interceptor?

