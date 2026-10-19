# 05.6 — RxJS with Signals: Interop and What Signals Replace

Target: **Angular 22.x + RxJS 7.8.x**. Back to the [Stage 05 overview](./README.md). Builds on [05.1](./01-observable-observer-subscription.md)–[05.5](./05-performance.md).

## Goal

Use signals for **state** and RxJS for **events over time**, convert cleanly at the boundary, and know which classic RxJS patterns signals (and `resource`/`httpResource`) now replace and which ones they can't.

## English explanation

| | Signal | Observable |
|---|---|---|
| Models | a **value** that changes ("what is it now?") | **events** over time ("what happened, when?") |
| Current value | always (`count()`) | not necessarily |
| Push/pull | push notification, **pull** value (lazy, glitch-free) | push values |
| Time operators (debounce, retry, cancel) | ❌ | ✅ |
| Completion / error channel | ❌ (resources add `error()`) | ✅ |
| Subscriptions to manage | none | yes, needs an owner |
| Template rendering | fine-grained, zoneless-friendly | via `async` pipe or `toSignal` |

**Rule of thumb:** *if you'd describe it with "now", use a signal. If you'd describe it with "when"/"after"/"while"/"every", use RxJS.* Convert at the edge: RxJS pipeline → `toSignal` → template.

### The interop toolkit (`@angular/core/rxjs-interop` unless noted)

| API | Direction | Use |
|---|---|---|
| `toSignal(obs$, opts?)` | Observable → Signal | expose a stream's latest value to templates/computed |
| `toObservable(sig)` | Signal → Observable | feed signal changes into RxJS operators (debounce, switchMap) |
| `rxResource({ params, stream })` | Signal params → Observable loader → resource | async data that depends on signals, with an RxJS loader |
| `resource({ params, loader })` (`@angular/core`) | Signal params → Promise loader | same, with `async/await` |
| `httpResource(() => url)` (`@angular/common/http`) | Signal → HttpClient GET → resource | the simplest reactive GET |
| `outputFromObservable(obs$)` | Observable → component output | emit an output from a stream |
| `outputToObservable(ref)` | output → Observable | consume a child's output with operators |
| `takeUntilDestroyed(destroyRef?)` | lifecycle → RxJS | end a subscription with the component |
| `linkedSignal(...)` (`@angular/core`) | Signal → writable derived signal | state that resets when a source changes (replaces some `switchMap`+`BehaviorSubject` combos) |

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

**Signal** តំណាងឱ្យ **value បច្ចុប្បន្ន** ("ឥឡូវវាជាអ្វី?")។ **Observable** តំណាងឱ្យ **event តាមពេលវេលា** ("តើមានអ្វីកើតឡើង ពេលណា?")។

ច្បាប់ងាយចាំ៖ បើពិពណ៌នាដោយពាក្យ "ឥឡូវ" ប្រើ signal។ បើពិពណ៌នាដោយពាក្យ "ពេល/បន្ទាប់ពី/ខណៈ/រៀងរាល់" ប្រើ RxJS។

- `toSignal`៖ បម្លែង Observable → Signal សម្រាប់ template (subscribe/unsubscribe ដោយស្វ័យប្រវត្តិ)។
- `toObservable`៖ បម្លែង Signal → Observable ដើម្បីប្រើ `debounceTime`, `switchMap`។
- `httpResource` / `rxResource`៖ ទាញទិន្នន័យដោយផ្អែកលើ signal ហើយមាន `value()`, `isLoading()`, `error()` រួចជាស្រេច។

Signal ជំនួសបាន៖ `BehaviorSubject` store, `combineLatest` + `map` នៃ state sync, `async` pipe, `@Input` setter + Subject, GET ធម្មតាដែលមាន loading/error។
RxJS នៅតែចាំបាច់សម្រាប់៖ debounce/throttle, ការ cancel (switchMap/exhaustMap), websocket, retry/backoff, និង timing ស្មុគស្មាញរវាង source ច្រើន។

## Mental model

```mermaid
flowchart LR
    subgraph RxJS["RxJS: events over time"]
      EV[DOM events / websocket / valueChanges] --> OPS[debounce · switchMap · retry]
    end
    subgraph Signals["Signals: state now"]
      ST[signal] --> CP[computed]
      CP --> TPL[template]
    end
    OPS -- toSignal --> ST
    ST -- toObservable --> OPS
    ST -- params --> RES[rxResource / httpResource]
    RES -- value / isLoading / error --> TPL
```

---

## Part 1 — Interop APIs with real cases

### 1. `toSignal`: stream → template value

Real case: show the logged-in user's name in the header from an auth stream.

```ts
@Component({
  selector: 'app-header',
  template: `
    @if (user(); as u) { <span>Hi, {{ u.name }}</span> } @else { <a routerLink="/login">Sign in</a> }
  `,
})
export class Header {
  readonly user = toSignal(inject(AuthService).user$, { initialValue: null });
}
```

Options you'll use:

| Option | Meaning |
|---|---|
| `initialValue` | value before the first emission (otherwise the type includes `undefined`) |
| `requireSync: true` | the source emits synchronously on subscribe (`BehaviorSubject`, `startWith`), so no `undefined` and no `initialValue` |
| `equal` | custom equality to skip notifications |
| `injector` | call `toSignal` outside an injection context |
| `manualCleanup` | don't tie to `DestroyRef`; the source must complete itself |

Error behavior: if the observable errors, **reading the signal throws** that error. Handle errors in the pipe (`catchError` → state object) before `toSignal`.

```ts
// ✅ errors become state, so the template never throws
readonly report = toSignal(
  this.api.report().pipe(
    map(data => ({ status: 'ok', data }) as const),
    catchError(() => of({ status: 'error' } as const)),
  ),
  { initialValue: { status: 'loading' } as const },
);
```

### 2. `toObservable`: signal → operators

Real case: a search box uses a **signal** model (`[(ngModel)]` or signal forms), but needs debounce + cancel.

```ts
@Component({
  imports: [FormsModule],
  template: `
    <input [(ngModel)]="query" placeholder="Search customers" />
    @for (c of results(); track c.id) { <p>{{ c.name }}</p> }
  `,
})
export class CustomerSearch {
  private readonly api = inject(CustomerApi);
  readonly query = signal('');

  readonly results = toSignal(
    toObservable(this.query).pipe(
      debounceTime(300),
      map(q => q.trim()),
      distinctUntilChanged(),
      switchMap(q => (q.length < 2 ? of([]) : this.api.search(q))),
    ),
    { initialValue: [] },
  );
}
```

Pitfall: `toObservable` emits from an effect, so **synchronous changes are coalesced**. Setting the signal to `1`, `2`, `3` in one tick emits only `3`. That's fine for state, but wrong if you need every event. Use a `Subject` for events.

### 3. The signature pattern: signal input → RxJS → signal

Real case: an `<app-order-detail [orderId]="id">` component must refetch when `orderId` changes, cancelling stale requests.

```ts
@Component({ selector: 'app-order-detail', template: `{{ order()?.total | currency }}` , imports: [CurrencyPipe] })
export class OrderDetail {
  private readonly api = inject(OrderApi);
  readonly orderId = input.required<string>();

  readonly order = toSignal(
    toObservable(this.orderId).pipe(switchMap(id => this.api.get(id))),
  );
}
```

In most cases the next API (`rxResource`) does this more simply.

### 4. `rxResource`: reactive loading with an Observable loader

Real case: the same order detail, but with built-in `isLoading`, `error`, `reload`, and automatic cancellation.

```ts
@Component({
  selector: 'app-order-detail',
  imports: [CurrencyPipe],
  template: `
    @if (order.isLoading()) { <app-spinner /> }
    @else if (order.error()) { <p role="alert">Could not load order. <button (click)="order.reload()">Retry</button></p> }
    @else if (order.hasValue()) { <h2>{{ order.value().id }}</h2> <p>{{ order.value().total | currency }}</p> }
  `,
})
export class OrderDetail {
  private readonly api = inject(OrderApi);
  readonly orderId = input.required<string>();

  readonly order = rxResource({
    params: () => ({ id: this.orderId() }),                 // reruns when the signal changes
    stream: ({ params }) => this.api.get(params.id).pipe(retry({ count: 2, delay: 500 })),
  });
}
```

- Changing `orderId` **cancels** the previous stream (switchMap-like).
- Returning `undefined` from `params` puts the resource in `idle` (no request), e.g. `params: () => this.id() || undefined`.
- `value`, `isLoading`, `error`, `status`, and `hasValue()` are signals, so no subscription code is needed.
- The `stream` can use any RxJS operators (`retry`, `timeout`, `map`).

### 5. `httpResource`: the simplest reactive GET

Real case: a user profile page keyed by a route param bound as an input.

```ts
// app.config.ts: provideRouter(routes, withComponentInputBinding())

@Component({
  selector: 'app-user-page',
  template: `
    @if (user.hasValue()) { <h1>{{ user.value().name }}</h1> }
    @if (user.isLoading()) { <p>Loading…</p> }
  `,
})
export class UserPage {
  readonly id = input.required<string>();              // from /users/:id
  readonly user = httpResource<User>(() => `/api/users/${this.id()}`);
}
```

It goes through `HttpClient`, so interceptors (auth, logging) still apply. Pass a request object for headers/params: `httpResource<User[]>(() => ({ url: '/api/users', params: { page: this.page() } }))`.

When to choose what:

| Need | Choose |
|---|---|
| plain GET whose URL depends on signals | `httpResource` |
| loader needs RxJS (retry, timeout, combine several calls) | `rxResource` |
| loader is Promise-based (SDK, `fetch`) | `resource` |
| user-triggered **writes** (POST/PUT/DELETE) | an RxJS pipeline (`exhaustMap`/`concatMap`) or a plain method call. Resources are for **reads** |
| debounce on the input | `toObservable` + `debounceTime` (resources don't debounce), or debounce the signal first |

### 6. `outputFromObservable` / `outputToObservable`

Real case: a child search box emits a debounced term, with no manual `subscribe`/`emit` glue.

```ts
@Component({
  selector: 'app-search-box',
  imports: [ReactiveFormsModule],
  template: `<input [formControl]="control" aria-label="Search" />`,
})
export class SearchBox {
  readonly control = new FormControl('', { nonNullable: true });

  readonly termChange = outputFromObservable(
    this.control.valueChanges.pipe(debounceTime(300), map(v => v.trim()), distinctUntilChanged()),
  );
}
// parent: <app-search-box (termChange)="term.set($event)" />
```

```ts
// parent consuming a child's output as a stream
readonly child = viewChild.required(SearchBox);
constructor() {
  afterNextRender(() => {
    outputToObservable(this.child().termChange)
      .pipe(switchMap(t => this.api.search(t)), takeUntilDestroyed(this.destroyRef))
      .subscribe(r => this.results.set(r));
  });
}
```

### 7. `linkedSignal`: state that resets when its source changes

Real case: when the selected **account** changes, the selected **transaction filter** should reset to "All", but the user can still change it.

```ts
readonly accountId = input.required<string>();

// ❌ old: BehaviorSubject + subscribe to reset on input change
// ✅ new:
readonly filter = linkedSignal({
  source: this.accountId,
  computation: () => 'all' as TxFilter,           // reset whenever accountId changes
});

setFilter(f: TxFilter) { this.filter.set(f); }    // still writable
```

---

## Part 2 — What signals can replace (before → after)

### R1. `BehaviorSubject` state store → `signal` + `computed`

```ts
// ❌ before
private readonly items = new BehaviorSubject<CartItem[]>([]);
readonly items$ = this.items.asObservable();
readonly total$ = this.items$.pipe(map(xs => xs.reduce((s, x) => s + x.price * x.qty, 0)));
add(item: CartItem) { this.items.next([...this.items.value, item]); }
```

```ts
// ✅ after
private readonly _items = signal<CartItem[]>([]);
readonly items = this._items.asReadonly();
readonly total = computed(() => this._items().reduce((s, x) => s + x.price * x.qty, 0));
add(item: CartItem) { this._items.update(xs => [...xs, item]); }
```

### R2. `combineLatest` + `map` over synchronous state → `computed`

```ts
// ❌ before
readonly vm$ = combineLatest([this.products$, this.filter$, this.sort$]).pipe(
  map(([products, filter, sort]) => sortBy(products.filter(p => p.category === filter), sort)),
);
```

```ts
// ✅ after: memoized, glitch-free, no subscription
readonly visible = computed(() =>
  sortBy(this.products().filter(p => p.category === this.filter()), this.sort()),
);
```

### R3. `async` pipe everywhere → `toSignal` once

```ts
// ❌ before
template: `@if (vm$ | async; as vm) { ... }`

// ✅ after
readonly vm = toSignal(this.vm$);
template: `@if (vm(); as vm) { ... }`
```

### R4. `@Input()` setter + `Subject` / `ngOnChanges` → `input()` + `computed` / resource

```ts
// ❌ before
private readonly id$ = new ReplaySubject<string>(1);
@Input() set productId(v: string) { this.id$.next(v); }
readonly product$ = this.id$.pipe(switchMap(id => this.api.get(id)));
```

```ts
// ✅ after
readonly productId = input.required<string>();
readonly product = httpResource<Product>(() => `/api/products/${this.productId()}`);
readonly title = computed(() => this.product.value()?.name ?? 'Loading…');
```

### R5. Loading/error flags around a GET → `httpResource`/`rxResource`

```ts
// ❌ before
loading = true; error: string | null = null; data: Report | null = null;
ngOnInit() {
  this.api.report().pipe(finalize(() => (this.loading = false)))
    .subscribe({ next: d => (this.data = d), error: e => (this.error = e.message) });
}
```

```ts
// ✅ after
readonly report = rxResource({ stream: () => this.api.report() });
// template uses report.isLoading(), report.error(), report.value()
```

### R6. `EventEmitter` + manual subscription in the parent → `output()` / `outputFromObservable`

```ts
// ❌ before
@Output() saved = new EventEmitter<Doc>();
// ✅ after
readonly saved = output<Doc>();
```

### R7. `distinctUntilChanged` + `shareReplay` on derived values → `computed`

`computed` is already memoized (recomputes only when dependencies change) and only notifies when the result changes by `Object.is` (or a custom `equal`).

### R8. Subject used to "reset" dependent state → `linkedSignal`

See Part 1, §7.

### Replacement summary

| Classic RxJS pattern | Replace with | Why |
|---|---|---|
| `BehaviorSubject` store | `signal` + `computed` | current value, no subscriptions |
| `combineLatest`+`map` over state | `computed` | memoized, glitch-free |
| many `async` pipes | `toSignal` once | single subscription |
| `@Input` setter + Subject | `input()` + `computed`/resource | reactive inputs built in |
| GET + loading/error flags | `httpResource` / `rxResource` | state model built in, auto-cancel |
| `EventEmitter` | `output()` | lighter, no RxJS needed |
| reset-on-change state | `linkedSignal` | declarative |
| `distinctUntilChanged`+`shareReplay` for derived data | `computed` | memoized by default |

---

## Part 3 — What signals **cannot** replace (keep RxJS)

| Need | Why signals fail | Keep |
|---|---|---|
| debounce/throttle/audit user input | signals have no notion of time | `debounceTime`, `throttleTime`, `auditTime` |
| cancel stale or ignore duplicate **writes** | resources are for reads; no concurrency policies for user actions | `switchMap`, `exhaustMap`, `concatMap`, `mergeMap(n)` |
| every event matters (clicks, socket messages) | signals coalesce; only the latest value is observed | `Subject`, `fromEvent`, `webSocket` |
| retry with backoff, timeout | no error/time operators | `retry({ delay })`, `timeout` |
| combining sources by **timing** (`withLatestFrom`, `bufferTime`, `race`) | signals only know "current value" | RxJS combination operators |
| streams that complete or error meaningfully | signals never complete | Observable |
| `Router.events`, `HttpClient` progress events, `valueChanges` | they're event streams by nature | RxJS, converted with `toSignal` at the edge |

### Real case that needs both: a live order-tracking page

```ts
@Component({
  selector: 'app-order-tracking',
  template: `
    <h1>Order {{ orderId() }}</h1>
    <p>Status: {{ status() }}</p>
    <ol>@for (e of timeline(); track e.at) { <li>{{ e.at | date:'shortTime' }} — {{ e.label }}</li> }</ol>
    <button (click)="cancelClicks.next()" [disabled]="!canCancel()">Cancel order</button>
  `,
  imports: [DatePipe],
})
export class OrderTracking {
  private readonly api = inject(OrderApi);
  private readonly socket = inject(OrderSocket);

  readonly orderId = input.required<string>();                         // signal: state now

  // RxJS: events over time (socket), switching when the order changes, reconnecting on failure
  private readonly events$ = toObservable(this.orderId).pipe(
    switchMap(id => this.socket.events(id).pipe(
      retry({ delay: (_, n) => timer(Math.min(30_000, 1000 * 2 ** n)) }),
    )),
    share(),
  );

  readonly timeline = toSignal(
    this.events$.pipe(scan((all, e) => [...all, e], [] as OrderEvent[])),
    { initialValue: [] },
  );

  readonly status = computed(() => this.timeline().at(-1)?.status ?? 'PLACED');   // signal: derived
  readonly canCancel = computed(() => this.status() === 'PLACED');

  // RxJS: user action with a concurrency policy (no double-cancel)
  readonly cancelClicks = new Subject<void>();
  constructor() {
    this.cancelClicks.pipe(
      exhaustMap(() => this.api.cancel(this.orderId())),
      takeUntilDestroyed(),
    ).subscribe();
  }
}
```

Signals hold and derive state (`orderId`, `status`, `canCancel`). RxJS owns time and concurrency (socket stream, reconnect, accumulate, `exhaustMap` on cancel). `toSignal`/`toObservable` are the two bridges.

## What developers often miss

1. **`toSignal` must run in an injection context** (field initializer/constructor), or pass `{ injector }`.
2. **`toSignal` without `initialValue` returns `T | undefined`.** Handle the `undefined` in templates.
3. **An erroring observable makes the signal throw on read.** Catch first.
4. **`toObservable` coalesces synchronous updates.** Don't use it as an event bus.
5. **`effect` isn't for deriving state.** Use `computed`/`linkedSignal`. Use `effect` for side effects that leave the reactive graph (logging, `localStorage`, imperative DOM/3rd-party APIs).
6. **Resources are for reads.** Don't trigger POSTs from `params`.
7. **Don't convert back and forth repeatedly.** Choose one side per piece of logic, and convert once at the boundary.
8. **Signals compare with `Object.is`.** Mutating an array in place (`arr.push`) doesn't notify. Use `update(xs => [...xs, x])`.

## Exercises

- [ ] Migrate a `BehaviorSubject` cart store to signals, keeping one `toObservable` consumer that debounces saves to `localStorage`.
- [ ] Rewrite a component with `loading/error/data` fields to `httpResource`, then to `rxResource` with `retry` + `timeout`.
- [ ] Prove `toObservable` coalescing: set a signal 3 times synchronously and log the emissions.
- [ ] Build the order-tracking page with a mock socket (`interval` + `map`) and explain which parts are signals and which are RxJS, and why.
- [ ] Replace an `@Input()` setter + `ReplaySubject` with `input()` + `httpResource`.

## Interview checks

- When would you still choose RxJS in a fully signal-based Angular app?
- What does `toSignal` do with errors and with cleanup?
- Compare `httpResource`, `rxResource`, and `resource`.
- Why is `toObservable` a bad event bus?
- What is `linkedSignal` for?

## Check yourself

<details>
<summary>Q1: A header shows "cart count". The cart is held in a <code>BehaviorSubject</code> and the header uses <code>async</code>. What's the modern refactor?</summary>

Hold items in `signal<CartItem[]>`, derive `count = computed(() => items().length)`, and read `count()` in the template. No `async` pipe, no subscription.

</details>

<details>
<summary>Q2: You need to debounce a signal-based search input. Which API bridges it to <code>debounceTime</code>?</summary>

`toObservable(query)`, then `.pipe(debounceTime(300), distinctUntilChanged(), switchMap(...))`, then back to the template with `toSignal(...)`.

</details>

<details>
<summary>Q3: Should a "Place order" POST be modeled with <code>httpResource</code>?</summary>

No. Resources model reactive **reads** that rerun when params change. A user-triggered write needs an explicit concurrency policy (`exhaustMap`) and idempotency, so use an RxJS pipeline or a plain method call.

</details>

<details>
<summary>Q4: Why does reading <code>toSignal(api.report())</code> throw in the template?</summary>

The observable errored, and `toSignal` rethrows the error on read. Map errors to a state value with `catchError` before `toSignal`, or use `rxResource`, which exposes `error()`.

</details>

<details>
<summary>Q5: Which three things in the order-tracking page are signals, and which three are RxJS?</summary>

Signals: `orderId` (input), `status`, `canCancel` (computed). RxJS: the socket event stream with `switchMap` + `retry`, the `scan` accumulation, and `exhaustMap` on cancel clicks.

</details>

## Review again

Say the rule of thumb ("now" vs "when") and list four RxJS patterns signals replace and four they can't. Redo Q1–Q5. Revisit in 1 day, 1 week, and 1 month. Then interleave: pick a random component in a real project and decide, line by line, "signal or RxJS?".

## References

- Angular — RxJS interop: https://angular.dev/ecosystem/rxjs-interop
- Angular — Signals: https://angular.dev/guide/signals
- Angular — `linkedSignal`: https://angular.dev/guide/signals/linked-signal
- Angular — Resources (`resource`, `rxResource`): https://angular.dev/guide/signals/resource
- Angular — `httpResource`: https://angular.dev/guide/http/http-resource
