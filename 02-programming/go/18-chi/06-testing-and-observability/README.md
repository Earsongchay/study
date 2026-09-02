# Lesson 06 — Testing and Observability

## Goal

Test route trees and middleware with standard tools, and report normalized Chi route patterns.

## English explanation

Because Chi implements `http.Handler`, use `httptest` exactly as with `net/http`. Test feature routers as units, the root router as integration, and a real test server for network/client behavior.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Chi implement `http.Handler` ដូច្នេះប្រើ `httptest` ដដែល។ Test feature router មួយៗ, root router integration និង `httptest.Server` សម្រាប់ real client behavior។

## Test scope

```mermaid
flowchart TD
    F["Feature router + fake service"] --> R["Root routes + middleware"]
    R --> TS["httptest.Server"]
    TS --> E["Deployment smoke/E2E"]
```

```go
func TestAppointmentRoutes_Get(t *testing.T) {
	router := AppointmentRoutes(newHandler(fakeService{...}))
	req := httptest.NewRequest(http.MethodGet, "/a-1", nil)
	rec := httptest.NewRecorder()

	router.ServeHTTP(rec, req)

	if rec.Code != http.StatusOK { t.Fatalf("status=%d", rec.Code) }
}
```

Chi can walk its route tree, which is useful for route documentation and policy checks. It also exposes the matched route pattern through its routing context. Read the final pattern after calling `next`, because nested routing builds the pattern during dispatch.

```go
func metrics(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		start := time.Now()
		next.ServeHTTP(w, r)
		pattern := chi.RouteContext(r.Context()).RoutePattern()
		observe(pattern, r.Method, time.Since(start))
	})
}
```

## What developers often miss

1. Metrics should use the matched pattern, not raw URLs with IDs.
2. The complete route pattern may not be available until downstream routing completes.
3. Test middleware order and short-circuit behavior, not only endpoints.
4. A fake service should record semantic commands, not imitate every private call.
5. Route walking can enforce that sensitive endpoints have expected metadata/policy, but runtime authorization still matters.
6. `httptest.ResponseRecorder` does not model every optional writer capability.
7. Include 404 and 405 behavior in contract tests.

## Exercises

- [ ] Walk all routes and produce a Markdown route list.
- [ ] Assert low-cardinality route labels.
- [ ] Test global, group, and endpoint middleware order.
- [ ] Run the same service tests without Chi.

## Interview checks

- Why is testing Chi similar to `net/http`?
- When should you read `RoutePattern()`?
- What should a handler fake record?

