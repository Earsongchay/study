# Stage 11 — HTTP APIs and Middleware

## Goal

Build a production-shaped API using `net/http`, explicit contracts, middleware, timeouts, and safe failure mapping.

## English explanation

Learn `net/http` before choosing a framework. A handler is simply behavior that receives a request and writes a response. Middleware wraps handlers for cross-cutting behavior. Business rules belong in services, not transport code.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

ត្រូវយល់ `net/http` មុន framework។ Handler ទទួល request ហើយសរសេរ response។ Middleware wrap handler សម្រាប់ logging, auth, recovery ជាដើម។ Business rule គួរនៅ service មិនមែន handler។

## Request path

```mermaid
flowchart LR
    C["Client"] --> T["Server timeouts/TLS"]
    T --> M["Request ID, auth, limits"]
    M --> H["Handler decode/validate"]
    H --> S["Service/domain"]
    S --> R["Repository"]
    S --> H
    H --> C
```

```go
type Handler struct { bookings *BookingService }

func (h *Handler) Create(w http.ResponseWriter, r *http.Request) {
	var input CreateBookingRequest
	if err := decodeJSON(w, r, &input); err != nil {
		writeProblem(w, http.StatusBadRequest, "invalid_request")
		return
	}
	result, err := h.bookings.Create(r.Context(), input.toCommand())
	if err != nil {
		mapServiceError(w, err)
		return
	}
	writeJSON(w, http.StatusCreated, result)
}
```

Configure server limits:

```go
server := &http.Server{
	Addr:              ":8080",
	Handler:           routes,
	ReadHeaderTimeout: 5 * time.Second,
	ReadTimeout:       10 * time.Second,
	WriteTimeout:      15 * time.Second,
	IdleTimeout:       60 * time.Second,
}
```

## What developers often miss

1. Once headers/body are written, the status cannot be reliably changed.
2. Never send internal error strings, SQL details, or stack traces to clients.
3. Authentication proves identity; authorization checks action and object every time.
4. Middleware order changes security, logs, metrics, and recovery behavior.
5. Client retries require idempotency design, not hope.
6. Default `http.Client` without a timeout can wait indefinitely; reuse clients/transports.
7. Validate `Content-Type`, body size, unknown fields, and trailing JSON.
8. Proxy headers are trustworthy only from configured trusted proxies.
9. Health liveness and readiness answer different questions.
10. Frameworks reduce syntax but do not solve boundary design or concurrency.

## Exercises

- [ ] Build CRUD endpoints with only `net/http` and an in-memory store.
- [ ] Add request ID, structured logging, auth, recovery, and size-limit middleware.
- [ ] Add idempotent booking creation and a conflict response.

## Interview checks

- What server/client timeouts do you configure and why?
- How do you prevent duplicate POST effects?
- Where should validation and authorization live?

