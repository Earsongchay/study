# Stage 12 — Internationalization, PWA, and SSR

## Goal

Build Angular applications that work across languages, unreliable networks, and server/browser rendering environments.

## English explanation

Internationalization (i18n) prepares software for locales; localization (l10n) supplies locale-specific content. It includes messages, plural rules, dates, numbers, currency, text expansion, direction, fonts, sorting, search, and content workflow.

Angular's built-in i18n is compile/extraction oriented. Runtime translation libraries suit products that must switch language dynamically without separate builds. Choose from product/deployment requirements, not preference alone.

A Progressive Web App uses service workers and web capabilities for caching, installability, and offline behavior. Define what works offline, how data becomes fresh, how updates reach users, and which data must never be cached.

SSR executes Angular on a server to create initial HTML. Code must be safe in both environments, and request-specific state must never leak. Modern Angular supports route-level rendering, hydration, event replay, and incremental hydration.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

i18n រៀបចំ software ឱ្យអាចប្រើជាច្រើន locale; l10n បន្ថែម content សម្រាប់ locale នីមួយៗ។ វារួមមាន translation, plural, date, number, currency, text length, RTL, font, sort និង search។

Built-in i18n របស់ Angular ផ្តោតលើ extract/compile។ Runtime library សមស្របពេល product ត្រូវប្តូរភាសាភ្លាមៗ។ PWA ត្រូវកំណត់ offline និង cache policy ច្បាស់ មិនមែនគ្រាន់តែ add service worker។ SSR render HTML នៅ server ហើយត្រូវការពារ state មិនឱ្យ leak រវាង request។

## Hybrid rendering

```mermaid
flowchart TD
    Q["Incoming route"] --> M{"Render mode"}
    M -->|"Prerender"| S["Static HTML from build"]
    M -->|"SSR"| R["HTML per request"]
    M -->|"CSR"| C["Browser renders app"]
    S --> H["Hydration in browser"]
    R --> H
    H --> I["Incremental interactive regions"]
```

## Example: plural message

```html
<p i18n="Open task count|Shows the current open task total@@openTaskCount">
  {openCount(), plural,
    =0 {No open tasks}
    =1 {One open task}
    other {{{ openCount() }} open tasks}}
</p>
```

## Code explanation

- ICU syntax allows grammatically different plural forms.
- Meaning and description help translators understand context.
- A stable ID protects translation memory when source wording changes.
- Do not build sentences by concatenating translated fragments; word order differs by language.

## Locale-aware formatting

Store domain values, not formatted strings. Format at display boundaries using the active locale. A currency value needs amount and currency. A local calendar date should not be silently converted into a UTC timestamp. Collation and searching may need locale-aware rules.

## PWA cache model

```mermaid
sequenceDiagram
    participant U as User
    participant SW as Service worker
    participant C as Cache
    participant N as Network
    U->>SW: request application shell
    SW->>C: check versioned cache
    C-->>SW: cached shell
    SW-->>U: fast response
    SW->>N: check for update
    N-->>SW: new version
    SW-->>U: ask before controlled activation
```

Choose cache strategy per resource:

- cache-first for immutable versioned assets;
- network-first for fresh data with safe fallback;
- stale-while-revalidate for content where temporary staleness is acceptable;
- never-cache for sensitive or transaction-critical responses unless explicitly designed.

## SSR safety

```ts
const platformId = inject(PLATFORM_ID);

if (isPlatformBrowser(platformId)) {
  // Browser-only API, kept outside server execution.
  window.matchMedia('(prefers-reduced-motion: reduce)');
}
```

Prefer injectable platform abstractions over scattered checks. Ensure initial HTML is deterministic: the server and browser should derive the same first render.

## What developers often miss

1. **Translation keys need meaning, not only source text.** The same English word may require different translations by context.
2. **Text expansion breaks fixed layouts.** Test long labels and narrow screens.
3. **Khmer line breaking and fonts need real-device testing.** A Latin-only design review is insufficient.
4. **Locale is not language alone.** Number/date/currency rules may differ within one language.
5. **Service-worker updates can leave tabs on different versions.** Design activation and reload UX.
6. **Offline writes need conflict/idempotency rules.** A queue is not enough.
7. **Caching sensitive data creates privacy risk.** Browser storage survives longer than expected.
8. **SSR root singletons can leak request/user state.** Scope request data deliberately.
9. **Hydration mismatch can come from random IDs, client time, or browser-only branches.** Make initial render deterministic.
10. **SEO needs canonical URLs, metadata, robots, and content quality.** SSR alone does not guarantee SEO.

## Exercises

- [ ] Localize a route into English and Khmer with plural messages.
- [ ] Test 50% longer labels and 200% zoom.
- [ ] Define a per-resource PWA cache table and privacy review.
- [ ] Render one public route with SSR and one authenticated route with CSR.
- [ ] Find and fix a hydration mismatch caused by local time or randomness.

## Interview checks

- Compare compile-time and runtime translation.
- What makes an offline write safe?
- How can SSR leak one user's data to another?
- What causes hydration mismatch?
- How would you choose rendering mode per route?

## Completion evidence

Ship an EN/KH route with locale-aware data, an explicit offline policy, and verified SSR/hydration behavior without request-state leakage.

