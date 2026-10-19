# 05.2 — Subjects and Multicasting (in Angular)

Target: **Angular 22.x + RxJS 7.8.x**. Back to the [Stage 05 overview](./README.md). Prerequisite: [05.1 Observable, Observer, Subscription](./01-observable-observer-subscription.md).

## Goal

Know when a Subject is the right tool, which of the four variants fits, how `share`/`shareReplay` multicast a cold source, and when a **signal** should replace the Subject entirely.

## English explanation

A plain observable is **unicast**: each subscriber gets its own execution. A **Subject** is **multicast**: it keeps a list of observers and forwards every value to all of them, just like an event emitter.

A Subject is *both*:

- an **Observable**: you can `subscribe` to it;
- an **Observer**: it has `next`, `error`, and `complete`, so you can push values into it, or even pass it as the observer of another observable.

| Variant | What a late subscriber gets | Typical Angular use |
|---|---|---|
| `Subject<T>` | nothing from the past, only future values | events/commands: "refresh clicked", "cart changed", "save requested" |
| `BehaviorSubject<T>(initial)` | the **current** value immediately, then future ones | legacy state store (current user, theme), anything that "always has a value" |
| `ReplaySubject<T>(n, windowMs?)` | the last `n` values (optionally only those newer than `windowMs`) | recent notifications, last N log lines, chat history buffer |
| `AsyncSubject<T>` | only the **last** value, and only after `complete()` | one-time async initialization result (rare, `shareReplay` usually wins) |

`Subject<void>` is the "the event happened, there's no payload" variant: `refresh$.next()`.

### Multicasting a cold source

You rarely need to wire up a Subject by hand for sharing. Use operators:

- `share()` shares one execution among the *current* subscribers. A late subscriber misses earlier values. When everyone unsubscribes, the source is unsubscribed (reset).
- `shareReplay({ bufferSize: 1, refCount: true })` is like `share` plus replaying the last value to late subscribers. It's the usual choice for "fetch once, many readers".
- `refCount: true` means: unsubscribe from the source when the subscriber count drops to 0. With `refCount: false` (the default!), the source stays subscribed forever, which can leak for infinite sources.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Observable ធម្មតាជា **unicast**៖ subscriber នីមួយៗមាន execution ផ្ទាល់ខ្លួន។ **Subject** ជា **multicast**៖ វាផ្ញើ value ទៅ subscriber ទាំងអស់ក្នុងពេលតែមួយ ដូច event emitter។

Subject ជា Observable ផង (អាច `subscribe`) និង Observer ផង (អាចហៅ `next` ដើម្បីបញ្ចូល value)។

- `Subject`៖ subscriber ថ្មីមិនទទួល value ចាស់ទេ។ ល្អសម្រាប់ event ដូចជា "ចុចប៊ូតុង refresh"។
- `BehaviorSubject`៖ មាន value បច្ចុប្បន្នជានិច្ច ហើយ subscriber ថ្មីទទួលវាភ្លាមៗ។ ពីមុនគេប្រើវាជា store ប៉ុន្តែឥឡូវ **signal** ល្អជាងសម្រាប់ state ធម្មតា។
- `ReplaySubject`៖ ចាក់ value ចុងក្រោយ N ឡើងវិញ។
- `AsyncSubject`៖ ផ្ញើតែ value ចុងក្រោយ នៅពេល `complete()`។

ដើម្បីចែករំលែក HTTP request មួយទៅអ្នកអានច្រើន សូមប្រើ `shareReplay({ bufferSize: 1, refCount: true })` ជំនួសការសរសេរ Subject ដោយដៃ។ ត្រូវប្រយ័ត្ន៖ `shareReplay` គឺជាការសម្រេចចិត្តអំពី cache (រយៈពេល, invalidation, user scope)។

## Mental model

```mermaid
flowchart LR
    subgraph Unicast["Cold observable (unicast)"]
      S1[Subscriber A] --> E1[execution 1]
      S2[Subscriber B] --> E2[execution 2]
    end
    subgraph Multicast["Subject (multicast)"]
      P[one producer] --> SUB((Subject))
      SUB --> A[Subscriber A]
      SUB --> B[Subscriber B]
      SUB --> C[Subscriber C]
    end
```

## Example 1: `Subject` as an event channel ("cart changed")

Real case: the product page adds an item, and the header badge plus the mini-cart drawer must refresh their data.

```ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject, Observable, startWith, switchMap, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly http = inject(HttpClient);

  // private writer, public reader
  private readonly changed = new Subject<void>();
  readonly changed$ = this.changed.asObservable();

  add(productId: string, qty: number): Observable<Cart> {
    return this.http.post<Cart>('/api/cart/items', { productId, qty }).pipe(
      tap(() => this.changed.next()),       // announce after success
    );
  }

  // every reader refetches when the cart changes
  readonly cart$ = this.changed$.pipe(
    startWith(undefined),                   // load once at start
    switchMap(() => this.http.get<Cart>('/api/cart')),
  );
}
```

- `asObservable()` hides `next()` from consumers, so only the service can announce changes. This is the **"private Subject, public Observable"** rule.
- `Subject<void>` because only the fact of a change matters, not a payload.

## Example 2: `BehaviorSubject` store (legacy pattern) → signal (modern)

Real case: the current user is read by the navbar, guards, and the profile page.

```ts
// ❌ Legacy (still common in older codebases): BehaviorSubject store
@Injectable({ providedIn: 'root' })
export class SessionStoreLegacy {
  private readonly userSubject = new BehaviorSubject<User | null>(null);
  readonly user$ = this.userSubject.asObservable();
  readonly isLoggedIn$ = this.user$.pipe(map(u => u !== null));

  setUser(u: User | null) { this.userSubject.next(u); }
  get snapshot() { return this.userSubject.value; }   // synchronous read
}
```

```ts
// ✅ Modern: signal store, same capabilities, less ceremony
@Injectable({ providedIn: 'root' })
export class SessionStore {
  private readonly _user = signal<User | null>(null);
  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._user() !== null);

  setUser(u: User | null) { this._user.set(u); }
}
```

Why the signal wins here: the data is *synchronous state that always has a value*. A signal gives a current value (`user()`), derived values (`computed`), and fine-grained template updates, with no subscriptions to own. If another part of the app needs an observable, expose `toObservable(this.user)` (see [06-rxjs-with-signals.md](./06-rxjs-with-signals.md)).

When `BehaviorSubject` still makes sense: library code that must stay framework-agnostic, or a value that feeds directly into RxJS timing operators (`debounceTime`, `switchMap`) and is never read synchronously.

## Example 3: `ReplaySubject` for recent notifications

Real case: a toast center opened *after* a few toasts fired should still show the last 5 from the past 30 seconds.

```ts
@Injectable({ providedIn: 'root' })
export class ToastBus {
  private readonly toasts = new ReplaySubject<Toast>(5, 30_000); // last 5, max 30s old
  readonly toasts$ = this.toasts.asObservable();

  show(t: Toast) { this.toasts.next(t); }
}
```

```ts
@Component({ selector: 'app-toast-center', template: `
  @for (t of recent(); track t.id) { <div role="status">{{ t.text }}</div> }
`})
export class ToastCenter {
  readonly recent = toSignal(
    inject(ToastBus).toasts$.pipe(scan((all, t) => [t, ...all].slice(0, 5), [] as Toast[])),
    { initialValue: [] },
  );
}
```

## Example 4: `AsyncSubject` (rare) vs `shareReplay`

Real case: load a one-time runtime configuration and let many callers await it.

```ts
// AsyncSubject version: emits only once the load completes
private readonly config = new AsyncSubject<AppConfig>();
load() { this.http.get<AppConfig>('/config.json').subscribe(this.config); } // Subject as observer!
readonly config$ = this.config.asObservable();
```

```ts
// Usually simpler and lazy: shareReplay
readonly config$ = this.http.get<AppConfig>('/config.json').pipe(shareReplay(1));
```

Notice `subscribe(this.config)`. Because a Subject *is* an observer, it can subscribe to a source directly. That's the essence of multicasting.

In modern Angular, startup config usually goes through `provideAppInitializer(() => ...)`, so components never wait for it.

## Example 5: `share` vs `shareReplay` for real-time and HTTP sources

```ts
@Injectable({ providedIn: 'root' })
export class PriceFeed {
  private readonly socket = webSocket<PriceTick>('wss://example.com/prices');

  // Live ticks: share one socket among current listeners.
  // Late subscribers don't need old ticks. When the last listener leaves, the socket closes.
  readonly ticks$ = this.socket.pipe(share());

  // Reference data: fetch once, replay to everyone, drop when nobody listens.
  readonly currencies$ = inject(HttpClient)
    .get<Currency[]>('/api/currencies')
    .pipe(shareReplay({ bufferSize: 1, refCount: true }));
}
```

| Need | Operator |
|---|---|
| live events, no history needed | `share()` |
| late subscribers need the last value; source can stop when unused | `shareReplay({ bufferSize: 1, refCount: true })` |
| app-lifetime cache that must survive having zero subscribers | `shareReplay({ bufferSize: 1, refCount: false })`, **only** for finite sources like one HTTP call |
| fine-grained reset control | `share({ connector: () => new ReplaySubject(1), resetOnError: true, resetOnComplete: false, resetOnRefCountZero: true })` |

## Example 6: cache invalidation with a Subject trigger

Real case: a cached product list must refresh after an admin edit, and must **not** leak between users after logout.

```ts
@Injectable({ providedIn: 'root' })
export class ProductCatalog {
  private readonly http = inject(HttpClient);
  private readonly reload = new Subject<void>();

  readonly products$ = this.reload.pipe(
    startWith(undefined),
    switchMap(() => this.http.get<Product[]>('/api/products')),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  refresh() { this.reload.next(); }
}
```

Call `refresh()` after a save, and on logout (or provide the service at route/component level so it's destroyed with the user's session).

## What developers often miss

1. **Expose `asObservable()`, not the Subject.** Otherwise any component can call `next()` and corrupt shared state.
2. **A completed or errored Subject is dead.** Future `next()` calls are ignored, and new subscribers immediately get the terminal notification.
3. **`shareReplay(1)` defaults to `refCount: false`.** On an infinite source (websocket, `interval`) the source runs forever even after every component is gone.
4. **`shareReplay` in a root service is a cross-user cache.** After logout, the next user can see the previous user's data unless you reset it.
5. **`BehaviorSubject.value` invites imperative code.** If you read `.value` everywhere, a signal is the better fit.
6. **A Subject used only to bridge an `@Input` setter is outdated.** Use `input()` + `computed`/`toObservable`.
7. **Calling `next()` synchronously inside a subscriber of the same Subject** causes re-entrancy bugs. Keep the flow one-directional.

## Exercises

- [ ] Build `CartService` with `Subject<void>` + `switchMap`, and prove that the header badge updates after `add()`.
- [ ] Migrate a `BehaviorSubject` store to a signal store, keeping a `user$ = toObservable(user)` for one RxJS consumer.
- [ ] Show the `shareReplay(1)` leak: share an `interval(1000)` with `tap(console.log)`, destroy all subscribers, and watch it keep logging. Then fix it with `refCount: true`.
- [ ] Implement a 5-item / 30-second toast replay with `ReplaySubject`.

## Check yourself

<details>
<summary>Q1: A modal component subscribes to <code>ToastBus</code> after 3 toasts fired. With <code>Subject</code>, how many does it see? With <code>ReplaySubject(5)</code>?</summary>

With `Subject`, none of the past ones, only future toasts. With `ReplaySubject(5)`, all 3 past toasts immediately, then future ones.

</details>

<details>
<summary>Q2: Why is <code>shareReplay(1)</code> on a websocket stream dangerous?</summary>

`shareReplay(1)` uses `refCount: false` by default, so the socket subscription is never torn down even when no component listens anymore. That's a leaked connection. Use `share()` or `shareReplay({ bufferSize: 1, refCount: true })`.

</details>

<details>
<summary>Q3: What's the modern replacement for a <code>BehaviorSubject</code> that holds "current theme"?</summary>

A `signal<Theme>()` in a service, with `computed` for derived values. Expose `toObservable()` only where an RxJS pipeline needs it.

</details>

<details>
<summary>Q4: Why can a Subject be passed directly to <code>source.subscribe(subject)</code>?</summary>

A Subject implements the Observer interface (`next`, `error`, `complete`), so it can be the observer of another observable and re-broadcast every notification to its own subscribers.

</details>

## Review again

Without looking, draw the unicast vs multicast diagram and fill in the "what a late subscriber gets" table. Redo Q1–Q4. Revisit in 1 day, 1 week, and 1 month.

## References

- RxJS guide — Subject: https://rxjs.dev/guide/subject
- RxJS API — `share`: https://rxjs.dev/api/operators/share
- RxJS API — `shareReplay`: https://rxjs.dev/api/operators/shareReplay
- Angular — Signals: https://angular.dev/guide/signals
