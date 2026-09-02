# Lesson 09 — What `net/http` Can Build and Platform Fit

## Goal

Know which systems `net/http` fits well, where another protocol/tool helps, and what “platform support” really means.

## What it can build

`net/http` can build:

- JSON REST APIs and BFFs;
- modular monolith and microservice endpoints;
- server-rendered websites with `html/template`;
- webhooks and OAuth/OIDC callback endpoints;
- file upload/download services;
- server-sent event and chunked streaming endpoints;
- reverse proxies and API gateways using standard packages;
- internal admin, health, metrics, and profiling servers;
- backends for browser, Android, iOS, desktop, and IoT clients;
- HTTP services deployed as a binary, container, VM service, Kubernetes workload, or serverless function adapter.

It does not directly create a browser UI or native mobile UI. It creates the server/API those clients call.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

`net/http` អាចបង្កើត REST API, website server, webhook, gateway, file service, streaming និង backend សម្រាប់ web/mobile/desktop។ វាមិនបង្កើត browser UI ឬ native mobile UI ដោយផ្ទាល់ទេ; វាបង្កើត backend ដែល UI call។

## Fit matrix

| Project/platform | Fit | Why / alternative |
|---|---:|---|
| small REST API | Excellent | modern `ServeMux` is often enough |
| medium modular API | Excellent | add conventions; Chi may improve route grouping |
| large REST API | Good | works fully; Chi can reduce routing/composition friction |
| server-rendered website | Excellent | pairs with `html/template`, static files, sessions |
| webhook receiver | Excellent | small dependency surface and precise control |
| microservice | Excellent | standard interoperability and observability ecosystem |
| BFF for web/mobile | Excellent | explicit cookies, headers, cancellation, aggregation |
| reverse proxy/gateway | Excellent foundation | `httputil.ReverseProxy`; complex policy may justify a dedicated gateway |
| SSE/chunked stream | Good | native streaming; proxies/timeouts need care |
| WebSocket service | Foundation only | use a WebSocket package and track upgraded connections |
| internal RPC | Good | HTTP/JSON works; gRPC/Connect may fit typed high-volume RPC better |
| GraphQL | Foundation only | use a GraphQL implementation on top of `net/http` |
| serverless handler | Good | platform adapter/runtime constraints decide lifecycle |
| browser frontend | Not applicable | use HTML/CSS/JS or a frontend framework |
| native Android/iOS UI | Not applicable | Go can provide the backend, not typical native UI |

## Deployment view

```mermaid
flowchart TD
    GO["One Go HTTP application"] --> BIN["Linux/Windows/macOS binary"]
    GO --> CON["Container/Kubernetes"]
    GO --> VM["VM/system service"]
    GO --> SL["Serverless adapter"]
    WEB["Web/mobile/desktop clients"] --> GO
```

## When `net/http` fits best

Choose it directly when routes are ordinary, dependency minimization matters, your team values explicit control, and a few shared helpers are enough. Add Chi when the API grows into many resource subrouters, route-specific middleware stacks, and independently mounted modules.

Do not choose based only on requests per second. Decide from correctness, developer workflow, ecosystem compatibility, operational needs, and a representative load test.

## What developers often miss

1. `net/http` is production-capable; adding a framework is an ergonomics decision, not a maturity requirement.
2. Go cross-compilation concerns the server binary's target OS and architecture, not the client device calling its API.
3. Mobile and browser applications still require their own UI technology.
4. Protocol choice and router choice are separate decisions; Chi cannot turn REST into typed RPC.
5. Serverless platforms may freeze, reuse, or terminate instances, so process-lifecycle assumptions need verification.
6. Streaming support can be limited by gateways, buffering proxies, and platform time limits.
7. A dedicated gateway may be better than custom code when policy, configuration, and operations dominate routing.

## Exercises

- [ ] Select technology for five rows and write one-paragraph ADRs.
- [ ] Design a browser + mobile booking backend deployment.
- [ ] Explain when gRPC is better than HTTP/JSON and when it is not.

## Interview checks

- Can `net/http` build a complete production API?
- What does it build for a mobile application?
- When would you add Chi, WebSocket, GraphQL, or gRPC tooling?
