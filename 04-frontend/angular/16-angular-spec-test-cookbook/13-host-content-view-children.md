# 13 — Host Components, Content Projection, and Children

## Why use a host?

A host component proves real input binding, output binding, two-way models, content projection, queries, and parent-child behavior.

## Input/output host

```ts
@Component({
  standalone: true,
  imports: [TaskCardComponent],
  template: `
    <app-task-card
      [task]="task()"
      (completed)="completedId.set($event)"
    />
  `,
})
class HostComponent {
  readonly task = signal({ id: 'task-1', title: 'Hosted task' })
  readonly completedId = signal<string | null>(null)
}
```

```ts
it('passes input and receives output', async () => {
  const fixture = TestBed.createComponent(HostComponent)
  await fixture.whenStable()

  expect(fixture.nativeElement.textContent).toContain('Hosted task')
  fixture.nativeElement.querySelector('button').click()
  await fixture.whenStable()

  expect(fixture.componentInstance.completedId()).toBe('task-1')
})
```

## Content projection

```ts
@Component({
  standalone: true,
  imports: [CardComponent],
  template: `
    <app-card>
      <h2 cardTitle>Appointment</h2>
      <p>September 12 at 10:00</p>
    </app-card>
  `,
})
class ProjectionHostComponent {}

it('projects title and body into the correct regions', async () => {
  const fixture = TestBed.createComponent(ProjectionHostComponent)
  await fixture.whenStable()

  expect(fixture.nativeElement.querySelector('header')?.textContent)
    .toContain('Appointment')
  expect(fixture.nativeElement.querySelector('main')?.textContent)
    .toContain('September 12 at 10:00')
})
```

## View child public behavior

```ts
it('focuses the search field when opened', async () => {
  const fixture = TestBed.createComponent(SearchPanelComponent)
  await fixture.whenStable()

  fixture.nativeElement.querySelector('button').click()
  await fixture.whenStable()

  const input = fixture.nativeElement.querySelector('input') as HTMLInputElement
  expect(document.activeElement).toBe(input)
})
```

Do not assert the private `viewChild` field merely exists. Assert the user-visible behavior it enables.

## Child replacement

Replace a child only if its internals are irrelevant and expensive. Prefer a tiny standalone fake with the same public inputs/outputs, then retain another integration test with the real child.
