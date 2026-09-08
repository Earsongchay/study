# 02 — Core Container, Configuration, Scopes, Lifecycle

## Registering beans

Use component scanning for application classes and `@Bean` for third-party objects or explicit wiring.

```java
@Configuration
class ClockConfiguration {
    @Bean
    Clock clock() {
        return Clock.systemUTC();
    }
}
```

`@Configuration` classes are configuration sources. A bean name defaults to the method name. Use `@Qualifier` when several beans share one type and `@Primary` only when a genuine default exists.

## Lifecycle

```mermaid
flowchart LR
    Definition --> Constructor --> Injection --> PostConstruct --> Use --> PreDestroy
```

Singleton is the default scope: one bean instance per application context, **not automatically thread-safe**. Stateless singleton services are safe; mutable shared fields usually are not. Other scopes include prototype, request, session, and application.

**ខ្មែរ:** Singleton bean មាន object មួយក្នុង context ប៉ុន្តែមិនមានន័យថា thread-safe ដោយស្វ័យប្រវត្តិទេ។ Service គួរតែ stateless ហើយកុំរក្សា request data ក្នុង field។

## Resolution rules

Spring mainly resolves by type. Multiple candidates cause ambiguity. Circular constructor dependencies fail at startup—and usually expose a design problem. Split responsibilities or introduce an event/use-case boundary instead of enabling circular references.

## Devs often miss

- `@Bean` method parameters are injected dependencies.
- `@PostConstruct` should not perform slow remote work that makes startup fragile.
- Prototype beans injected into a singleton are resolved once unless a provider/proxy is used.
- A class created with `new` is not a Spring bean; its Spring annotations do nothing.

## Practice

- [ ] Register two `Clock` beans and resolve them with `@Qualifier`.
- [ ] Add `@PostConstruct` and `@PreDestroy`, then observe shutdown.
- [ ] Remove mutable state from a singleton service.

## Interview check

How does Spring choose a bean when three implementations implement the same interface?

