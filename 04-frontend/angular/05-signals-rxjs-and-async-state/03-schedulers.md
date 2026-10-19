# 05.3 — Schedulers (in Angular)

Target: **Angular 22.x + RxJS 7.8.x**. Back to the [Stage 05 overview](./README.md).

## Goal

Understand *when* RxJS delivers values, recognise the few cases in an Angular app where choosing a scheduler matters (smooth animation, ordering, tests), and leave the default alone everywhere else.

## English explanation

A **scheduler** controls *when* a subscription starts and *when* notifications are delivered. It has three parts:

1. a **data structure** (a queue of tasks, ordered by priority/time);
2. an **execution context** (where the task runs: synchronously, as a microtask, with `setTimeout`/`setInterval`, or before the next repaint);
3. a **virtual clock** (`now()`), which time operators like `delay` use. In tests, that clock can be faked.

| Scheduler | Runs work… | Same queue as | Use for |
|---|---|---|---|
| *none* (default for most) | synchronously, right now | plain function call | `of`, `from(array)`, `map`, … |
| `queueScheduler` | synchronously, but trampolined (queued in the current frame instead of nested) | — | recursive/iterative scheduling without stack overflow |
| `asapScheduler` | as a **microtask**, after the current code and before the next macrotask | `Promise.then` / `queueMicrotask` | "defer to just after this tick" |
| `asyncScheduler` | as a **macrotask** via `setTimeout`/`setInterval` | `setTimeout` | all time-based operators by default |
| `animationFrameScheduler` | right **before the next browser repaint** | `requestAnimationFrame` | smooth visual updates |

**Principle of least concurrency:** RxJS picks the scheduler that adds the least asynchrony needed. Finite sync sources use none, time operators (`debounceTime`, `delay`, `interval`, `timer`, `throttleTime`, `auditTime`, `bufferTime`, `timeout`) use `asyncScheduler`. You can override:

- pass a scheduler as the **last argument** to a creation or time operator: `interval(0, animationFrameScheduler)`, `debounceTime(300, scheduler)`;
- `observeOn(scheduler)` changes *when downstream observers receive* notifications;
- `subscribeOn(scheduler)` changes *when the subscribe call itself* happens.

**In everyday Angular code you almost never pass a scheduler.** The real uses are animations, ordering tricks, and tests.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

**Scheduler** កំណត់ថា *ពេលណា* RxJS ចាប់ផ្តើម subscribe និងផ្ញើ value។ វាមាន queue សម្រាប់ការងារ, បរិបទដំណើរការ (sync, microtask, `setTimeout` ឬមុន repaint) និងនាឡិកានិម្មិត (virtual clock)។

- គ្មាន scheduler៖ ដំណើរការ sync ភ្លាមៗ (`of`, `from`, `map`)។
- `asapScheduler`៖ ដំណើរការជា microtask (ដូច `Promise.then`)។
- `asyncScheduler`៖ ប្រើ `setTimeout`/`setInterval`។ Operator ពេលវេលាទាំងអស់ (`debounceTime`, `delay`, `interval`) ប្រើវាតាម default។
- `animationFrameScheduler`៖ ដំណើរការមុនពេល browser គូរអេក្រង់ឡើងវិញ ល្អសម្រាប់ animation រលូន។

ក្នុង Angular ភាគច្រើនមិនចាំបាច់ជ្រើស scheduler ទេ។ ប្រើវាតែសម្រាប់ animation, ការរៀបលំដាប់ និង test (`TestScheduler` ដែលធ្វើឱ្យពេលវេលាជា virtual)។

## Mental model: one event-loop turn

```mermaid
flowchart LR
    A["sync code<br/>(no scheduler, queueScheduler)"] --> B["microtasks<br/>(asapScheduler, Promise.then)"]
    B --> C["rAF callbacks<br/>(animationFrameScheduler)"]
    C --> D["paint"]
    D --> E["next macrotask<br/>(asyncScheduler, setTimeout)"]
```

```ts
import { of, asapScheduler, asyncScheduler, queueScheduler, animationFrameScheduler, observeOn } from 'rxjs';

console.log('start');
of('async').pipe(observeOn(asyncScheduler)).subscribe(console.log);
of('raf').pipe(observeOn(animationFrameScheduler)).subscribe(console.log);
of('asap').pipe(observeOn(asapScheduler)).subscribe(console.log);
of('queue').pipe(observeOn(queueScheduler)).subscribe(console.log);
of('sync').subscribe(console.log);
console.log('end');

// start, queue, sync, end, asap, ...then raf / async (rAF usually first if a frame is due)
```

## Example 1: smooth count-up animation with `animationFrameScheduler`

Real case: a dashboard KPI tile animates up to its value when it loads. Updating with `interval(16)` (async scheduler) drifts out of sync with repaints and can stutter. Ticking on animation frames syncs with the browser's paint.

```ts
import { Component, computed, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { animationFrameScheduler, defer, endWith, interval, map, takeWhile } from 'rxjs';

@Component({
  selector: 'app-count-up',
  template: `<span class="kpi">{{ value() }}</span>`,
})
export class CountUp {
  readonly target = input.required<number>();
  readonly durationMs = input(800);

  // defer: capture the start time at subscribe time, not at class creation
  private readonly progress = toSignal(
    defer(() => {
      const start = animationFrameScheduler.now();
      return interval(0, animationFrameScheduler).pipe(   // one tick per frame
        map(() => (animationFrameScheduler.now() - start) / this.durationMs()),
        takeWhile(p => p < 1),
        endWith(1),                                        // land exactly on the target
      );
    }),
    { initialValue: 0 },
  );

  readonly value = computed(() => Math.round(this.target() * easeOut(this.progress())));
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
```

Real-life use: a KPI tile on a banking dashboard that counts up to "1,248 transactions" when it loads.

## Example 2: scroll-linked UI throttled to frames

Real case: a "reading progress" bar on a long article. `scroll` events can fire many times per frame. Sample them **once per frame**:

```ts
readonly readPercent = toSignal(
  fromEvent(window, 'scroll', { passive: true }).pipe(
    auditTime(0, animationFrameScheduler),       // at most one value per frame, the latest
    map(() => {
      const el = document.documentElement;
      return Math.round((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100);
    }),
    distinctUntilChanged(),
  ),
  { initialValue: 0 },
);
```

`auditTime(0, animationFrameScheduler)` is a common idiom: "wait until the next frame, then emit the latest value".

> SSR note: `window`/`document` don't exist on the server. Create this stream only in the browser (e.g. inside `afterNextRender`, or guarded with `isPlatformBrowser`).

## Example 3: `asapScheduler` to defer until after the current tick

Real case: a directive needs a DOM measurement *after* sibling bindings finished updating in the same tick, but before the user sees a frame.

```ts
this.items$.pipe(
  observeOn(asapScheduler),          // deliver as a microtask, after the current sync work
  takeUntilDestroyed(),
).subscribe(() => this.scrollToLastItem());
```

In modern Angular, prefer the framework hooks `afterNextRender` / `afterRenderEffect` for DOM reads/writes after rendering. Reach for `observeOn(asapScheduler)` only inside pure-RxJS code.

## Example 4: `subscribeOn` to keep startup snappy

Real case: a heavy, synchronous stream (parsing a large cached JSON from `localStorage`) blocks the first render. Moving the *subscription* to the next macrotask lets Angular paint first.

```ts
readonly history = toSignal(
  defer(() => of(JSON.parse(localStorage.getItem('history') ?? '[]') as Entry[])).pipe(
    subscribeOn(asyncScheduler),   // parse after the current task, so first paint isn't blocked
  ),
  { initialValue: [] as Entry[] },
);
```

For truly heavy work, use a Web Worker. A scheduler only *moves* the work, it doesn't make it cheaper.

## Example 5: virtual time in tests with `TestScheduler`

Real case: prove that the search box debounces at 300ms and that `switchMap` drops stale requests, **without waiting** 300 real milliseconds.

```ts
import { TestScheduler } from 'rxjs/testing';
import { debounceTime, switchMap, map } from 'rxjs';

it('debounces typing and keeps only the latest search', () => {
  const scheduler = new TestScheduler((actual, expected) => expect(actual).toEqual(expected));

  scheduler.run(({ cold, hot, expectObservable }) => {
    const typing   = hot('a 100ms b 400ms c|');   // keystrokes at 0, 101, 502
    const api = (q: string) => cold('50ms r|', { r: `results:${q}` });

    const result = typing.pipe(
      debounceTime(300),                         // uses the virtual clock inside run()
      switchMap(q => api(q)),
    );

    // a@0 is replaced by b@101; b settles at 401 → API answers at 451.
    // c@502, source completes @503 → debounce flushes c at once → API answers at 553, done at 554.
    expectObservable(result).toBe('451ms x 101ms y|', { x: 'results:b', y: 'results:c' });
  });
});
```

Inside `scheduler.run(...)`, every time-based operator automatically uses virtual time, so no scheduler argument needs to be threaded through the production code. For Angular component tests with fake timers and `fakeAsync`, see [16.11 RxJS and async behavior](../16-angular-spec-test-cookbook/11-rxjs-and-async.md).

> Marble timing tip: each character in a marble string (including `a`, `|`, `-`) takes 1 virtual ms. That's why the expected frames above are computed carefully. Write the timeline on paper first.

## Example 6: schedulers and change detection (zoneless Angular)

Angular 21+ apps are zoneless by default. Change detection is triggered by **signals updating**, the `async` pipe marking the view dirty, template events, and a few framework APIs. It's *not* triggered by "any `setTimeout` finished".

Consequences for schedulers:

- A value delivered by `asyncScheduler` into a plain class field **won't re-render**. Deliver into a signal (`toSignal`, or `.set()` in `subscribe`) or through the `async` pipe.
- `animationFrameScheduler` + `toSignal` updates exactly once per frame. That's the efficient way to drive visual state.
- With Zone.js apps (older), heavy high-frequency streams can be run `outside` Angular's zone to avoid change detection on every tick. See [05.5 Performance](./05-performance.md).

## What developers often miss

1. **Most code never needs a scheduler.** Passing one "for performance" usually only adds latency.
2. **`of` and `from(array)` are synchronous.** Code after `subscribe()` runs *after* all values were delivered.
3. **`observeOn` affects downstream only.** Operators above it still run in the original context.
4. **`animationFrameScheduler` pauses in background tabs.** Don't use it for business timers (session timeouts).
5. **`TestScheduler.run` only virtualises time inside the callback.** Promises inside the stream still resolve as real microtasks.
6. **A scheduler doesn't make work cheaper.** Use a Web Worker for CPU-heavy work.

## Exercises

- [ ] Run the event-loop ordering snippet and explain each line of output.
- [ ] Build the count-up KPI tile and compare `interval(16)` vs `interval(0, animationFrameScheduler)` in the Performance panel.
- [ ] Write a marble test for a `throttleTime(1000)` "Save" button.
- [ ] Add a reading-progress bar that updates at most once per frame and is SSR-safe.

## Check yourself

<details>
<summary>Q1: Which scheduler do <code>debounceTime</code>, <code>delay</code>, and <code>interval</code> use by default?</summary>

`asyncScheduler` (`setTimeout`/`setInterval`), which follows the principle of least concurrency for time-based operators.

</details>

<details>
<summary>Q2: What's the difference between <code>observeOn</code> and <code>subscribeOn</code>?</summary>

`observeOn(s)` schedules the *delivery of notifications* to downstream observers. `subscribeOn(s)` schedules *the act of subscribing* to the source (when the producer starts).

</details>

<details>
<summary>Q3: Why use <code>auditTime(0, animationFrameScheduler)</code> for scroll handlers?</summary>

Scroll fires many times per frame. This emits at most once per frame with the latest value, right before paint, so the UI updates once per visible frame and no work is wasted.

</details>

<details>
<summary>Q4: Why doesn't <code>TestScheduler</code> need you to pass a scheduler into <code>debounceTime</code>?</summary>

Inside `scheduler.run()`, RxJS temporarily routes the default `asyncScheduler` (and others) to the virtual clock, so production code stays unchanged.

</details>

## Review again

Draw the event-loop diagram from memory and place each scheduler on it. Redo Q1–Q4. Revisit in 1 day, 1 week, and 1 month.

## References

- RxJS guide — Scheduler: https://rxjs.dev/guide/scheduler
- RxJS guide — Marble testing: https://rxjs.dev/guide/testing/marble-testing
- Angular — Zoneless: https://angular.dev/guide/zoneless
