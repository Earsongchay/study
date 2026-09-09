# 12 — Page Objects

Page objects centralize stable page vocabulary and repeated workflows. They should not hide the purpose of a test.

## Domain-oriented page object

```ts
import type { Locator, Page } from '@playwright/test'

export class TaskPage {
  readonly titleInput: Locator
  readonly addButton: Locator
  readonly list: Locator

  constructor(private readonly page: Page) {
    this.titleInput = page.getByLabel('Task title')
    this.addButton = page.getByRole('button', { name: 'Add task' })
    this.list = page.getByRole('list', { name: 'Tasks' })
  }

  async open() {
    await this.page.goto('/tasks')
  }

  async create(title: string) {
    await this.titleInput.fill(title)
    await this.addButton.click()
  }

  task(title: string) {
    return this.list.getByRole('listitem').filter({ hasText: title })
  }
}
```

## Keep intent visible

```ts
test('creates a task', async ({ page }) => {
  const tasks = new TaskPage(page)
  await tasks.open()
  await tasks.create('Learn page objects')

  await expect(tasks.task('Learn page objects')).toBeVisible()
})
```

Assertions stay in the test unless an assertion represents a reusable domain invariant.

## Component object

```ts
class NavigationBar {
  constructor(private readonly root: Locator) {}

  async openProfile() {
    await this.root.getByRole('button', { name: 'Account' }).click()
    await this.root.getByRole('menuitem', { name: 'Profile' }).click()
  }
}

const navigation = new NavigationBar(page.getByRole('navigation', { name: 'Main' }))
```

## Bad page object

```ts
class EverythingPage {
  clickButton(selector: string) { /* ... */ }
  typeIntoInput(index: number, value: string) { /* ... */ }
  verifySuccess() { /* hides all context and assertion */ }
}
```

This exposes CSS mechanics, hides domain meaning, and becomes a second automation framework.

## When not to create one

Do not extract a page object after the first two lines merely to remove duplication. Extract when a stable concept, page area, or workflow has appeared repeatedly and the abstraction makes tests easier to understand.
