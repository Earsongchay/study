# Stage 03 — Component Communication, Directives, and Pipes

## Goal

Design clear component contracts, reuse behavior safely, and keep display transformation pure.

## English explanation

The default component communication model is data down and events up. A parent owns state, passes values through inputs, and responds to events emitted through outputs. Inputs and outputs form a public API; naming and types matter.

A directive attaches reusable behavior to an existing host element. Use it when the host remains conceptually the same element. Use a component when the reusable unit owns meaningful markup or content structure.

A pipe transforms a value for display. Pure pipes run when input identity changes. Pipes should not fetch data, mutate input, hide authorization rules, or perform business commands.

Content projection allows a component to own layout while a caller supplies content. Queries allow controlled interaction with children, but they should not become a hidden event bus.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Communication ធម្មតាគឺ data ចុះពី parent ទៅ child តាម input ហើយ event ឡើងពី child ទៅ parent តាម output។ Parent ជាម្ចាស់ state។ Input និង output គឺ public API ដូច្នេះត្រូវដាក់ឈ្មោះ និង type ឱ្យច្បាស់។

Directive បន្ថែម behavior ទៅ element ដែលមានរួច។ Component សមស្របពេល reusable unit មាន markup/structure របស់ខ្លួន។ Pipe បម្លែង value សម្រាប់បង្ហាញ ហើយមិនគួរ call API, mutate data ឬដាក់ business rule សម្ងាត់ឡើយ។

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

## Completion evidence

Create a small reusable UI package containing a row component, accessible behavior directive, pure pipe, and projected panel with tests.
