# Stage 05 — Signals, RxJS, and Asynchronous State

## Goal

Use signals for synchronous state, RxJS for time-based async workflows, and select concurrency deliberately.

## English explanation

A signal always has a current synchronous value. A computed signal derives and memoizes a value from signals it reads. An effect performs a side effect when reactive dependencies change, but it should be used sparingly.

An observable represents zero or more values over time and may complete or fail. It fits HTTP composition, websockets, router events, retries, cancellation, and coordination among asynchronous sources.

Signals and observables are complementary. Keep an observable pipeline where cancellation, timing, or error channels matter; convert at the view boundary when a current value improves template use.

The most important RxJS skill is choosing a flattening operator as a product concurrency policy:

- `switchMap`: replace/cancel stale work;
- `concatMap`: queue and preserve order;
- `mergeMap`: run concurrently;
- `exhaustMap`: ignore new triggers while busy.

The four operators differ along exactly one axis: what happens to work that is already in flight when a new trigger arrives. `switchMap` cancels it, `concatMap` queues it, `mergeMap` runs it alongside the new one, and `exhaustMap` ignores the new trigger until the current one finishes. Picking the wrong one is not a style choice — it changes correctness. Cancelling an in-flight write can leave the server mid-operation with no client left waiting for the result, and running writes concurrently can let them complete out of the order the user issued them. The decision is a product concurrency policy before it is an RxJS syntax choice.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Signal មាន current value ជានិច្ច។ `computed` គណនា value ចេញពី signal ផ្សេង និង cache តាម dependency។ `effect` សម្រាប់ side effect ប៉ុន្តែមិនគួរប្រើជំនួស data flow ធម្មតាទេ។

Observable តំណាងឱ្យ value/event តាមពេលវេលា ហើយអាច complete ឬ error។ វាសមស្របសម្រាប់ HTTP, websocket, retry, cancel និង combine async source។ Operator ដូចជា `switchMap` មិនមែន syntax ប៉ុណ្ណោះទេ—វាកំណត់ថា app ដោះស្រាយការងារដែលប៉ះគ្នាយ៉ាងដូចម្តេច។

Operator ទាំងបួននេះខុសគ្នាត្រង់ចំណុចមួយ៖ អ្វីកើតឡើងចំពោះការងារដែលកំពុងដំណើរការ ពេល trigger ថ្មីមកដល់។ `switchMap` បោះបង់ការងារចាស់, `concatMap` រង់ចាំតាមលំដាប់, `mergeMap` ដំណើរការស្របគ្នា, ចំណែក `exhaustMap` មិនអើពើ trigger ថ្មីទាល់តែការងារបច្ចុប្បន្នចប់សិន។ ការជ្រើសរើសខុសមិនមែនប៉ះពាល់តែពេលវេលាទេ វាប៉ះពាល់ដល់ភាពត្រឹមត្រូវ៖ បោះបង់ការសរសេរ (write) ដែលកំពុងដំណើរការអាចធ្វើឲ្យ server ស្ថិតក្នុងស្ថានភាពមិនប្រក្រតី ហើយប្រតិបត្តិការសរសេរស្របគ្នាអាចផ្លាស់ប្តូរលំដាប់។ ការសម្រេចចិត្តនេះជាបញ្ហា concurrency policy របស់ product មុននឹងក្លាយជាបញ្ហា syntax របស់ RxJS។

## Reactive flow

```mermaid
sequenceDiagram
    participant U as User typing
    participant Q as Query stream
    participant A as API
    participant V as Results signal
    U->>Q: "ang"
    Q->>A: request ang
    U->>Q: "angular"
    Q-->>A: cancel stale request
    Q->>A: request angular
    A-->>V: latest results
```

## Example: cancellable search

```ts
@Component({
  imports: [ReactiveFormsModule],
  template: `
    <label for="query">Search</label>
    <input id="query" [formControl]="query" />

    @for (task of results(); track task.id) {
      <p>{{ task.title }}</p>
    } @empty {
      <p>No matching tasks.</p>
    }
  `,
})
export class TaskSearch {
  private readonly api = inject(TaskApi);
  readonly query = new FormControl('', { nonNullable: true });

  readonly results = toSignal(
    this.query.valueChanges.pipe(
      map(value => value.trim()),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query =>
        query.length < 2 ? of([]) : this.api.search(query),
      ),
      catchError(() => of([])),
    ),
    { initialValue: [] },
  );
}
```

## Code explanation

- Trimming happens before comparison so equivalent input does not refetch.
- Debouncing reduces requests while the user types.
- `switchMap` ensures older search responses cannot replace newer results.
- `toSignal` subscribes in the injection lifecycle and exposes current results.
- Returning `[]` on error is simple but loses error meaning; production UI should model an explicit error state.
- When a keystroke fires while a previous `switchMap` request is still pending, RxJS unsubscribes the pending inner observable before subscribing to the new one — the aborted HTTP call's response, if it ever arrives, is discarded rather than reaching `results()`.
- Using `mergeMap` here instead of `switchMap` would let an old, slow response for `'ang'` arrive after the newer response for `'angular'` and overwrite it, showing stale results to the user.

## Model async state explicitly

```ts
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };
```

This union prevents impossible combinations such as `loading=true`, `error` present, and stale `data` with unknown meaning.

## Operator decision table

| Product action | Operator | Reason |
|---|---|---|
| live search | `switchMap` | stale request no longer matters |
| ordered offline writes | `concatMap` | order must be preserved |
| load independent thumbnails | `mergeMap` with limit | safe concurrency |
| submit payment/booking button | `exhaustMap` plus server idempotency | ignore repeated clicks while active |

## Cleanup and interop

Use the async pipe, `toSignal`, or `takeUntilDestroyed` so subscriptions follow Angular lifecycle. Manual subscriptions are valid for imperative effects, but every subscription needs explicit ownership and termination reasoning.

## Deep dive: RxJS in Angular

This overview covers the essentials. The files below follow the official RxJS guides one topic at a time, with a real Angular case and code for every concept:

| # | Lesson | What you get |
|---|---|---|
| 05.1 | [Observable, Observer, Subscription](./01-observable-observer-subscription.md) | lazy vs eager, cold vs hot, teardown, who owns a subscription in Angular |
| 05.2 | [Subjects and multicasting](./02-subjects.md) | `Subject`, `BehaviorSubject`, `ReplaySubject`, `AsyncSubject`, `share` vs `shareReplay` |
| 05.3 | [Schedulers](./03-schedulers.md) | event-loop timing, `animationFrameScheduler`, `observeOn`/`subscribeOn`, marble tests |
| 05.4 | [The 50+ most-used operators](./04-operators.md) | marble diagram + real Angular case per operator, custom operators, decision table |
| 05.5 | [Performance](./05-performance.md) | leaks, duplicate requests, event floods, re-renders, concurrency, cache lifetime |
| 05.6 | [RxJS with signals](./06-rxjs-with-signals.md) | `toSignal`, `toObservable`, `rxResource`, `httpResource`, what signals replace and what they can't |

## Practice: the other three operators

The search example above is the worked case for `switchMap`. The same shape applies to the other three operators named in the decision table — only the flattening operator and a couple of details change each time.

### Guided: `concatMap` for ordered writes

```ts
readonly submitLog = toSignal(
  this.submit$.pipe(
    concatMap(entry =>
      // same shape as the search example above, except:
      // - no debounce: every submission must be attempted, none can be skipped
      // - concatMap instead of switchMap, so entry 2 waits for entry 1 to finish
      this.api.appendLogEntry(entry),
    ),
  ),
  { initialValue: null },
);
```

Why `concatMap`: queuing preserves the order the user submitted entries in, even when an earlier request happens to be slower than a later one.

### Guided: `mergeMap` for independent thumbnails

```ts
readonly thumbnails = toSignal(
  this.thumbnailIds$.pipe(
    mergeMap(id =>
      // same shape as above, except:
      // - mergeMap starts each request as soon as its id arrives; nothing is cancelled or queued
      // - pass a concurrency limit (mergeMap(fn, 4)) so 100 ids don't open 100 requests at once
      this.api.loadThumbnail(id),
    ),
  ),
  { initialValue: [] },
);
```

Why `mergeMap`: each thumbnail request is independent of the others, so running them concurrently (with a limit) is safe and faster than queuing them one by one.

### Cold task: `exhaustMap` for a submit button

<details>
<summary>Try it yourself first, then check the hint</summary>

Write a `submitPayment$` pipeline using `exhaustMap` so that clicking "Pay" repeatedly while a request is in flight does not start a second request. Assume `this.payClicks$` emits once per click and `this.api.pay()` returns `Observable<Receipt>`.

Hint: `exhaustMap` stays subscribed to the inner observable it already started and ignores every outer emission until that inner observable completes — this is why it fits a "submit once" button better than `switchMap` (which would cancel the in-flight payment) or `mergeMap` (which would send it twice).

</details>

## What developers often miss

1. **Nested subscriptions hide ordering and cancellation.** Compose with operators.
2. **`switchMap` cancellation does not undo a server write.** Use it mainly where stale operations may be abandoned safely.
3. **`shareReplay` is a cache decision.** Define lifetime, invalidation, error behavior, and user scope.
4. **Effects can create loops.** If an effect writes a signal it reads, question the design.
5. **Copying computed state causes drift.** Derive rather than synchronize duplicate writable state.
6. **Errors terminate observable chains.** Catch at the boundary where recovery meaning is known.
7. **Retrying non-idempotent writes can duplicate work.** Backend idempotency keys matter.
8. **Debounce is not cancellation.** Both solve different problems.
9. **Observable completion is not guaranteed.** Websockets and event streams can live indefinitely.

## Exercises

- [ ] Implement search with loading, empty, success, and error states.
- [ ] Demonstrate all four flattening operators with delayed mock requests.
- [ ] Replace a nested subscription with one pipeline.
- [ ] Build a retry policy that retries only safe transient errors.
- [ ] Convert an observable to a signal and explain lifecycle cleanup.

## Interview checks

- Compare signals and observables.
- Explain all four flattening operators using product behavior.
- Why can `shareReplay` return another user's cached data?
- What is wrong with storing a computed value in another writable signal?
- How do you prevent subscription leaks?

## Check yourself

<details>
<summary>Q1: In the cancellable search example, why does `distinctUntilChanged()` come after `map(value => value.trim())` rather than before it?</summary>

Placing `trim` first means two inputs that differ only by whitespace (e.g. `"ang"` and `"ang "`) become the same trimmed value, so `distinctUntilChanged` correctly treats them as unchanged and skips a redundant request. If the order were reversed, whitespace-only edits would still be seen as distinct values.

</details>

<details>
<summary>Q2: Which flattening operator fits a "submit payment" button, and what must the backend still guarantee?</summary>

`exhaustMap`, so repeated clicks while a submission is in flight are ignored rather than queued or replacing the in-flight request. The backend still needs an idempotency key, because ignoring client-side re-clicks does not protect against retries, network duplication, or other clients sending the same operation twice.

</details>

<details>
<summary>Q3: Why does modeling async state as a discriminated union (`idle | loading | success | error`) prevent bugs that separate boolean flags would allow?</summary>

Separate booleans (`loading`, `error`, `data`) can be combined into impossible states, such as `loading=true` while an old `error` and stale `data` are still set. A union forces exactly one status to be active at a time, so the type system rules out combinations that don't correspond to a real state.

</details>

<details>
<summary>Q4: Why is it risky for an `effect` to write to a signal that it also reads?</summary>

If the effect's write changes a signal it depends on, that change can re-trigger the same effect, creating a loop (or at least fragile, hard-to-reason-about ordering). It's a sign the logic should be expressed as a `computed` derivation or restructured data flow instead of an effect.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Build a cancellable search and a duplicate-safe submit flow, then write tests proving the chosen concurrency behavior.

