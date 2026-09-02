# Stage 18 — Chi Deep Dive

Chi is a small, composable router built around the standard `net/http` interfaces. It improves route grouping, nested resources, middleware scoping, and modular API assembly without replacing Go's HTTP server or client model.

## Lessons

| Lesson | Topic | Outcome |
|---|---|---|
| 00 | [Why Chi and its mental model](./00-why-chi-mental-model/README.md) | Understand exactly what Chi adds |
| 01 | [Routing and URL parameters](./01-routing-and-url-parameters/README.md) | Build precise nested route trees |
| 02 | [Middleware and route groups](./02-middleware-and-route-groups/README.md) | Apply behavior at the correct scope |
| 03 | [Modular API architecture](./03-modular-api-architecture/README.md) | Divide a large API by business capability |
| 04 | [Input, validation, errors, and responses](./04-input-validation-errors-responses/README.md) | Add explicit HTTP contracts around Chi |
| 05 | [Authentication and security](./05-authentication-and-security/README.md) | Protect route groups and objects safely |
| 06 | [Testing and observability](./06-testing-and-observability/README.md) | Test standard handlers and instrument routes |
| 07 | [Production project](./07-production-project/README.md) | Build the appointment API with Chi |
| 08 | [What Chi builds, fit, and migration](./08-what-it-builds-fit-migration/README.md) | Decide when Chi is the best choice |

## Prerequisite

Complete [Stage 17 — `net/http`](../17-net-http/README.md). Chi uses the same `http.Server`, `http.Handler`, request/response types, context, clients, timeouts, testing, and shutdown lifecycle.

## Installation

```bash
go get github.com/go-chi/chi/v5
```

## Core rule

Keep Chi at the transport edge. Application and domain code receive `context.Context` and typed commands—not router internals.

## References

- [Chi repository and documentation](https://github.com/go-chi/chi)
- [Chi API documentation](https://pkg.go.dev/github.com/go-chi/chi/v5)
- [Chi middleware](https://pkg.go.dev/github.com/go-chi/chi/v5/middleware)

