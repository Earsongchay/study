# 07 — Service Layer and Use Cases

The service layer coordinates one business use case. It validates rules that require domain knowledge, controls the transaction, calls ports, and returns a result. It should not know HTTP.

```java
@Service
@Transactional
class CreateTaskService implements CreateTaskUseCase {
    private final TaskRepository repository;
    private final Clock clock;

    public TaskResult create(CreateTaskCommand command) {
        var task = Task.create(command.title(), clock.instant());
        return TaskResult.from(repository.save(task));
    }
}
```

```mermaid
flowchart LR
    Controller --> Command --> UseCase --> Domain
    UseCase --> Port --> Adapter
```

**ខ្មែរ:** Service មិនមែនត្រឹម passthrough ពី controller ទៅ repository ទេ។ វាតំណាងឱ្យ use case មួយ, គ្រប់គ្រង transaction និង business workflow ប៉ុន្តែមិនត្រូវដឹងអំពី HTTP status ឬ JSON។

## What goes where

| Concern | Home |
|---|---|
| JSON and HTTP status | Web adapter/controller |
| Use-case orchestration | Application service |
| Invariants | Domain model |
| SQL/JPA mapping | Persistence adapter |
| Authorization policy | Application/security boundary |

Avoid generic `TaskService` classes with dozens of unrelated methods. Use names such as `CreateTaskService`, or keep a cohesive feature service when use cases are small.

## Devs often miss

- `@Transactional` on a controller holds a DB connection while serializing the response.
- A domain validation rule should not depend on a Spring annotation alone.
- Calling another service merely to reuse one line can create tangled dependencies.
- Returning entities lets callers mutate persistence state unexpectedly.

## Practice

- [ ] Write a create use case with a fake port and no Spring test context.
- [ ] Decide which validation belongs to DTO, use case, and domain.
- [ ] Split a large CRUD service by capability.

## Interview check

What useful work remains in a service when the controller and repository already exist?

