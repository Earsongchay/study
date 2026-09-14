# Stage 15 — Angular Interview Preparation

## Goal

Explain Angular concepts with examples and trade-offs, solve realistic problems, and demonstrate senior reasoning rather than memorized definitions.

## English explanation

Strong interview answers connect a concept to behavior, failure modes, and trade-offs. Do not stop at a definition. Explain how it works, when to use it, when not to use it, and how to verify it.

For system-design questions, clarify requirements first. State assumptions, model important state and boundaries, cover unhappy paths, and describe rollout/observability. There is rarely one perfect architecture.

There is a real difference between an answer that names the right vocabulary and one that can actually be produced, live, under time pressure. Saying "I'd debounce it and use switchMap with a cache" sounds complete and often satisfies a rehearsed checklist, but it says nothing about whether that pipeline can actually be typed out, wired together, and reasoned about correctly when an interviewer is watching the cursor move. The gap shows up in details a term-dropping answer skips past: what exactly gets cached and keyed by what, what happens to an in-flight request when a newer keystroke arrives, and how the code stays readable while doing all of it. A worked, narrated example forces those details into the open, which is exactly what distinguishes a memorized list from a demonstrated skill.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

ចម្លើយ interview ល្អមិនបញ្ចប់ត្រឹម definition ទេ។ ត្រូវពន្យល់ behavior, example, failure mode, trade-off, ពេលគួរប្រើ និងរបៀប verify។

សម្រាប់ system design ត្រូវសួរ requirement និង constraint មុន។ បង្ហាញ state owner, boundary, error case, security, performance, test, rollout និង observability។ Architecture មិនមានចម្លើយ perfect តែមួយទេ។

មានភាពខុសគ្នាពិតរវាងចម្លើយដែលដាក់ vocabulary ត្រឹមត្រូវ ជាមួយចម្លើយដែលអាចសរសេរជា code ជាក់ស្តែងក្រោមពេលវេលាកំណត់នៅចំពោះមុខ interviewer។ និយាយថា "ខ្ញុំនឹង debounce ហើយប្រើ switchMap ជាមួយ cache" ស្តាប់ទៅពេញលេញ ហើយច្រើនតែបំពេញតាម checklist ដែលបានទន្ទេញទុក ប៉ុន្តែវាមិនប្រាប់អ្វីទាល់តែសោះថាតើ pipeline នោះអាចត្រូវបានវាយ, ភ្ជាប់គ្នា និងគិតឱ្យត្រឹមត្រូវនៅពេលអ្នកសម្ភាសមើល cursor ផ្លាស់ទីដែរឬទេ។ គម្លាតលេចឡើងលើ detail ដែលចម្លើយប្រភេទ "ដាក់តែ term" រំលងផុត៖ តើអ្វីត្រូវ cache និង key ដោយអ្វី, តើ request ដែលកំពុង in-flight កើតឡើងអ្វីនៅពេល keystroke ថ្មីមកដល់, និងតើ code នៅតែអានបានច្បាស់ដែរឬទេ។ ឧទាហរណ៍ដែលធ្វើជាក់ស្តែង និង narrate ដោយផ្ទាល់ បង្ខំឱ្យ detail ទាំងនេះលេចមុខ ដែលនោះជាអ្វីដែលញែក list ដែលទន្ទេញ ចេញពី skill ដែលបានបង្ហាញជាក់ស្តែង។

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

## Worked answer: implementing a debounced search

Interviewer: build a search box that queries an API as the user types, without flooding the network.

Start with a single entry point for every keystroke:

```ts
private readonly query$ = new Subject<string>();
```

"I'll route every keystroke through a Subject so the rest of the pipeline stays declarative instead of scattered event handlers."

Cut the obvious redundant calls first:

```ts
this.query$.pipe(debounceTime(300));
```

"Debounce first — that alone kills most redundant calls, because a user typing continuously won't emit until they pause for 300ms."

Catch the case where the value comes back around to something already searched:

```ts
this.query$.pipe(
  debounceTime(300),
  distinctUntilChanged(),
);
```

"`distinctUntilChanged` after debounce catches someone typing a character and then deleting it, landing back on a query I've already searched — no reason to repeat that request."

Add a cache keyed by the exact query before deciding how to flatten:

```ts
private readonly cache = new Map<string, Observable<Result[]>>();

private search(term: string): Observable<Result[]> {
  const cached = this.cache.get(term);
  if (cached) {
    return cached;
  }
  const request$ = this.http.get<Result[]>(`/api/search?q=${term}`).pipe(shareReplay(1));
  this.cache.set(term, request$);
  return request$;
}
```

"Before I flatten with switchMap, I want a cache keyed by the query string itself, so re-typing something already searched this session returns the cached observable instead of hitting the network again."

Finish with the flattening operator, deliberately last:

```ts
readonly results = toSignal(
  this.query$.pipe(
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(term => term ? this.search(term) : of([])),
  ),
  { initialValue: [] as Result[] },
);
```

"`switchMap` goes last because it's about in-flight requests, not identical ones — if a new term arrives while a request for the previous term is still pending, that stale request should be cancelled, and `switchMap` does exactly that."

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

### Worked answer

- **Requirements and assumptions first:** clarify that doctor availability is authoritative on the server, that a booked slot's timezone must be stored as venue-local time plus an IANA zone identifier rather than a fixed offset, and that public doctor profile pages need to be crawlable while patient booking pages do not.
- **Business boundaries follow from that:** a doctors capability owns search, profiles, and availability; a booking capability owns reservation state and payment; a patients capability owns sensitive records — each with its own team, API, and data store, because the sensitivity and rendering needs of a public doctor page and a patient record are different enough to demand separate ownership, not just separate components.
- **State and API contracts come next:** booking state (selected slot, timezone, hold expiry) lives server-side behind an idempotent reservation endpoint; the frontend only mirrors it, and the URL carries shareable search filters such as specialty, location, and date, but never a patient identifier.
- **Concurrency and security build on those contracts:** the reservation endpoint accepts a unique idempotency key per attempt and enforces a database-level uniqueness constraint on doctor and slot, so two simultaneous bookings for the same slot resolve deterministically instead of racing; patient pages require full authentication and per-request authorization, independent of any client-side guard.
- **Rendering and i18n follow the sensitivity split already established:** public doctor search and profile pages are prerendered or server-rendered for discovery and fast first paint in English, French, and Khmer; authenticated patient and booking pages are client-rendered, since they gain nothing from SEO and would otherwise risk leaking per-user state into a shared render.
- **Testing and observability close the loop:** contract tests cover the reservation endpoint's idempotency, an end-to-end test reproduces the double-booking race, and dashboards are keyed to the booking journey — search, hold, confirm — rather than raw HTTP status, so a spike in abandoned holds is visible even when nothing is technically erroring.
- **Rollout and trade-offs conclude the answer:** ship the search and profile rendering changes first since they are reversible and low-risk, gate the new reservation concurrency rule behind a flag with metrics on conflict rate, and accept the added infrastructure cost of server rendering only where the discovery evidence justifies it.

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

## Check yourself

<details>
<summary>Q1: Why is array index unsafe as a track key for an `@for` block when the list can reorder?</summary>

Index identifies a position, not an item. When items are inserted, removed, or reordered, the same index now points at a different piece of data, so Angular would wrongly reuse or reassign DOM state to the wrong item instead of tracking identity across the change.

</details>

<details>
<summary>Q2: A search box calls an API on every keystroke. Which RxJS flattening operator fits, and what does it do to a stale in-flight request?</summary>

`switchMap`. It cancels/discards the stale in-flight request and switches to the newest one, so only the latest search result is used.

</details>

<details>
<summary>Q3: Why can't a route guard alone protect sensitive data?</summary>

A guard is downloadable, modifiable client-side code — a user can bypass or alter it. It only improves navigation UX; real protection requires the API to authorize the authenticated identity on every operation and object, independent of the client.

</details>

<details>
<summary>Q4: In the booking/payment duplicate-prevention answer, what two things does `exhaustMap` alone fail to guarantee, and what closes the gap?</summary>

`exhaustMap` (plus client busy state) only improves UX by ignoring repeated clicks while a request is in flight — it does not guarantee correctness across retries, timeouts, or multiple devices/tabs. A unique idempotency key, a transactional server-side rule, and a stable replay response close the gap, and an unknown-outcome timeout should be resolved by querying status rather than re-submitting blindly.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Complete a recorded mock interview containing concept questions, live coding, debugging, code review, and the appointment-booking system design.
