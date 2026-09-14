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

An accessibility or security checklist describes a property the RUNNING application must have, not a property a static analyzer can fully confirm from source code alone. A linter can flag a missing `alt` attribute, but it cannot tell you whether a keyboard-only user can actually reach and operate every interactive element in the order a sighted mouse user would expect, or whether focus visibly and correctly returns somewhere sensible after a dialog closes. Likewise, a Content Security Policy can be reviewed on paper, but whether it actually blocks the intended class of injected script — without also silently breaking a legitimate inline handler or a third-party widget the product depends on — is only known once it runs behind the real CDN and edge configuration serving production traffic. At least one example from each checklist needs to be exercised by hand, not just linted.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Performance ត្រូវចាប់ផ្តើមពីការវាស់ផលប៉ះពាល់ទៅ user។ ប្រើ Core Web Vitals, performance trace, Angular DevTools, bundle analysis និង real-user monitoring។ កុំ optimize ដោយស្មាន។

CSR render នៅ browser, SSR render នៅ server រាល់ request, prerender បង្កើត HTML ពេល build ហើយ hybrid ជ្រើសតាម route។ Accessibility ជា correctness មិនមែន decoration។ Angular escape text ជាទូទៅ ប៉ុន្តែ unsafe DOM, untrusted HTML និង bypass sanitizer អាចបង្ក XSS។

Checklist សម្រាប់ accessibility ឬ security ពិពណ៌នាពី property របស់ app ពេល RUNNING ពិត មិនមែន property ដែល static analyzer អាច confirm ពេញលេញពី source code ទេ។ Linter អាចប្រាប់ថា `alt` attribute ខ្វះ ប៉ុន្តែវាមិនអាចប្រាប់ថា user ប្រើ keyboard-only ពិតជាអាចទៅដល់ និងប្រើ interactive element គ្រប់ទីកន្លែងតាមលំដាប់ត្រឹមត្រូវឬអត់ ឬថា focus ត្រឡប់ទៅកន្លែងសមរម្យបន្ទាប់ពី dialog បិទឬអត់។ ស្រដៀងគ្នា CSP អាច review នៅលើក្រដាស ប៉ុន្តែថាតើវាបិទ script ដែលមិនត្រូវការចង់បញ្ចូលពិតប្រាកដ ដោយមិនខូច inline handler ស្របច្បាប់ ឬ third-party widget ដែល product ត្រូវការ ដឹងបានតែពេលវា run នៅពីក្រោយ CDN និង edge configuration ពិតដែល serve production traffic។ យ៉ាងហោចណាស់ example មួយពី checklist នីមួយៗត្រូវ exercise ដោយដៃ មិនមែន lint ប៉ុណ្ណោះទេ។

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
- When a visitor scrolls and the `chart-placeholder` div crosses the viewport threshold, Angular triggers the `on viewport` condition, requests the `AnalyticsChart` chunk (already downloaded earlier if `prefetch on idle` had spare idle time), shows the `@loading` block if that takes longer than the 300ms minimum, then swaps in the rendered `<app-analytics-chart>` once data and template are both ready.
- A newcomer would read `window.innerWidth` (or call `localStorage`) directly inside code that runs during server-side rendering, which throws because that global does not exist on the server; guarding the read behind a platform check or deferring it to a browser-only lifecycle hook keeps the SSR pass from ever executing browser-only code and avoids a hydration mismatch.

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

## Example: keyboard-accessible focus trap

```ts
@Component({
  selector: 'app-modal',
  template: `
    <div class="backdrop" (keydown.escape)="close.emit()">
      <div role="dialog" aria-modal="true" #panel (keydown.tab)="onTab($event)">
        <ng-content />
      </div>
    </div>
  `,
})
export class Modal {
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private readonly triggerElement = document.activeElement as HTMLElement | null;
  readonly close = output<void>();

  constructor() {
    afterRenderEffect(() => this.focusFirst());
  }

  onTab(event: KeyboardEvent): void {
    const focusable = this.panel().nativeElement
      .querySelectorAll<HTMLElement>('a, button, input, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private focusFirst(): void {
    this.panel().nativeElement.querySelector<HTMLElement>('a, button, input')?.focus();
  }

  ngOnDestroy(): void {
    this.triggerElement?.focus();
  }
}
```

- `onTab` cycles focus at the panel's edges instead of letting Tab escape into the page behind the modal.
- `(keydown.escape)` closes the modal from the keyboard alone, with no mouse required.
- `ngOnDestroy` returns focus to whatever element opened the modal, so a keyboard user's place in the page is preserved.
- This behavior cannot be fully verified by static analysis or a snapshot test: confirming the Tab cycle, the Escape path, and the focus return all work correctly requires either manual keyboard testing or a specialized accessibility-testing tool driving real focus events.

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

## Check yourself

<details>
<summary>Q1: Why does the `@defer` placeholder need to reserve the chart's dimensions instead of just showing nothing?</summary>

To prevent layout shift (CLS): if the placeholder has no size, the page jumps when the real chart mounts and replaces it.

</details>

<details>
<summary>Q2: Name at least three of the six performance layers covered in this stage, in the order given.</summary>

Network, JavaScript, Rendering, Images/fonts, Backend, Perceived performance.

</details>

<details>
<summary>Q3: Why does virtual scrolling need a specific product justification rather than being applied by default to any long list?</summary>

It changes accessibility behavior and breaks browser find-in-page functionality, so it must be tested against the actual product need before adopting it.

</details>

<details>
<summary>Q4: Why are third-party scripts a security concern even when your own code is safe?</summary>

They run with the same trust and DOM access as the page's own code, so they can read or modify anything the app can — they must be minimized and governed, not just trusted by default.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Produce a before/after performance report, accessibility audit, rendering ADR, and threat model for one Angular feature.

