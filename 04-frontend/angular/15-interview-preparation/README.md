# Stage 15 — Angular Interview Preparation

## Goal

Explain Angular concepts with examples and trade-offs, solve realistic problems, and demonstrate senior reasoning rather than memorized definitions.

## English explanation

Strong interview answers connect a concept to behavior, failure modes, and trade-offs. Do not stop at a definition. Explain how it works, when to use it, when not to use it, and how to verify it.

For system-design questions, clarify requirements first. State assumptions, model important state and boundaries, cover unhappy paths, and describe rollout/observability. There is rarely one perfect architecture.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

ចម្លើយ interview ល្អមិនបញ្ចប់ត្រឹម definition ទេ។ ត្រូវពន្យល់ behavior, example, failure mode, trade-off, ពេលគួរប្រើ និងរបៀប verify។

សម្រាប់ system design ត្រូវសួរ requirement និង constraint មុន។ បង្ហាញ state owner, boundary, error case, security, performance, test, rollout និង observability។ Architecture មិនមានចម្លើយ perfect តែមួយទេ។

## Answer framework

```mermaid
flowchart TD
    Q["Clarify the question"] --> D["Define the concept"]
    D --> E["Give a concrete example"]
    E --> T["Explain trade-offs"]
    T --> F["Cover failures and edge cases"]
    F --> V["Describe testing/verification"]
```

## Beginner questions and answer points

### 1. What is a component?

A component owns a UI region and combines state/behavior, a template, styles, and metadata. A good answer mentions responsibility and public API, not only the decorator.

### 2. Explain binding

- interpolation renders text;
- property binding sends values to DOM/component properties;
- event binding receives user/browser events;
- two-way binding combines value and change behavior but can obscure ownership.

### 3. What is a signal?

A signal holds a synchronous reactive value. Reading registers a dependency; writing notifies affected consumers. Computed signals represent pure derived state.

### 4. What is dependency injection?

DI lets consumers declare dependencies while injectors select providers and lifetimes. Mention hierarchy, scopes, tokens, replaceability, and testing.

### 5. Why track an `@for` list?

Stable identity lets Angular associate data items with DOM nodes across insertions, deletions, and reordering. Array index is unsafe when order changes.

## Mid-level questions and answer points

### Signals versus Observables

Signals provide current synchronous state and dependency tracking. Observables model values/events over time with completion, errors, cancellation, and operators. Use them together rather than claiming one replaces the other.

### Flattening operators

```text
search        -> switchMap  (new result replaces stale work)
ordered save  -> concatMap  (queue in order)
parallel load -> mergeMap   (bounded concurrency)
submit click  -> exhaustMap (ignore repeated triggers while busy)
```

Always mention server idempotency for important writes.

### Route guard security

A guard is downloadable, modifiable client code. It improves navigation UX but cannot protect data. The API authorizes the authenticated identity for every operation/object.

### Reactive form design

Discuss typed controls, client feedback, server authority, structured error mapping, accessibility, duplicate submission, and conflict handling.

### Testing strategy

Test pure rules cheaply, component behavior through DOM, integration boundaries deliberately, and only critical journeys end to end. Tie each test to a risk.

## Senior questions

### 1. Design a multi-team Angular application

Cover:

- business capability boundaries;
- feature-first folders and public APIs;
- state ownership and URL/server separation;
- contract/DTO mapping;
- design system and accessibility;
- lint-enforced dependencies;
- testing, CI, observability, release, ownership.

### 2. When should a team use NgRx?

Use it when complex shared workflows, event traceability, structured effects, or large-team conventions justify cost. Avoid it for isolated UI state or simple CRUD with clear feature services.

### 3. Plan a major Angular migration

Inventory and baseline first; separate required changes from optional modernization; pilot a slice; automate safe transformations; deploy progressively; observe; retain rollback; remove compatibility layers.

### 4. Diagnose poor interaction responsiveness

Start from real-user INP/trace data, reproduce on representative hardware, identify main-thread tasks/change sources, reduce work, compare metrics, and add a performance budget/regression check.

### 5. Design secure browser authentication

Clarify SSR/CSR and threat model. Discuss authorization-code + PKCE, BFF/HttpOnly cookie option, CSRF defense, token refresh coordination, session expiry, logout, XSS/CSP, and server authorization.

### 6. Prevent booking/payment duplicates

Client busy state and `exhaustMap` improve UX; a unique idempotency key, transactional server rule, and stable replay response provide correctness. Handle timeout where the outcome is unknown by querying status, not blindly creating again.

### 7. Choose CSR, SSR, or prerender

Decide per route using discovery/SEO, content freshness, personalization, first-render need, infrastructure cost, caching, and hydration complexity.

### 8. Evaluate micro-frontends

Require independently operating teams and measurable deployment coupling. Cover shell scope, auth, design system, telemetry, version compatibility, runtime cost, degraded behavior, and alternative modular monolith.

## Live coding checklist

1. Restate requirements and examples.
2. Choose types before implementation.
3. Start with the simplest correct behavior.
4. Name state ownership explicitly.
5. Handle empty, error, duplicate, and invalid input.
6. Use semantic HTML.
7. Add focused tests.
8. Explain time/space/product trade-offs while coding.
9. Do not hide errors with `any` or assertions.
10. Leave code in a buildable state.

## System design prompt

Design an international appointment-booking frontend where:

- every appointment may have a different venue timezone;
- users can search doctors and share filtered URLs;
- booking must prevent double reservation;
- public doctor pages need discovery rendering;
- patient pages contain sensitive data;
- English, French, and Khmer are supported;
- several teams contribute to one product.

### Expected reasoning

```mermaid
flowchart TD
    U["Requirements"] --> B["Business boundaries"]
    B --> S["State and API contracts"]
    S --> C["Concurrency and security"]
    C --> R["Rendering and i18n"]
    R --> Q["Testing and observability"]
    Q --> D["Rollout and trade-offs"]
```

Do not jump directly to NgRx, SSR, or micro-frontends. First establish requirements and domain boundaries.

## What developers often miss

1. **Overconfident absolutes are a warning.** Most senior answers depend on constraints.
2. **Framework trivia does not demonstrate delivery skill.** Connect APIs to product outcomes.
3. **Happy-path-only solutions appear junior.** Discuss slow network, refresh, retries, conflicts, and unauthorized access.
4. **Frontend-only security answers are incomplete.** State the backend guarantee.
5. **Performance answers need measurement.** Name the metric and evidence.
6. **Architecture answers need rollout and ownership.** A final diagram is not an operating model.
7. **Saying “it depends” is not enough.** Name exactly what it depends on and decide under stated assumptions.
8. **Admitting uncertainty can be strong.** Describe how you would verify safely.

## Practice routine

- [ ] Answer five beginner questions in under two minutes each.
- [ ] Explain RxJS concurrency with four real product actions.
- [ ] Complete one component/form coding exercise in 45 minutes.
- [ ] Review a pull request and prioritize correctness over style.
- [ ] Present the booking system design in 30 minutes.
- [ ] Record answers and remove vague claims.
- [ ] Repeat weak topics from their stage folders.

## Final readiness criteria

You are ready when you can:

- build a production feature without copying a tutorial structure;
- explain state ownership and async concurrency;
- design and test unhappy paths;
- defend security and rendering decisions;
- diagnose performance with evidence;
- propose a scalable boundary without overengineering;
- plan rollout, observability, and rollback;
- teach the reasoning clearly to another developer.

## Completion evidence

Complete a recorded mock interview containing concept questions, live coding, debugging, code review, and the appointment-booking system design.
