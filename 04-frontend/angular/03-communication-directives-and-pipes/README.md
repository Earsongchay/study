# Stage 03 — Component Communication, Directives, and Pipes

## Goal

Design clear component contracts, reuse behavior safely, and keep display transformation pure.

## English explanation

The default component communication model is data down and events up. A parent owns state, passes values through inputs, and responds to events emitted through outputs. Inputs and outputs form a public API; naming and types matter.

A directive attaches reusable behavior to an existing host element. Use it when the host remains conceptually the same element. Use a component when the reusable unit owns meaningful markup or content structure.

A pipe transforms a value for display. Pure pipes run when input identity changes. Pipes should not fetch data, mutate input, hide authorization rules, or perform business commands.

Content projection allows a component to own layout while a caller supplies content. Queries allow controlled interaction with children, but they should not become a hidden event bus.

A common misconception is that a view or content query becomes available the moment its field is declared, since the field itself exists as soon as the class is constructed. In reality a query can only reflect what Angular has actually rendered, and Angular has not rendered anything yet during construction — it fills in query results only once the relevant render pass has completed, and it can leave a query empty if the queried element is not currently present at all, for example because it sits inside a conditional branch that is currently false. Reading a query too early, or assuming its presence is guaranteed by markup in the template source rather than by what actually renders, is a frequent source of confusing `undefined` values.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Communication ធម្មតាគឺ data ចុះពី parent ទៅ child តាម input ហើយ event ឡើងពី child ទៅ parent តាម output។ Parent ជាម្ចាស់ state។ Input និង output គឺ public API ដូច្នេះត្រូវដាក់ឈ្មោះ និង type ឱ្យច្បាស់។

Directive បន្ថែម behavior ទៅ element ដែលមានរួច។ Component សមស្របពេល reusable unit មាន markup/structure របស់ខ្លួន។ Pipe បម្លែង value សម្រាប់បង្ហាញ ហើយមិនគួរ call API, mutate data ឬដាក់ business rule សម្ងាត់ឡើយ។

គំនិតខុសមួយដែលកើតឡើងញឹកញាប់គឺគិតថា view ឬ content query មាន value ភ្លាមៗពេល field ត្រូវបានប្រកាស ព្រោះ field ខ្លួនឯងកើតឡើងភ្លាមពេល class ត្រូវបាន construct។ តាមពិត query អាចឆ្លុះបញ្ចាំងតែអ្វីដែល Angular បាន render ជាក់ស្តែងប៉ុណ្ណោះ ហើយក្នុងអំឡុងពេល construct Angular មិនទាន់ render អ្វីទាំងអស់ទេ — វានឹងបំពេញ query result លុះត្រាតែ render pass ដែលពាក់ព័ន្ធបានបញ្ចប់ ហើយអាចទុក query ឱ្យទទេនៅឡើយបើ element ដែល query រកមិនទាន់មាននៅឡើយ ដូចជានៅក្នុង conditional branch ដែលកំពុងជា false។ ការអាន query លឿនពេក ឬសន្មតថា វានឹងមាននៅជានិច្ចដោយផ្អែកលើ markup ក្នុង template ជាជាងអ្វីដែល render ជាក់ស្តែង គឺជាមូលហេតុញឹកញាប់នៃ `undefined` value ដែលច្រឡំ។

## Communication flow

```mermaid
flowchart TD
    P["Parent owns tasks"] -->|"input: task"| C["Task row"]
    C -->|"output: completed(id)"| P
    P --> R["Apply rule and update state"]
    R --> P
```

## Example: input and output

```ts
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-task-row',
  template: `
    <span>{{ title() }}</span>
    <button type="button" (click)="completed.emit(id())">
      Mark complete
    </button>
  `,
})
export class TaskRow {
  readonly id = input.required<string>();
  readonly title = input.required<string>();
  readonly completed = output<string>();
}
```

```html
<app-task-row
  [id]="task.id"
  [title]="task.title"
  (completed)="completeTask($event)"
/>
```

## Code explanation

- Required inputs turn missing parent data into an explicit error instead of silent `undefined`.
- The child emits a domain-relevant event with the task ID.
- The parent decides whether the operation is valid and how state changes.
- The output is named after what happened (`completed`), not an imperative internal method name.
- Tracing a click on the button in `TaskRow`: `(click)="completed.emit(id())"` reads the current value of the `id` input signal at that instant and emits it through the `completed` output; the parent's bound handler, `(completed)="completeTask($event)"`, then runs with that task ID as `$event`, and only the parent decides what state change, if any, follows.
- A newcomer would likely have `TaskRow` inject the task service and call a `completeTask(id)` method directly from the click handler; the shown code avoids this because it would let a presentation component silently perform a domain state change, instead of only reporting what happened and letting the state-owning parent decide.

## Example: directive

```ts
import { Directive, ElementRef, inject, input } from '@angular/core';

@Directive({ selector: '[appFocusOnInit]' })
export class FocusOnInit {
  readonly enabled = input(true, { alias: 'appFocusOnInit' });
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  ngAfterViewInit(): void {
    if (this.enabled()) this.host.nativeElement.focus();
  }
}
```

Use this only for a deliberate focus transition. Unexpected autofocus can disorient keyboard and screen-reader users.

## Example: pure pipe

```ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'taskStatusLabel' })
export class TaskStatusLabelPipe implements PipeTransform {
  transform(status: 'OPEN' | 'DONE'): string {
    return status === 'DONE' ? 'Completed' : 'Open';
  }
}
```

## Content projection

```ts
@Component({
  selector: 'app-panel',
  template: `
    <section class="panel">
      <header><ng-content select="[panel-title]" /></header>
      <div><ng-content /></div>
    </section>
  `,
})
export class Panel {}
```

The panel owns semantic layout; callers own the projected title and body. Document required slots because Angular does not automatically make projection contracts obvious.

## Example: query timing and pipe purity

Wrong way, reading a signal-based query in the constructor:

```ts
@Component({ selector: 'app-search-box', template: `<input #box />` })
export class SearchBox {
  private readonly box = viewChild<ElementRef<HTMLInputElement>>('box');

  constructor() {
    console.log(this.box()); // undefined — nothing has rendered yet
  }
}
```

Right way, reading it once Angular has actually rendered:

```ts
// same as above, except: read the query after render instead of in the constructor
export class SearchBox {
  private readonly box = viewChild<ElementRef<HTMLInputElement>>('box');

  constructor() {
    afterRenderEffect(() => {
      console.log(this.box()?.nativeElement); // populated once rendered
    });
  }
}
```

An impure variant of the pure pipe shown earlier:

```ts
// same as above, except: pure: false, and it reads mutable external state
@Pipe({ name: 'taskStatusLabelLive', pure: false })
export class TaskStatusLabelLivePipe implements PipeTransform {
  transform(task: { status: 'OPEN' | 'DONE' }): string {
    return task.status === 'DONE' ? 'Completed' : 'Open';
  }
}
```

Only mark a pipe impure when it must read something Angular's change detection can't see changing, such as a mutated field on an object whose reference never changes. The cost is that Angular re-runs it on every change-detection cycle instead of only when its input reference changes, so this should be a deliberate, rare choice rather than a default.

## What developers often miss

1. **Do not emit an `EventEmitter` from services.** Outputs are component APIs; services should use signals, observables, or methods.
2. **Avoid output names that collide with native events** such as `click` or `change`.
3. **Do not mutate input objects.** The child does not own them, and mutation creates surprising parent state.
4. **Impure pipes run frequently.** They are rarely the right solution for mutable data.
5. **Pipes are display transformations.** A pipe that changes domain meaning makes rules invisible.
6. **Direct DOM access is platform-specific.** Guard it for SSR and prefer higher-level Angular bindings.
7. **Queries are timing-sensitive.** A queried child inside `@if` may not exist.
8. **Projection does not automatically transfer all accessibility relationships.** Inspect the final rendered DOM.

## Exercises

- [ ] Build a task row with required inputs and semantic outputs.
- [ ] Create a tooltip directive that supports focus, hover, Escape, and ARIA.
- [ ] Create and test a localized task status pipe.
- [ ] Build a panel with documented title, body, and action slots.
- [ ] Refactor a child that mutates its input into event-based communication.

## Interview checks

- Why should a child not mutate an input?
- When should behavior be a directive rather than a component?
- Why should pipes be pure?
- What problem does content projection solve?
- Why can a view query be `undefined`?

## Check yourself

<details>
<summary>Q1: In the TaskRow example, why is `completed` an `output<string>()` rather than TaskRow calling a service method directly?</summary>

Communication follows data down, events up: TaskRow does not own task state, so it reports what happened (the task ID) and lets the parent, which owns state, decide whether and how to apply the change.

</details>

<details>
<summary>Q2: Why should services never expose an `EventEmitter`, per "what developers often miss"?</summary>

Outputs are a component API tied to Angular's template wiring; services should communicate through signals, observables, or plain methods instead.

</details>

<details>
<summary>Q3: The `FocusOnInit` directive calls `.focus()` in `ngAfterViewInit`. Why does the stage warn this should be used only for a deliberate focus transition?</summary>

Unexpected autofocus can disorient keyboard and screen-reader users, so it should fire only when a real UX reason, such as opening a dialog, justifies moving focus.

</details>

<details>
<summary>Q4: Why can a view query return `undefined` even though the child appears in the template source?</summary>

Queries are timing-sensitive; if the queried child is inside `@if` (or otherwise conditionally rendered) and that condition is currently false, the child does not exist yet.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Create a small reusable UI package containing a row component, accessible behavior directive, pure pipe, and projected panel with tests.
