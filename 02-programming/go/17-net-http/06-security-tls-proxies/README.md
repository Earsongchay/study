# Lesson 06 — Security, TLS, and Proxies

## Goal

Define trust boundaries for client input, proxies, authentication, TLS, and browser access.

## English explanation

`net/http` gives mechanisms, not an automatically secure application. Security comes from layered controls: TLS, timeouts, limits, strict parsing, authentication, object-level authorization, safe outputs, correct proxy trust, dependency updates, and minimal data exposure.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

`net/http` ផ្តល់ mechanism ប៉ុន្តែមិនធ្វើឱ្យ app secure ដោយស្វ័យប្រវត្តិទេ។ ត្រូវប្រើ TLS, timeout, size limit, authentication, authorization, output safety និង trusted proxy configuration ជាស្រទាប់ៗ។

## Trust boundary

```mermaid
flowchart LR
    U["Untrusted client"] --> P["Trusted proxy?"]
    P --> TLS["TLS and header policy"]
    TLS --> L["Limits and parsing"]
    L --> AU["Authentication"]
    AU --> AZ["Object authorization"]
    AZ --> D["Domain operation"]
```

## Controls

- terminate TLS at a deliberately trusted layer and protect internal hops as required;
- configure server timeouts and maximum headers/bodies;
- allow known methods and content types;
- authenticate credentials without logging them;
- authorize every object/action on the server;
- use parameterized SQL and contextual output encoding;
- set cookies with `HttpOnly`, `Secure`, and an appropriate `SameSite` policy;
- add CSRF protection for cookie-authenticated unsafe browser requests;
- use explicit CORS allowlists—CORS is not authorization;
- validate redirects to prevent open redirects;
- expose profiling/admin endpoints only on protected internal interfaces.

## Proxy headers

`X-Forwarded-For`, `Forwarded`, and similar headers are client-controlled unless overwritten and supplied by trusted proxies. Determine remote identity from the connection plus a configured proxy chain. Never trust these headers from every internet request for rate limiting or access control.

## What developers often miss

1. CORS controls browser reading; it does not stop direct HTTP clients.
2. CSRF and CORS solve different problems.
3. Authentication middleware does not replace object-level authorization.
4. Recovery middleware prevents a process crash but may expose inconsistent side effects.
5. Default error pages/messages can leak implementation details.
6. Request smuggling protections depend on every proxy/server in the chain.
7. Host headers can be attacker-controlled; validate when used for links or tenant routing.
8. Rate limiting needs a trustworthy identity and behavior under distributed deployment.
9. TLS configuration and dependencies must be patched over time.
10. Healthcare request bodies and query parameters must not be logged casually.

## Exercises

- [ ] Threat-model a cookie-authenticated appointment endpoint.
- [ ] Configure exact CORS origins and CSRF protection.
- [ ] Test spoofed forwarded headers through your proxy topology.
- [ ] Separate public, health, and internal profiling listeners.

## Interview checks

- Why is CORS not authorization?
- When is `X-Forwarded-For` trustworthy?
- What controls prevent slow-client resource exhaustion?

