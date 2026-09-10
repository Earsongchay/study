# 05 — Signal Inputs, Models, and Outputs

## Required signal input

```ts
const fixture = TestBed.createComponent(ProfileCardComponent)
fixture.componentRef.setInput('profile', {
  id: 'profile-1',
  displayName: 'Sokha',
})
await fixture.whenStable()

expect(fixture.nativeElement.textContent).toContain('Sokha')
```

Use `setInput` rather than assigning a signal input property directly. It follows Angular's input/update lifecycle.

## Update an input

```ts
fixture.componentRef.setInput('status', 'PENDING')
await fixture.whenStable()
expect(fixture.nativeElement.textContent).toContain('Pending')

fixture.componentRef.setInput('status', 'CONFIRMED')
await fixture.whenStable()
expect(fixture.nativeElement.textContent).toContain('Confirmed')
```

## Input transform

```ts
readonly disabled = input(false, { transform: booleanAttribute })
```

```ts
fixture.componentRef.setInput('disabled', '')
await fixture.whenStable()

const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement
expect(button.disabled).toBe(true)
```

## Output

```ts
const saved = vi.fn()
fixture.componentInstance.saved.subscribe(saved)

fixture.nativeElement.querySelector('button').click()

expect(saved).toHaveBeenCalledWith({ id: 'task-1', title: 'Updated' })
```

## Model input/output

```ts
@Component({
  standalone: true,
  selector: 'app-counter',
  template: `<button (click)="count.update(value => value + 1)">{{ count() }}</button>`,
})
class CounterComponent {
  readonly count = model(0)
}
```

Test with a host so two-way binding is real:

```ts
@Component({
  standalone: true,
  imports: [CounterComponent],
  template: `<app-counter [(count)]="count" />`,
})
class HostComponent {
  count = 2
}

it('updates the host through model binding', async () => {
  const fixture = TestBed.createComponent(HostComponent)
  await fixture.whenStable()

  fixture.nativeElement.querySelector('button').click()
  await fixture.whenStable()

  expect(fixture.componentInstance.count).toBe(3)
  expect(fixture.nativeElement.textContent).toContain('3')
})
```

## Computed signal

Test the public result rather than internal recomputation count:

```ts
fixture.componentRef.setInput('price', 10)
fixture.componentRef.setInput('quantity', 3)
await fixture.whenStable()

expect(fixture.nativeElement.textContent).toContain('$30.00')
```

Only test recomputation/performance mechanics when they are a measured product requirement.
