# 05.4 — The 50+ Most-Used RxJS Operators (with real Angular cases)

Target: **Angular 22.x + RxJS 7.8.x**. Back to the [Stage 05 overview](./README.md). Prerequisites: [05.1](./01-observable-observer-subscription.md), [05.2](./02-subjects.md).

## Goal

Recognise the operators that do ~95% of the work in real Angular apps, know each one's single job, and pick the right one from a product requirement ("ignore double clicks", "keep only the latest search", "load these in parallel").

## English explanation

An **operator** is a function. There are two kinds:

- **Creation operators** (`of`, `from`, `fromEvent`, `timer`, `combineLatest`, `forkJoin`, …) are called standalone and *create* a new observable.
- **Pipeable operators** (`map`, `filter`, `switchMap`, …) are used inside `.pipe()`. Each takes an observable and returns a **new** observable. The source is never modified (pure function).

```ts
source$.pipe(op1(), op2(), op3())   // = op3()(op2()(op1()(source$)))
```

**Higher-order observables** are observables of observables, e.g. "each search term → an HTTP observable". **Flattening operators** (`switchMap`, `mergeMap`, `concatMap`, `exhaustMap`) subscribe to those inner observables and merge their values into one stream. The choice between them is a *concurrency policy* (see the [Stage 05 overview](./README.md#operator-decision-table)).

### Reading the diagrams

```mermaid
sequenceDiagram
  participant S as Source
  participant Op as map(toUpper)
  participant O as Subscriber
  S->>Op: a
  Op->>O: A
  S->>Op: b
  Op->>O: B
  Note over S,O: time flows top to bottom
  S-->>O: complete
```

Every operator below has a diagram like this. **Time flows from top to bottom.** The columns are the source(s), the operator, and whoever receives the output (template, API, subscriber).

| Arrow | Meaning |
|---|---|
| solid arrow `→` | a value (`next`) is passed along |
| dashed arrow `⇢` | the stream **completes** |
| arrow ending in `✕` | an **error**, a **cancellation/unsubscribe**, or a value that is **dropped/ignored** (the label says which) |
| note box | time passing, waiting, or a rule worth remembering |

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

**Operator** គឺជា function។ មានពីរប្រភេទ៖

- **Creation operator** (`of`, `from`, `fromEvent`, `timer`, `combineLatest`, `forkJoin`) បង្កើត observable ថ្មី។
- **Pipeable operator** (`map`, `filter`, `switchMap`) ប្រើក្នុង `.pipe()`។ វាទទួល observable មួយ ហើយត្រឡប់ observable **ថ្មី** ដោយមិនកែប្រែ source ទេ។

**Flattening operator** ទាំងបួន (`switchMap`, `mergeMap`, `concatMap`, `exhaustMap`) ដោះស្រាយ observable ខាងក្នុង (ឧ. HTTP request ចេញពីពាក្យស្វែងរកនីមួយៗ)។ ការជ្រើសរើសរវាងវាគឺជា **concurrency policy**៖ បោះបង់ការងារចាស់, ដាក់ជាជួរ, ដំណើរការស្របគ្នា ឬមិនអើពើ trigger ថ្មី។

របៀបរៀន៖ សម្រាប់ operator នីមួយៗ ចងចាំ "ការងារតែមួយ" របស់វា, មើល diagram (ពេលវេលាហូរពីលើចុះក្រោម) ហើយភ្ជាប់វាជាមួយករណីជាក់ស្តែងក្នុង Angular។

Operator #1–#34 ជាស្នូលដែលប្រើរៀងរាល់សប្តាហ៍។ Operator #35–#54 (Part 2) ជាកម្រិតទីពីរ ដូចជា `expand` (ទាញគ្រប់ page), `groupBy` (រក្សាលំដាប់តាម key), `pairwise` (ប្រៀបធៀប value មុន/ក្រោយ), `repeat` (poll ដោយមិនជាន់គ្នា) និង `firstValueFrom` (ប្រើជាមួយ `async/await`)។ រៀនស្នូលឱ្យចេះសិន ទើបរៀនកម្រិតនេះ។

## Map of this file

```mermaid
mindmap
  root((Operators))
    Creation
      of / from
      fromEvent
      timer / interval
      defer
      throwError / EMPTY / NEVER
      iif / race
    Combination
      combineLatest
      forkJoin
      merge / concat
      withLatestFrom
      startWith / zip
    Transformation
      map / scan
      switchMap / mergeMap
      concatMap / exhaustMap
      bufferTime / bufferCount
      pairwise / expand / groupBy
      reduce / toArray
    Filtering
      filter
      debounceTime / throttleTime / auditTime
      debounce / sampleTime
      distinctUntilChanged
      take / first / skip
      takeUntil / takeWhile
      skipUntil / skipWhile
      ignoreElements
    Error
      catchError
      retry
      defaultIfEmpty / throwIfEmpty
    Utility
      tap / finalize
      delay / delayWhen / timeout
      repeat
      timestamp / timeInterval
    Multicast
      shareReplay
    Conversion
      firstValueFrom / lastValueFrom
```

---

## A. Creation operators

### 1. `of` — emit fixed values synchronously, then complete

```mermaid
sequenceDiagram
  participant C as Component
  participant Of as of(1, 2, 3)
  C->>Of: subscribe()
  Of->>C: 1
  Of->>C: 2
  Of->>C: 3
  Of-->>C: complete
  Note over C,Of: all synchronous, before subscribe() returns
```

**Real case:** return a fallback or a cached value with the same `Observable` type as an HTTP call.

```ts
search(term: string): Observable<Product[]> {
  if (term.length < 2) return of([]);                       // no request for 1 character
  return this.http.get<Product[]>('/api/products', { params: { q: term } });
}
```

Pitfall: `of([1, 2, 3])` emits **one** array, while `of(1, 2, 3)` emits three numbers.

### 2. `from` — turn an array, Promise, or iterable into an observable

```mermaid
sequenceDiagram
  participant P as Array / Promise
  participant F as from()
  participant C as Component
  Note over P,C: from an array
  P->>F: [a, b, c]
  F->>C: a
  F->>C: b
  F->>C: c
  F-->>C: complete
  Note over P,C: from a Promise
  P->>F: promise resolves v
  F->>C: v
  F-->>C: complete
```

**Real case:** wrap a Promise-based SDK (Firebase, Stripe, `navigator.clipboard`) so it composes with RxJS.

```ts
copyIban(iban: string): Observable<void> {
  return from(navigator.clipboard.writeText(iban)).pipe(
    tap(() => this.toast.success('IBAN copied')),
  );
}
```

Pitfall: `from(promise)` is **not** lazy. The Promise already started when you called the function. Wrap it in `defer` (#5) for laziness and retry support.

### 3. `fromEvent` — DOM/EventTarget events as a stream

```mermaid
sequenceDiagram
  participant Doc as document
  participant F as fromEvent(keydown)
  participant C as Component
  Doc->>F: keydown
  F->>C: KeyboardEvent
  Doc->>F: keydown
  F->>C: KeyboardEvent
  Note over F,C: never completes, so it needs an owner
```

**Real case:** keyboard shortcut `Ctrl+K` opens the command palette.

```ts
constructor() {
  fromEvent<KeyboardEvent>(document, 'keydown').pipe(
    filter(e => (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'),
    tap(e => e.preventDefault()),
    takeUntilDestroyed(),
  ).subscribe(() => this.palette.open());
}
```

Pitfall: for simple element events, the template `(click)` or `host: { '(document:keydown)': '...' }` is simpler. Use `fromEvent` when you need operators (debounce, filter, combine).

### 4. `timer` / `interval` — time-based ticks

```mermaid
sequenceDiagram
  participant T as timer(0, 5000)
  participant C as Component
  T->>C: 0 at 0s
  T->>C: 1 at 5s
  T->>C: 2 at 10s
  Note over T,C: interval(5000) waits 5s before the first tick
  Note over T,C: timer(5000) emits once, then completes
```

**Real case:** poll an order's payment status every 5s, stop when it's final.

```ts
readonly status = toSignal(
  timer(0, 5000).pipe(
    switchMap(() => this.api.paymentStatus(this.orderId())),
    takeWhile(s => s === 'PENDING', true),     // `true` = also emit the final status
  ),
);
```

Also: `timer(3000)` for "hide the toast after 3s", `interval(1000)` for an OTP countdown.

Pitfall: polling with `mergeMap` stacks requests if the server is slower than the interval. Use `switchMap` (drop stale) or `exhaustMap` (skip a tick while busy).

### 5. `defer` — build the observable at subscribe time

```mermaid
sequenceDiagram
  participant A as Subscriber A
  participant B as Subscriber B
  participant D as defer(factory)
  A->>D: subscribe
  D->>D: factory() creates source 1
  D->>A: values from source 1
  B->>D: subscribe
  D->>D: factory() creates source 2
  D->>B: values from source 2
```

**Real case:** read a token at *subscribe* time (not at service creation time), and make a Promise lazy and retryable.

```ts
readonly profile$ = defer(() => from(this.sdk.getProfile()))   // each subscribe/retry calls getProfile again
  .pipe(retry({ count: 2, delay: 500 }));
```

---

## B. Combination operators

### 6. `combineLatest` — latest value from each source, whenever any emits

```mermaid
sequenceDiagram
  participant F as filters$
  participant P as page$
  participant CL as combineLatest
  participant O as Output
  F->>CL: a
  Note over CL: waits, page$ has no value yet
  P->>CL: 1
  CL->>O: [a, 1]
  P->>CL: 2
  CL->>O: [a, 2]
  F->>CL: b
  CL->>O: [b, 2]
```

**Real case:** a product list driven by filters + sort + page.

```ts
readonly filters = signal<Filters>({ category: 'all' });
readonly sort = signal<'price' | 'name'>('name');
readonly page = signal(1);

readonly products = toSignal(
  combineLatest({
    filters: toObservable(this.filters),
    sort: toObservable(this.sort),
    page: toObservable(this.page),
  }).pipe(
    debounceTime(0),                              // coalesce changes made in the same tick
    switchMap(q => this.api.list(q)),
  ),
  { initialValue: [] },
);
```

Pitfall: if one source never emits, nothing is emitted. Give sources an initial value (`startWith`, `BehaviorSubject`, or signals). If all sources are **signals** and the work is synchronous, a `computed` replaces `combineLatest` entirely ([06](./06-rxjs-with-signals.md)). Here, `rxResource` with `params` is also an option.

### 7. `forkJoin` — run in parallel, emit once when **all** complete

```mermaid
sequenceDiagram
  participant U as user$
  participant Ord as orders$
  participant St as stats$
  participant FJ as forkJoin
  participant O as Output
  St->>FJ: s, then complete
  U->>FJ: u, then complete
  Ord->>FJ: o, then complete
  FJ->>O: user u, orders o, stats s
  FJ-->>O: complete
  Note over FJ: if any source errors, the whole forkJoin errors
```

**Real case:** the dashboard loads three independent APIs in parallel and renders once.

```ts
readonly vm = toSignal(
  forkJoin({
    user: this.api.me(),
    orders: this.api.recentOrders(),
    stats: this.api.stats(),
  }),
);
// template: @if (vm(); as vm) { <h1>Hi {{ vm.user.name }}</h1> ... }
```

Pitfalls:
- If **one** fails, the whole `forkJoin` errors. Add `catchError(() => of(fallback))` per source when partial data is acceptable.
- It waits for **completion**. Never use it with `valueChanges`, `interval`, or a `Subject`, because those never complete, so `forkJoin` never emits.

### 8. `merge` — interleave several streams into one

```mermaid
sequenceDiagram
  participant R as Refresh click
  participant I as interval(60s)
  participant M as merge
  participant O as Output
  R->>M: click
  M->>O: click
  I->>M: tick
  M->>O: tick
  R->>M: click
  M->>O: click
  Note over M,O: values pass through in arrival order
```

**Real case:** refresh the inbox when the user clicks Refresh **or** every 60 seconds **or** when the tab becomes visible.

```ts
private readonly refreshClick = new Subject<void>();

readonly inbox = toSignal(
  merge(
    this.refreshClick,
    interval(60_000),
    fromEvent(document, 'visibilitychange').pipe(filter(() => !document.hidden)),
  ).pipe(
    startWith(null),
    exhaustMap(() => this.api.inbox()),        // ignore triggers while a load is in flight
  ),
  { initialValue: [] },
);
```

### 9. `concat` — run streams one after another

```mermaid
sequenceDiagram
  participant Ca as of(cached)
  participant Api as api.orders()
  participant Cc as concat
  participant O as Output
  Cc->>Ca: subscribe first
  Ca->>Cc: cached orders
  Cc->>O: cached orders
  Ca-->>Cc: complete
  Cc->>Api: only now subscribe second
  Api->>Cc: fresh orders
  Cc->>O: fresh orders
  Cc-->>O: complete
```

**Real case:** show cached data immediately, then the fresh server data.

```ts
readonly orders = toSignal(
  concat(
    of(this.cache.get<Order[]>('orders') ?? []),   // instant paint from cache
    this.api.orders().pipe(tap(o => this.cache.set('orders', o))),
  ),
  { initialValue: [] },
);
```

Pitfall: `concat` only moves on once the previous source **completes**.

### 10. `withLatestFrom` — on each source event, attach the latest value of another

```mermaid
sequenceDiagram
  participant F as form value
  participant Cl as Save clicks
  participant W as withLatestFrom
  participant O as Output
  F->>W: f1
  Note over W: stored, nothing emitted
  Cl->>W: click
  W->>O: [click, f1]
  F->>W: f2
  F->>W: f3
  Cl->>W: click
  W->>O: [click, f3]
```

**Real case:** on "Save" click, take the current form value, but *don't* save on every keystroke.

```ts
this.saveClicks$.pipe(
  withLatestFrom(this.form.valueChanges.pipe(startWith(this.form.getRawValue()))),
  map(([, value]) => value),
  exhaustMap(value => this.api.save(value)),
  takeUntilDestroyed(),
).subscribe();
```

With signal-based forms or a signal store, simply read the signal inside the operator: `exhaustMap(() => this.api.save(this.model()))`.

### 11. `startWith` — emit an initial value first

```mermaid
sequenceDiagram
  participant S as api.report()
  participant SW as startWith(loading)
  participant O as Template
  O->>SW: subscribe
  SW->>O: loading (immediately)
  S->>SW: data
  SW->>O: success(data)
```

**Real case:** render a "loading" state before the HTTP result arrives.

```ts
readonly state = toSignal(
  this.api.report(id).pipe(
    map(data => ({ status: 'success', data }) as const),
    catchError(err => of({ status: 'error', message: err.message } as const)),
    startWith({ status: 'loading' } as const),
  ),
  { requireSync: true },          // startWith emits synchronously, so no initialValue needed
);
```

### 12. `zip` — pair the nth value of each source (brief)

```mermaid
sequenceDiagram
  participant A as steps$
  participant B as nextClicks$
  participant Z as zip
  participant O as Output
  A->>Z: step1
  A->>Z: step2
  B->>Z: click1
  Z->>O: [step1, click1]
  B->>Z: click2
  Z->>O: [step2, click2]
  Note over Z: pairs values by index, 1st with 1st, 2nd with 2nd
```

**Real case:** an onboarding tour pairs each step's "Next" click with the next step definition. In real apps it's rare. Prefer `combineLatest`/`forkJoin` unless you truly need index-by-index pairing.

---

## C. Transformation operators

### 13. `map` — transform each value

```mermaid
sequenceDiagram
  participant S as HttpClient
  participant M as map(toModel)
  participant O as Component
  S->>M: AccountDto[]
  M->>O: Account[]
  S-->>O: complete
```

**Real case:** convert API DTOs (snake_case, ISO strings) to UI models at the service boundary.

```ts
getAccounts(): Observable<Account[]> {
  return this.http.get<AccountDto[]>('/api/accounts').pipe(
    map(dtos => dtos.map(d => ({
      id: d.account_id,
      balance: Number(d.balance),
      openedAt: new Date(d.opened_at),
    }))),
  );
}
```

### 14. `scan` — running accumulator (`reduce` that emits every step)

```mermaid
sequenceDiagram
  participant S as page batches
  participant Sc as scan(append, [])
  participant O as Feed
  S->>Sc: page 1 (10 posts)
  Sc->>O: 10 posts
  S->>Sc: page 2 (10 posts)
  Sc->>O: 20 posts
  S->>Sc: page 3 (10 posts)
  Sc->>O: 30 posts
  Note over Sc: keeps state and emits every step
```

**Real case:** an infinite-scroll feed accumulates pages.

```ts
private readonly loadMore = new Subject<void>();

readonly feed = toSignal(
  this.loadMore.pipe(
    startWith(undefined),
    scan(page => page + 1, 0),                       // 1, 2, 3 ...
    concatMap(page => this.api.posts(page)),         // keep page order
    scan((all, batch) => [...all, ...batch], [] as Post[]),
  ),
  { initialValue: [] },
);
```

Also: an undo stack, a running cart total, and a chat message list from websocket events.

### 15. `switchMap` — map to an inner observable, **cancel** the previous one

```mermaid
sequenceDiagram
  participant S as Search terms
  participant Op as switchMap
  participant Api as API
  participant O as Results
  S->>Op: "an"
  Op->>Api: GET ?q=an
  S->>Op: "ang"
  Op-xApi: cancel ?q=an
  Op->>Api: GET ?q=ang
  Api->>Op: results(ang)
  Op->>O: results(ang)
```

**Real case:** typeahead. Only the latest term matters, and a stale response must never overwrite a newer one.

```ts
readonly results = toSignal(
  this.query.valueChanges.pipe(
    map(q => q.trim()),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(q => (q.length < 2 ? of([]) : this.api.search(q))),
  ),
  { initialValue: [] },
);
```

Also: route param → load entity (`paramMap.pipe(switchMap(p => api.get(p.get('id')!)))`), and polling.
Pitfall: don't use it for **writes**. Cancelling the client doesn't undo the server operation.

### 16. `mergeMap` — run inner observables **concurrently**

```mermaid
sequenceDiagram
  participant S as Files
  participant Op as mergeMap(upload, 3)
  participant Api as API
  participant O as Output
  S->>Op: f1, f2, f3, f4
  par slot 1
  Op->>Api: upload f1
  and slot 2
  Op->>Api: upload f2
  and slot 3
  Op->>Api: upload f3
  end
  Note over Op: f4 waits for a free slot
  Api->>Op: f2 done
  Op->>O: f2 done
  Op->>Api: upload f4
  Api->>Op: f1 done
  Op->>O: f1 done
  Note over Op,O: results arrive in completion order, not request order
```

**Real case:** upload 20 selected files, at most 3 at a time.

```ts
uploadAll(files: File[]) {
  return from(files).pipe(
    mergeMap(file => this.api.upload(file), 3),   // concurrency limit = 3
    scan(done => done + 1, 0),
    map(done => Math.round((done / files.length) * 100)),   // progress %
  );
}
```

Pitfall: without a concurrency limit, 500 items open 500 requests.

### 17. `concatMap` — run inner observables **one at a time, in order**

```mermaid
sequenceDiagram
  participant S as Drafts
  participant Op as concatMap
  participant Api as API
  participant O as Output
  S->>Op: v1
  Op->>Api: save v1
  S->>Op: v2
  Note over Op: v2 waits in the queue
  Api->>Op: v1 saved
  Op->>O: v1 saved
  Op->>Api: save v2
  Api->>Op: v2 saved
  Op->>O: v2 saved
```

**Real case:** autosave a document. Each save must finish before the next starts, so the server never receives v3 before v2.

```ts
constructor() {
  this.editor.valueChanges.pipe(
    debounceTime(1000),
    distinctUntilChanged(),
    concatMap(content => this.api.saveDraft(this.docId(), content)),
    takeUntilDestroyed(),
  ).subscribe(() => this.lastSaved.set(new Date()));
}
```

### 18. `exhaustMap` — **ignore** new triggers while busy

```mermaid
sequenceDiagram
  participant S as Pay clicks
  participant Op as exhaustMap
  participant Api as API
  participant O as Output
  S->>Op: click 1
  Op->>Api: POST /pay
  S-xOp: click 2 ignored (busy)
  S-xOp: click 3 ignored (busy)
  Api->>Op: receipt
  Op->>O: receipt
  S->>Op: click 4 (idle again)
  Op->>Api: POST /pay
```

**Real case:** the "Pay now" button. Double-clicks must not charge twice. The same pattern fits login and "Refresh token".

```ts
private readonly payClicks = new Subject<void>();

readonly payment = toSignal(
  this.payClicks.pipe(
    exhaustMap(() =>
      this.api.pay(this.cart(), { idempotencyKey: crypto.randomUUID() }).pipe(
        map(receipt => ({ status: 'paid', receipt }) as const),
        catchError(() => of({ status: 'failed' } as const)),
        startWith({ status: 'paying' } as const),
      ),
    ),
  ),
  { initialValue: { status: 'idle' } as const },
);
// template: <button (click)="payClicks.next()" [disabled]="payment().status === 'paying'">Pay</button>
```

### 19. `bufferTime` — collect values into arrays per time window

```mermaid
sequenceDiagram
  participant S as Events
  participant B as bufferTime(5000)
  participant O as Output
  S->>B: e1
  S->>B: e2
  S->>B: e3
  Note over B: 5s window ends
  B->>O: [e1, e2, e3]
  S->>B: e4
  Note over B: 5s window ends
  B->>O: [e4]
```

**Real case:** batch analytics/telemetry events and send them every 5s (or every 50 events), instead of one request per click.

```ts
@Injectable({ providedIn: 'root' })
export class Telemetry {
  private readonly events = new Subject<TrackEvent>();

  constructor() {
    this.events.pipe(
      bufferTime(5000, null, 50),            // flush every 5s or at 50 events
      filter(batch => batch.length > 0),     // skip empty windows
      concatMap(batch => this.http.post('/api/telemetry', batch)),
      takeUntilDestroyed(),
    ).subscribe();
  }

  track(e: TrackEvent) { this.events.next(e); }
}
```

---

## D. Filtering operators

### 20. `filter` — keep only matching values

```mermaid
sequenceDiagram
  participant R as Router.events
  participant F as filter(NavigationEnd)
  participant O as Analytics
  R-xF: NavigationStart (dropped)
  R-xF: GuardsCheckEnd (dropped)
  R->>F: NavigationEnd
  F->>O: NavigationEnd
```

**Real case:** react only to finished navigations, with a type guard so later operators know the type.

```ts
inject(Router).events.pipe(
  filter((e): e is NavigationEnd => e instanceof NavigationEnd),
  map(e => e.urlAfterRedirects),
  takeUntilDestroyed(),
).subscribe(url => this.analytics.pageView(url));
```

### 21. `debounceTime` — emit after **silence**

```mermaid
sequenceDiagram
  participant U as Keystrokes
  participant D as debounceTime(300)
  participant O as Output
  U->>D: a
  U->>D: an
  U->>D: ang
  Note over D: 300ms of silence
  D->>O: ang
  Note over D: a and an are never emitted
```

**Real case:** typeahead and autosave. Wait until the user stops typing. Also form validation that hits the server ("username available?").

```ts
usernameAvailable(): AsyncValidatorFn {
  return control => timer(400).pipe(                     // debounce inside an async validator
    switchMap(() => this.api.isUsernameFree(control.value)),
    map(free => (free ? null : { taken: true })),
  );
}
```

(Angular re-runs async validators per value and unsubscribes the previous one, so `timer(400)` + `switchMap` acts as a debounce.)

### 22. `throttleTime` — emit the first, then **ignore** for a window

```mermaid
sequenceDiagram
  participant U as Like clicks
  participant T as throttleTime(1000)
  participant O as Output
  U->>T: click 1
  T->>O: click 1
  Note over T: muted for 1s
  U-xT: click 2 ignored
  U-xT: click 3 ignored
  Note over T: window over
  U->>T: click 4
  T->>O: click 4
```

**Real case:** "Like" button spam protection, or tracking a `mousemove` heatmap without flooding.

```ts
this.likeClicks.pipe(
  throttleTime(1000, asyncScheduler, { leading: true, trailing: false }),
  concatMap(() => this.api.like(this.postId())),
  takeUntilDestroyed(),
).subscribe();
```

### 23. `auditTime` — wait for a window, then emit the **latest**

```mermaid
sequenceDiagram
  participant W as resize events
  participant A as auditTime(100)
  participant O as Output
  W->>A: 800px
  Note over A: window starts
  W->>A: 820px
  W->>A: 850px
  Note over A: 100ms later
  A->>O: 850px (the latest)
```

**Real case:** `window` resize → recompute a grid layout with the *final* size of each window.

```ts
readonly columns = toSignal(
  fromEvent(window, 'resize').pipe(
    auditTime(100),
    map(() => (window.innerWidth > 1200 ? 4 : window.innerWidth > 768 ? 2 : 1)),
    distinctUntilChanged(),
  ),
  { initialValue: 1 },
);
```

| Operator | Emits | Best for |
|---|---|---|
| `debounceTime` | latest, after the user **stops** | search, autosave |
| `throttleTime` | **first**, then mutes | button spam, "fire now, then cool down" |
| `auditTime` | **latest**, at the end of each window | resize/scroll position |

### 24. `distinctUntilChanged` — drop consecutive duplicates

```mermaid
sequenceDiagram
  participant S as Query params
  participant D as distinctUntilChanged
  participant O as Output
  S->>D: page 1
  D->>O: page 1
  S-xD: page 1 again (dropped)
  S->>D: page 2
  D->>O: page 2
  S->>D: page 1
  D->>O: page 1 (not a consecutive duplicate)
```

**Real case:** don't refetch when the query object didn't really change.

```ts
this.route.queryParamMap.pipe(
  map(p => ({ page: Number(p.get('page') ?? 1), q: p.get('q') ?? '' })),
  distinctUntilChanged((a, b) => a.page === b.page && a.q === b.q),   // objects need a comparator
  switchMap(params => this.api.list(params)),
);
```

Also `distinctUntilKeyChanged('id')`. Pitfall: without a comparator, new objects are always "different" (reference comparison).

### 25. `take` / `first` — take N values, then complete

```mermaid
sequenceDiagram
  participant S as user$
  participant T as take(1)
  participant G as Guard
  S->>T: user
  T->>G: user
  T-->>G: complete
  T-xS: unsubscribe from source
  Note over S,G: first() is the same, but errors if the source completes empty
```

**Real case:** in a guard or resolver, read the current auth state once.

```ts
export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.user$.pipe(
    filter(u => u !== undefined),          // wait until auth is resolved
    take(1),                               // a guard must complete
    map(u => (u?.roles.includes('admin') ? true : router.createUrlTree(['/forbidden']))),
  );
};
```

`first(predicate?)` = `filter` + `take(1)`, but **errors** (`EmptyError`) if the source completes without a match. Use `take(1)` when "no value" is acceptable.

### 26. `takeUntil` — complete when a notifier emits

```mermaid
sequenceDiagram
  participant S as Price ticks
  participant N as drawerClosed
  participant T as takeUntil
  participant O as Output
  S->>T: tick 1
  T->>O: tick 1
  S->>T: tick 2
  T->>O: tick 2
  N->>T: closed
  T-->>O: complete
  T-xS: unsubscribe from source
```

**Real case:** stop a live price stream when the user closes a drawer (not when the component is destroyed).

```ts
private readonly drawerClosed = new Subject<void>();

openLivePrices() {
  this.feed.ticks$.pipe(
    takeUntil(this.drawerClosed),
    takeUntilDestroyed(this.destroyRef),   // also stop if the component dies first
  ).subscribe(t => this.lastTick.set(t));
}
closeDrawer() { this.drawerClosed.next(); }
```

Rule: put `takeUntil` **last** in the pipe (after flattening operators) so inner subscriptions are also cut. For "until destroyed", use `takeUntilDestroyed()` instead of a hand-made `destroy$` Subject.

### 27. `skip` — ignore the first N values

```mermaid
sequenceDiagram
  participant S as toObservable(theme)
  participant Sk as skip(1)
  participant O as saveTheme
  S-xSk: light (initial value, skipped)
  S->>Sk: dark
  Sk->>O: dark
```

**Real case:** a `BehaviorSubject`/`toObservable` emits its *current* value on subscribe, but you only want to react to *changes*. Example: show "Settings saved" only when the theme actually changes after load.

```ts
toObservable(this.settings.theme).pipe(
  skip(1),                                         // ignore the initial value
  switchMap(theme => this.api.saveTheme(theme)),
  takeUntilDestroyed(),
).subscribe(() => this.toast.success('Theme saved'));
```

---

## E. Error-handling operators

### 28. `catchError` — replace an error with a recovery stream

```mermaid
sequenceDiagram
  participant Api as API
  participant C as catchError
  participant O as Widget
  Api-xC: error 503
  C->>O: error state value
  C-->>O: complete
  Note over C,O: the subscriber never sees the raw error
```

**Real case:** a widget shows a friendly error state while the rest of the page keeps working.

```ts
readonly weather = toSignal(
  this.api.weather(this.city()).pipe(
    map(data => ({ status: 'ok', data }) as const),
    catchError((err: HttpErrorResponse) =>
      of({ status: 'error', message: err.status === 0 ? 'Offline' : 'Unavailable' } as const)),
  ),
);
```

Critical placement rule: on a **long-lived** stream, catch *inside* the flattening operator. Otherwise one failed request kills the outer stream and the search box stops working forever:

```ts
// ❌ after the first HTTP error, valueChanges is unsubscribed for good
query$.pipe(switchMap(q => api.search(q)), catchError(() => of([])))

// ✅ the error is contained to that one request
query$.pipe(switchMap(q => api.search(q).pipe(catchError(() => of([])))))
```

### 29. `retry` — resubscribe after an error (with backoff)

```mermaid
sequenceDiagram
  participant R as retry(count 3)
  participant Api as API
  participant O as Output
  R->>Api: attempt 1
  Api-xR: 503
  Note over R: wait 1s
  R->>Api: attempt 2
  Api-xR: 503
  Note over R: wait 2s
  R->>Api: attempt 3
  Api->>R: rates
  R->>O: rates
```

**Real case:** retry transient failures (network, 503) with exponential backoff, but **not** 4xx errors.

```ts
getRates() {
  return this.http.get<Rate[]>('/api/fx-rates').pipe(
    retry({
      count: 3,
      delay: (err: HttpErrorResponse, attempt) =>
        err.status === 0 || err.status >= 500
          ? timer(2 ** attempt * 500)              // 1s, 2s, 4s
          : throwError(() => err),                 // don't retry 400/401/404
    }),
  );
}
```

Pitfall: retrying a **non-idempotent POST** (payment) can duplicate work unless the backend supports idempotency keys. `retryWhen` is deprecated, so use `retry({ delay })`. Interceptors are a good place for app-wide retry policy.

---

## F. Utility operators

### 30. `tap` — side effects without changing values

```mermaid
sequenceDiagram
  participant S as login()
  participant T as tap
  participant X as session signal
  participant O as Output
  S->>T: session
  T->>X: set(session) as a side effect
  T->>O: session (unchanged)
```

**Real case:** logging, analytics, and writing to a cache or signal mid-pipeline.

```ts
this.api.login(credentials).pipe(
  tap(session => this.session.set(session)),            // side effect
  tap({ error: e => this.logger.warn('login failed', e) }),
);
```

Pitfall: `tap` isn't a place for business logic that should be a `map`, nor for nested `subscribe`.

### 31. `finalize` — run once on complete, error, **or unsubscribe**

```mermaid
sequenceDiagram
  participant O as Component
  participant F as finalize
  participant Api as API
  O->>F: subscribe (loading = true)
  F->>Api: request
  alt completes
  Api-->>F: complete
  else errors
  Api-xF: error
  else cancelled
  O-xF: unsubscribe
  end
  F->>F: loading = false (always runs)
```

**Real case:** always hide the loading spinner, even when the request is cancelled by `switchMap` or the user navigates away.

```ts
readonly loading = signal(false);

load() {
  this.loading.set(true);
  return this.api.report().pipe(finalize(() => this.loading.set(false)));
}
```

### 32. `delay` — shift emissions in time

```mermaid
sequenceDiagram
  participant L as loading$
  participant Sm as switchMap + delay(300)
  participant O as showSpinner
  L->>Sm: true
  Note over Sm: wait 300ms
  Sm->>O: true (spinner shown)
  L->>Sm: false
  Sm->>O: false
  Note over L,O: if false arrives within 300ms, the delayed true is cancelled, so no flash
```

**Real case:** avoid a spinner "flash". Show it only if the request takes more than 300 ms.

```ts
readonly showSpinner = toSignal(
  this.loading$.pipe(
    switchMap(isLoading => (isLoading ? of(true).pipe(delay(300)) : of(false))),
  ),
  { initialValue: false },
);
```

Also: a mock API in development (`of(fakeData).pipe(delay(800))`).

### 33. `timeout` — error if a value doesn't arrive in time

```mermaid
sequenceDiagram
  participant Op as timeout(first 10s)
  participant Api as Bank API
  participant O as Output
  Op->>Api: transfer
  Note over Op: 10s pass, no response
  Op-xApi: unsubscribe
  Op-xO: error, bank did not respond
```

**Real case:** a core-banking call must answer within 10s. Otherwise show "Bank is slow, try later".

```ts
this.api.transfer(req).pipe(
  timeout({
    first: 10_000,
    with: () => throwError(() => new Error('The bank did not respond in time')),
  }),
);
```

`timeout({ each: 30_000 })` on a websocket detects a dead connection (no message for 30s).

---

## G. Multicasting

### 34. `shareReplay` — share one execution, replay the last N values

```mermaid
sequenceDiagram
  participant A as Field 1
  participant B as Field 2 (late)
  participant SR as shareReplay(1)
  participant Api as API
  A->>SR: subscribe
  SR->>Api: GET /countries (once)
  Api->>SR: countries
  SR->>A: countries
  B->>SR: subscribe later
  SR->>B: countries (replayed, no request)
```

**Real case:** the country list is used by 5 form fields on one page. Fetch it once.

```ts
@Injectable({ providedIn: 'root' })
export class ReferenceData {
  readonly countries$ = inject(HttpClient)
    .get<Country[]>('/api/countries')
    .pipe(shareReplay({ bufferSize: 1, refCount: true }));
}
```

The full trade-offs (`share` vs `shareReplay`, `refCount`, cross-user cache) are in [05.2 Subjects](./02-subjects.md#example-5-share-vs-sharereplay-for-real-time-and-http-sources).

---

## Part 2 — 20 more operators you'll meet (#35–#54)

#1–#34 are the core you use every week. The next 20 show up in real codebases often enough that you should recognise them on sight and know their one job. Learn the core first, then this tier.

## H. Creation & conditional

### 35. `throwError` — an observable that errors immediately

```mermaid
sequenceDiagram
  participant Api as HttpClient
  participant I as Interceptor
  participant O as Component
  Api-xI: HttpErrorResponse 403
  I-xO: throwError, AppError FORBIDDEN
```

**Real case:** an HTTP interceptor converts raw `HttpErrorResponse`s into a typed domain error the UI understands.

```ts
export const apiErrorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((err: HttpErrorResponse) =>
      throwError(() => new AppError(
        err.status === 403 ? 'FORBIDDEN' : err.status >= 500 ? 'SERVER' : 'UNKNOWN',
        err.error?.message ?? 'Something went wrong',
      )),
    ),
  );
```

Pitfall: use the **factory** form `throwError(() => err)`. The `throwError(err)` value form is deprecated.

### 36. `EMPTY` / `NEVER` — complete immediately / never emit at all

```mermaid
sequenceDiagram
  participant K as Save shortcut
  participant Ex as exhaustMap
  participant Api as API
  participant O as Output
  K->>Ex: Ctrl+S (form invalid)
  Ex->>Ex: EMPTY completes at once, nothing saved
  K->>Ex: Ctrl+S (form valid)
  Ex->>Api: save
  Api->>Ex: saved
  Ex->>O: saved
  Note over K,O: NEVER would emit nothing and never complete
```

**Real case:** a "Save" shortcut should do nothing when the form is invalid. Returning `EMPTY` inside a flattening operator skips that trigger without breaking the stream.

```ts
this.saveShortcut$.pipe(
  exhaustMap(() => (this.form.invalid ? EMPTY : this.api.save(this.form.getRawValue()))),
  takeUntilDestroyed(),
).subscribe(() => this.toast.success('Saved'));
```

`NEVER` is rare. It's used in tests, or as a placeholder in `switchMap` that keeps a stream "open but silent" (e.g. pause polling while the tab is hidden: `switchMap(visible => visible ? timer(0, 5000) : NEVER)`).

### 37. `iif` — choose between two observables **at subscribe time**

```mermaid
sequenceDiagram
  participant O as Component
  participant I as iif(online?)
  participant Api as API
  participant DB as IndexedDB
  O->>I: subscribe
  alt navigator.onLine
  I->>Api: GET /notes
  Api->>O: notes
  else offline
  I->>DB: loadNotes()
  DB->>O: cached notes
  end
```

**Real case:** offline mode reads from IndexedDB, online mode reads from the API.

```ts
getNotes(): Observable<Note[]> {
  return iif(
    () => navigator.onLine,
    this.http.get<Note[]>('/api/notes').pipe(tap(n => this.db.saveNotes(n))),
    from(this.db.loadNotes()),
  );
}
```

Pitfall: both observables are **created** eagerly (only the subscription is conditional). If creating one is expensive, use `defer(() => cond ? a() : b())`.

### 38. `race` — the first source to emit wins, the others are unsubscribed

```mermaid
sequenceDiagram
  participant Ex as Export request
  participant Ca as Cancel click
  participant R as race
  participant O as Output
  R->>Ex: subscribe
  R->>Ca: subscribe
  Ca->>R: Cancel clicked first
  R-xEx: unsubscribe the loser
  R->>O: cancelled
```

**Real case:** a long report export can be beaten by the user pressing "Cancel". Whichever happens first wins.

```ts
readonly cancelExport = new Subject<void>();

exportReport() {
  return race(
    this.api.exportReport().pipe(map(file => ({ kind: 'done', file }) as const)),
    this.cancelExport.pipe(take(1), map(() => ({ kind: 'cancelled' }) as const)),
  );
}
```

Also: query two API regions or CDN mirrors and use the fastest response.

## I. Transformation

### 39. `pairwise` — emit `[previous, current]`

```mermaid
sequenceDiagram
  participant S as balance$
  participant P as pairwise
  participant O as Delta
  S->>P: 1000
  Note over P: needs two values first
  S->>P: 1120
  P->>O: [1000, 1120] = +120
  S->>P: 1050
  P->>O: [1120, 1050] = -70
```

**Real case:** a balance widget shows the change since the last update ("▲ +120.00"), and a header hides itself when scrolling down.

```ts
readonly balanceDelta = toSignal(
  this.accountSocket.balance$.pipe(
    pairwise(),
    map(([prev, curr]) => curr - prev),
  ),
  { initialValue: 0 },
);

readonly hideHeader = toSignal(
  fromEvent(window, 'scroll').pipe(
    auditTime(0, animationFrameScheduler),
    map(() => window.scrollY),
    pairwise(),
    map(([prev, curr]) => curr > prev && curr > 80),   // scrolling down, past the header
    distinctUntilChanged(),
  ),
  { initialValue: false },
);
```

### 40. `expand` — recursively feed each output back in (paging until done)

```mermaid
sequenceDiagram
  participant E as expand
  participant Api as API
  participant O as Output
  E->>Api: page(null)
  Api->>E: page 1, next = c2
  E->>O: page 1
  E->>Api: page(c2)
  Api->>E: page 2, next = c3
  E->>O: page 2
  E->>Api: page(c3)
  Api->>E: page 3, no next
  E->>O: page 3
  Note over E: returns EMPTY, recursion stops
  E-->>O: complete
```

**Real case:** "Export all transactions" must follow a cursor-paginated API until there's no `nextCursor`.

```ts
fetchAllTransactions(): Observable<Transaction[]> {
  return this.api.transactions(null).pipe(
    expand(page => (page.nextCursor ? this.api.transactions(page.nextCursor) : EMPTY)),
    concatMap(page => page.items),        // flatten each page's array into single items
    toArray(),                            // one array when all pages are done (#43)
  );
}
```

Pitfall: always return `EMPTY` to stop. Otherwise `expand` loops forever. Add `take(maxPages)` as a safety net.

### 41. `groupBy` — split one stream into a sub-stream per key

```mermaid
sequenceDiagram
  participant S as Edits
  participant G as groupBy(docId)
  participant QA as Doc A queue
  participant QB as Doc B queue
  S->>G: A v1
  G->>QA: save A v1
  S->>G: B v1
  G->>QB: save B v1 (parallel with A)
  S->>G: A v2
  G->>QA: A v2 waits for A v1 (concatMap)
```

**Real case:** a multi-document editor autosaves. Saves for the **same** document must be ordered (`concatMap`), but different documents may save in **parallel**.

```ts
this.edits$.pipe(                                       // { docId, content }
  groupBy(edit => edit.docId, {
    duration: group => group.pipe(debounceTime(60_000)), // drop idle groups after 1 min
  }),
  mergeMap(group =>                                      // documents in parallel
    group.pipe(
      debounceTime(800),
      concatMap(edit => this.api.saveDoc(edit.docId, edit.content)),   // ordered per document
    ),
  ),
  takeUntilDestroyed(),
).subscribe();
```

### 42. `reduce` — accumulate and emit **once**, on completion

```mermaid
sequenceDiagram
  participant S as Uploads
  participant R as reduce(sum)
  participant O as Output
  S->>R: 2 MB
  S->>R: 5 MB
  S->>R: 1 MB
  S-->>R: complete
  R->>O: 8 MB
  R-->>O: complete
```

**Real case:** after uploading a batch of files, show the total bytes uploaded.

```ts
uploadBatch(files: File[]) {
  return from(files).pipe(
    mergeMap(f => this.api.upload(f).pipe(map(() => f.size)), 3),
    reduce((total, size) => total + size, 0),
    map(bytes => `${(bytes / 1_048_576).toFixed(1)} MB uploaded`),
  );
}
```

Compare: `scan` (#14) emits every intermediate total (good for a progress bar). `reduce` emits only the final one.

### 43. `toArray` — collect all values into one array on completion

```mermaid
sequenceDiagram
  participant S as Customers (mergeMap)
  participant T as toArray
  participant O as Table
  S->>T: c3
  S->>T: c1
  S->>T: c2
  S-->>T: complete
  T->>O: [c3, c1, c2]
  T-->>O: complete
```

**Real case:** load details for 30 selected customers, at most 4 requests at a time, then render one comparison table.

```ts
readonly comparison = toSignal(
  from(this.selectedIds()).pipe(
    mergeMap(id => this.api.customer(id), 4),
    toArray(),
    map(list => list.sort((a, b) => a.name.localeCompare(b.name))),  // mergeMap order isn't guaranteed
  ),
  { initialValue: [] },
);
```

Pitfall: like `reduce`, it never emits on a source that doesn't complete.

### 44. `bufferCount` — collect values into arrays of N

```mermaid
sequenceDiagram
  participant S as 230 ids
  participant B as bufferCount(50)
  participant Api as bulkDelete
  S->>B: ids 1 to 50
  B->>Api: chunk 1 (50 ids)
  S->>B: ids 51 to 100
  B->>Api: chunk 2 (50 ids)
  S->>B: ids 201 to 230, then complete
  B->>Api: last chunk (30 ids)
```

**Real case:** "Delete 230 selected emails". The API accepts at most 50 ids per call.

```ts
deleteMany(ids: string[]) {
  return from(ids).pipe(
    bufferCount(50),
    concatMap(chunk => this.api.bulkDelete(chunk)),   // one chunk at a time, gentle on the server
  );
}
```

Compare: `bufferTime` (#19) batches by **time**, `bufferCount` by **size**.

## J. Filtering & rate control

### 45. `takeWhile` — emit while a condition holds, then complete

```mermaid
sequenceDiagram
  participant T as timer(0, 1000)
  participant TW as takeWhile(s > 0, true)
  participant O as Countdown
  T->>TW: 60
  TW->>O: 60
  T->>TW: 59
  TW->>O: 59
  Note over T,O: ...
  T->>TW: 0
  TW->>O: 0 (inclusive)
  TW-->>O: complete
```

**Real case:** a 60-second OTP countdown that enables "Resend code" when it reaches 0.

```ts
readonly secondsLeft = toSignal(
  timer(0, 1000).pipe(
    map(i => 60 - i),
    takeWhile(s => s > 0, true),       // `true` = inclusive: also emit the 0
  ),
  { initialValue: 60 },
);
readonly canResend = computed(() => this.secondsLeft() === 0);
```

Pitfall: without `inclusive: true`, the value that fails the check (`0`) is never emitted, so the UI stops at 1.

### 46. `skipUntil` / `skipWhile` — ignore values until something happens

```mermaid
sequenceDiagram
  participant F as form.valueChanges
  participant L as loaded
  participant SU as skipUntil(loaded)
  participant O as Unsaved flag
  F-xSU: patchValue change (skipped)
  L->>SU: loaded
  F->>SU: user edit
  SU->>O: unsaved = true
```

**Real case:** an edit form is patched from the server on load. That `patchValue` emits `valueChanges`, which would wrongly mark the form "unsaved". Skip changes until loading finished.

```ts
private readonly loaded = new Subject<void>();

constructor() {
  this.form.valueChanges.pipe(
    skipUntil(this.loaded),
    takeUntilDestroyed(),
  ).subscribe(() => this.hasUnsavedChanges.set(true));

  this.api.profile().subscribe(p => {
    this.form.patchValue(p);
    this.loaded.next();                   // from now on, edits count
  });
}
```

`skipWhile` real case: ignore the wizard's "back" events while the step index is still `< 1`.

### 47. `sampleTime` — emit the latest value on a fixed clock

```mermaid
sequenceDiagram
  participant G as GPS
  participant S as sampleTime(2000)
  participant O as Map marker
  G->>S: p1
  G->>S: p2
  G->>S: p3
  Note over S: 2s tick
  S->>O: p3
  G->>S: p4
  Note over S: 2s tick
  S->>O: p4
  Note over S: next tick has no new value, nothing sent
```

**Real case:** a delivery-tracking map receives GPS updates many times per second, but the marker only needs to move every 2 seconds.

```ts
readonly driverPosition = toSignal(
  this.tracking.driverGps$(this.orderId()).pipe(sampleTime(2000)),
);
```

Compare: `auditTime` starts its window when a value arrives, while `sampleTime` ticks on a constant clock, which suits steady periodic UI refreshes.

### 48. `debounce` — debounce with a **dynamic** duration

```mermaid
sequenceDiagram
  participant U as Input
  participant D as debounce(dynamic)
  participant O as Search
  U->>D: "ab" (short)
  Note over D: wait 500ms
  D->>O: "ab"
  U->>D: "angular" (long)
  Note over D: wait 250ms
  D->>O: "angular"
  U->>D: Enter
  D->>O: search now (0ms)
```

**Real case:** search waits longer for very short queries (likely still typing), less for longer ones, and **not at all** when the user presses Enter.

```ts
readonly results = toSignal(
  merge(
    this.query.valueChanges.pipe(map(q => ({ q, submit: false }))),
    this.enterPressed$.pipe(map(() => ({ q: this.query.value, submit: true }))),
  ).pipe(
    debounce(({ q, submit }) => (submit ? of(0) : timer(q.length < 4 ? 500 : 250))),
    map(({ q }) => q.trim()),
    distinctUntilChanged(),
    switchMap(q => this.api.search(q)),
  ),
  { initialValue: [] },
);
```

### 49. `ignoreElements` — drop every value, keep only complete/error

```mermaid
sequenceDiagram
  participant P as Prefetch
  participant I as ignoreElements
  participant O as Output
  P->>I: data chunk (dropped)
  P->>I: data chunk (dropped)
  P-->>I: complete
  I-->>O: complete
```

**Real case:** prefetch the next wizard step's data in the background. The page only cares *when* it's done, not the values (they went into a cache).

```ts
readonly nextStepReady = toSignal(
  concat(
    this.api.prefetchStep(this.step() + 1).pipe(tap(d => this.cache.put(d)), ignoreElements()),
    of(true),                              // emit only after the prefetch completed
  ),
  { initialValue: false },
);
```

## K. Utility & error

### 50. `repeat({ delay })` — resubscribe after **completion**

```mermaid
sequenceDiagram
  participant R as repeat(delay 5s)
  participant Api as API
  participant O as Output
  R->>Api: GET status
  Api->>R: RUNNING
  R->>O: RUNNING
  Api-->>R: complete
  Note over R: wait 5s after completion
  R->>Api: GET status
  Api->>R: DONE
  R->>O: DONE
```

**Real case:** polling that **never overlaps**. The next request starts 5s after the previous response, however slow the server is.

```ts
readonly jobStatus = toSignal(
  this.api.jobStatus(this.jobId()).pipe(
    repeat({ delay: 5000 }),
    takeWhile(s => s.state !== 'DONE' && s.state !== 'FAILED', true),
  ),
);
```

Compare: `timer(0, 5000).pipe(switchMap(...))` (#4) fires every 5s *regardless* and cancels slow requests. `repeat({ delay })` waits for each response first. `retry` (#29) resubscribes after an **error**, `repeat` after a **completion**.

### 51. `delayWhen` — delay each value by its own duration

```mermaid
sequenceDiagram
  participant S as Reminders
  participant D as delayWhen(at)
  participant O as Toast
  S->>D: r1 at 10:00
  S->>D: r2 at 09:30
  Note over D: it is 09:30
  D->>O: r2
  Note over D: it is 10:00
  D->>O: r1
```

**Real case:** in-app reminders. Each reminder from the server should pop up at its scheduled time.

```ts
this.api.todayReminders().pipe(
  mergeMap(list => from(list)),
  delayWhen(r => timer(Math.max(0, new Date(r.at).getTime() - Date.now()))),
  takeUntilDestroyed(),
).subscribe(r => this.toast.info(r.text));
```

### 52. `defaultIfEmpty` / `throwIfEmpty` — handle "completed with no value"

```mermaid
sequenceDiagram
  participant S as findBySlug + filter
  participant T as throwIfEmpty
  participant R as Router
  S-->>T: complete, no product
  T-xR: error, not found
  Note over R: catchError redirects to /not-found
  Note over S,R: defaultIfEmpty(x) would emit x instead of erroring
```

**Real case:** a route resolver loads a product. When the API returns nothing (filtered out), the router goes to a 404 page instead of rendering an empty screen.

```ts
export const productResolver: ResolveFn<Product | RedirectCommand> = route => {
  const router = inject(Router);
  return inject(ProductApi).findBySlug(route.paramMap.get('slug')!).pipe(
    filter((p): p is Product => p !== null),
    throwIfEmpty(() => new Error('not found')),
    catchError(() => of(new RedirectCommand(router.parseUrl('/not-found')))),
  );
};
```

`defaultIfEmpty([])` is the gentler version: "a filtered search that matched nothing still shows an empty list".

### 53. `timestamp` / `timeInterval` — attach time information

```mermaid
sequenceDiagram
  participant P as pointerup
  participant TI as timeInterval + filter
  participant O as Double-tap
  P->>TI: tap
  TI-xO: interval 900ms (dropped)
  P->>TI: tap
  TI->>O: interval 220ms, double-tap
```

**Real case:** measure how slow an important API is for real users (latency telemetry), and detect a double-tap on mobile.

```ts
measured<T>(source: Observable<T>, name: string): Observable<T> {
  return defer(() => {
    const started = Date.now();                              // at subscribe time
    return source.pipe(
      timestamp(),                                           // { value, timestamp } at arrival
      tap(({ timestamp }) => this.telemetry.timing(name, timestamp - started)),
      map(({ value }) => value),
    );
  });
}

readonly doubleTap$ = fromEvent(this.card().nativeElement, 'pointerup').pipe(
  timeInterval(),
  filter(e => e.interval < 300),            // two taps within 300 ms
  map(() => true),
);
```

## L. Conversion to Promises

### 54. `firstValueFrom` / `lastValueFrom` — observable → Promise for `async/await`

```mermaid
sequenceDiagram
  participant G as async guard
  participant F as firstValueFrom
  participant S as flags$
  G->>F: await
  F->>S: subscribe
  S->>F: flags
  F-xS: unsubscribe
  F->>G: Promise resolves with flags
  Note over G,S: if flags$ completes empty, it rejects with EmptyError unless defaultValue
```

**Real case:** Promise-based Angular APIs: `provideAppInitializer`, `resource` loaders, and `async` functional guards.

```ts
// app.config.ts: load runtime config before the app starts
provideAppInitializer(async () => {
  const config = inject(ConfigStore);
  config.set(await firstValueFrom(inject(HttpClient).get<AppConfig>('/config.json')));
}),
```

```ts
// guard with async/await
export const featureGuard: CanActivateFn = async route => {
  const flags = await firstValueFrom(inject(FeatureFlags).flags$, { defaultValue: {} as Flags });
  return flags[route.data['feature']] === true || inject(Router).parseUrl('/');
};
```

Pitfalls:
- `toPromise()` is deprecated. Use these instead.
- If the source completes **without** emitting, both reject with `EmptyError` unless you pass `{ defaultValue }`.
- `lastValueFrom` on a stream that never completes (`valueChanges`, `Subject`) **never resolves**.
- Converting loses cancellation, because a Promise can't be unsubscribed. Keep it to one-shot boundaries.

---

## Combining them: two realistic pipelines

### Websocket chat with reconnect, heartbeat, and history

```ts
@Injectable({ providedIn: 'root' })
export class ChatService {
  private readonly socket$ = defer(() => webSocket<ChatEvent>('wss://chat.example.com'));

  readonly messages$ = this.socket$.pipe(
    timeout({ each: 45_000 }),                                    // dead connection → error
    retry({ delay: (_, attempt) => timer(Math.min(30_000, 1000 * 2 ** attempt)) }), // reconnect
    filter((e): e is MessageEvt => e.type === 'message'),
    scan((all, m) => [...all.slice(-199), m], [] as MessageEvt[]),  // keep the last 200
    share(),                                                      // one socket for all views
  );
}
```

### Cancellable, debounced, error-safe search with explicit state

```ts
type SearchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; items: Product[] }
  | { status: 'error' };

readonly state = toSignal(
  this.query.valueChanges.pipe(
    map(q => q.trim()),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(q =>
      q.length < 2
        ? of<SearchState>({ status: 'idle' })
        : this.api.search(q).pipe(
            map(items => ({ status: 'success', items }) as SearchState),
            catchError(() => of<SearchState>({ status: 'error' })),
            startWith<SearchState>({ status: 'loading' }),
          ),
    ),
  ),
  { initialValue: { status: 'idle' } as SearchState },
);
```

## Writing your own operator

The RxJS guide shows two ways. In Angular apps, the `pipe()` form covers almost everything.

```ts
import { pipe, OperatorFunction } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

/** Reusable app-wide policy: trim + debounce + dedupe for search inputs. */
export function searchTerm(ms = 300): OperatorFunction<string, string> {
  return pipe(map(v => v.trim()), debounceTime(ms), distinctUntilChanged());
}

/** Retry only transient HTTP failures with exponential backoff. */
export function retryTransient<T>(count = 3) {
  return retry<T>({
    count,
    delay: (err: HttpErrorResponse, attempt) =>
      err.status === 0 || err.status >= 500 ? timer(2 ** attempt * 500) : throwError(() => err),
  });
}

// usage
this.query.valueChanges.pipe(searchTerm(), switchMap(q => this.api.search(q).pipe(retryTransient())));
```

## Which operator? (decision table)

| Product requirement | Operator(s) |
|---|---|
| wait until the user stops typing | `debounceTime` |
| fire immediately, then cool down | `throttleTime` |
| at most once per frame/window, keep the latest | `auditTime` |
| new request should cancel the old one | `switchMap` |
| run all, in parallel (with a limit) | `mergeMap(fn, n)` |
| run all, strictly in order | `concatMap` |
| ignore clicks while busy | `exhaustMap` |
| load several things, render once all are done | `forkJoin` |
| recompute when any input changes | `combineLatest` (or `computed`/`rxResource` with signals) |
| take a snapshot of X when Y happens | `withLatestFrom` |
| several triggers for the same action | `merge` |
| cached first, then fresh | `concat` |
| accumulate (feed, totals, undo) | `scan` |
| batch many events into one request | `bufferTime` |
| show a loading state first | `startWith` |
| always clean up (spinner) | `finalize` |
| recover from an error | `catchError` (inside the flattening operator) |
| transient failure → try again | `retry({ count, delay })` |
| fail if too slow | `timeout` |
| one request, many readers | `shareReplay({ bufferSize: 1, refCount: true })` |
| stop on an event | `takeUntil` / `takeUntilDestroyed` |
| one value then done (guards) | `take(1)` / `first()` |
| skip this trigger without breaking the stream | return `EMPTY` from the flattening operator |
| turn a failure into a typed error | `catchError` + `throwError(() => new AppError())` |
| pick cache vs network at subscribe time | `iif` (or `defer`) |
| first of two sources wins (fastest mirror, user cancel) | `race` |
| compare previous vs current value | `pairwise` |
| follow pagination until the end | `expand` + `EMPTY` |
| ordered per key, parallel across keys | `groupBy` + `mergeMap` + `concatMap` |
| one final total / one final array | `reduce` / `toArray` |
| chunks of N items per request | `bufferCount` |
| countdown that stops at 0 | `takeWhile(pred, true)` |
| ignore values until ready | `skipUntil` / `skipWhile` |
| refresh UI on a fixed clock | `sampleTime` |
| debounce time depends on the value | `debounce` |
| only care that it finished | `ignoreElements` |
| poll without overlapping requests | `repeat({ delay })` |
| delay each item by its own time | `delayWhen` |
| completed with no value → default or error | `defaultIfEmpty` / `throwIfEmpty` |
| measure latency / detect double-taps | `timestamp` / `timeInterval` |
| `await` an observable (initializer, guard, `resource`) | `firstValueFrom` / `lastValueFrom` |

## What developers often miss

1. **`catchError` placement decides whether the stream survives.** Catch inside the inner observable on long-lived streams.
2. **`forkJoin` needs completing sources.** It never emits for `valueChanges`/`Subject`.
3. **`combineLatest` waits for every source's first value.**
4. **`takeUntil` should be last**, or inner subscriptions created after it can leak.
5. **`distinctUntilChanged` compares by reference.** Pass a comparator for objects.
6. **`first()` throws on empty completion. `take(1)` doesn't.**
7. **`from(promise)` is eager.** Use `defer(() => promise())` for laziness/retry.
8. **`mergeMap` without a concurrency limit** can flood the server.
9. **Retrying POSTs** needs backend idempotency.
10. **`expand` needs a stop condition.** Return `EMPTY`, and add `take(maxPages)` as a safety net.
11. **`reduce`, `toArray`, `last`, and `lastValueFrom` wait for completion.** On `valueChanges` or a `Subject` they never emit or resolve.
12. **`firstValueFrom` rejects with `EmptyError`** if the source completes without a value. Pass `{ defaultValue }` when "nothing" is valid.
13. **`iif` creates both branches eagerly.** Only the subscription is conditional.

## Exercises

- [ ] Build the dashboard with `forkJoin`, making one widget's failure non-fatal.
- [ ] Implement infinite scroll with `scan` + `concatMap`, triggered by an `IntersectionObserver` observable ([05.1 exercise](./01-observable-observer-subscription.md#exercises)).
- [ ] Implement "Pay" with `exhaustMap` and prove (with a delayed mock API) that a triple click sends one request.
- [ ] Create `retryTransient()` and unit-test that it retries 503 but not 404.
- [ ] Rewrite a nested `subscribe` in your project with one flattening operator.
- [ ] "Export all": fetch every page of a cursor-paginated mock API with `expand`, then build a CSV with `toArray`.
- [ ] Multi-document autosave with `groupBy`: prove that saves for one doc stay ordered while two docs save in parallel.
- [ ] OTP countdown with `takeWhile(…, true)` that enables a "Resend code" button at 0.

## Check yourself

<details>
<summary>Q1: Autosave sends v2 and v3 in quick succession. v2 is slow. Which operator guarantees the server ends with v3?</summary>

`concatMap`: v3 waits until v2 finishes. `mergeMap` could let v2 finish last and overwrite v3. `switchMap` would cancel v2 on the client but the server may still apply it after v3.

</details>

<details>
<summary>Q2: Why does a search box stop responding after the first API error?</summary>

`catchError` was placed on the outer stream. The error terminated the `switchMap` chain and unsubscribed from `valueChanges`. Move `catchError` inside the inner `api.search(q).pipe(...)`.

</details>

<details>
<summary>Q3: <code>debounceTime</code>, <code>throttleTime</code>, or <code>auditTime</code> for a "Like" button?</summary>

`throttleTime` with `{ leading: true, trailing: false }`: the first click acts instantly, and spam during the window is ignored. `debounceTime` would delay the like until clicking stops.

</details>

<details>
<summary>Q4: Your <code>forkJoin([user$, settings$])</code> never emits. <code>settings$</code> comes from a <code>BehaviorSubject</code>. Why?</summary>

`forkJoin` emits only when every source **completes**, and a `BehaviorSubject` never completes. Use `combineLatest`, or add `take(1)` to `settings$` if one snapshot is enough.

</details>

<details>
<summary>Q5: Name the operator: "show cached orders instantly, then replace with server data".</summary>

`concat(of(cached), api.orders())`, or `startWith(cached)` on the HTTP stream.

</details>

<details>
<summary>Q6: Polling with <code>timer(0, 5000).pipe(switchMap(...))</code> vs <code>api.status().pipe(repeat({ delay: 5000 }))</code>: what's the difference when the server takes 8 seconds?</summary>

The `timer` version fires every 5s regardless, so `switchMap` cancels each slow request and you may never get a response. `repeat({ delay })` waits for each response to complete, then waits 5s, so requests never overlap.

</details>

<details>
<summary>Q7: Which operator fetches all pages of a cursor API, and how does it stop?</summary>

`expand(page => page.nextCursor ? api.page(page.nextCursor) : EMPTY)`. Returning `EMPTY` ends the recursion.

</details>

<details>
<summary>Q8: <code>await firstValueFrom(results$)</code> throws <code>EmptyError</code>. Why, and how do you fix it?</summary>

`results$` completed without emitting (for example, a `filter` removed everything). Pass `{ defaultValue: [] }`, or add `defaultIfEmpty([])` to the stream.

</details>

## Review again

Cover the decision table and, for each requirement, name the operator. Then draw the diagrams of the four flattening operators from memory (source, operator, API, output, top to bottom). Revisit in 1 day, 1 week, and 1 month. Interleave practice: mix filtering, flattening, and error questions in one session instead of drilling one category at a time.

## References

- RxJS guide — Operators: https://rxjs.dev/guide/operators
- RxJS API reference: https://rxjs.dev/api
- RxJS — `retry` config: https://rxjs.dev/api/operators/retry
- RxJS — `timeout` config: https://rxjs.dev/api/operators/timeout
- Angular — HttpClient: https://angular.dev/guide/http
