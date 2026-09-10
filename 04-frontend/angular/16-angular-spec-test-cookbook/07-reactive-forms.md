# 07 — Reactive Forms

## Configure the component

```ts
beforeEach(() => {
  TestBed.configureTestingModule({
    imports: [ProfileFormComponent],
    providers: [
      { provide: ProfileRepository, useValue: repository },
    ],
  })
})
```

## Validate through controls for pure form rules

```ts
it('requires a valid email', () => {
  const fixture = TestBed.createComponent(ProfileFormComponent)
  const email = fixture.componentInstance.form.controls.email

  email.setValue('invalid')
  expect(email.hasError('email')).toBe(true)

  email.setValue('person@example.com')
  expect(email.valid).toBe(true)
})
```

## Validate template wiring through DOM

```ts
it('shows the email error after submission', async () => {
  const fixture = TestBed.createComponent(ProfileFormComponent)
  await fixture.whenStable()

  const email = fixture.nativeElement.querySelector('#email') as HTMLInputElement
  email.value = 'invalid'
  email.dispatchEvent(new Event('input'))
  fixture.nativeElement.querySelector('button[type="submit"]').click()
  await fixture.whenStable()

  expect(email.getAttribute('aria-invalid')).toBe('true')
  expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent)
    .toContain('Enter a valid email')
})
```

## Successful submission

```ts
it('sends normalized valid data', async () => {
  repository.save.mockResolvedValue({ id: 'profile-1' })
  const fixture = TestBed.createComponent(ProfileFormComponent)
  await fixture.whenStable()

  fixture.componentInstance.form.setValue({
    firstName: '  Sokha  ',
    email: 'sokha@example.com',
  })
  fixture.nativeElement.querySelector('button[type="submit"]').click()
  await fixture.whenStable()

  expect(repository.save).toHaveBeenCalledWith({
    firstName: 'Sokha',
    email: 'sokha@example.com',
  })
})
```

## Pending state and duplicate protection

```ts
let resolveSave!: () => void
repository.save.mockReturnValue(new Promise<void>(resolve => { resolveSave = resolve }))

fixture.componentInstance.form.setValue(validProfile)
fixture.nativeElement.querySelector('button[type="submit"]').click()
fixture.detectChanges()

const button = fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement
expect(button.disabled).toBe(true)
expect(button.textContent).toContain('Saving')

resolveSave()
await fixture.whenStable()
expect(button.disabled).toBe(false)
```

Use a controlled promise rather than a fixed timeout.

## Server validation error

```ts
repository.save.mockRejectedValue(new ConflictError('EMAIL_ALREADY_USED'))

// submit...
await fixture.whenStable()

expect(fixture.componentInstance.form.controls.email.hasError('alreadyUsed')).toBe(true)
expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent)
  .toContain('This email is already registered')
```

Test the full validation matrix in schema/control units; use component tests for template wiring and important recovery states.
