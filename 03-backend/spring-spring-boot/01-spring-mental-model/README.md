# 01 — Why Spring Exists: IoC, DI, and Beans

## The problem

Without dependency injection, business code creates concrete infrastructure itself:

```java
class TaskService {
    private final PostgresTaskRepository repository = new PostgresTaskRepository();
}
```

This couples the service to PostgreSQL, construction details, credentials, and test setup. In Spring, the class declares what it needs; the container supplies it.

```java
@Service
class TaskService {
    private final TaskRepository repository;

    TaskService(TaskRepository repository) {
        this.repository = repository;
    }
}
```

```mermaid
flowchart TD
    Scan["Scan configuration"] --> Definitions["Build bean definitions"]
    Definitions --> Create["Create dependency graph"]
    Create --> Inject["Inject dependencies"]
    Inject --> Ready["Application ready"]
```

## Vocabulary

- **IoC:** control of object construction is inverted from application code to a container.
- **DI:** dependencies are passed into an object rather than created inside it.
- **Bean:** an object managed by the Spring `ApplicationContext`.
- **Component scanning:** finding annotated types such as `@Component`, `@Service`, and `@Repository`.

**ខ្មែរ:** IoC មានន័យថា application មិនបង្កើត object graph ដោយខ្លួនឯងទេ; Spring container ជាអ្នកបង្កើត និងភ្ជាប់ dependency។ Bean គឺ object ដែល Spring គ្រប់គ្រង lifecycle។

## Constructor injection wins

Constructor injection makes required dependencies explicit, supports immutability, and allows plain unit tests. Field injection hides dependencies and makes tests harder. If one constructor exists, `@Autowired` is unnecessary.

## Important miss: DI is not service locator

Avoid calling `applicationContext.getBean(...)` from business code. That hides dependencies again. Inject the required interface.

## Practice

- [ ] Refactor a class that calls `new JdbcRepository()` into constructor injection.
- [ ] Create a fake repository and test the class without starting Spring.
- [ ] Explain why `@Service` and `@Component` behave similarly but communicate different intent.

## Interview check

What is the difference between IoC, dependency injection, and the dependency inversion principle?

