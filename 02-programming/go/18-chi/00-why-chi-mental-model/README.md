# Lesson 00 — Why Chi and Its Mental Model

## Goal

Understand what Chi adds to `net/http`, what it does not add, and why compatibility matters.

## English explanation

Chi is primarily an HTTP router and middleware composer. Its router implements `http.Handler`; its endpoint handlers use `http.ResponseWriter` and `*http.Request`; its middleware uses the standard `func(http.Handler) http.Handler` shape. Therefore standard middleware, `httptest`, server configuration, context cancellation, and response utilities keep working.

Chi does not provide dependency injection, an ORM, database migrations, automatic domain validation, a service architecture, or production configuration. Add only the libraries and conventions your application needs.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Chi ជា router និង middleware composer។ វាប្រើ `http.Handler`, `Request`, `ResponseWriter` និង standard middleware ដដែល។ ដូច្នេះ knowledge ពី `net/http` មិនបាត់ទេ។ Chi មិនមាន DI, ORM, migration ឬ architecture ដោយស្វ័យប្រវត្តិទេ។

## Relationship

```mermaid
flowchart TD
    S["http.Server"] --> CR["chi.Router implements http.Handler"]
    CR --> MW["standard net/http middleware"]
    MW --> H["standard HTTP handler"]
    H --> APP["framework-independent application service"]
```

```go
func NewRouter(handler *AppointmentHandler) http.Handler {
	r := chi.NewRouter()
	r.Get("/appointments/{id}", handler.Get)
	return r
}
```

The function returns `http.Handler`, hiding the concrete router from the composition root and tests that do not need Chi-specific traversal.

## What Chi improves

- explicit method helper methods such as `Get`, `Post`, and `Delete`;
- named URL parameters;
- route groups and nested subrouters;
- global, group, inline, and mounted middleware composition;
- router mounting by business capability;
- route-tree walking for documentation/inspection;
- optional standard-compatible middleware.

## What developers often miss

1. Chi does not replace `http.Server`; configure its timeouts and shutdown normally.
2. Chi context stores routing data inside the standard request context; it is not a Gin/Echo-style replacement context.
3. Router convenience does not perform validation or authorization.
4. Returning `http.Handler` reduces unnecessary lock-in.
5. A small dependency can still have migration/security cost; review versions deliberately.
6. You can mix Chi routes with any standard handler or compatible middleware.

## Exercises

- [ ] Replace only `ServeMux` with Chi while keeping handlers unchanged.
- [ ] Mount `http.FileServer` and a standard health handler.
- [ ] List what still comes from `net/http` after adding Chi.

## Interview checks

- Is Chi a full-stack framework?
- Why is `http.Handler` compatibility valuable?
- What code should know that Chi exists?

