# Senior Angular Interview — 30 Questions and Answers

These answers are intentionally structured as interview answers: decision, reasoning, trade-off, and production risk. The scenarios use banking and other high-trust systems.

## 1. How would you structure a large Angular banking application?

Organize primarily by business capability: `accounts`, `transfers`, `payments`, `customers`, and `authentication`. Each feature owns its routes, components, state, API adapter, and tests. Keep application-wide infrastructure such as authentication, logging, HTTP configuration, and error reporting in `core`; only genuinely reusable UI and utilities belong in `shared`. Lazy-load feature routes and use route-level providers when state should live only for that feature.

**What developers miss:** A large `shared` folder eventually becomes a second application with unclear ownership. Sharing should be earned by proven reuse.

## 2. Standalone components or NgModules?

For new Angular applications, I use standalone components, directives, pipes, and route configuration. They reduce module ceremony, make dependencies explicit, and work well with lazy loading. Existing NgModule applications do not need an immediate rewrite; migration can be incremental around feature boundaries.

## 3. How do Angular Signals work?

A `signal` stores reactive state, `computed` derives memoized state, and `effect` performs a side effect when dependencies change. Reads inside a reactive context register dependencies. I use signals for synchronous UI state and RxJS for asynchronous streams, cancellation, and event composition.

**Risk:** Using `effect` to propagate state between signals can create loops and hidden data flow. Prefer `computed` for derivation.

## 4. Signals versus RxJS: which should you choose?

Signals are strong for component and feature state that has a current value. RxJS is stronger for time-based or asynchronous workflows such as HTTP cancellation, WebSockets, debouncing, retries, and combining events. I normally keep API orchestration in RxJS and expose the resulting state to templates as signals when that improves readability.

## 5. What causes Angular change detection?

Angular checks views when framework-managed events, async activity, input changes, or reactive state notify it. With `OnPush`, a component is checked when an input reference changes, an event occurs in its view, an observed stream emits, a signal read by the template changes, or it is explicitly marked. Mutating an input object in place may therefore leave an `OnPush` view stale.

## 6. `markForCheck()` versus `detectChanges()`?

`markForCheck()` schedules an `OnPush` view to participate in the normal next change-detection pass. `detectChanges()` immediately checks that view and its children. I prefer `markForCheck()` for normal integration with Angular; direct detection is reserved for controlled cases because it can cause timing problems and extra work.

## 7. How would you optimize a table containing 10,000 transactions?

First measure with Angular DevTools and browser profiling. Then use server-side cursor pagination, virtual scrolling, stable `trackBy`/`track` keys, `OnPush`, immutable row inputs, and avoid expensive template functions. Cache only safe reference data. A customer normally should not receive all 10,000 records in the browser.

## 8. How would you manage feature state?

Start with component signals for local state and a route-provided service for state shared inside one feature. Use a global store only for truly application-wide coordinated state. Server data should normally be managed as server data, with explicit loading, error, freshness, and invalidation semantics—not copied everywhere into a global store.

## 9. Why are nested subscriptions problematic?

They obscure cancellation, error handling, and completion, and commonly leak subscriptions. Use `switchMap` when a newer request replaces an older one, `concatMap` when order matters, `exhaustMap` when new triggers must be ignored while one runs, and `mergeMap` for bounded parallel work.

## 10. Which RxJS operator would you use for a transfer button?

`exhaustMap` can ignore extra clicks while submission is active, but frontend protection is only UX. The backend must accept an idempotency key and return the original outcome for retries. Otherwise refreshes, network retries, or multiple devices can still duplicate a transfer.

## 11. How do you prevent stale search results?

Debounce the input, normalize it, apply `distinctUntilChanged`, and use `switchMap` so a new term unsubscribes from the old request. The UI must represent empty, loading, success, and error states. For accessibility, announce result changes appropriately without creating noisy screen-reader output.

## 12. How would you implement token refresh for concurrent requests?

Centralize refresh in an interceptor/session service. When the first 401 starts a refresh, expose one shared in-flight observable; subsequent requests wait for it rather than starting more refreshes. Retry each request once after success. On refresh failure, clear session state and redirect once.

**Security:** Avoid persisting tokens in browser storage when an HttpOnly BFF session is available.

## 13. What should an HTTP interceptor handle?

Cross-cutting transport concerns: credentials, correlation IDs, safe headers, standardized error mapping, and possibly controlled retry for idempotent reads. It should not contain business rules or blindly retry mutations. Authorization must still be enforced by the server.

## 14. How would you design authorization?

Route guards improve navigation UX, structural directives can hide unavailable actions, and a permission service can centralize UI decisions. None is a security boundary. Every backend operation must validate the authenticated principal, permission, resource ownership, and relevant business rules.

## 15. How would you build a complex multi-step form?

Use typed reactive forms, one form group per meaningful step, shared domain validators, and an explicit state model. Persist drafts only when required and protect sensitive fields. Validate again on the server. Map server field errors back to controls and preserve safe user input when submission fails.

## 16. How do cross-field validators work?

Attach the validator to the nearest common `FormGroup`, read the related controls, and return a stable error object such as `{ dateRange: true }`. Presentation logic decides where to show the error. Avoid mutating child errors inside the validator because it can overwrite other validation errors.

## 17. How do you create a reusable component without too many boolean inputs?

Model meaningful variants with a small union type, use content projection for variable content, and separate independent behaviors into directives or composed components. A component with flags such as `compact`, `editable`, `bankMode`, and `showEverything` probably contains several responsibilities.

## 18. Content projection versus templates?

Use `<ng-content>` when the parent supplies static content. Use `TemplateRef` when the component must render content repeatedly or with contextual values, such as transaction row templates. Use dynamic component creation when the actual component type is chosen at runtime.

## 19. How does Angular dependency injection hierarchy work?

Providers can live at environment, route, component, or directive level. Resolution starts near the requesting element and moves upward. Root providers create app-wide instances; route providers give lazy features isolated lifetimes; component providers create instances per component subtree.

## 20. When can `providedIn: 'root'` be harmful?

It can accidentally make mutable feature state global and long-lived. That creates data leakage between screens, difficult tests, and stale state. Root is appropriate for stateless utilities and intentional singletons such as session coordination—not every service.

## 21. How would you handle global errors?

Separate transport, domain, validation, and unexpected errors. Map known errors close to the feature, use a global handler for unexpected failures and telemetry, show correlation IDs when support needs them, and redact PII. A generic toast is insufficient for uncertain financial outcomes.

## 22. What is special about a payment timeout?

A timeout means the client does not know the result; it does not prove failure. Show `PENDING` or `UNKNOWN`, keep the transaction reference, and query the authoritative status. Never invite the user to submit a second payment without resolving the first idempotency key.

## 23. How would you implement real-time transaction updates?

Load an initial snapshot, subscribe using a customer-scoped authenticated channel, merge events by stable transaction ID and version, and reconnect with backoff. After reconnect, refetch changes from a cursor because WebSocket delivery alone is not a durable ledger.

## 24. How do you avoid memory leaks?

Prefer `AsyncPipe`, signal interop, and `takeUntilDestroyed()` for imperative subscriptions. Clean up DOM listeners, timers, and third-party instances. Also consider logical leaks: root services retaining customer data are harmful even if browser memory remains acceptable.

## 25. What is Angular SSR useful for?

SSR helps public, indexable, fast-first-content pages. Private dashboards usually gain little SEO value and require strict cache and user-isolation controls. Hydration attaches Angular behavior to server-rendered HTML; browser-only APIs must be guarded.

## 26. How would you improve accessibility?

Use semantic elements, labels, predictable focus, keyboard access, sufficient contrast, visible focus states, and appropriate live regions. After a failed transfer, focus the error summary and link errors to fields. Test with keyboard navigation and a screen reader, not only automated rules.

## 27. How would you test an Angular feature?

Unit-test pure rules and validators, component-test behavior with realistic dependencies, integration-test API adapters, and E2E-test a few critical journeys. Include pending, rejected, timeout, double-click, permission, and recovery scenarios. Mock at the network boundary rather than mocking every internal class.

## 28. How do you test RxJS code?

For simple streams, assert emitted results with controlled subjects. Use the TestScheduler and marble tests when virtual time or concurrency behavior matters. Tests should verify cancellation and error recovery, not merely the happy emission.

## 29. How would you migrate a legacy Angular application?

Establish tests and monitoring, identify feature seams, upgrade supported versions incrementally, move routes/components to standalone boundaries, and replace risky shared state gradually. Use strangler-style migration and measurable checkpoints; a full rewrite risks losing hidden business rules.

## 30. What would you examine during an Angular code review?

I check correctness, authorization assumptions, state ownership, subscription lifetime, template cost, accessibility, error states, tests, and operational visibility. In banking code I specifically check duplicate actions, sensitive-data exposure, uncertain outcomes, audit requirements, and whether the backend remains authoritative.

