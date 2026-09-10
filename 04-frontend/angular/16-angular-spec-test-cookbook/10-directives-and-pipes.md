# 10 — Directives and Pipes

## Pure pipe

```ts
describe('InitialsPipe', () => {
  const pipe = new InitialsPipe()

  it.each([
    ['Sokha Chan', 'SC'],
    ['  Sokha  ', 'S'],
    ['', ''],
  ])('transforms %j to %j', (input, expected) => {
    expect(pipe.transform(input)).toBe(expected)
  })
})
```

Test a pure pipe directly. Use a host component only when template integration, dependency injection, locale, or change detection matters.

## Locale-aware pipe

```ts
TestBed.configureTestingModule({
  providers: [{ provide: LOCALE_ID, useValue: 'fr-FR' }],
})

const pipe = TestBed.runInInjectionContext(() => new ClinicDatePipe())
expect(pipe.transform(instant, 'Europe/Paris')).toContain('10 septembre')
```

## Attribute directive with host

```ts
@Component({
  standalone: true,
  imports: [HighlightDirective],
  template: `
    <p appHighlight="gold">Highlighted</p>
    <p>Normal</p>
  `,
})
class HostComponent {}
```

```ts
it('applies highlight only to the decorated element', async () => {
  const fixture = TestBed.createComponent(HostComponent)
  await fixture.whenStable()

  const highlighted = fixture.debugElement.query(By.directive(HighlightDirective))
  const paragraphs = fixture.nativeElement.querySelectorAll('p')

  expect(highlighted.nativeElement.style.backgroundColor).toBe('gold')
  expect(paragraphs[1].style.backgroundColor).toBe('')
})
```

## Directive input update

```ts
@Component({
  standalone: true,
  imports: [HighlightDirective],
  template: `<p [appHighlight]="color()">Text</p>`,
})
class DynamicHostComponent {
  readonly color = signal('red')
}

it('reacts when the bound value changes', async () => {
  const fixture = TestBed.createComponent(DynamicHostComponent)
  await fixture.whenStable()
  const paragraph = fixture.nativeElement.querySelector('p')
  expect(paragraph.style.backgroundColor).toBe('red')

  fixture.componentInstance.color.set('blue')
  await fixture.whenStable()
  expect(paragraph.style.backgroundColor).toBe('blue')
})
```

## Structural behavior

Test what exists in the DOM rather than the directive's private view-container calls:

```ts
expect(fixture.nativeElement.querySelector('[data-role="protected"]')).toBeNull()
session.role.set('ADMIN')
await fixture.whenStable()
expect(fixture.nativeElement.querySelector('[data-role="protected"]')).not.toBeNull()
```
