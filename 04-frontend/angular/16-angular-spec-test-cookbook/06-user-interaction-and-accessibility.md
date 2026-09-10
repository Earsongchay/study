# 06 — User Interaction and Accessibility

## Input event

```ts
const input = fixture.nativeElement.querySelector('#search') as HTMLInputElement
input.value = 'cardiology'
input.dispatchEvent(new Event('input'))
await fixture.whenStable()

expect(fixture.componentInstance.query()).toBe('cardiology')
```

Changing `input.value` alone does not notify Angular; dispatch the event that the user action produces.

## Checkbox

```ts
const checkbox = fixture.nativeElement.querySelector('[type="checkbox"]') as HTMLInputElement
checkbox.click()
await fixture.whenStable()

expect(checkbox.checked).toBe(true)
expect(fixture.nativeElement.textContent).toContain('Completed')
```

## Keyboard

```ts
const trigger = fixture.nativeElement.querySelector('button') as HTMLButtonElement
trigger.focus()
trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
await fixture.whenStable()

expect(fixture.nativeElement.querySelector('[role="dialog"]')).not.toBeNull()
```

## Accessible name and role

The platform DOM does not provide Playwright-style `getByRole` automatically. You can use Angular Testing Library, CDK harnesses, or focused helpers. With the DOM:

```ts
const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement
expect(button.textContent?.trim()).toBe('Save changes')
expect(button.disabled).toBe(false)
```

## Accessible error

```ts
const email = fixture.nativeElement.querySelector('#email') as HTMLInputElement
expect(email.getAttribute('aria-invalid')).toBe('true')
expect(email.getAttribute('aria-describedby')).toBe('email-error')

const error = fixture.nativeElement.querySelector('#email-error')
expect(error?.textContent).toContain('Enter a valid email')
```

## Focus restoration

```ts
const opener = fixture.nativeElement.querySelector('#open-dialog') as HTMLButtonElement
opener.click()
await fixture.whenStable()

const close = fixture.nativeElement.querySelector('#close-dialog') as HTMLButtonElement
close.click()
await fixture.whenStable()

expect(document.activeElement).toBe(opener)
```

jsdom does not reproduce every real-browser accessibility/focus/layout behavior. Retain real-browser component or E2E coverage for focus traps, overlays, layout-dependent interaction, and browser APIs.

## Avoid

```ts
// Bypasses template wiring; weak when testing UI behavior.
fixture.componentInstance.onSave()
```

Prefer clicking the actual button when the binding and enabled state matter.
