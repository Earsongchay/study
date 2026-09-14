# Stage 00 — Prerequisites and Angular Mental Model

## Goal

Understand what Angular does, what the browser still does, and which TypeScript/web skills Angular assumes.

## English explanation

Angular is a TypeScript framework for building web applications. It coordinates components, templates, dependency injection, routing, forms, HTTP, reactivity, testing, and builds. It does not replace HTML, CSS, JavaScript, HTTP, browser security, or accessibility.

The browser parses HTML into the DOM, CSS into style rules, and JavaScript into executable behavior. Angular runs JavaScript that creates and updates DOM according to application state. If a problem is caused by CSS layout, HTTP caching, event propagation, or browser security, an Angular API alone will not solve it.

The most useful mental model is one-way data flow:

1. state is the source of truth;
2. the template reads state;
3. the user or an external event expresses intent;
4. application code validates the intent and changes state;
5. Angular updates affected views.

TypeScript checks code before it runs. It does not validate unknown data at runtime. A response typed as `Patient` is not automatically a valid patient; runtime validation or careful mapping is still needed at system boundaries.

A common naive approach is to update a task by mutating the object in place, setting a property directly on whatever reference happens to be at hand. This seems simpler because it skips building a new object. The problem appears once more than one part of the program holds a reference to that same object: an in-place change made by one caller becomes instantly visible to every other caller, whether or not it expected the value to change, and no caller can tell from the reference alone whether anything happened. The mental model behind the pure example above avoids this class of bug by construction — every update produces a distinct object, so a reference only changes when something creates a new one, never as a side effect of unrelated work.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Angular គឺជា framework ដែលប្រើ TypeScript សម្រាប់បង្កើត web application។ វាជួយរៀបចំ component, template, dependency injection, routing, form, HTTP, reactivity, testing និង build។ ប៉ុន្តែ Angular មិនជំនួស HTML, CSS, JavaScript, HTTP, browser security និង accessibility ទេ។

Browser បម្លែង HTML ទៅ DOM, CSS ទៅ style rule ហើយដំណើរការ JavaScript។ Angular គឺជា JavaScript ដែល update DOM តាម state របស់ application។ ដូច្នេះ developer ត្រូវដឹងថាបញ្ហាណាជា Angular និងបញ្ហាណាជា browser/web fundamental។

Data flow សំខាន់៖ state ជាប្រភពទិន្នន័យ, template អាន state, user បង្កើត event, code ពិនិត្យ event ហើយប្តូរ state, បន្ទាប់មក Angular update UI។ TypeScript ពិនិត្យមុន runtime ប៉ុន្តែមិន validate JSON ពី server ដោយស្វ័យប្រវត្តិទេ។

វិធីសាស្ត្រសាមញ្ញមួយដែល developer ថ្មីច្រើនប្រើគឺ mutate object ដោយផ្ទាល់ គឺកំណត់ property ថ្មីទៅលើ reference ណាមួយដែលកំពុងកាន់ក្នុងដៃ។ វាមើលទៅសាមញ្ញព្រោះមិនចាំបាច់បង្កើត object ថ្មី។ ប៉ុន្តែបញ្ហាកើតឡើងនៅពេលផ្នែកផ្សេងគ្នាច្រើននៃ program កាន់ reference ទៅ object តែមួយ៖ ការផ្លាស់ប្តូរដោយផ្ទាល់ពី caller មួយនឹងលេចឡើងភ្លាមៗចំពោះ caller ផ្សេងទៀតទាំងអស់ ទោះបីជាមិនរំពឹងទុកក៏ដោយ ហើយគ្មាន caller ណាអាចដឹងបានពី reference ម្នាក់ឯងថាតើមានអ្វីផ្លាស់ប្តូរដែរឬទេ។ Mental model នៅក្នុង example ខាងលើដែលប្រើ pure function ជៀសវាងបញ្ហាប្រភេទនេះទាំងស្រុងតាមរចនាសម្ព័ន្ធ៖ រាល់ update តែងតែបង្កើត object ថ្មីម្តងៗ ដូច្នេះ reference នឹងផ្លាស់ប្តូរតែពេលមានអ្វីមួយបង្កើត object ថ្មីប៉ុណ្ណោះ មិនមែនជា side effect ពីការងាររបស់អ្នកផ្សេងឡើយ។

## How it works

```mermaid
flowchart TD
    S["Application state"] --> T["Template reads state"]
    T --> D["Browser DOM"]
    U["User or external event"] --> H["Event handler"]
    H --> V["Validate and apply rule"]
    V --> S
```

## Example

```ts
type TaskStatus = 'OPEN' | 'DONE';

type Task = Readonly<{
  id: string;
  title: string;
  status: TaskStatus;
}>;

function complete(task: Task): Task {
  if (task.status === 'DONE') return task;
  return { ...task, status: 'DONE' };
}

const initial: Task = { id: 't-1', title: 'Learn TypeScript', status: 'OPEN' };
const completed = complete(initial);
```

## Code explanation

- The union type limits status to two known values.
- `Readonly` prevents accidental property assignment at compile time.
- `complete` is pure: the same input gives the same output and it has no external side effect.
- `{ ...task }` creates a new object, so the original state remains unchanged.
- The function returns the original reference when nothing changes; this can avoid unnecessary UI work.
- Tracing `complete(initial)` at runtime: since `initial.status` is `'OPEN'`, the `if` check is false, so the function falls through to `{ ...task, status: 'DONE' }`, allocating one new object with `id: 't-1'` and `title: 'Learn TypeScript'` copied over and `status` overwritten to `'DONE'`; `initial` itself is never touched, so it still reads `'OPEN'` afterward.
- A newcomer would likely write `task.status = 'DONE'; return task;`, mutating the parameter directly; the shown code avoids this because every caller that still holds the original `task` reference would otherwise see it silently change to `'DONE'` out from under them.

## Example: the mutable version (and why it breaks)

```ts
function completeMutable(task: Task): void {
  task.status = 'DONE';
}

const shared: Task = { id: 't-2', title: 'Review PR', status: 'OPEN' };
const cachedForBadge = shared; // another part of the app cached this reference earlier

completeMutable(shared);

// cachedForBadge still points at the same object, so it silently changed too
console.log(cachedForBadge.status); // 'DONE' — even though this code never called complete
```

`completeMutable` mutates the `task` object in place instead of returning a new one. Any other code that had already read and stored a reference to that same object — like `cachedForBadge` above, perhaps held by a badge component or a list row — sees the change instantly and without warning, because it is still pointing at the exact same object. Worse, if a UI layer relies on reference equality to decide whether to re-render (as default Angular change detection and `OnPush` both do), it may never notice the change at all, since the reference itself never changed — only what it points to did. The pure `complete` function shown earlier avoids both problems: it never shares a mutable reference across callers, and completing a task always produces a new reference, which is exactly the signal a reference-equality check needs to detect that something changed.

## Required prerequisites

### HTML

- semantic elements, headings, forms, labels, buttons, tables;
- native keyboard behavior;
- accessibility tree basics;
- script loading and browser events.

### CSS

- cascade, inheritance, specificity;
- box model, normal flow, flexbox, grid;
- responsive design and container queries;
- focus, reduced motion, and color contrast.

### JavaScript and TypeScript

- scope, closure, `this`, modules, destructuring;
- arrays without mutation (`map`, `filter`, `reduce`);
- promises, `async`/`await`, event loop;
- types, interfaces, unions, intersections, generics;
- narrowing, type guards, `unknown`, `never`;
- reference vs value equality.

### Web platform

- HTTP methods and status codes;
- JSON, headers, cookies, CORS, caching;
- URL path, query, fragment, and history;
- XSS, CSRF, authentication vs authorization.

## What developers often miss

1. **A type assertion does not validate data.** `response as User` only tells the compiler to trust the developer.
2. **`readonly` is compile-time only.** It does not deeply freeze an object at runtime.
3. **JavaScript is single-threaded, but races still happen.** Async responses may finish in a different order.
4. **A button and clickable `div` are not equivalent.** Native elements include keyboard and accessibility behavior.
5. **Object mutation hides state transitions.** Predictable immutable updates make debugging and optimized rendering easier.
6. **Time is a domain problem.** Store instants and time zones deliberately; do not treat a formatted local date as a universal timestamp.
7. **The frontend is untrusted.** Users can change requests and bypass UI checks.

## Exercises

- [ ] Implement `reopen(task)` without mutation.
- [ ] Parse an `unknown` JSON value into a safe `Task` or return an error.
- [ ] Build an accessible HTML-only task form.
- [ ] Explain the event loop using a promise and `setTimeout`.
- [ ] Find one layout problem and solve it without Angular.

## Interview checks

- What is the difference between TypeScript compile-time safety and runtime validation?
- Why is immutable state easier to reason about?
- What work belongs to Angular, and what work belongs to the browser?
- Can asynchronous code have race conditions in single-threaded JavaScript?

## Check yourself

<details>
<summary>Q1: What are the five steps of the one-way data flow model described in this stage, in order?</summary>

State is the source of truth, the template reads state, the user or an external event expresses intent, application code validates the intent and changes state, then Angular updates the affected views.

</details>

<details>
<summary>Q2: Why doesn't `response as User` protect against invalid data at runtime?</summary>

A type assertion only tells the TypeScript compiler to trust the developer; it performs no runtime check, so unvalidated JSON can still violate the expected shape.

</details>

<details>
<summary>Q3: In the worked `complete(task)` example, why does the function return the original `task` reference unchanged when `status` is already `'DONE'`?</summary>

Because `complete` is pure and returns early instead of building a new object; returning the same reference lets any consumer skip unnecessary work since nothing actually changed.

</details>

<details>
<summary>Q4: Name one thing `readonly` does NOT protect against, per "What developers often miss."</summary>

`readonly` is compile-time only — it does not deeply freeze an object at runtime, so nested properties can still be mutated by code that bypasses the type checker.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Create a small TypeScript program that loads unknown JSON, validates it, applies a pure business rule, and renders semantic HTML.

