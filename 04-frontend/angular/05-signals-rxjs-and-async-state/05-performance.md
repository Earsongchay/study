# 05.5 — RxJS Performance in Angular

Target: **Angular 22.x + RxJS 7.8.x**. Back to the [Stage 05 overview](./README.md). Builds on [05.4 Operators](./04-operators.md). For broader rendering performance, see [Stage 10](../10-performance-rendering-a11y-security/README.md).

## Goal

Find and fix the RxJS problems that actually slow Angular apps down or make them leak: leaked subscriptions, duplicate HTTP calls, event floods, needless re-renders, unbounded concurrency, and stale caches.

## English explanation

RxJS itself is fast. Apps get slow because of **what the streams cause**:

1. **Leaks**: subscriptions that outlive their component keep running callbacks, holding memory, and doing work for nobody.
2. **Duplicate work**: cold observables subscribed several times repeat HTTP calls and computations.
3. **Event floods**: `scroll`, `mousemove`, `resize`, `input`, and websocket ticks can fire hundreds of times a second.
4. **Needless rendering**: emitting equal values or new object references triggers template updates that change nothing.
5. **Unbounded concurrency**: `mergeMap` over large lists opens too many requests.
6. **Wrong cache lifetime**: `shareReplay` that never releases or never refreshes.

Each fix below shows ❌ bad → ✅ good, with a measurement idea so you *prove* the improvement instead of guessing.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

RxJS ខ្លួនឯងលឿន។ App យឺតដោយសារ **អ្វីដែល stream បង្កឡើង**៖

1. **Leak**៖ subscription នៅរស់បន្ទាប់ពី component ត្រូវបំផ្លាញ។
2. **ការងារស្ទួន**៖ subscribe cold observable ច្រើនដង = HTTP request ច្រើនដង។
3. **Event ច្រើនពេក**៖ `scroll`, `mousemove`, `resize` អាចកើតឡើងរាប់រយដងក្នុងមួយវិនាទី។ ប្រើ `debounceTime`, `throttleTime` ឬ `auditTime`។
4. **Render មិនចាំបាច់**៖ ផ្ញើ value ដដែលៗ។ ប្រើ `distinctUntilChanged` ឬ signal (signal មិន notify បើ value ស្មើគ្នា)។
5. **Concurrency គ្មានដែនកំណត់**៖ `mergeMap` ដោយគ្មាន limit។
6. **Cache ខុសរយៈពេល**៖ `shareReplay` ដែលមិនដែល release ឬ refresh។

ត្រូវវាស់វែង (DevTools Network, Performance, Memory, Angular DevTools Profiler) មុននិងក្រោយកែ។

## Mental model

```mermaid
flowchart LR
    E[Events / HTTP / sockets] -->|1 reduce frequency| R[debounce / throttle / audit]
    R -->|2 drop duplicates| D[distinctUntilChanged]
    D -->|3 cancel or limit work| F[switchMap / exhaustMap / mergeMap n]
    F -->|4 share results| S[shareReplay / single toSignal]
    S -->|5 render minimal| V[signal → template]
    V -.->|6 own the subscription| O[toSignal / async / takeUntilDestroyed]
```

## 1. Prevent subscription leaks

```ts
// ❌ leaks: interval keeps running after the component is destroyed
export class Clock implements OnInit {
  now = new Date();
  ngOnInit() { interval(1000).subscribe(() => (this.now = new Date())); }
}
```

```ts
// ✅ owned by the component's lifetime, and re-renders in zoneless apps
export class Clock {
  readonly now = toSignal(interval(1000).pipe(map(() => new Date())), { initialValue: new Date() });
}
```

```ts
// ✅ imperative side effect, owned by DestroyRef
export class ChartPanel {
  constructor() {
    inject(ThemeService).theme$
      .pipe(takeUntilDestroyed())
      .subscribe(t => this.chart?.setTheme(t));
  }
}
```

Ownership checklist:

| Source | Completes by itself? | Needs an owner? |
|---|---|---|
| `HttpClient` call | yes, after one response | not strictly, but an owner lets navigation cancel it |
| `valueChanges`, `Router.events`, `paramMap`, `fromEvent`, `interval`, websockets, store selects | **no** | **yes** |

**How to measure:** Chrome DevTools → Memory → take a heap snapshot, navigate in and out of the page 10×, take another snapshot, and compare `Detached` DOM nodes / your component class count. Or add `finalize(() => console.count('closed'))` and check it logs on navigation.

## 2. Stop duplicate HTTP requests

```ts
// ❌ 3 subscriptions → 3 GET /api/profile
@Component({ imports: [AsyncPipe], template: `
  <h1>{{ (profile$ | async)?.name }}</h1>
  <img [src]="(profile$ | async)?.avatar" />
  <p>{{ (profile$ | async)?.email }}</p>
`})
export class ProfileCard { readonly profile$ = inject(Api).profile(); }
```

```ts
// ✅ one subscription, read many times
@Component({ template: `
  @if (profile(); as p) {
    <h1>{{ p.name }}</h1><img [src]="p.avatar" alt="" /><p>{{ p.email }}</p>
  }
`})
export class ProfileCard { readonly profile = toSignal(inject(Api).profile()); }
```

```ts
// ✅ shared across components through a service
@Injectable({ providedIn: 'root' })
export class ProfileStore {
  readonly profile$ = inject(Api).profile().pipe(shareReplay({ bufferSize: 1, refCount: true }));
}
```

**Measure:** DevTools → Network → filter by `profile` and count the requests per page load.

## 3. Replace nested subscriptions with one pipeline

```ts
// ❌ nested: no cancellation, race conditions, 2 leaks, hard to test
this.route.paramMap.subscribe(params => {
  this.api.order(params.get('id')!).subscribe(order => {
    this.api.customer(order.customerId).subscribe(c => (this.customer = c));
  });
});
```

```ts
// ✅ one stream: navigating to another order cancels the stale chain
readonly customer = toSignal(
  this.route.paramMap.pipe(
    map(p => p.get('id')!),
    distinctUntilChanged(),
    switchMap(id => this.api.order(id)),
    switchMap(order => this.api.customer(order.customerId)),
  ),
);
```

With a signal input from `withComponentInputBinding()`, the modern form is `rxResource({ params: () => this.id(), stream: ({ params }) => ... })` (see [05.6](./06-rxjs-with-signals.md)).

## 4. Tame high-frequency events

```ts
// ❌ recompute layout on every resize event (dozens per second while dragging)
fromEvent(window, 'resize').subscribe(() => this.recalculateGrid());
```

```ts
// ✅ once per frame, only when the result changes
readonly columns = toSignal(
  fromEvent(window, 'resize').pipe(
    auditTime(0, animationFrameScheduler),
    map(() => columnsFor(window.innerWidth)),
    distinctUntilChanged(),
  ),
  { initialValue: columnsFor(window.innerWidth) },
);
```

| Source | Frequency | Reduce with |
|---|---|---|
| text input → API | per keystroke | `debounceTime(300)` + `distinctUntilChanged` |
| scroll/resize → layout | many per frame | `auditTime(0, animationFrameScheduler)` |
| button → write | per click | `exhaustMap` or `throttleTime` |
| websocket price ticks → table | 100+/s | `bufferTime(250)` or `auditTime(250)`, then render one batch |
| telemetry events → API | per action | `bufferTime(5000, null, 50)` |

Real case (trading/FX screen): render ticks in batches.

```ts
readonly prices = toSignal(
  this.feed.ticks$.pipe(
    bufferTime(250),                                   // ≤ 4 renders/second
    filter(batch => batch.length > 0),
    scan((book, batch) => {
      const next = new Map(book);
      for (const t of batch) next.set(t.symbol, t);  // keep the latest per symbol
      return next;
    }, new Map<string, PriceTick>()),
  ),
  { initialValue: new Map<string, PriceTick>() },
);
```

**Measure:** DevTools → Performance → record 5 seconds of scrolling/ticking and compare scripting time and the number of long tasks. Angular DevTools → Profiler shows change-detection cycles.

## 5. Avoid needless re-renders

```ts
// ❌ emits a new array reference every poll even when nothing changed → @for diffing every 5s
readonly orders = toSignal(timer(0, 5000).pipe(switchMap(() => this.api.orders())));
```

```ts
// ✅ only push when the data really changed
readonly orders = toSignal(
  timer(0, 5000).pipe(
    switchMap(() => this.api.orders()),
    distinctUntilChanged((a, b) => a.length === b.length && a.every((o, i) => o.version === b[i].version)),
  ),
  { initialValue: [] },
);
```

Also:

- `toSignal(source, { equal: (a, b) => a.id === b.id })` lets the signal skip notifications using a custom equality.
- Use `@for (o of orders(); track o.id)`, because a stable `track` key reuses DOM rows instead of re-creating them.
- Prefer `OnPush` (the default mindset with signals): only components whose signals changed are checked.
- Map to the **minimal** view model. A component that only shows `user.name` should read `computed(() => user()?.name)`, not the whole object.

## 6. Limit concurrency

```ts
// ❌ 400 thumbnails → 400 parallel requests; the browser queues them, the server gets hammered
from(ids).pipe(mergeMap(id => this.api.thumbnail(id)))

// ✅ at most 6 in flight (matches the browser's per-host HTTP/1.1 limit)
from(ids).pipe(mergeMap(id => this.api.thumbnail(id), 6))
```

And choose the right flattening operator, because the wrong one wastes work:

| Bug | Waste | Fix |
|---|---|---|
| `mergeMap` for search | N responses processed, stale UI flicker | `switchMap` |
| `mergeMap` for polling with a slow server | requests pile up | `switchMap` / `exhaustMap` |
| `concatMap` for search | waits for every stale request in order | `switchMap` |

## 7. Run heavy streams outside change detection (Zone.js apps)

In **zoneless** apps (the default since Angular 21), timers and events don't trigger change detection by themselves. Only signal writes, the `async` pipe, and template events do, so there's nothing to escape from.

In older **Zone.js** apps, every `mousemove`/`interval` callback triggers app-wide change detection. Run the hot stream outside Angular and re-enter only when the UI must update:

```ts
export class DragCanvas {
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  readonly position = signal({ x: 0, y: 0 });

  constructor() {
    afterNextRender(() => {
      this.zone.runOutsideAngular(() => {
        fromEvent<PointerEvent>(this.canvas().nativeElement, 'pointermove').pipe(
          auditTime(0, animationFrameScheduler),
          takeUntilDestroyed(this.destroyRef),
        ).subscribe(e => this.position.set({ x: e.offsetX, y: e.offsetY })); // signal write schedules render
      });
    });
  }
}
```

## 8. Cache with an explicit lifetime

```ts
// ❌ cached forever, for every user, never refreshed
readonly permissions$ = this.http.get<string[]>('/api/me/permissions').pipe(shareReplay(1));
```

```ts
// ✅ cached per session, refreshable, released when unused, reset on logout
@Injectable({ providedIn: 'root' })
export class PermissionStore {
  private readonly http = inject(HttpClient);
  private readonly session = inject(SessionStore);

  readonly permissions$ = toObservable(this.session.user).pipe(
    map(u => u?.id ?? null),
    distinctUntilChanged(),
    switchMap(id => (id ? this.http.get<string[]>('/api/me/permissions') : of([]))),
    shareReplay({ bufferSize: 1, refCount: true }),
  );
}
```

When the user changes (login/logout), `switchMap` refetches and the old user's data is replaced. Nothing leaks across users.

## 9. Lazy-load the work, not just the code

```ts
// ✅ subscribe only when the panel is actually visible
@Component({ template: `
  @defer (on viewport) {
    <app-activity-feed />        <!-- its streams start only when scrolled into view -->
  } @placeholder { <div class="skeleton"></div> }
`})
export class AccountPage {}
```

Because observables are lazy, creating streams inside a `@defer`red component means **no requests and no sockets** until the user needs them.

## Performance checklist

- [ ] Every non-completing stream has an owner (`toSignal`, `async`, `takeUntilDestroyed`).
- [ ] No `subscribe` inside `subscribe`.
- [ ] Each HTTP call is subscribed once per need (one `toSignal`/alias/`shareReplay`).
- [ ] High-frequency sources are debounced/throttled/audited/batched.
- [ ] `distinctUntilChanged` (or signal `equal`) before expensive work and before rendering.
- [ ] `mergeMap` has a concurrency limit.
- [ ] Every `shareReplay` has a documented lifetime, `refCount`, and user scope.
- [ ] `@for` has a stable `track` key.
- [ ] Below-the-fold widgets start their streams through `@defer`.

## What developers often miss

1. **`async` pipes on the same cold observable each subscribe.**
2. **`shareReplay(1)` ≠ `shareReplay({ bufferSize: 1, refCount: true })`.** The former never unsubscribes from the source.
3. **New object references defeat `distinctUntilChanged` and signal equality.** Compare by id/version.
4. **Zoneless changes the advice.** `runOutsideAngular` is mostly unnecessary, but a plain field assignment in `subscribe` won't re-render. Write to a signal.
5. **Debounce is not cancellation.** You usually need `debounceTime` *and* `switchMap`.
6. **Measure first.** Network count, Performance profile, heap snapshot, and Angular DevTools Profiler.

## Exercises

- [ ] Find a component with 2+ `async` pipes on the same observable and prove the duplicate requests in the Network tab, then fix them.
- [ ] Build the 100-ticks/second mock price feed and render it with and without `bufferTime(250)`. Compare scripting time in a Performance recording.
- [ ] Create a deliberate leak (`interval` without an owner), detect it with a heap snapshot, and fix it.
- [ ] Make `PermissionStore` reset on logout and write a test proving user B never sees user A's permissions.

## Check yourself

<details>
<summary>Q1: Three <code>async</code> pipes read <code>profile$</code>. How many requests, and what are two fixes?</summary>

Three. Fixes: one `toSignal(profile$)` read three times, or one `@if (profile$ | async; as p)` alias (or `shareReplay({ bufferSize: 1, refCount: true })` when shared across components).

</details>

<details>
<summary>Q2: Which operator reduces scroll handling to once per frame?</summary>

`auditTime(0, animationFrameScheduler)`, which emits the latest value right before the next repaint.

</details>

<details>
<summary>Q3: Why can <code>shareReplay(1)</code> in a root service leak data between users?</summary>

The cached value lives as long as the root injector (the whole app), and `refCount` defaults to false, so after logout the next user receives the replayed value of the previous user. Key the stream on the user (`switchMap` on user id) or reset it on logout.

</details>

<details>
<summary>Q4: In a zoneless app, is <code>NgZone.runOutsideAngular</code> needed for a <code>mousemove</code> stream?</summary>

Usually not. Zoneless Angular doesn't run change detection for arbitrary events and timers, only for signal writes, the `async` pipe, template listeners, and similar notifications. The key is to write results into a signal at a reasonable rate.

</details>

## Review again

Recite the six causes of slow RxJS code and one fix for each. Redo Q1–Q4 without notes. Revisit in 1 day, 1 week, and 1 month.

## References

- Angular — RxJS interop: https://angular.dev/ecosystem/rxjs-interop
- Angular — Zoneless: https://angular.dev/guide/zoneless
- Angular — `@defer`: https://angular.dev/guide/templates/defer
- RxJS — `shareReplay`: https://rxjs.dev/api/operators/shareReplay
