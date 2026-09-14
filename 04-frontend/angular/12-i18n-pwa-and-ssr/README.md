# Stage 12 — Internationalization, PWA, and SSR

## Goal

Build Angular applications that work across languages, unreliable networks, and server/browser rendering environments.

## English explanation

Internationalization (i18n) prepares software for locales; localization (l10n) supplies locale-specific content. It includes messages, plural rules, dates, numbers, currency, text expansion, direction, fonts, sorting, search, and content workflow.

Angular's built-in i18n is compile/extraction oriented. Runtime translation libraries suit products that must switch language dynamically without separate builds. Choose from product/deployment requirements, not preference alone.

A Progressive Web App uses service workers and web capabilities for caching, installability, and offline behavior. Define what works offline, how data becomes fresh, how updates reach users, and which data must never be cached.

SSR executes Angular on a server to create initial HTML. Code must be safe in both environments, and request-specific state must never leak. Modern Angular supports route-level rendering, hydration, event replay, and incremental hydration.

A common misconception treats offline support as a single switch — either a PWA caches everything or nothing. In reality, each resource carries its own tolerance for staleness, and that tolerance should drive the caching decision, not a global flag. The application shell changes rarely, so serving it instantly from cache while checking for updates in the background is safe: a slightly outdated shell still boots the app correctly. API-backed data behaves oppositely — a stale list or price can look fine while being silently wrong, so its acceptable staleness window is far shorter. Applying one strategy everywhere either makes the shell needlessly slow or lets business data drift unnoticed. The question is per resource: how wrong can this get before someone is misled, and how does the user learn a fresher version exists?

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

i18n រៀបចំ software ឱ្យអាចប្រើជាច្រើន locale; l10n បន្ថែម content សម្រាប់ locale នីមួយៗ។ វារួមមាន translation, plural, date, number, currency, text length, RTL, font, sort និង search។

Built-in i18n របស់ Angular ផ្តោតលើ extract/compile។ Runtime library សមស្របពេល product ត្រូវប្តូរភាសាភ្លាមៗ។ PWA ត្រូវកំណត់ offline និង cache policy ច្បាស់ មិនមែនគ្រាន់តែ add service worker។ SSR render HTML នៅ server ហើយត្រូវការពារ state មិនឱ្យ leak រវាង request។

គំនិតខុសទូទៅមួយគឺគិតថា offline support ជា switch តែមួយ either cache ទាំងអស់ ឬ មិន cache អ្វីសោះ។ ជាការពិត resource នីមួយៗមាន staleness tolerance ខុសៗគ្នា ហើយវាទើបជាអ្វីដែលគួរកំណត់ cache strategy មិនមែន flag សកលមួយទេ។ App shell (HTML/CSS/JS) ប្តូរតិចតួច ដូច្នេះ serve វាភ្លាមៗពី cache ខណៈ check update នៅផ្ទៃខាងក្រោយគឺមានសុវត្ថិភាព ព្រោះ shell ចាស់បន្តិចនៅតែ boot app បានត្រឹមត្រូវ។ ចំណែក API data វិញ ចាស់បន្តិចអាចមើលទៅដូចត្រឹមត្រូវ ប៉ុន្តែពិតជាខុស ដូច្នេះ staleness window ដែលអាចទទួលយកបានតូចជាងច្រើន។ ប្រើ strategy តែមួយសម្រាប់ resource ទាំងអស់ធ្វើឱ្យ shell យឺតដោយឥតប្រយោជន៍ ឬ ធ្វើឱ្យ business data drift ដោយអ្នកប្រើមិនដឹង។ សំណួរពិតគឺលើ resource នីមួយៗ៖ តើវាខុសបានប៉ុណ្ណាមុននឹងអ្នកប្រើយល់ច្រឡំ ហើយអ្នកប្រើដឹងពីវត្តមាន version ថ្មីយ៉ាងដូចម្តេច?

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
- Runtime trace: if `openCount()` returns `1`, the ICU expression matches the `=1` branch exactly and renders "One open task"; if it returns `3`, neither `=0` nor `=1` matches, so it falls through to `other` and renders "3 open tasks" by interpolating `openCount()` again inside that branch's text.
- Mistake prevented: a newcomer would likely build this by concatenating a count with a hardcoded suffix, e.g. `openCount() + ' open task' + (openCount() !== 1 ? 's' : '')`, which bakes English's single-trailing-`s` plural rule directly into application logic; the ICU block instead keeps every plural form as translatable content, so a language with three or six plural categories still renders correctly without touching the component.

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

## Example: cache strategy and update prompt

```json
{
  "index": "/index.html",
  "assetGroups": [
    {
      "name": "app-shell",
      "installMode": "prefetch",
      "updateMode": "prefetch",
      "resources": {
        "files": ["/index.html", "/*.css", "/*.js"]
      }
    }
  ],
  "dataGroups": [
    {
      "name": "task-list",
      "urls": ["/api/tasks/**"],
      "cacheConfig": {
        "strategy": "freshness",
        "maxAge": "5m",
        "timeout": "3s"
      }
    }
  ]
}
```

```ts
@Component({ selector: 'app-update-prompt', template: '' })
export class UpdatePromptComponent {
  private readonly swUpdate = inject(SwUpdate);

  constructor() {
    this.swUpdate.versionUpdates
      .pipe(filter((e): e is VersionReadyEvent => e.type === 'VERSION_READY'))
      .subscribe(() => {
        if (confirm('A new version is available. Reload now?')) {
          document.location.reload();
        }
      });
  }
}
```

- The app shell uses `prefetch` because it changes rarely and must be available instantly, even offline; the task list uses a `freshness` strategy with a short `maxAge` because served data that is five minutes stale is still useful, but an hour stale is not.
- Giving every asset group the same `installMode`/`strategy` is the trap: a shell configured like the task list would re-check the network on every navigation, and a task list configured like the shell could serve last week's data forever with no signal that anything is wrong.
- The `versionUpdates` subscription closes that gap for the shell specifically — it tells the user a fresher build exists instead of silently leaving them on stale, cached HTML until their next full reload.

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

## Check yourself

<details>
<summary>Q1: In the plural message example, why does the message carry a stable `@@openTaskCount` ID instead of relying on the source text alone?</summary>

A stable ID protects translation memory so existing translations aren't invalidated when the English source wording later changes.

</details>

<details>
<summary>Q2: Why should domain values like a date or currency amount be stored raw and formatted only at the display boundary?</summary>

Formatting is locale-dependent; storing pre-formatted strings would show the wrong format to a different locale or require re-parsing when the locale changes.

</details>

<details>
<summary>Q3: According to the PWA cache model, when is "cache-first" the right strategy versus "network-first"?</summary>

Cache-first suits immutable, versioned assets; network-first suits data that should be fresh but needs a safe fallback when the network is unavailable.

</details>

<details>
<summary>Q4: Why does the SSR safety example wrap `window.matchMedia` in an `isPlatformBrowser` check?</summary>

Browser-only APIs like `window` don't exist on the server, so calling them during server rendering would throw or behave incorrectly; the check keeps that code from running outside the browser.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Ship an EN/KH route with locale-aware data, an explicit offline policy, and verified SSR/hydration behavior without request-state leakage.

