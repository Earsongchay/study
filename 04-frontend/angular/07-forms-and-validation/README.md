# Stage 07 — Forms and Validation

## Goal

Build typed, accessible forms that model client and server validation, submission, and conflict states.

## English explanation

A form is a state machine, not a collection of inputs. Each control has a value, validity, interaction state, and possibly asynchronous work. The form itself moves through editing, validating, submitting, success, and failure states.

Reactive Forms make control structure explicit and are common in enterprise code. Signal Forms provide a signal-first model in modern Angular. Learn both concepts; choose one approach consistently within a feature unless migration requires interoperation.

Client validation improves feedback. Server validation protects the system and remains authoritative. Map server field errors back to controls and keep non-field errors visible at the form level.

Reactive Forms and a wrapped custom control differ along a single axis: who owns the value's source of truth. A plain reactive control owns its own value directly — the form reads and writes it with no intermediary. A native element or third-party widget wrapped inside a component owns its value in its own DOM state or internal API instead, so the form has no way to read or write it without a translator in between. That translator is exactly what a `ControlValueAccessor` provides: it makes the wrapped element report changes and accept writes using the same contract the form already expects from a native input, so from the form's point of view the two cases become indistinguishable — every consumer keeps using `formControlName` regardless of which kind of value sits underneath.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Form គឺជា state machine មិនមែន input មួយក្រុមប៉ុណ្ណោះទេ។ Control នីមួយៗមាន value, valid/invalid, touched/dirty និងអាចមាន async validation។ Form ផ្លាស់ពី editing ទៅ validating, submitting, success ឬ failure។

Reactive Forms ធ្វើឱ្យ structure និង type ច្បាស់ ហើយ enterprise app ប្រើច្រើន។ Signal Forms សមស្របសម្រាប់ signal-first app ថ្មី។ Client validation ជួយ UX ប៉ុន្តែ server validation ជាអ្នកសម្រេចចុងក្រោយ។

Reactive control ធម្មតា និង custom control ដែល wrap element ក្រៅ ខុសគ្នាត្រង់ axis មួយ គឺនរណាជាម្ចាស់ true value។ Control ធម្មតា ម្ចាស់ value ដោយផ្ទាល់ ដូច្នេះ form អាច read/write វាដោយផ្ទាល់។ ចំណែក native element ឬ third-party widget ដែលបាន wrap ម្ចាស់ value នៅក្នុង DOM state ឬ internal API ផ្ទាល់ខ្លួន ដូច្នេះ form មិនអាចប៉ះវាដោយផ្ទាល់ទេ លុះត្រាតែមាន translator។ `ControlValueAccessor` គឺជា translator នោះ ធ្វើឱ្យ element ដែល wrap report ការផ្លាស់ប្តូរ និងទទួល write តាម contract ដូច control ធម្មតា ដូច្នេះ `formControlName` ប្រើបានដូចគ្នាទាំងពីរករណី។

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
- For an empty `title` input that the user tabs into and then out of without typing, `title.invalid` becomes `true` (fails `required`) and `title.touched` flips to `true` on blur, so `showTitleError()` evaluates to `true` and the template renders the `#title-error` paragraph with `role="alert"`.
- A newcomer would likely gate the error on `title.invalid` alone, which flashes "Enter a valid title" the instant the page loads before the user has touched anything; checking `title.touched || title.dirty` alongside `invalid` avoids that by waiting until the user has actually interacted with the control.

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

### Example: custom ControlValueAccessor

```ts
@Component({
  selector: 'app-star-rating',
  template: `
    @for (star of [1, 2, 3, 4, 5]; track star) {
      <button type="button" (click)="select(star)" [attr.aria-pressed]="star <= value()">
        ★
      </button>
    }
  `,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: StarRating,
    multi: true,
  }],
})
export class StarRating implements ControlValueAccessor {
  protected readonly value = signal(0);
  private onChange: (value: number) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: number): void {
    this.value.set(value ?? 0);
  }

  registerOnChange(fn: (value: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  select(star: number): void {
    this.value.set(star);
    this.onChange(star);
    this.onTouched();
  }
}
```

```html
<app-star-rating formControlName="rating" />
```

- `writeValue` runs whenever the form sets the control's value (initial patch, `setValue`, `reset`); it never fires from the user clicking a star.
- `registerOnChange`/`registerOnTouched` hand the form's own callbacks to the component, so calling them from `select()` is what actually updates `form.value` and marks the control touched.
- `setDisabledState` is skipped here for brevity; a real version would set a `disabled` signal and apply `[disabled]` to each button.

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

## Check yourself

<details>
<summary>Q1: Why does `form.getRawValue()` differ from `form.value` when a control is disabled, and when should you use `getRawValue()`?</summary>

Angular excludes disabled controls from `form.value` by default, so a disabled field silently disappears from the emitted object. `getRawValue()` includes disabled controls' values, which you need only when a disabled value still belongs in the command sent to the server (otherwise omitting it is correct).

</details>

<details>
<summary>Q2: In the typed reactive form example, why is `finalize()` used to reset `submitting()` rather than setting it in both the `next` and `error` callbacks separately?</summary>

`finalize` runs exactly once whichever way the observable terminates (success, error, or unsubscription), so the submitting flag is guaranteed to reset without duplicating that reset logic in every outcome branch and risking one path being missed.

</details>

<details>
<summary>Q3: In the validation layers table, why is an async validator like a username-availability check called "advisory" rather than authoritative?</summary>

An async validator runs against a snapshot in time and can race with other requests or become stale before submission; the record could change between the check and the actual write. Only the server validation at submission time (backed by a database constraint) can authoritatively enforce the rule.

</details>

<details>
<summary>Q4: Why can debounce plus `switchMap` cancel the client-side autosave request but still fail to prevent a lost or duplicated write?</summary>

Debounce and `switchMap` only control which HTTP request the browser sends and observes next; they cannot recall or undo a write the server already committed from a prior request. Preventing lost updates requires server-side concurrency control (e.g. versioning) in addition to client-side request cancellation.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Build an accessible typed form with field, cross-field, server, and conflict errors plus tested duplicate-submission behavior.
