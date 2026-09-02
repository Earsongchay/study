# Stage 07 — Forms and Validation

## Goal

Build typed, accessible forms that model client and server validation, submission, and conflict states.

## English explanation

A form is a state machine, not a collection of inputs. Each control has a value, validity, interaction state, and possibly asynchronous work. The form itself moves through editing, validating, submitting, success, and failure states.

Reactive Forms make control structure explicit and are common in enterprise code. Signal Forms provide a signal-first model in modern Angular. Learn both concepts; choose one approach consistently within a feature unless migration requires interoperation.

Client validation improves feedback. Server validation protects the system and remains authoritative. Map server field errors back to controls and keep non-field errors visible at the form level.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Form គឺជា state machine មិនមែន input មួយក្រុមប៉ុណ្ណោះទេ។ Control នីមួយៗមាន value, valid/invalid, touched/dirty និងអាចមាន async validation។ Form ផ្លាស់ពី editing ទៅ validating, submitting, success ឬ failure។

Reactive Forms ធ្វើឱ្យ structure និង type ច្បាស់ ហើយ enterprise app ប្រើច្រើន។ Signal Forms សមស្របសម្រាប់ signal-first app ថ្មី។ Client validation ជួយ UX ប៉ុន្តែ server validation ជាអ្នកសម្រេចចុងក្រោយ។

## Submission state

```mermaid
stateDiagram-v2
    [*] --> Editing
    Editing --> Invalid: validation fails
    Invalid --> Editing: user corrects data
    Editing --> Submitting: valid submit
    Submitting --> Success: server accepts
    Submitting --> FieldErrors: server validation
    Submitting --> Conflict: version changed
    Submitting --> Failed: network or server error
    FieldErrors --> Editing
    Conflict --> Editing
    Failed --> Submitting: safe retry
```

## Example: typed reactive form

```ts
@Component({
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <label for="title">Title</label>
      <input
        id="title"
        formControlName="title"
        [attr.aria-invalid]="showTitleError()"
        aria-describedby="title-help title-error"
      />
      <p id="title-help">Use 3–100 characters.</p>
      @if (showTitleError()) {
        <p id="title-error" role="alert">Enter a valid title.</p>
      }

      <button type="submit" [disabled]="submitting()">
        {{ submitting() ? 'Creating…' : 'Create task' }}
      </button>
    </form>
  `,
})
export class TaskForm {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(TaskApi);
  readonly submitting = signal(false);

  readonly form = this.fb.nonNullable.group({
    title: ['', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(100),
    ]],
  });

  readonly showTitleError = () => {
    const title = this.form.controls.title;
    return title.invalid && (title.touched || title.dirty);
  };

  submit(): void {
    if (this.form.invalid || this.submitting()) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.api.create(this.form.getRawValue()).pipe(
      finalize(() => this.submitting.set(false)),
    ).subscribe({
      next: () => this.form.reset(),
      error: error => this.applyServerErrors(error),
    });
  }
}
```

## Code explanation

- `nonNullable` prevents `string | null` from spreading through the command type.
- `ngSubmit` supports Enter and native form semantics.
- The submit handler rechecks validity; button state is not a security/business guarantee.
- The submitting guard prevents accidental duplicate client calls, while the server still needs idempotency for critical commands.
- `finalize` resets submitting for both success and error.
- Help and error IDs create an accessible relationship with the input.

## Validation layers

| Layer | Purpose | Example |
|---|---|---|
| input constraints | immediate format feedback | required, max length |
| cross-field validator | related values | end date after start date |
| async validator | advisory remote check | username availability |
| server validation | authoritative rules | permission, uniqueness, current state |
| database constraint | final integrity | unique index, foreign key |

## Custom controls

Use `ControlValueAccessor` when a component should behave like one form control. It must correctly implement value writing, change notification, touched state, disabled state, accessibility, and avoid feedback loops.

## What developers often miss

1. **Disabled controls are excluded from `form.value`.** Use `getRawValue()` only when disabled values belong in the command.
2. **A disabled submit button is not enough.** Users can call the API directly.
3. **Async validators can race.** Cancel stale checks and avoid querying on every keystroke.
4. **Server errors need a stable contract.** Do not parse human messages to locate fields.
5. **Reset semantics are subtle.** Decide whether default values, dirty flags, and server errors reset.
6. **Cross-field errors need an accessible display location.** Do not attach everything to one arbitrary input.
7. **Autosave needs concurrency control.** Debounce plus `switchMap` may cancel the client request but cannot undo a committed server write.
8. **Money should not use floating-point casually.** Model minor units or a decimal type and currency.
9. **Dates and times require domain semantics.** A birthday, local appointment time, and UTC instant are different types of data.

## Exercises

- [ ] Add a due-date validator and accessible cross-field message.
- [ ] Map structured server errors to fields and a form summary.
- [ ] Build a custom date-range control with disabled/touched support.
- [ ] Prevent duplicate booking with client busy state and server idempotency key.
- [ ] Preserve draft data safely across navigation.

## Interview checks

- Why is server validation still required?
- Compare Reactive Forms and Signal Forms.
- What does `ControlValueAccessor` do?
- Why are disabled controls absent from `value`?
- How would you design autosave without lost updates?

## Completion evidence

Build an accessible typed form with field, cross-field, server, and conflict errors plus tested duplicate-submission behavior.
