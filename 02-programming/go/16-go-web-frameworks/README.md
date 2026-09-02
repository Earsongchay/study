# Stage 16 — Go Web Frameworks

## Goal

Understand what a Go web framework adds, compare the main choices, and select one using requirements rather than popularity or synthetic benchmarks.

## English explanation

Go does not require a full web framework. The standard library already provides HTTP servers, handlers, middleware composition, routing with methods and path parameters, JSON support, testing utilities, TLS, timeouts, and graceful shutdown primitives. A third-party framework mainly adds developer convenience: richer routing, request binding, validation integration, response helpers, middleware collections, and framework-specific context objects.

This is different from Spring Boot. Spring Boot is a broad application platform with dependency injection, configuration, persistence integration, lifecycle management, and conventions. Gin, Echo, Chi, and Fiber are primarily HTTP-layer tools. Your domain model, database transactions, configuration, observability, security, and application architecture remain your responsibility.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Go មិនចាំបាច់មាន full web framework ទេ។ Standard library `net/http` មាន server, handler, middleware, routing, JSON, testing, TLS, timeout និង graceful shutdown រួចហើយ។ Framework បន្ថែមភាពងាយស្រួលដូចជា routing API, binding, validation integration, response helper និង middleware។

វាខុសពី Spring Boot។ Spring Boot ជា application platform ធំដែលមាន DI, configuration, persistence និង lifecycle convention។ Gin, Echo, Chi និង Fiber ផ្តោតសំខាន់លើ HTTP layer។ Business rule, transaction, security និង architecture នៅតែជាការទទួលខុសត្រូវរបស់អ្នក។

## Where a framework belongs

```mermaid
flowchart TD
    C["HTTP client"] --> F["Framework/router layer"]
    F --> H["Thin transport handler"]
    H --> S["Application service"]
    S --> D["Domain rules"]
    S --> P["Persistence port"]
    PG["PostgreSQL adapter"] --> P
```

The framework should normally stop at the transport boundary. Domain and application packages should not accept `*gin.Context`, `echo.Context`, or Fiber context types. They should accept ordinary values and `context.Context`. This keeps business tests fast and makes framework migration possible.

## The main choices

| Choice | Model | Strengths | Costs and risks | Best fit |
|---|---|---|---|---|
| `net/http` | standard library | no router dependency, standard handlers, long compatibility, full control | you assemble helpers and conventions | small services, libraries, teams that value minimal dependencies |
| Chi | `net/http`-compatible router | idiomatic, composable route groups, standard middleware type, low lock-in | fewer built-in high-level helpers | production APIs wanting better routing without leaving `net/http` |
| Gin | framework context | productive routing, binding, validation integration, rendering, large middleware ecosystem | framework-specific handler/context APIs and conventions | teams wanting a popular, batteries-included HTTP layer |
| Echo | framework context | concise API, centralized error handling, binding, rendering, middleware | framework-specific context; major-version migrations need review | teams wanting an integrated minimalist framework |
| Fiber | `fasthttp`-based framework | Express-like API, extensive built-ins, performance-focused ecosystem | not based directly on `net/http`; different compatibility and value-lifetime rules | measured high-throughput needs or teams deliberately choosing its model |

No row means “always fastest” or “always best.” Router time is often tiny compared with authentication, JSON, network calls, and database queries.

## Option 1 — Standard library `net/http`

Modern `ServeMux` supports HTTP methods and path wildcards:

```go
mux := http.NewServeMux()

mux.HandleFunc("GET /appointments/{id}", func(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	writeJSON(w, http.StatusOK, map[string]string{"id": id})
})

server := &http.Server{
	Addr:              ":8080",
	Handler:           requestID(recoverPanic(mux)),
	ReadHeaderTimeout: 5 * time.Second,
}
```

Choose it when your routing needs are ordinary and the team can maintain a few small decode/encode/error helpers. It is also the baseline you should learn before any framework because all HTTP concepts still apply underneath.

## Option 2 — Chi

Chi is a router that implements `http.Handler`, so standard handlers and middleware compose naturally:

```go
r := chi.NewRouter()
r.Use(middleware.RequestID)
r.Use(middleware.Recoverer)

r.Route("/appointments", func(r chi.Router) {
	r.Get("/{id}", handler.Get)
	r.With(requireRole("DOCTOR")).Post("/", handler.Create)
})

server.Handler = r
```

Chi is a strong default for a team that wants idiomatic Go and clean route grouping while keeping transport types compatible with `net/http`.

## Option 3 — Gin

Gin provides its own context and convenient binding/rendering APIs:

```go
r := gin.New()
r.Use(gin.Recovery())

r.GET("/appointments/:id", func(c *gin.Context) {
	id := c.Param("id")
	c.JSON(http.StatusOK, gin.H{"id": id})
})
```

Gin is approachable for developers coming from Express-style frameworks. Use explicit server configuration rather than relying only on convenience startup methods, and keep `*gin.Context` inside HTTP adapters.

## Option 4 — Echo

Echo also provides a framework context, binding, response helpers, and centralized HTTP errors:

```go
e := echo.New()
e.Use(middleware.RequestLogger())
e.Use(middleware.Recover())

e.GET("/appointments/:id", func(c *echo.Context) error {
	id := c.Param("id")
	return c.JSON(http.StatusOK, map[string]string{"id": id})
})
```

Echo is productive when the team wants an integrated HTTP experience. Treat binding and validation as separate steps: successful binding only means input was parsed, not that domain rules are valid.

## Option 5 — Fiber

Fiber uses `fasthttp` and an Express-inspired API:

```go
app := fiber.New()

app.Get("/appointments/:id", func(c fiber.Ctx) error {
	return c.JSON(fiber.Map{"id": c.Params("id")})
})
```

Fiber is not simply a faster drop-in `net/http` router. Confirm compatibility with middleware, tracing, authentication, streaming, WebSockets, and other libraries your system needs. Some context-derived values may be reused after the handler returns, so do not retain them unless the API documents a safe copy.

## Decision flow

```mermaid
flowchart TD
    A["Can modern net/http meet routing needs?"] -->|"Yes"| N["Start with net/http"]
    A -->|"Need route groups/composition"| C["Choose Chi"]
    A -->|"Want integrated helpers/ecosystem"| G["Evaluate Gin or Echo"]
    A -->|"Measured throughput need"| F["Benchmark Fiber in real workload"]
    F --> K["Verify compatibility and ownership rules"]
```

## Recommended choice for you

Because you already work with Spring Boot and want to learn Go correctly:

1. build the first API with `net/http`;
2. rebuild only the route wiring with Chi;
3. try one small Gin endpoint to understand framework contexts and binding;
4. use **Chi** as the default for a production learning project unless your team has a concrete reason to standardize on Gin or Echo;
5. choose Fiber only after a representative benchmark and ecosystem review show a real benefit.

This path teaches Go instead of teaching only a framework API.

## Framework evaluation scorecard

Score each item from 1–5 and record evidence:

| Dimension | Question |
|---|---|
| compatibility | Does it use `net/http` types and existing middleware? |
| maintainability | Can new team members understand request flow and errors? |
| lifecycle | Can we configure timeouts, cancellation, and shutdown explicitly? |
| security | Are body limits, proxy trust, headers, validation, and safe errors controllable? |
| testing | Can handlers use `httptest` without large framework setup? |
| observability | Do our logging, metrics, and tracing libraries integrate correctly? |
| performance | Does a representative end-to-end load test meet the SLO? |
| stability | Are release policy, migration guides, and maintenance healthy? |
| lock-in | How much code imports framework-specific types? |
| team fit | Does it reduce delivery time without hiding important behavior? |

## Architecture that limits lock-in

```go
// Application boundary: no web framework type.
type BookingService interface {
	Create(context.Context, CreateBookingCommand) (Booking, error)
}

// Transport DTO: owned by the HTTP adapter.
type createBookingRequest struct {
	DoctorID string    `json:"doctorId"`
	StartsAt time.Time `json:"startsAt"`
}

// Handler maps transport -> application -> transport.
```

The composition root chooses the router and constructs handlers. Framework middleware may add request IDs or authentication data to the standard request context, but authorization decisions should occur through explicit application inputs and policies.

## What developers often miss

1. **A framework is not an architecture.** It routes HTTP; it does not decide domain boundaries or transaction rules.
2. **Binding is not validation.** Parsing JSON into a struct does not enforce business invariants or authorization.
3. **Default startup helpers may omit production timeouts.** Construct and configure the underlying server deliberately.
4. **Framework context must not leak into services.** Otherwise every business function becomes transport-coupled.
5. **Middleware order changes behavior.** Recovery, request IDs, authentication, logging, tracing, CORS, and rate limiting need intentional order.
6. **Recovery does not make a panic harmless.** The request may have partially changed data or written a response.
7. **Benchmark the complete request path.** A router benchmark says little about a database-backed API.
8. **More middleware means a larger security and maintenance surface.** Review each dependency and its defaults.
9. **Do not trust forwarded headers from arbitrary clients.** Configure trusted proxies.
10. **Avoid storing framework contexts or request-derived buffers.** They are request-scoped and may be reused.
11. **Migration cost depends on type leakage.** Thin adapters make changing routers boring.
12. **Do not choose a framework because it feels like your old language.** Choose one that preserves Go's clear ownership and standard interfaces.

## Exercises

- [ ] Implement the same `GET /appointments/{id}` endpoint using `net/http`, Chi, and Gin.
- [ ] Keep one framework-independent `BookingService` and reuse it in all three handlers.
- [ ] Add strict JSON decoding, safe error mapping, body limits, and server timeouts.
- [ ] Write handler tests with `httptest` and compare setup complexity.
- [ ] Benchmark an endpoint with JSON validation plus a real/test database, not routing alone.
- [ ] Write an ADR selecting a framework using the evaluation scorecard.
- [ ] Replace one router with another and list every file that changes.

## Interview checks

- Does Go need a web framework?
- What did modern `net/http.ServeMux` add?
- Why is Chi considered close to idiomatic `net/http`?
- Gin/Echo context versus `context.Context`: what roles differ?
- Why is Fiber not a drop-in `net/http` router?
- How would you prevent framework lock-in?
- Why can the fastest router produce the slower production service?
- Where should request binding, validation, authorization, and business rules live?

## Completion evidence

Create one small API implemented behind two routers with an unchanged application service. Include tests, timeouts, graceful shutdown, a representative benchmark, and an ADR explaining the final choice.

## References

- [Go 1.22 routing enhancements](https://go.dev/blog/routing-enhancements)
- [`net/http` package](https://pkg.go.dev/net/http)
- [Chi](https://github.com/go-chi/chi)
- [Gin documentation](https://gin-gonic.com/en/docs/)
- [Echo documentation](https://echo.labstack.com/docs/)
- [Fiber documentation](https://docs.gofiber.io/)

