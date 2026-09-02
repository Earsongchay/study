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

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Component គ្រប់គ្រងផ្នែកមួយនៃ UI ហើយមាន metadata, TypeScript class, template និង style។ Component ល្អមាន responsibility តូច និង public API ច្បាស់។

Template binding ភ្ជាប់ state ទៅ DOM ហើយ event ពី DOM ត្រឡប់ទៅ code។ Signal ផ្ទុក reactive state។ ពេល template អាន signal Angular ដឹងថាផ្នែក UI នោះពឹងលើ value នេះ។ `computed` គឺ state ដែលគណនាចេញពី state ផ្សេង មិនគួរចម្លងវាទៅ writable signal មួយទៀតទេ។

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

## Template expression rules

Keep templates declarative. A template should describe what to show, not implement business rules. Move complex filtering, sorting, permission rules, date handling, or calculations to computed state or pure functions.

Avoid methods that allocate new arrays or objects every render. Even when Angular is efficient, unstable values make child updates and debugging harder.

## Component lifecycle

Prefer reactive inputs and cleanup tied to Angular lifecycle. Use lifecycle hooks only when coordinating with something outside normal reactive rendering, such as a third-party widget. Do not use `ngAfterViewChecked` as a general place to repair UI state; it runs frequently and usually signals incorrect ownership.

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

## Completion evidence

Build and test a task-list component with stable identity, derived state, empty state, and full keyboard operation.

