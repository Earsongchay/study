# 14 — Layered, Hexagonal, Clean, and Modular Architecture

Architecture controls dependency direction. Choose enough structure for the system's complexity.

## Layered

```mermaid
flowchart TD
    Controller --> Service --> Repository --> Database
```

Good for CRUD-heavy, small-to-medium services. Keep DTOs, transactions, and boundaries disciplined or layers become pass-through folders.

## Hexagonal (ports and adapters)

```mermaid
flowchart TD
    Web["Inbound adapter: REST"] --> InPort["Input port / use case"]
    InPort --> Domain
    Domain --> OutPort["Output port"]
    Jpa["Outbound adapter: JPA"] --> OutPort
```

Dependencies point inward. The domain does not import Spring, JPA, HTTP, or PostgreSQL. Input ports express capabilities; output ports express what use cases require. Adapters translate technologies.

**ខ្មែរ:** Layered architecture រៀបតាម controller → service → repository។ Hexagonal architecture រៀបជុំវិញ domain/use case; port ជាកិច្ចសន្យា និង adapter ភ្ជាប់ REST/JPA/technology។ Dependency ត្រូវចូលខាងក្នុង។

## Package by feature

Prefer `task/...` and `user/...` over one global `controller/`, `service/`, `repository/` when the codebase grows. A modular monolith can enforce feature boundaries with Spring Modulith and later split only where operational evidence requires it.

## Comparison

| Style | Use when | Cost |
|---|---|---|
| Simple layered | Small CRUD service | Technology can leak inward |
| Package-by-feature layered | Growing product | Requires boundary discipline |
| Hexagonal/clean | Rich domain, several adapters, long-lived system | Mapping and interfaces add code |
| Modular monolith | Multiple business modules in one deployment | Must enforce module APIs |
| Microservices | Independent scaling/ownership/deployment is proven | Network, data, deployment complexity |

## Avoid architecture theater

Do not create an interface and mapper for every class without a boundary reason. Hexagonal architecture is valuable when it isolates a volatile technology, protects domain logic, or permits meaningful test doubles/adapters.

## Practice

- [ ] Draw the dependency arrows for the capstone.
- [ ] Move JPA annotations out of a pure domain model using an adapter entity.
- [ ] Decide whether a five-endpoint admin CRUD service needs hexagonal architecture.

## Interview check

In hexagonal architecture, where should the repository interface live, and who owns it?

