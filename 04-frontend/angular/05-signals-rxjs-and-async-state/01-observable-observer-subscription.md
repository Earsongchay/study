# 05.1 — Observable, Observer, and Subscription (in Angular)

Target: **Angular 22.x + RxJS 7.8.x**. Back to the [Stage 05 overview](./README.md).

## Goal

Know exactly what happens when an Angular app creates, subscribes to, runs, and disposes of an observable. Every operator, subject, and signal bridge in the later files builds on these three objects.

## English explanation

The three pieces form one contract:

- An **Observable** is a *recipe* for producing values over time. It is **lazy**: writing `this.http.get(...)` sends nothing. The recipe runs only when someone subscribes, and it runs **once per subscriber**.
- An **Observer** is the *consumer*. It is an object with up to three callbacks: `next(value)`, `error(err)`, and `complete()`.
- A **Subscription** is the *running execution*. Its main job is `unsubscribe()`, which stops the execution and runs its teardown (clear timers, remove listeners, abort the HTTP request).

### Pull vs push

| | Single value | Multiple values |
|---|---|---|
| **Pull** (the consumer asks) | `function` | `Iterator` / generator |
| **Push** (the producer decides) | `Promise` | **`Observable`** |

A function returns one value synchronously when you call it. An observable is like a function that can "return" many values, either synchronously or asynchronously, and you "call" it by subscribing. Unlike a Promise, it is lazy, it can emit more than once, and it can be cancelled.

### The four lifecycle phases

1. **Creating**: `new Observable(subscriber => { ... })` or a creation function (`of`, `from`, `fromEvent`, `http.get`).
2. **Subscribing**: `obs.subscribe(observer)` runs the producer function for this one subscriber.
3. **Executing**: the producer sends any number of `next` notifications, then at most one `error` **or** `complete`. After either of those, nothing more is delivered.
4. **Disposing**: `subscription.unsubscribe()` (or `error`/`complete`) runs the teardown function the producer returned.

Grammar of an execution: `next*(error|complete)?`

### Cold vs hot

- **Cold**: each subscriber gets its *own* producer. `HttpClient.get`, `of`, `from`, `interval`, and `timer` are cold. Subscribing twice to an HTTP observable sends **two requests**.
- **Hot**: subscribers share an existing producer that runs whether or not anyone is listening. `fromEvent(document, 'click')` (the DOM produces the events), `Router.events`, a `Subject`, and a websocket shared through `share()` are hot.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

**Observable** ជា "រូបមន្ត" សម្រាប់ផលិត value តាមពេលវេលា។ វា **lazy**៖ ការសរសេរ `this.http.get(...)` មិនទាន់ផ្ញើ request ទេ។ រូបមន្តដំណើរការតែពេលមានគេ `subscribe` ហើយដំណើរការ **ម្តងសម្រាប់ subscriber នីមួយៗ**។

**Observer** ជាអ្នកទទួល value។ វាមាន callback បី៖ `next` (ទទួល value), `error` (បរាជ័យ ហើយបញ្ចប់ stream) និង `complete` (បញ្ចប់ធម្មតា)។

**Subscription** ជាការដំណើរការ (execution) ដែលកំពុងរត់។ `unsubscribe()` បញ្ឈប់វា ហើយរត់ teardown ដូចជា clear timer, ដក event listener ឬ abort HTTP request។

**Cold** មានន័យថា subscriber នីមួយៗទទួលបាន producer ផ្ទាល់ខ្លួន (subscribe HTTP ពីរដង = request ពីរ)។ **Hot** មានន័យថា subscriber ចែករំលែក producer តែមួយ ដូចជា DOM event, `Router.events` ឬ `Subject`។

នៅក្នុង Angular, subscription គ្រប់មួយត្រូវមានម្ចាស់ (owner)៖ `async` pipe, `toSignal` ឬ `takeUntilDestroyed`។ បើគ្មានម្ចាស់ទេ subscription អាច leak (រត់បន្តបន្ទាប់ពី component ត្រូវបានបំផ្លាញ)។

## Mental model

```mermaid
sequenceDiagram
    participant C as Component
    participant O as Observable (recipe)
    participant P as Producer (runs per subscriber)
    C->>O: subscribe(observer)
    O->>P: run producer function
    P-->>C: next(v1)
    P-->>C: next(v2)
    C->>P: unsubscribe() (component destroyed)
    P->>P: teardown: clear timer / abort XHR / remove listener
```

## Example 1: creating your own observable (wrapping `ResizeObserver`)

Real case: a dashboard chart has to re-layout when its *container* (not the window) changes size. The browser API is callback-based, so we wrap it in an observable that cleans up after itself.

```ts
import { Observable } from 'rxjs';

export function elementSize$(el: HTMLElement): Observable<DOMRectReadOnly> {
  return new Observable<DOMRectReadOnly>(subscriber => {
    // 1. Producer: starts only when someone subscribes
    const ro = new ResizeObserver(entries => {
      subscriber.next(entries[0].contentRect);   // push a value
    });
    ro.observe(el);

    // 2. Teardown: runs on unsubscribe, error, or complete
    return () => ro.disconnect();
  });
}
```

```ts
import { Component, ElementRef, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, map } from 'rxjs';

@Component({
  selector: 'app-sales-chart',
  template: `<p>Chart width: {{ width() }}px</p>`,
})
export class SalesChart {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  // toSignal subscribes now and unsubscribes when the component is destroyed,
  // so ro.disconnect() runs automatically.
  readonly width = toSignal(
    elementSize$(this.host.nativeElement).pipe(
      debounceTime(100),
      map(rect => Math.round(rect.width)),
    ),
    { initialValue: 0 },
  );
}
```

**Code explanation**

- The `ResizeObserver` doesn't exist until a subscription starts. If two components subscribe, two `ResizeObserver`s are created. That is the cold behavior.
- The returned teardown function is the most important line. Without it, every destroyed chart would leave a `ResizeObserver` running.
- `toSignal` owns the subscription, so we never write `unsubscribe()` by hand.

## Example 2: the observer object (and partial observers)

Real case: export a report and show a toast for each outcome.

```ts
this.reportApi.exportCsv(filters).subscribe({
  next: blob => this.download(blob, 'sales.csv'),
  error: (err: HttpErrorResponse) => this.toast.error(`Export failed (${err.status})`),
  complete: () => this.toast.success('Export finished'),
});
```

- You can pass a **partial observer** with only the callbacks you need, e.g. `{ next }` or `{ error }`. Missing callbacks are simply skipped.
- `subscribe(value => ...)` (a single function) is shorthand for `{ next: fn }`.
- ❌ Avoid the deprecated positional form `subscribe(nextFn, errorFn, completeFn)`. Use the object form.
- For HTTP, `complete` fires right after the single `next`. For `valueChanges` or `Router.events`, `complete` never fires while the app is running. Don't put "done" logic in `complete` for endless streams.

## Example 3: Subscription, `unsubscribe`, and `add`

Real case: a live-ops page polls server health and also listens to a websocket. Both must stop when the user leaves.

```ts
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { Subscription, interval, switchMap } from 'rxjs';

@Component({ selector: 'app-live-ops', template: `...` })
export class LiveOps implements OnInit {
  private readonly api = inject(OpsApi);
  private readonly socket = inject(OpsSocket);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const root = new Subscription();

    root.add(
      interval(10_000).pipe(switchMap(() => this.api.health()))
        .subscribe(h => this.updateHealth(h)),
    );
    root.add(this.socket.alerts$.subscribe(a => this.pushAlert(a)));

    // One call tears down both children
    this.destroyRef.onDestroy(() => root.unsubscribe());
  }
}
```

- `parent.add(child)` groups subscriptions so one `unsubscribe()` stops them all. `parent.remove(child)` undoes the grouping.
- `add` also accepts a plain teardown function: `root.add(() => chart.destroy())`.
- In modern Angular, the shorter way is usually `takeUntilDestroyed()` (next example). `Subscription.add` is still useful in services and non-Angular code.

## Example 4: who owns the subscription in Angular?

Every subscription needs an owner that ends it. Prefer these, in this order:

```ts
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-user-menu',
  imports: [AsyncPipe],
  template: `
    <!-- (a) async pipe: subscribes on render, unsubscribes on destroy -->
    @if (notifications$ | async; as list) { <span>{{ list.length }}</span> }

    <!-- (b) toSignal: subscription owned by the injection context -->
    <span>{{ user()?.name }}</span>
  `,
})
export class UserMenu {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly analytics = inject(Analytics);

  readonly notifications$ = inject(NotificationApi).unread$;
  readonly user = toSignal(this.auth.user$);

  constructor() {
    // (c) takeUntilDestroyed: for imperative side effects (analytics, focus, scroll)
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      takeUntilDestroyed(),          // inside the constructor = injection context
    ).subscribe(e => this.analytics.pageView(e.urlAfterRedirects));
  }
}
```

| Owner | Use when | Ends when |
|---|---|---|
| `toSignal` | the template/code needs the *current value* | the injector (component/service) is destroyed |
| `async` pipe | you keep an observable in the template (older code, `@if (x$ \| async)`) | the view is destroyed |
| `takeUntilDestroyed()` | imperative side effects (`subscribe` with logging, focus, navigation) | the component/directive/service is destroyed |
| nothing needed | the stream completes on its own *and* late arrival is harmless (one-shot HTTP in a service method) | it completes |

> `takeUntilDestroyed()` without arguments only works in an injection context (field initializer or constructor). In `ngOnInit` or a click handler, pass `takeUntilDestroyed(this.destroyRef)`.

## Example 5: cold HTTP surprises (real bug)

```ts
@Component({
  imports: [AsyncPipe],
  template: `
    <h1>{{ (product$ | async)?.name }}</h1>
    <p>{{ (product$ | async)?.price }}</p>   <!-- second subscription -->
  `,
})
export class ProductPage {
  readonly product$ = inject(ProductApi).getById(inject(ActivatedRoute).snapshot.params['id']);
}
```

DevTools shows **two** `GET /products/42` requests, because each `async` pipe subscribes to a cold observable. Fixes, best first:

```ts
// ✅ one subscription, many reads
readonly product = toSignal(this.api.getById(id));
// template: {{ product()?.name }} {{ product()?.price }}

// ✅ or one async pipe with an alias
// @if (product$ | async; as p) { <h1>{{ p.name }}</h1><p>{{ p.price }}</p> }

// ✅ or share the execution (see 02-subjects.md for shareReplay details)
readonly product$ = this.api.getById(id).pipe(shareReplay({ bufferSize: 1, refCount: true }));
```

## Example 6: hot sources you meet daily

```ts
// Form control: hot-ish, never completes, emits on every edit
this.form.controls.email.valueChanges

// Router: hot, never completes
inject(Router).events

// DOM: hot, never completes
fromEvent<KeyboardEvent>(document, 'keydown')

// Route params: re-emits when you navigate /orders/1 -> /orders/2 on the same component
inject(ActivatedRoute).paramMap
```

None of these complete while the app runs, so **all of them need an owner** (`toSignal`, `async`, or `takeUntilDestroyed`).

## What developers often miss

1. **Observables are lazy.** A service method returning `http.post(...)` does nothing until something subscribes. "My save didn't fire" often means nobody subscribed.
2. **Cold means once per subscriber.** Two `async` pipes or two `subscribe` calls mean duplicate work.
3. **`error` and `complete` are terminal.** After `error`, the stream is dead. Re-subscribing (or `retry`) starts a new execution.
4. **Teardown is your cleanup contract.** A custom `new Observable` without a returned teardown leaks listeners and timers.
5. **`subscribe` inside `subscribe` is a smell.** It hides cancellation and ordering. Use a flattening operator ([04-operators.md](./04-operators.md)).
6. **Synchronous emissions are possible.** `of(1,2,3)` emits *during* the `subscribe()` call, before the next line runs.
7. **Unsubscribing from HTTP aborts the XHR**, but if the server already received the request, it still processes it.

## Exercises

- [ ] Wrap `IntersectionObserver` in `visible$(el)` with correct teardown, and use it to lazy-load an image.
- [ ] Reproduce the double-request bug with two `async` pipes, then fix it three different ways.
- [ ] Write a component that logs `NavigationEnd` events and prove (with a `finalize(() => console.log('closed'))`) that the subscription ends on destroy.
- [ ] Build an observable with `new Observable` that emits synchronously, and log the order relative to the `subscribe()` call.

## Check yourself

<details>
<summary>Q1: You call <code>this.http.delete('/api/items/7')</code> in a click handler but nothing reaches the server. Why?</summary>

HttpClient observables are cold and lazy, so the request is only sent on `subscribe`. Either subscribe (with an owner) or route the click through a stream with `exhaustMap`/`concatMap`.

</details>

<details>
<summary>Q2: What are the three notification types, and which can appear more than once?</summary>

`next` (zero or more times), and then at most one of `error` or `complete`. After `error` or `complete`, nothing else is delivered.

</details>

<details>
<summary>Q3: Why does <code>takeUntilDestroyed()</code> throw when called inside <code>ngOnInit</code>?</summary>

Without arguments it calls `inject(DestroyRef)`, which only works in an injection context (constructor/field initializer). In `ngOnInit`, inject `DestroyRef` as a field and pass it: `takeUntilDestroyed(this.destroyRef)`.

</details>

<details>
<summary>Q4: Is <code>Router.events</code> hot or cold? Does it need an owner?</summary>

Hot: the router produces events whether or not you listen. It never completes, so it always needs an owner (`takeUntilDestroyed`, `toSignal`, or `async`).

</details>

## Review again

Explain out loud, without notes: lazy vs eager, cold vs hot, and what teardown does. Then redo Q1–Q4 from memory. Revisit in 1 day, 1 week, and 1 month.

## References

- RxJS guide — Observable: https://rxjs.dev/guide/observable
- RxJS guide — Observer: https://rxjs.dev/guide/observer
- RxJS guide — Subscription: https://rxjs.dev/guide/subscription
- Angular — RxJS interop (`toSignal`, `takeUntilDestroyed`): https://angular.dev/ecosystem/rxjs-interop
