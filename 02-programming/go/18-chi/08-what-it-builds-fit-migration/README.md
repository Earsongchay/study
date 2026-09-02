# Lesson 08 — What Chi Builds, Best Fit, and Migration

## Goal

Decide where Chi fits better than plain `net/http`, another framework, or another protocol—and keep change inexpensive.

## What Chi can build

Chi can build every HTTP server shape that `net/http` can because its router is an `http.Handler`:

- REST APIs, BFFs, modular monoliths, and microservices;
- server-rendered websites and static-file routes;
- webhooks and OAuth/OIDC callbacks;
- admin, health, metrics, and internal endpoints;
- gateways/proxies with standard reverse-proxy components;
- SSE, streaming, file transfer, and WebSocket upgrade endpoints with appropriate packages;
- backends for web, mobile, desktop, and IoT clients;
- container, VM, Kubernetes, and serverless-adapted HTTP workloads.

Chi improves organization most when the service has nested resources, separate business capabilities, and different middleware policies.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Chi អាចបង្កើត HTTP backend ដូច `net/http` ទាំងអស់ ព្រោះ router របស់វា implement `http.Handler`។ វាសមបំផុតពេល API មាន route ច្រើន, nested resource, feature module និង middleware policy ខុសៗគ្នា។

## Best-fit matrix

| Project/platform | Best starting choice | Reason |
|---|---|---|
| 1–10 simple endpoints | `net/http` | fewer dependencies; modern routing is enough |
| medium REST API | Chi | clean groups, parameters, middleware scoping |
| large modular monolith | Chi | mount capability routers behind standard interfaces |
| Go microservice | `net/http` or Chi | Chi helps as route count/policy complexity grows |
| healthcare BFF/API | Chi | clear public/patient/doctor groups; standard ecosystem compatibility |
| webhook receiver | `net/http` | add Chi only if providers/routes grow |
| server-rendered site | `net/http` or Chi | template needs decide more than router choice |
| API gateway/reverse proxy | standard packages + Chi optionally | proxy correctness/policy matters more than router |
| high-productivity CRUD team | Gin or Echo may fit | integrated binding/rendering conventions; accept context lock-in |
| extreme measured routing bottleneck | benchmark candidates including Fiber | prove end-to-end benefit and compatibility |
| internal typed RPC | gRPC/Connect may fit | schemas/code generation/streaming can matter more than REST routing |
| browser/mobile UI | frontend/native technology | Chi supplies the backend, not UI widgets |

## Decision diagram

```mermaid
flowchart TD
    H["Building an HTTP backend?"] -->|"No"| O["Choose protocol/UI tool for the problem"]
    H -->|"Yes"| R["Are routes and policies simple?"]
    R -->|"Yes"| N["Start net/http"]
    R -->|"Many modules/groups"| C["Choose Chi"]
    C --> P["Keep services framework-independent"]
```

## Migration: `net/http` to Chi

If handlers already use standard types, migration mostly changes route assembly:

```go
// Before
mux.HandleFunc("GET /appointments/{id}", h.Get)

// After
r.Get("/appointments/{id}", h.Get)
```

Keep server configuration, middleware signatures, application services, clients, tests, and shutdown logic. Adjust path-parameter access or use `Request.SetPathValue` adapters if you want handlers to avoid Chi-specific lookup.

## Migration: Chi to another router

Migration cost stays low when:

- constructors return `http.Handler`;
- handlers use standard request/response types;
- route parameters are extracted only in transport adapters;
- services accept `context.Context` and typed commands;
- middleware uses the standard signature;
- route-specific behavior is not hidden inside domain code.

## Recommendation for your platforms

For a healthcare platform like yours:

- public/Patient/Provider/Admin browser apps: continue using frontend frameworks; they call the Go backend;
- public and authenticated REST/BFF endpoints: **Chi is the best default** when route groups and permissions grow;
- tiny health/webhook services: plain `net/http` is enough;
- internal service-to-service APIs: choose HTTP/JSON + Chi when debuggability and broad compatibility win; evaluate gRPC/Connect when typed contracts and streaming are material;
- do not choose Fiber only from router benchmarks; healthcare correctness, ecosystem compatibility, security review, and observability matter more.

## What developers often miss

1. Platform fit is about system shape, not operating system; Go binaries can target many OS/architectures.
2. Chi is a backend HTTP router, not a mobile/browser UI framework.
3. Route count alone is not enough—different middleware ownership is a stronger reason for Chi.
4. Framework migration becomes expensive when service/domain APIs accept router contexts.
5. Standard compatibility often saves more engineering time than tiny routing benchmark gains.
6. The best choice can differ between services in one company, but excessive diversity adds operational cost.
7. Record the choice in an ADR with triggers for reconsideration.

## Exercises

- [ ] Choose `net/http`, Chi, Gin/Echo, Fiber, or gRPC for ten scenarios and defend each.
- [ ] Migrate the Stage 17 mini-project to Chi without changing its service package.
- [ ] Write an ADR for the healthcare booking API with measurable reconsideration triggers.

## Interview checks

- When does Chi fit better than `ServeMux`?
- Can Chi build a server-rendered site or streaming endpoint?
- How do you migrate without rewriting business logic?
- Which platform concerns should outweigh router throughput?

