# Stage 10 — Performance, Rendering, Accessibility, and Security

## Goal

Deliver fast, accessible, and secure Angular applications based on measurement and threat-aware design.

## English explanation

Performance starts with user impact and measurement. Use Core Web Vitals, browser traces, Angular DevTools, bundle analysis, and real-user monitoring. Optimize the measured bottleneck and verify the result.

Rendering mode is a product decision:

- CSR renders in the browser and suits authenticated applications;
- SSR renders HTML per request and helps dynamic public content;
- prerendering creates HTML at build time for stable pages;
- hybrid routing selects a mode per route;
- hydration attaches browser behavior to server HTML;
- incremental hydration activates deferred regions when needed.

Accessibility is functional correctness. Start with semantic HTML and native interaction, then add ARIA only where semantics are missing. Test keyboard, focus, zoom, reduced motion, contrast, and screen readers.

Angular escapes interpolated text and sanitizes certain bindings, but XSS is still possible through unsafe DOM APIs, untrusted HTML, dangerous URLs, third-party scripts, or sanitizer bypasses. The frontend cannot enforce authorization.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Performance ត្រូវចាប់ផ្តើមពីការវាស់ផលប៉ះពាល់ទៅ user។ ប្រើ Core Web Vitals, performance trace, Angular DevTools, bundle analysis និង real-user monitoring។ កុំ optimize ដោយស្មាន។

CSR render នៅ browser, SSR render នៅ server រាល់ request, prerender បង្កើត HTML ពេល build ហើយ hybrid ជ្រើសតាម route។ Accessibility ជា correctness មិនមែន decoration។ Angular escape text ជាទូទៅ ប៉ុន្តែ unsafe DOM, untrusted HTML និង bypass sanitizer អាចបង្ក XSS។

## Rendering decision

```mermaid
flowchart TD
    R["Route"] --> P{"Public and discovery-critical?"}
    P -->|"No"| CSR["CSR"]
    P -->|"Yes"| F{"Content changes per request?"}
    F -->|"No"| SSG["Prerender"]
    F -->|"Yes"| SSR["SSR"]
    SSR --> H["Hydrate interactive regions"]
    SSG --> H
```

## Example: deferred expensive UI

```html
@defer (on viewport; prefetch on idle) {
  <app-analytics-chart [data]="chartData()" />
} @placeholder {
  <div class="chart-placeholder" aria-hidden="true"></div>
} @loading (minimum 300ms) {
  <p role="status">Loading chart…</p>
} @error {
  <p role="alert">The chart could not be loaded.</p>
}
```

## Code explanation

- The chart is outside the initial rendering path until it approaches the viewport.
- Idle prefetch can download code earlier without immediately rendering it.
- Placeholder dimensions should reserve space to prevent layout shift.
- Loading and error states communicate outcome accessibly.
- Deferring above-the-fold required content would harm rather than help.

## Performance layers

1. **Network:** compression, caching, CDN, fewer bytes, appropriate API shape.
2. **JavaScript:** route chunks, defer, remove duplicate dependencies, tree shaking.
3. **Rendering:** stable list identity, avoid layout thrashing, virtualize truly large lists.
4. **Images/fonts:** dimensions, responsive sources, optimized formats, restrained font variants.
5. **Backend:** server latency often dominates frontend improvements.
6. **Perceived performance:** immediate feedback, skeleton stability, progressive disclosure.

## Accessibility checklist

- one logical heading hierarchy;
- labels and descriptions for controls;
- keyboard operation and visible focus;
- focus moves deliberately after dialogs/navigation/errors;
- color is not the only signal;
- 200% zoom and text reflow;
- reduced-motion support;
- live regions used sparingly;
- error summary links to invalid fields;
- tables use correct headers/captions.

## Security checklist

- no secrets in browser bundles;
- no raw untrusted HTML or sanitizer bypass without security review;
- server-side authorization for every object/action;
- CSRF defense for cookie-authenticated writes;
- Content Security Policy and trusted script governance;
- dependency scanning and regular upgrades;
- no sensitive values in URLs, logs, analytics, or error trackers;
- clickjacking and framing policy where relevant;
- safe redirects and validated external URLs.

## What developers often miss

1. **A smaller bundle is not automatically a faster interaction.** Measure field metrics and CPU work.
2. **Memoization has invalidation and memory cost.** Do not cache blindly.
3. **SSR can leak user state** through module-level singletons or shared caches.
4. **Hydration requires deterministic HTML.** Random values, local dates, and browser-only checks can mismatch.
5. **Virtual scrolling changes accessibility and find-in-page behavior.** Test the product need.
6. **ARIA cannot repair incorrect interaction.** Native elements are usually safer.
7. **`DomSanitizer.bypassSecurityTrust*` transfers security responsibility to the developer.** It is not a fix.
8. **CSP breaks hidden inline assumptions.** Test it early rather than at release.
9. **Third-party scripts share the page's trust.** Minimize and govern them.
10. **Performance budgets without CI enforcement are wishes.** Fail builds on meaningful regression.

## Exercises

- [ ] Record a performance trace and identify the largest main-thread task.
- [ ] Compare CSR and prerender for a public page.
- [ ] Audit a complete feature using keyboard and accessibility tree.
- [ ] Create a strict CSP plan and list incompatible code.
- [ ] Add and enforce bundle/performance budgets.

## Interview checks

- How do you choose CSR, SSR, or prerendering?
- What causes hydration mismatch?
- How do you measure Angular performance?
- Why is sanitizer bypass dangerous?
- Why is a clickable `div` not an accessible button?

## Completion evidence

Produce a before/after performance report, accessibility audit, rendering ADR, and threat model for one Angular feature.

