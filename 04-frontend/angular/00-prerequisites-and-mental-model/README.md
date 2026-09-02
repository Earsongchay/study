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

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Angular គឺជា framework ដែលប្រើ TypeScript សម្រាប់បង្កើត web application។ វាជួយរៀបចំ component, template, dependency injection, routing, form, HTTP, reactivity, testing និង build។ ប៉ុន្តែ Angular មិនជំនួស HTML, CSS, JavaScript, HTTP, browser security និង accessibility ទេ។

Browser បម្លែង HTML ទៅ DOM, CSS ទៅ style rule ហើយដំណើរការ JavaScript។ Angular គឺជា JavaScript ដែល update DOM តាម state របស់ application។ ដូច្នេះ developer ត្រូវដឹងថាបញ្ហាណាជា Angular និងបញ្ហាណាជា browser/web fundamental។

Data flow សំខាន់៖ state ជាប្រភពទិន្នន័យ, template អាន state, user បង្កើត event, code ពិនិត្យ event ហើយប្តូរ state, បន្ទាប់មក Angular update UI។ TypeScript ពិនិត្យមុន runtime ប៉ុន្តែមិន validate JSON ពី server ដោយស្វ័យប្រវត្តិទេ។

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

## Completion evidence

Create a small TypeScript program that loads unknown JSON, validates it, applies a pure business rule, and renders semantic HTML.

