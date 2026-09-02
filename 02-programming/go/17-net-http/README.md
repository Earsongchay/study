# Stage 17 — `net/http` Deep Dive

`net/http` is Go's standard HTTP foundation. It can build complete production services without a third-party web framework, and its types are the compatibility layer used by much of the Go ecosystem.

## Lessons

| Lesson | Topic | Outcome |
|---|---|---|
| 00 | [HTTP and `net/http` mental model](./00-http-and-net-http-mental-model/README.md) | Follow one request through the server |
| 01 | [Server, routes, and handlers](./01-server-routes-handlers/README.md) | Configure a server and modern `ServeMux` |
| 02 | [Requests, responses, and JSON](./02-requests-responses-json/README.md) | Build strict and stable HTTP contracts |
| 03 | [Middleware and context](./03-middleware-and-context/README.md) | Compose cross-cutting behavior safely |
| 04 | [HTTP client and transport](./04-http-client-and-transport/README.md) | Make bounded, reusable outbound calls |
| 05 | [Timeouts, streaming, and files](./05-timeouts-streaming-files/README.md) | Control long and large HTTP operations |
| 06 | [Security, TLS, and proxies](./06-security-tls-proxies/README.md) | Harden trust boundaries |
| 07 | [Testing, observability, and debugging](./07-testing-observability-debugging/README.md) | Verify handlers and diagnose production behavior |
| 08 | [Shutdown, deployment, and production checklist](./08-shutdown-deployment-production/README.md) | Run and stop a service correctly |
| 09 | [What it can build and platform fit](./09-what-it-builds-platform-fit/README.md) | Choose `net/http` for the right systems |

## Study rule

Complete these lessons before Chi. Chi keeps the same `http.Handler`, `http.Request`, `http.ResponseWriter`, middleware, client, timeout, and server concepts; it mainly improves routing and composition.

## Mini-project

Build an appointment API using only `net/http`: health endpoints, strict JSON, in-memory repository, request IDs, authentication placeholder, timeouts, graceful shutdown, and tests. Keep the application service independent of HTTP so the same service can be reused in the Chi track.

## References

- [`net/http` package](https://pkg.go.dev/net/http)
- [Routing enhancements](https://go.dev/blog/routing-enhancements)
- [Writing Web Applications](https://go.dev/doc/articles/wiki/)
- [`httptest` package](https://pkg.go.dev/net/http/httptest)

