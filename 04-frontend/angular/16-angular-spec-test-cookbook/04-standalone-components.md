# 04 — Standalone Components

## Component under test

```ts
@Component({
  selector: 'app-task-card',
  standalone: true,
  template: `
    <article>
      <h2>{{ title() }}</h2>
      <button type="button" (click)="completed.emit()">Complete</button>
    </article>
  `,
})
export class TaskCardComponent {
  readonly title = input.required<string>()
  readonly completed = output<void>()
}
```

## Create and render

```ts
describe('TaskCardComponent', () => {
  it('renders the input title', async () => {
    const fixture = TestBed.createComponent(TaskCardComponent)
    fixture.componentRef.setInput('title', 'Learn Angular testing')
    await fixture.whenStable()

    const element: HTMLElement = fixture.nativeElement
    expect(element.querySelector('h2')?.textContent)
      .toContain('Learn Angular testing')
  })
})
```

`createComponent` creates the component host and freezes TestBed configuration. Configure providers/imports/overrides first.

## Test through the DOM

```ts
it('emits completed when the user clicks Complete', async () => {
  const fixture = TestBed.createComponent(TaskCardComponent)
  fixture.componentRef.setInput('title', 'Task')
  const completed = vi.fn()
  fixture.componentInstance.completed.subscribe(completed)
  await fixture.whenStable()

  const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement
  button.click()
  await fixture.whenStable()

  expect(completed).toHaveBeenCalledOnce()
})
```

Do not call the handler directly when the template binding is part of the behavior.

## Query with `DebugElement`

```ts
import { By } from '@angular/platform-browser'

const button = fixture.debugElement.query(By.css('button'))
button.triggerEventHandler('click')
```

Native DOM clicks are usually closer to user behavior. `DebugElement` is useful for directives, injected provider inspection, and platform-neutral queries.

## Override component dependencies

```ts
TestBed.overrideComponent(TaskPageComponent, {
  remove: { imports: [ComplexChartComponent] },
  add: { imports: [ChartStubComponent] },
})
```

Use shallow replacement only when the child is an irrelevant expensive boundary. Keeping real child components provides more integration confidence.

## Initial stability

```ts
const fixture = TestBed.createComponent(ComponentUnderTest)
await fixture.whenStable()
```

Current Angular guidance uses `whenStable()` for initial rendering. Call `fixture.detectChanges()` explicitly when you need precise synchronous change-detection control.
