# Stage 02 — Components, Templates, and Binding

## Goal

Build focused, reactive, accessible components and understand exactly when the DOM updates.

## English explanation

A component owns a region of UI. It combines metadata, a TypeScript class, a template, and styles. A good component has a narrow public API and a clear state owner.

Template binding connects state to DOM properties and events back to application code:

- `{{ value }}` renders text;
- `[property]="value"` writes a DOM or child-component property;
- `(event)="handler($event)"` listens to an event;
- `[class.name]` and `[style.property]` bind presentation;
- `@if`, `@for`, and `@switch` render branches;
- `@defer` delays work until a trigger.

Signals are reactive containers. Reading a signal in a template lets Angular track the dependency. A computed signal represents derived state. Do not create a second writable signal for data that can be derived from existing state.

The four control-flow blocks answer the same underlying question — what should be in the DOM right now, and when should that change — just at different granularities. `@if` decides between presence and absence for a single branch. `@switch` extends that same single-branch decision to several mutually exclusive outcomes chosen by one value, instead of chaining several unrelated conditions together. `@for` repeats that same "should this render" question once per item in a collection, which is why it needs a stable identity per iteration rather than a single yes/no answer. `@defer` asks the identical presence question but shifts its timing: the content will eventually render, just not necessarily now, based on a trigger such as viewport visibility or interaction. Seeing this shared axis makes the right choice easier than memorizing four syntaxes.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Component គ្រប់គ្រងផ្នែកមួយនៃ UI ហើយមាន metadata, TypeScript class, template និង style។ Component ល្អមាន responsibility តូច និង public API ច្បាស់។

Template binding ភ្ជាប់ state ទៅ DOM ហើយ event ពី DOM ត្រឡប់ទៅ code។ Signal ផ្ទុក reactive state។ ពេល template អាន signal Angular ដឹងថាផ្នែក UI នោះពឹងលើ value នេះ។ `computed` គឺ state ដែលគណនាចេញពី state ផ្សេង មិនគួរចម្លងវាទៅ writable signal មួយទៀតទេ។

Control-flow block ទាំងបួននេះឆ្លើយសំណួរដូចគ្នា៖ តើអ្វីខ្លះគួរមាននៅក្នុង DOM ឥឡូវនេះ ហើយវាគួរផ្លាស់ប្តូរនៅពេលណា គ្រាន់តែខុសគ្នានៅកម្រិត granularity ប៉ុណ្ណោះ។ `@if` សម្រេចចិត្តរវាងមាន និងអត់មានសម្រាប់ branch តែមួយ។ `@switch` ពង្រីក logic branch តែមួយនេះទៅជាលទ្ធផលច្រើនដែលផ្តាច់មុខគ្នាដោយផ្អែកលើ value តែមួយ ជំនួសឱ្យការតភ្ជាប់ condition ច្រើនដែលមិនទាក់ទងគ្នា។ `@for` ធ្វើសំណួរ "ត្រូវ render ដែរឬទេ" ដដែលនេះម្តងសម្រាប់ item នីមួយៗក្នុង collection ដែលជាមូលហេតុដែលវាត្រូវការ stable identity ក្នុងមួយ iteration ជាជាង yes/no តែមួយ។ `@defer` សួរសំណួរ presence ដូចគ្នា ប៉ុន្តែប្តូរពេលវេលា៖ content នឹង render នៅចុងក្រោយ គ្រាន់តែមិនចាំបាច់ឥឡូវនេះ អាស្រ័យលើ trigger ដូចជា viewport visibility ឬ interaction។ ការឃើញ axis រួមនេះធ្វើឱ្យជ្រើសរើសបានត្រឹមត្រូវជាងការចងចាំ syntax ដាច់ដោយឡែកទាំងបួន។

## Render flow

```mermaid
sequenceDiagram
    participant U as User
    participant C as Component
    participant S as Signal
    participant V as Template view
    U->>C: click toggle
    C->>S: update task state
    S-->>V: dependency changed
    V-->>U: affected DOM updates
```

## Example

```ts
import { Component, computed, signal } from '@angular/core';

type Task = Readonly<{ id: number; title: string; done: boolean }>;

@Component({
  selector: 'app-task-list',
  template: `
    <h1>Tasks</h1>
    <p aria-live="polite">{{ remaining() }} remaining</p>

    @if (tasks().length === 0) {
      <p>No tasks yet.</p>
    } @else {
      <ul>
        @for (task of tasks(); track task.id) {
          <li [class.done]="task.done">
            <input
              type="checkbox"
              [id]="'task-' + task.id"
              [checked]="task.done"
              (change)="toggle(task.id)"
            />
            <label [for]="'task-' + task.id">{{ task.title }}</label>
          </li>
        }
      </ul>
    }
  `,
  styles: `.done { text-decoration: line-through; }`,
})
export class TaskList {
  readonly tasks = signal<readonly Task[]>([
    { id: 1, title: 'Understand signals', done: false },
  ]);

  readonly remaining = computed(
    () => this.tasks().filter(task => !task.done).length,
  );

  toggle(id: number): void {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }
}
```

## Code explanation

- The checkbox provides native keyboard and screen-reader behavior.
- `[checked]` sends state down; `(change)` sends user intent up.
- `update` returns a new array and a new object only for the changed task.
- `remaining` is derived and cached according to its signal dependencies.
- `track task.id` gives each row stable identity; array index would break identity after reordering.
- The live region announces count changes, but it is polite so it does not interrupt urgent speech.
- Tracing `toggle(1)` at runtime against the initial state: `tasks.update` runs its callback with the current array, `map` walks it, finds the task whose `id === 1`, replaces it with `{ ...task, done: !task.done }` (flipping `false` to `true`), and returns a new array containing the untouched original object for every other task plus this one new object; the signal then notifies `remaining` and the template that depend on it.
- A newcomer would likely write `tasks().find(t => t.id === id).done = true` to toggle in place; the shown code avoids this because mutating an object already inside the signal's array would change state without producing a new array reference, so `computed` and OnPush-style change detection could miss the update entirely.

## Template expression rules

Keep templates declarative. A template should describe what to show, not implement business rules. Move complex filtering, sorting, permission rules, date handling, or calculations to computed state or pure functions.

Avoid methods that allocate new arrays or objects every render. Even when Angular is efficient, unstable values make child updates and debugging harder.

## Component lifecycle

Prefer reactive inputs and cleanup tied to Angular lifecycle. Use lifecycle hooks only when coordinating with something outside normal reactive rendering, such as a third-party widget. Do not use `ngAfterViewChecked` as a general place to repair UI state; it runs frequently and usually signals incorrect ownership.

## Practice: the rest of the control-flow syntax

Guided step — add a status badge to each row using `@switch`:

```ts
@Component({
  selector: 'app-task-list',
  template: `
    <!-- same as above, except: each row now shows a status badge -->
    @for (task of tasks(); track task.id) {
      <li [class.done]="task.done">
        @switch (task.done ? 'DONE' : 'OPEN') {
          @case ('DONE') { <span class="badge">Done</span> }
          @case ('OPEN') { <span class="badge">Open</span> }
          @default { <span class="badge">Unknown</span> }
        }
        <!-- ...existing checkbox and label unchanged -->
      </li>
    }
  `,
})
export class TaskList { /* same as above */ }
```

Cold task — defer an optional statistics panel:

<details>
<summary>Try it yourself first, then check the hint</summary>

Wrap a details/statistics panel in `@defer (on viewport) { } @placeholder { } @loading { }` so it loads only once scrolled into view.

Hint: `@defer (on viewport) { <app-stats [tasks]="tasks()" /> } @placeholder { <p>Stats coming up…</p> } @loading (minimum 200ms) { <p>Loading stats…</p> }`

</details>

Attribute binding versus property binding:

```html
<div [attr.aria-label]="task.title"></div>
<div [title]="task.title"></div>
```

`aria-label` has no reflected DOM property, so it must be set through `[attr.aria-label]`; `title` is both an HTML attribute and a settable DOM property, so `[title]` binds it directly.

## What developers often miss

1. **HTML attributes and DOM properties differ.** Binding usually targets the property; `attr.*` is needed for attributes without matching properties.
2. **List identity is not list position.** Track a stable unique ID.
3. **CSS hiding keeps content in the DOM.** `@if` removes/creates it, changing lifecycle and accessibility.
4. **A computed value must stay pure.** Do not make HTTP calls or mutate other state inside it.
5. **Overusing two-way binding hides ownership.** Explicit value/event APIs are often clearer across component boundaries.
6. **Inline templates are not always simpler.** Move large markup/styles into files so code review remains readable.
7. **DOM access harms SSR and testing.** Prefer bindings, directives, renderer-safe APIs, or platform abstractions.
8. **Accessibility is easiest at component design time.** Retrofitting keyboard and focus behavior later is expensive.

## Exercises

- [ ] Add create, rename, complete, filter, and empty-state behavior.
- [ ] Reorder tasks and prove stable tracking keeps the correct checkbox state.
- [ ] Replace a template method with a computed signal.
- [ ] Test all behavior using keyboard only.
- [ ] Add `@defer` for an optional statistics component.

## Interview checks

- Explain interpolation, property binding, and event binding.
- Why does `@for` require a `track` expression?
- When would you use `@if` instead of CSS visibility?
- Why should computed signals be pure?
- What makes a component too large?

## Check yourself

<details>
<summary>Q1: In the worked TaskList example, why is `remaining` implemented with `computed` instead of a template method call?</summary>

`computed` caches the derived value and only recalculates when its signal dependencies change, while a template method would recompute on every render; it also stays reactive to `tasks()` automatically.

</details>

<details>
<summary>Q2: Why does `toggle(id)` map over the tasks array and spread `{ ...task, done: !task.done }` instead of mutating the matched task directly?</summary>

To preserve immutability — creating a new array and a new object only for the changed task keeps state changes explicit and traceable and avoids mutating a shared reference.

</details>

<details>
<summary>Q3: What breaks if `track task.id` is replaced with tracking by array index?</summary>

List identity becomes tied to position instead of the actual item; reordering the list would make Angular reuse DOM state, like checkbox state, for the wrong task.

</details>

<details>
<summary>Q4: Why is `ngAfterViewChecked` discouraged as a place to "repair" UI state?</summary>

It runs very frequently, and using it to patch state usually signals that state ownership is placed incorrectly rather than a legitimate use of the lifecycle hook.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Build and test a task-list component with stable identity, derived state, empty state, and full keyboard operation.

