# Senior Next.js Interview — 30 Questions and Answers

## 1. Server Components versus Client Components?

Server Components execute on the server, can access server resources, and do not add their implementation to the client bundle. Client Components are required for state, effects, browser APIs, and interactive event handlers. Keep client boundaries small; once a module is in the client graph, its imports must be client-compatible.

## 2. What does `'use client'` actually do?

It marks the file as a client-module boundary. Exported components and their dependency graph become part of the client bundle. It does not mean the component never participates in initial server rendering; it means it hydrates and runs in the browser.

## 3. Route Handlers versus Server Actions?

Route Handlers expose explicit HTTP endpoints and are suitable for public/internal APIs, webhooks, and non-React clients. Server Actions provide RPC-like mutations integrated with React forms. Both require authentication, authorization, validation, idempotency, and audit controls. For a core payment API, I keep an explicit backend contract.

## 4. How would you render a private banking dashboard?

Validate the session server-side, fetch customer-scoped data through a BFF, and stream independent sections where useful. Mark personalized responses dynamic/private and never place them in shared caches. Use Client Components only for interaction and live updates.

## 5. Why use a BFF session?

The browser keeps an opaque HttpOnly session cookie while the server handles OAuth tokens and downstream APIs. This reduces token exposure to JavaScript, centralizes refresh, and simplifies server rendering. It still requires CSRF protection, secure cookie configuration, session expiry, and server authorization.

## 6. Why avoid access tokens in `localStorage`?

Any successful XSS can read them, and they persist across tabs/restarts until removed. HttpOnly cookies prevent JavaScript access, though cookie authentication introduces CSRF considerations. Use `Secure`, appropriate `SameSite`, origin checks, and anti-CSRF tokens for state changes.

## 7. Authentication versus authorization?

Authentication establishes identity. Authorization decides whether that identity may perform an action on a specific resource. Middleware redirects can improve UX, but the Route Handler/BFF/backend must enforce resource-level authorization because middleware alone is not a security boundary.

## 8. How does Next.js caching become dangerous for banking data?

If personalized data is cached under a shared key or static route, one user could receive another user's result. Keep account/balance requests dynamic or explicitly private, include identity where a private cache exists, avoid CDN storage, and test response headers and logout behavior.

## 9. Explain static, dynamic, and streaming rendering.

Static output is generated ahead of requests and fits public stable content. Dynamic rendering happens per request when identity/current data matters. Streaming sends independent UI segments as they become ready. Streaming improves perceived performance but needs meaningful loading and error boundaries.

## 10. What is hydration mismatch?

It occurs when initial client output differs from server HTML, often due to time, random values, locale, browser APIs, or different data. Make initial rendering deterministic, pass server-resolved values, and isolate browser-only work after mount. Do not hide real problems with suppression.

## 11. How do you keep secrets server-only?

Use non-public environment variables only in server modules and mark sensitive modules with `server-only`. Never import them through a client graph or return secrets in serialized props. `NEXT_PUBLIC_` values are intentionally exposed in browser bundles.

## 12. How would you validate input?

Validate on the server at every trust boundary with a schema and domain rules. Client validation improves speed and clarity but is bypassable. Return stable field and business error codes that localized UI can map without parsing English text.

## 13. How would you prevent duplicate financial mutations?

Generate an idempotency key for one user intent, send it to the authoritative backend, and persist it atomically with the result. The same key and payload return the original result; conflicting payloads are rejected. Button disabling alone is insufficient.

## 14. How do you handle a mutation timeout?

Treat it as unknown, not failed. Keep the idempotency key/reference and query a status endpoint or wait for an event. The UI displays pending confirmation and prevents accidental creation of a different operation.

## 15. What should middleware do?

Use it for lightweight request-level concerns such as locale routing, coarse session presence, redirects, and security headers when appropriate. Avoid database-heavy authorization or large dependencies on every request. Detailed authorization belongs close to the resource operation.

## 16. How would you implement internationalization?

Use locale-aware routes/messages, server-resolve the locale, format currency/date with explicit locale and timezone, and return machine-readable backend errors. Translation keys should be stable and tests should cover Khmer/English layout expansion and fallback behavior.

## 17. How should time zones be handled?

Store instants in UTC and preserve the business timezone when it affects interpretation. Render with an explicit IANA zone, not the server's default. For branch/location schedules, calculate in the location zone; historical records retain their original instant and relevant snapshot.

## 18. How do you manage metadata and SEO?

Use generated metadata for public product/content pages with canonical URLs and localized alternates. Authenticated dashboards generally should be `noindex` and not leak customer information into titles, URLs, previews, or analytics.

## 19. How would you structure a Turborepo with several portals?

Apps own routes and business composition. Packages contain stable UI primitives, API clients/contracts, lint/TypeScript config, i18n utilities, and observability adapters. Avoid a shared “business everything” package; feature-specific rules should remain owned or become a clearly versioned domain package.

## 20. How do you avoid package boundary problems?

Define public exports, prohibit deep imports, separate server-only and client-safe entry points, and enforce dependency direction with lint rules. Shared packages must not silently depend on one application's environment or routing.

## 21. How would you reduce bundle size?

Inspect the bundle, keep client boundaries narrow, move data transformation/server libraries to Server Components, dynamically load heavy interactive widgets, import libraries selectively, and avoid re-export barrels that defeat tree shaking. Verify improvement with real route metrics.

## 22. How do you handle images safely and efficiently?

Use controlled remote domains/loaders, correct dimensions, responsive sizing, and meaningful alt text. For authenticated documents, do not expose permanent public URLs; use authorized delivery or short-lived signed access and avoid caching sensitive responses publicly.

## 23. How would you add observability?

Propagate correlation/trace IDs from browser to BFF and downstream services, record structured server logs with redaction, capture route latency/errors, and monitor Web Vitals. Financial operations need a separate immutable audit trail; application logs are not the audit ledger.

## 24. How should errors be designed?

Use segment error boundaries for unexpected rendering failures and typed API/domain errors for expected outcomes. Provide retry only when safe, retain references for uncertain operations, and avoid exposing stack traces or internal service details.

## 25. How do you secure file uploads?

Enforce size/type limits server-side, inspect actual content rather than trusting extensions, generate safe names, scan when required, store outside executable paths, and authorize download separately. Signed upload URLs should be narrow and short-lived.

## 26. How would you test a Next.js application?

Unit-test domain rules, component-test interactive client UI, integration-test Route Handlers/BFF behavior, and E2E-test critical journeys with real navigation and cookies. Verify caching isolation, headers, unauthorized access, duplicate submissions, and timeout recovery.

## 27. How do you deploy safely?

Use immutable builds, automated checks, backward-compatible database/API changes, staged rollout or canaries, health/telemetry gates, and fast rollback. Separate deployment from feature release using flags, but secure server behavior must not depend only on client flags.

## 28. What happens when an API contract changes?

Prefer additive, backward-compatible evolution. Generate or validate typed clients from the contract, use consumer/provider contract tests, and deploy producers before consumers when adding fields. Removal requires usage evidence and a deprecation window.

## 29. What is your approach to CSP and security headers?

Start with a strict Content Security Policy using nonces/hashes where supported, plus HSTS, frame restrictions, content-type protection, and an appropriate referrer policy. Roll CSP out in report-only mode, inspect violations, then enforce. Headers complement output escaping and dependency hygiene.

## 30. What would you inspect in a Next.js architecture review?

Server/client boundaries, cache isolation, session/token exposure, authorization placement, mutation idempotency, bundle size, failure recovery, accessibility, observability, and deployment safety. I also check that framework convenience has not hidden a critical financial contract.

