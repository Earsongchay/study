# Lesson 07 — Testing, Observability, and Debugging

## Goal

Test the HTTP boundary realistically and produce telemetry that explains failures without leaking sensitive data.

## English explanation

Use `httptest.NewRecorder` for focused handler tests and `httptest.NewServer` when you need real networking behavior, redirects, clients, or middleware integration. Test observable contracts: status, headers, body, service command, cancellation, and side effects.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

ប្រើ `httptest.NewRecorder` សម្រាប់ handler test តូចៗ។ ប្រើ `httptest.NewServer` ពេលត្រូវការ real HTTP client/server behavior។ Test contract ដែល client មើលឃើញ និង command ដែល service ទទួល—not private implementation detail។

## Test layers

```mermaid
flowchart TD
    H["Handler + Recorder"] --> M["Router/middleware integration"]
    M --> S["httptest.Server + real client"]
    S --> E["Deployed end-to-end checks"]
```

```go
func TestGetAppointment(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/appointments/a-1", nil)
	req.SetPathValue("id", "a-1")
	rec := httptest.NewRecorder()

	handler.GetAppointment(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", rec.Code, rec.Body.String())
	}
}
```

## Observability

Record:

- request ID and trace correlation;
- normalized route pattern, method, status category, duration, and response bytes;
- request rate, error rate, duration distribution, and saturation;
- dependency timings and failure categories;
- shutdown, panic, and rejected-overload events.

Do not use raw paths containing IDs as metric labels. Record `/appointments/{id}`, not `/appointments/a-1`, to control cardinality.

## Debugging tools

- structured logs for event context;
- traces for distributed latency and causal path;
- metrics for trends and alerts;
- `pprof` for CPU, heap, goroutines, mutex, and blocking;
- race detector for executed shared-memory races;
- `httptrace` for client DNS/connect/TLS timing when needed.

## What developers often miss

1. Recorder tests do not reproduce every network/protocol behavior.
2. Exact full-body assertions make harmless JSON formatting changes brittle; decode when semantics matter.
3. Test malformed, oversized, cancelled, duplicate, unauthorized, and downstream-timeout paths.
4. Route labels must be low-cardinality.
5. Request IDs help correlation but are not globally reliable trace systems.
6. Never expose pprof publicly.
7. Access logs need captured status even when middleware short-circuits.
8. Observability should distinguish client error, business conflict, dependency failure, and server bug.

## Exercises

- [ ] Test all important error categories and headers.
- [ ] Test cancellation propagation into a fake service.
- [ ] Add route-pattern metrics without user IDs.
- [ ] Diagnose an intentionally leaked goroutine with a profile.

## Interview checks

- Recorder versus test server?
- Why are raw URL paths dangerous metric labels?
- Which tool diagnoses CPU, race, and distributed latency respectively?

