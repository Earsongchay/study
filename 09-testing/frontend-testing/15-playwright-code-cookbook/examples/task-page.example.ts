import type { Locator, Page } from '@playwright/test'

export class TaskPage {
  readonly titleInput: Locator
  readonly addButton: Locator
  readonly taskList: Locator

  constructor(private readonly page: Page) {
    this.titleInput = page.getByLabel('Task title')
    this.addButton = page.getByRole('button', { name: 'Add task' })
    this.taskList = page.getByRole('list', { name: 'Tasks' })
  }

  async open() {
    await this.page.goto('/tasks')
  }

  async create(title: string) {
    await this.titleInput.fill(title)
    await this.addButton.click()
  }

  task(title: string) {
    return this.taskList.getByRole('listitem').filter({ hasText: title })
  }

  async complete(title: string) {
    await this.task(title).getByRole('checkbox').check()
  }

  async remove(title: string) {
    await this.task(title).getByRole('button', { name: `Delete ${title}` }).click()
  }
}
