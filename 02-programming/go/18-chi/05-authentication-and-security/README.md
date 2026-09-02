# Lesson 05 — Authentication and Security

## Goal

Apply authentication to route groups and preserve object-level authorization in application operations.

## English explanation

Authentication middleware verifies a session/token and attaches a small principal to the standard request context. Route groups can require broad roles, but the service must still enforce whether the principal may act on the requested object.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Authentication middleware verify session/token ហើយដាក់ principal ក្នុង request context។ Route group អាច require role ប៉ុន្តែ service ត្រូវពិនិត្យ object-level authorization ដូចជា doctor នេះអាចមើល appointment នេះឬអត់។

## Security flow

```mermaid
flowchart TD
    R["Request"] --> AU["Authenticate"]
    AU --> ROLE["Optional route role gate"]
    ROLE --> H["Handler maps command"]
    H --> OBJ["Service authorizes object/action"]
    OBJ --> TX["Transactional operation"]
```

```go
r.Route("/doctor", func(r chi.Router) {
	r.Use(authenticate(sessionVerifier))
	r.Use(requireRole(RoleDoctor))
	r.Mount("/appointments", doctorAppointments)
})
```

Pass identity explicitly into the command or retrieve a typed principal and immediately convert it. Avoid letting deep domain code reach into request context unpredictably.

## Security responsibilities

- `http.Server`: timeouts, header limits, TLS/lifecycle;
- edge/proxy: trusted forwarding, TLS termination, coarse limits;
- global middleware: request correlation, panic boundary, safe telemetry;
- authentication middleware: credential verification and principal;
- route group: coarse role/capability requirement;
- application service: object/action authorization;
- database: tenant filters/constraints and consistency;
- response helpers: safe public errors and headers.

## What developers often miss

1. Hiding a route does not protect it; every request must be authorized.
2. Role checks alone do not prevent one doctor accessing another doctor's patient.
3. JWT parsing is not verification; validate signature, issuer, audience, expiry, and algorithm policy.
4. Cookie authentication needs CSRF protection for unsafe methods.
5. CORS does not secure an API from non-browser clients.
6. Chi's convenient middleware ecosystem still requires dependency/security review.
7. Do not log tokens, session cookies, raw patient inputs, or authorization headers.
8. Trusted proxy middleware must match real infrastructure.

## Exercises

- [ ] Protect patient and doctor subrouters with different policies.
- [ ] Test cross-doctor object access denial.
- [ ] Threat-model bearer-token and cookie-session variants.
- [ ] Verify that rejected requests are logged without credentials.

## Interview checks

- Route authorization versus object authorization?
- What must JWT verification check?
- Why does cookie authentication introduce CSRF concerns?

