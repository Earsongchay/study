# Lesson 02 — Middleware and Route Groups

## Goal

Apply global, capability, role, and endpoint-specific middleware at the smallest correct scope.

## English explanation

Chi middleware is ordinary `net/http` middleware. The router makes scoping convenient: global middleware wraps every route; group middleware wraps one section; inline middleware wraps one endpoint. Scope is an architectural and security decision.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Chi middleware គឺ standard `net/http` middleware។ អ្នកអាច apply ទៅ router ទាំងមូល, group មួយ ឬ endpoint មួយ។ ដាក់ middleware នៅ scope តូចបំផុតដែលត្រឹមត្រូវ។

## Scope model

```mermaid
flowchart TD
    G["Global: request ID, recovery, telemetry"] --> PUB["Public routes"]
    G --> AUTH["Authenticated group"]
    AUTH --> PAT["Patient routes"]
    AUTH --> DOC["Doctor routes"]
    DOC --> ADM["One privileged endpoint"]
```

```go
r := chi.NewRouter()
r.Use(middleware.RequestID)
r.Use(middleware.RealIP) // only after validating proxy assumptions
r.Use(middleware.Recoverer)
r.Use(observeRequests)

r.Get("/health/live", live)

r.Group(func(r chi.Router) {
	r.Use(authenticate)
	r.Route("/patient", patientRoutes)
	r.Route("/doctor", func(r chi.Router) {
		r.Use(requireRole("DOCTOR"))
		r.Mount("/appointments", doctorAppointmentRoutes())
	})
})
```

## Order reasoning

If logging is outside authentication, it observes rejected requests. If request ID is outside logging, logs can include the ID. If recovery is outside a middleware that panics, it can catch that panic. If rate limiting occurs after an expensive authentication call, it may be too late to protect the dependency.

## What developers often miss

1. Chi requires `Use` middleware to be declared before routes in that router scope.
2. Recovery should be broad enough to catch middleware panics, but cannot roll back side effects.
3. `RealIP` or forwarded-header logic must match a trusted proxy topology.
4. Timeouts work only when handlers/dependencies observe request context.
5. Compression can waste CPU or create security concerns for already compressed/sensitive responses.
6. Route-specific authorization is often clearer with `With` or a protected group.
7. Middleware should not become a hidden business-rule engine.
8. Use typed context keys and safe principal accessors rather than unchecked assertions.

## Exercises

- [ ] Draw and test the exact execution order of five middleware layers.
- [ ] Keep liveness public while protecting patient and doctor groups differently.
- [ ] Verify a panic before and after a response is committed.

## Interview checks

- How does middleware scope affect security?
- Why must `Use` appear before routes in its scope?
- Where should rate limiting occur?

