# Lesson 01 — Routing and URL Parameters

## Goal

Create clear route trees with resources, parameters, nesting, mounting, and correct HTTP methods.

## English explanation

Chi routes begin with `/`. Named parameters such as `{appointmentID}` match one path segment and can be read with `chi.URLParam`. Wildcards match remaining path text. Use literal resource nouns and HTTP methods to communicate intent.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Chi route ចាប់ផ្តើមដោយ `/`។ `{appointmentID}` ជា named parameter សម្រាប់ path segment មួយ។ ប្រើ `chi.URLParam` ដើម្បីយក value។ រៀប route តាម resource និង HTTP method ឱ្យច្បាស់។

## Route tree

```mermaid
flowchart TD
    API["/api/v1"] --> A["/appointments"]
    A --> LIST["GET /"]
    A --> CREATE["POST /"]
    A --> ONE["/{appointmentID}"]
    ONE --> GET["GET /"]
    ONE --> CANCEL["POST /cancellation"]
```

```go
r.Route("/api/v1", func(r chi.Router) {
	r.Route("/appointments", func(r chi.Router) {
		r.Get("/", h.List)
		r.Post("/", h.Create)
		r.Route("/{appointmentID}", func(r chi.Router) {
			r.Get("/", h.Get)
			r.Post("/cancellation", h.Cancel)
		})
	})
})

func (h *AppointmentHandler) Get(w http.ResponseWriter, r *http.Request) {
	id := chi.URLParam(r, "appointmentID")
	// validate syntax, call application service, map result
}
```

## `Route`, `Group`, and `Mount`

- `Route(path, fn)` creates an inline subrouter under a path;
- `Group(fn)` creates an inline router with a fresh middleware stack but no new path prefix;
- `Mount(path, handler)` attaches a complete `http.Handler` or subrouter;
- `With(middleware...).Get(...)` applies middleware to one endpoint chain;
- `Use(...)` applies middleware to later routes in that router scope.

## Route design rules

- use nouns for resources and HTTP methods for actions when semantics fit;
- use stable public IDs, not database internals that should remain private;
- validate parameter syntax at the transport edge;
- authorize the actual loaded object, not merely the route name;
- choose one trailing-slash policy and test redirects/client behavior;
- separate API versioning policy from random directory structure.

## What developers often miss

1. URL parameter presence does not prove format, existence, or access rights.
2. A route tree can become deeply clever; prefer resource clarity over compression.
3. Route registration and middleware order are related in Chi; register `Use` before routes in that scope.
4. `Mount` expects ownership of a subtree; duplicate patterns can panic.
5. Trailing slashes are handled explicitly and can affect clients/caches.
6. Use normalized route patterns—not actual IDs—for metrics.
7. A custom action endpoint may be clearer than pretending every domain command is CRUD.

## Exercises

- [ ] Model patient, doctor, availability, and appointment routes.
- [ ] Compare nested `Route` with separately mounted feature routers.
- [ ] Test not-found, method-not-allowed, invalid ID, and trailing slash behavior.

## Interview checks

- Difference between `Route`, `Group`, `Mount`, `Use`, and `With`?
- Where should URL parameter validation occur?
- How should route patterns appear in metrics?

