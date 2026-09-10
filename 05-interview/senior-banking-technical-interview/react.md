# Senior React Interview — 30 Questions and Answers

## 1. What causes a React component to render?

A component renders when its state updates, its parent renders, a consumed context changes, or an external-store subscription reports a change. Rendering calculates the next UI; committing applies changes to the host environment. A render is not proof that the DOM changed.

## 2. How would you diagnose unnecessary rerenders?

Use React DevTools Profiler, inspect which props/context changed, and confirm the cost before optimizing. Common causes are state placed too high, broad contexts, unstable objects/functions, and expensive work during render. Move state closer to its owner before reaching for memoization.

## 3. When should you use `React.memo`?

Use it when a component renders frequently with unchanged props and rendering is measurably expensive. It is ineffective if props are always new references, and comparison itself has a cost. Correct component boundaries usually matter more than adding `memo` everywhere.

## 4. `useMemo` and `useCallback`: what are they for?

`useMemo` caches a calculated value and `useCallback` caches a function identity between renders. They are performance tools, not semantic guarantees. Use them when identity affects a memoized child/dependency or calculation is expensive and profiling supports it.

## 5. What is a stale closure?

A callback captures values from the render that created it. A timer or async callback can therefore see old state. Use correct dependencies, functional state updates, reducer events, or a ref when the requirement is explicitly “read the latest value without rerendering.”

## 6. How do you choose where state belongs?

Keep temporary UI state local, server state in a query/cache layer, shareable navigation state in the URL, form state in the form boundary, and truly cross-application client state in a small global store. Avoid copying server data into multiple client stores.

## 7. Context versus Redux Toolkit versus Zustand versus TanStack Query?

Context distributes relatively stable dependencies or small shared state. Redux Toolkit is strong for complex event-driven client state and tooling. Zustand provides lightweight external state. TanStack Query manages server-state fetching, caching, invalidation, retries, and status. They solve different problems and can coexist.

## 8. Controlled versus uncontrolled form inputs?

Controlled inputs make React state authoritative and simplify dynamic behavior, but rerender on updates. Uncontrolled inputs keep values in the DOM and can scale well through libraries such as React Hook Form. For large forms I prefer a form library with schema validation and controlled components only where interaction requires them.

## 9. How would you model a transfer form?

Keep draft fields and validation in the form, fetch recipient/account data as server state, derive fees rather than storing duplicates, and represent submission as an explicit state machine. The submitted request receives an idempotency key that remains stable across retries of the same intent.

## 10. Would you optimistically update a completed transfer?

Usually no. A financial transfer can be rejected, delayed, reviewed, or reversed. I may immediately display a local `SUBMITTING`/`PENDING` record, but I label it accurately and reconcile it with the server instead of pretending funds have definitively moved.

## 11. How do keys affect reconciliation?

Keys tell React which sibling represents the same logical item across renders. Use stable transaction IDs. Array indexes break identity when items move or are inserted, causing local state and focus to attach to the wrong row.

## 12. How do you cancel stale search requests?

Use an `AbortController` in the effect cleanup or let a query library manage cancellation. Also guard against libraries that do not honor aborts by associating results with the current request. Debounce input when appropriate and cache by normalized search key.

## 13. What should go in `useEffect`?

Effects synchronize React with external systems: network subscriptions, DOM APIs, timers, analytics, or non-React widgets. Derived values and event-driven business actions usually do not need an effect. If an effect only sets state based on other state, derive it during render instead.

## 14. Why can effect dependencies create loops?

An effect may update state that changes a dependency, or depend on a new object/function created each render. Fix the state model and move object creation inside the effect or stabilize it when needed. Do not silence the dependency lint rule without proving the lifecycle.

## 15. How do error boundaries work?

They catch render/lifecycle errors in descendants and show fallback UI. They do not automatically catch event-handler errors, arbitrary async callbacks, server errors, or errors inside the boundary itself. Use route-level and widget-level boundaries based on the desired recovery scope.

## 16. How would you design reusable components?

Prefer composition, semantic variants, slots/children, and separate behavior hooks. Keep domain rules outside visual primitives. Controlled APIs are useful when parents need ownership; compound components help coordinate related parts without a large boolean-prop surface.

## 17. What is prop drilling, and is it always bad?

Passing props through a few explicit layers is often clear. It becomes problematic when unrelated intermediaries carry frequently changing values. Composition, colocating state, or a narrowly scoped context can solve it; making everything global hides dependencies.

## 18. What are React transitions?

Transitions mark updates as non-urgent so urgent input remains responsive. They improve scheduling but do not make computation or network requests faster. A transaction confirmation is urgent correctness state; filtering a large history list can be transitional.

## 19. How would you render a very large list?

Use server pagination and virtualize visible rows. Keep keys stable, row props minimal, and row rendering inexpensive. Preserve keyboard and screen-reader usability because virtualization can disrupt semantic tables and focus.

## 20. How do you prevent sensitive data leakage?

Do not place tokens in local storage when secure HttpOnly sessions are available. Redact analytics and error payloads, never log PINs/OTPs/account secrets, minimize data in global state, clear customer state on logout, and treat client-side masking as presentation rather than security.

## 21. How would you prevent duplicate submission?

Disable and clearly mark the in-flight UI action, but also send a stable idempotency key. The server atomically records the key and result for that authenticated operation. Retrying the same intent returns the original response rather than executing again.

## 22. How should a UI represent a timeout after payment confirmation?

Show that the outcome is being confirmed, retain the reference, and poll or subscribe to status. Do not label it failed or create a new payment automatically. Provide a safe recovery path and a support reference if resolution takes too long.

## 23. How would you implement permissions in React?

A permission hook/component can control visibility and disabled states, but the backend must enforce every operation. Prefer capability checks such as `canApproveTransfer` over role-name checks scattered through components. Test unauthorized deep links and API calls.

## 24. CSR, SSR, and React Server Components: what differs?

CSR renders application UI in the browser. SSR produces initial HTML per request. Server Components execute on the server and send a serialized component result with reduced client JavaScript; interactive boundaries remain client components. The choice affects data access, caching, bundle size, and hydration.

## 25. How would you handle real-time updates?

Fetch a baseline, subscribe to authenticated scoped events, merge by ID/version, and invalidate/refetch after reconnection. Deduplicate messages because delivery may repeat. Never treat the client event stream as the financial source of truth.

## 26. How do you make React UI accessible?

Start with semantic HTML and native controls, preserve keyboard order, label inputs, manage focus after dialogs/errors, and use live regions carefully. Test loading, validation, and dynamic updates using keyboard and a screen reader.

## 27. How would you test a React feature?

Test user-observable behavior with Testing Library, mock the network at the boundary with MSW, unit-test pure rules, and use Playwright for critical journeys. Avoid tests coupled to component internals. Cover retries, duplicate clicks, authorization, timeouts, and accessibility.

## 28. How do you test custom hooks?

Prefer testing them through a small representative component when their purpose is UI behavior. Direct hook tests are useful for reusable state machines. Control network/time dependencies, wrap updates properly, and assert behavior rather than implementation calls.

## 29. How would you refactor a 2,000-line component?

First add characterization tests and identify independent responsibilities. Extract pure rules, API orchestration, state transitions, and cohesive UI sections gradually. Measure after each step. Do not create dozens of tiny components or change behavior and architecture simultaneously.

## 30. What do you look for in a senior React review?

Correct state ownership, predictable effects, stable identity, accessibility, API/error semantics, test value, and operational safety. For financial flows I inspect idempotency, pending outcomes, sensitive data, session boundaries, and whether UI terminology could mislead the customer.

