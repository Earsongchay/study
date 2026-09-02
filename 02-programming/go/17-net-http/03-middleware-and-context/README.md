# Lesson 03 — Middleware and Context

## Goal

Compose request IDs, logging, authentication, recovery, limits, and cancellation without hiding control flow.

## English explanation

Middleware is a function that accepts one handler and returns another. Each layer may inspect or modify the request, short-circuit, call the next handler, then observe the result. Order changes behavior.

```go
type Middleware func(http.Handler) http.Handler
```

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Middleware ទទួល handler ហើយ return handler ថ្មី។ វាអាចពិនិត្យ request, បញ្ឈប់ request ឬ call next handler។ លំដាប់ middleware សំខាន់ ព្រោះ outer layer មើលឃើញ behavior ផ្សេងពី inner layer។

## Onion model

```mermaid
sequenceDiagram
    participant C as Client
    participant R as Request ID
    participant L as Logging
    participant A as Authentication
    participant H as Handler
    C->>R: request
    R->>L: request + ID
    L->>A: timed request
    A->>H: authenticated request
    H-->>A: response
    A-->>L: response
    L-->>R: status/duration
    R-->>C: response
```

```go
type contextKey string

const principalKey contextKey = "principal"

func authenticate(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		principal, err := verifyBearer(r.Header.Get("Authorization"))
		if err != nil {
			writeProblem(w, http.StatusUnauthorized, "UNAUTHENTICATED")
			return
		}
		ctx := context.WithValue(r.Context(), principalKey, principal)
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}
```

Context carries cancellation, deadlines, and small request-scoped cross-cutting values. Required business inputs belong in typed function arguments. Use an unexported key type to avoid collisions.

## Suggested order

There is no universal stack, but reason explicitly about:

1. panic recovery and request ID near the outside;
2. access logging/metrics where they can observe short-circuits;
3. proxy normalization only when trusted;
4. body/rate limits before expensive work;
5. authentication before authorization-sensitive handlers;
6. route-specific authorization closest to the protected route.

## What developers often miss

1. Middleware registered first is commonly the outer layer, but verify your composition helper.
2. Recovery cannot undo a committed response or database side effect.
3. A response-status logger needs a wrapped `ResponseWriter`; optional interfaces such as `Flusher` may need preservation.
4. Context cancellation is cooperative, not an interrupt.
5. Context values should not replace explicit service parameters.
6. Authentication identifies the caller; authorization still checks the action and target object.
7. Logging raw headers/query/body can expose secrets or health data.
8. Timeout middleware cannot stop a dependency that ignores context.

## Exercises

- [ ] Implement `chain(middlewares ...Middleware)` and prove order with a test.
- [ ] Capture status and bytes without breaking streaming.
- [ ] Pass a typed principal and request ID through context.

## Interview checks

- Explain middleware execution before and after `next`.
- When should middleware short-circuit?
- What data belongs in context?

