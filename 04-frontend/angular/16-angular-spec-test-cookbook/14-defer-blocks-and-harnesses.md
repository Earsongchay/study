# 14 — Defer Blocks and Component Harnesses

## Manual defer testing

```ts
import { DeferBlockBehavior, DeferBlockState } from '@angular/core/testing'

beforeEach(() => {
  TestBed.configureTestingModule({
    deferBlockBehavior: DeferBlockBehavior.Manual,
  })
})

it('renders placeholder then deferred content', async () => {
  const fixture = TestBed.createComponent(DashboardComponent)
  await fixture.whenStable()

  expect(fixture.nativeElement.textContent).toContain('Loading chart')

  const [block] = await fixture.getDeferBlocks()
  await block.render(DeferBlockState.Complete)

  expect(fixture.nativeElement.textContent).toContain('Appointment chart')
})
```

Test placeholder, loading, complete, and error states when they carry important behavior.

## CDK component harness

Harnesses expose stable semantic APIs for reusable UI controls:

```ts
const loader = TestbedHarnessEnvironment.loader(fixture)
const saveButton = await loader.getHarness(MatButtonHarness.with({ text: 'Save' }))

expect(await saveButton.isDisabled()).toBe(false)
await saveButton.click()
```

## Custom harness

```ts
export class TaskCardHarness extends ComponentHarness {
  static hostSelector = 'app-task-card'

  private readonly title = this.locatorFor('h2')
  private readonly completeButton = this.locatorFor('button.complete')

  async getTitle() {
    return (await this.title()).text()
  }

  async complete() {
    await (await this.completeButton()).click()
  }
}
```

```ts
const task = await loader.getHarness(TaskCardHarness)
expect(await task.getTitle()).toBe('Learn harnesses')
await task.complete()
```

Consumers should not know the component's DOM structure. The harness owns it and exposes domain operations.

## When a harness is worth it

- shared design-system components;
- complex overlays, date pickers, menus, tables, and autocomplete;
- a component tested across unit and E2E environments;
- markup changes frequently but public behavior remains stable.

Do not create a harness for every simple one-use component.
