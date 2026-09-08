# 50 Modern Custom Directives — Angular 22

Target: **Angular 22.1.x stable**. These examples use standalone directives, `inject()`, signal-based `input()` / `output()`, input transforms, `DestroyRef`, and directive `host` metadata. They intentionally avoid legacy `@Input()`, `@Output()`, `EventEmitter`, `@HostListener()`, constructors used only for DI, and NgModules.

> Import only the directives a standalone component uses. Browser-only examples guard DOM APIs for SSR. Client-side role directives improve UX only; the server must still authorize every request.

## Shared helpers and application tokens

```ts
import { InjectionToken } from '@angular/core';

export interface AccessContext {
  authenticated(): boolean;
  hasRole(role: string): boolean;
  hasPermission(permission: string): boolean;
}

export interface FeatureFlags { enabled(name: string): boolean; }

export const ACCESS_CONTEXT = new InjectionToken<AccessContext>('ACCESS_CONTEXT');
export const FEATURE_FLAGS = new InjectionToken<FeatureFlags>('FEATURE_FLAGS');

export function writeValue(element: HTMLInputElement | HTMLTextAreaElement, value: string): void {
  if (element.value === value) return;
  element.value = value;
  element.dispatchEvent(new Event('input', { bubbles: true }));
}
```

## 1–15: UI and interaction

```ts
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  PLATFORM_ID, Directive, DestroyRef, ElementRef, Renderer2, afterNextRender,
  booleanAttribute, inject, input, numberAttribute, output,
} from '@angular/core';

@Directive({
  selector: '[appHighlight]', standalone: true,
  host: { '(mouseenter)': 'enter()', '(mouseleave)': 'leave()' },
})
export class HighlightDirective {
  color = input('#fff3b0', { alias: 'appHighlight' });
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private original = '';
  enter() { this.original = this.el.nativeElement.style.backgroundColor; this.el.nativeElement.style.backgroundColor = this.color(); }
  leave() { this.el.nativeElement.style.backgroundColor = this.original; }
}

@Directive({ selector: '[appAutoFocus]', standalone: true })
export class AutoFocusDirective {
  enabled = input(true, { alias: 'appAutoFocus', transform: booleanAttribute });
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  constructor() { afterNextRender(() => { if (this.enabled()) this.el.nativeElement.focus(); }); }
}

@Directive({ selector: '[appClickOutside]', standalone: true })
export class ClickOutsideDirective {
  appClickOutside = output<PointerEvent>();
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private document = inject(DOCUMENT);
  constructor() {
    const listener = (event: PointerEvent) => {
      if (!this.el.nativeElement.contains(event.target as Node)) this.appClickOutside.emit(event);
    };
    this.document.addEventListener('pointerdown', listener);
    inject(DestroyRef).onDestroy(() => this.document.removeEventListener('pointerdown', listener));
  }
}

@Directive({
  selector: '[appLongPress]', standalone: true,
  host: { '(pointerdown)': 'start($event)', '(pointerup)': 'cancel()', '(pointercancel)': 'cancel()', '(pointerleave)': 'cancel()' },
})
export class LongPressDirective {
  duration = input(600, { transform: numberAttribute });
  appLongPress = output<PointerEvent>();
  private timer?: ReturnType<typeof setTimeout>;
  constructor() { inject(DestroyRef).onDestroy(() => this.cancel()); }
  start(event: PointerEvent) { this.cancel(); this.timer = setTimeout(() => this.appLongPress.emit(event), this.duration()); }
  cancel() { clearTimeout(this.timer); this.timer = undefined; }
}

@Directive({ selector: '[appDoubleClick]', standalone: true, host: { '(dblclick)': 'appDoubleClick.emit($event)' } })
export class DoubleClickDirective { appDoubleClick = output<MouseEvent>(); }

@Directive({
  selector: '[appDraggable]', standalone: true,
  host: { '[attr.draggable]': 'true', '(dragstart)': 'start($event)' },
})
export class DraggableDirective {
  dragData = input<unknown>();
  dragStarted = output<DragEvent>();
  start(event: DragEvent) {
    event.dataTransfer?.setData('application/json', JSON.stringify(this.dragData() ?? null));
    this.dragStarted.emit(event);
  }
}

@Directive({
  selector: '[appDropZone]', standalone: true,
  host: { '(dragover)': '$event.preventDefault()', '(drop)': 'drop($event)' },
})
export class DropZoneDirective {
  filesDropped = output<readonly File[]>();
  dataDropped = output<string>();
  drop(event: DragEvent) {
    event.preventDefault();
    const data = event.dataTransfer;
    if (!data) return;
    data.files.length ? this.filesDropped.emit([...data.files]) : this.dataDropped.emit(data.getData('application/json') || data.getData('text/plain'));
  }
}

@Directive({ selector: '[appResizable]', standalone: true, host: { '(pointerdown)': 'start($event)' } })
export class ResizableDirective {
  minWidth = input(120, { transform: numberAttribute });
  resized = output<number>();
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private renderer = inject(Renderer2);
  private cleanups: Array<() => void> = [];
  constructor() { inject(DestroyRef).onDestroy(() => this.stop()); }
  start(event: PointerEvent) {
    const x = event.clientX, width = this.el.nativeElement.getBoundingClientRect().width;
    this.cleanups = [
      this.renderer.listen('document', 'pointermove', (e: PointerEvent) => {
        const next = Math.max(this.minWidth(), width + e.clientX - x);
        this.el.nativeElement.style.width = `${next}px`; this.resized.emit(next);
      }),
      this.renderer.listen('document', 'pointerup', () => this.stop()),
    ];
  }
  private stop() { this.cleanups.splice(0).forEach(fn => fn()); }
}

@Directive({
  selector: '[appSticky]', standalone: true,
  host: { '[style.position]': '"sticky"', '[style.top.px]': 'top()', '[style.z-index]': 'zIndex()' },
})
export class StickyDirective {
  top = input(0, { alias: 'appSticky', transform: numberAttribute });
  zIndex = input(10, { transform: numberAttribute });
}

@Directive({ selector: '[appScrollIntoView]', standalone: true })
export class ScrollIntoViewDirective {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  shouldScroll = input(false, { alias: 'appScrollIntoView', transform: booleanAttribute });
  constructor() { afterNextRender(() => { if (this.shouldScroll()) this.el.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }); }
}

@Directive({ selector: '[appInfiniteScroll]', standalone: true, host: { '(scroll)': 'check($event.currentTarget)' } })
export class InfiniteScrollDirective {
  threshold = input(120, { transform: numberAttribute });
  appInfiniteScroll = output<void>();
  check(element: HTMLElement) {
    if (element.scrollHeight - element.scrollTop - element.clientHeight <= this.threshold()) this.appInfiniteScroll.emit();
  }
}

@Directive({
  selector: '[appTooltip]', standalone: true,
  host: { '[attr.title]': 'text()', '[attr.aria-label]': 'text()' },
})
export class TooltipDirective { text = input.required<string>({ alias: 'appTooltip' }); }

@Directive({
  selector: '[appPopover]', standalone: true,
  host: { '(click)': 'toggle()', '[attr.aria-expanded]': 'open()', '[attr.popovertarget]': 'targetId()' },
})
export class PopoverDirective {
  targetId = input.required<string>({ alias: 'appPopover' });
  open = input(false);
  toggle() { document.getElementById(this.targetId())?.togglePopover(); }
}

@Directive({ selector: '[appRipple]', standalone: true, host: { '(click)': 'show($event)' } })
export class RippleDirective {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  show(event: MouseEvent) {
    const host = this.el.nativeElement, node = document.createElement('span'), rect = host.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    Object.assign(host.style, { position: 'relative', overflow: 'hidden' });
    Object.assign(node.style, { position: 'absolute', pointerEvents: 'none', borderRadius: '50%', width: `${size}px`, height: `${size}px`, left: `${event.clientX - rect.left - size / 2}px`, top: `${event.clientY - rect.top - size / 2}px`, background: '#ffffff66', transform: 'scale(0)', transition: '450ms' });
    host.append(node); requestAnimationFrame(() => { node.style.transform = 'scale(1)'; node.style.opacity = '0'; });
    node.addEventListener('transitionend', () => node.remove(), { once: true });
  }
}

@Directive({ selector: '[appCopyToClipboard]', standalone: true, host: { '(click)': 'copy()' } })
export class CopyToClipboardDirective {
  text = input.required<string>({ alias: 'appCopyToClipboard' });
  copied = output<boolean>();
  async copy() { try { await navigator.clipboard.writeText(this.text()); this.copied.emit(true); } catch { this.copied.emit(false); } }
}
```

## 16–35: Inputs and forms

```ts
import { Directive, DestroyRef, ElementRef, forwardRef, inject, input, numberAttribute, output } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({ selector: 'input[appNumbersOnly]', standalone: true, host: { '(input)': 'clean($event.currentTarget)' } })
export class NumbersOnlyDirective { clean(el: HTMLInputElement) { writeValue(el, el.value.replace(/\D+/g, '')); } }

@Directive({ selector: 'input[appDecimalInput]', standalone: true, host: { '(input)': 'clean($event.currentTarget)' } })
export class DecimalInputDirective {
  places = input(2, { alias: 'decimalPlaces', transform: numberAttribute });
  clean(el: HTMLInputElement) {
    const value = el.value.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1');
    const [whole, fraction] = value.split('.');
    writeValue(el, fraction === undefined ? whole : `${whole}.${fraction.slice(0, this.places())}`);
  }
}

@Directive({ selector: 'input[appCurrencyInput]', standalone: true, host: { '(focus)': 'unformat($event.currentTarget)', '(blur)': 'format($event.currentTarget)' } })
export class CurrencyInputDirective {
  currency = input('USD'); locale = input('en-US', { alias: 'currencyLocale' });
  unformat(el: HTMLInputElement) { const n = Number(el.dataset['raw']); if (Number.isFinite(n)) el.value = String(n); }
  format(el: HTMLInputElement) { const n = Number(el.value.replace(/[^\d.-]/g, '')); if (Number.isFinite(n)) { el.dataset['raw'] = String(n); el.value = new Intl.NumberFormat(this.locale(), { style: 'currency', currency: this.currency() }).format(n); } }
}

@Directive({ selector: 'input[appPhoneInput]', standalone: true, host: { '(input)': 'clean($event.currentTarget)' } })
export class PhoneInputDirective {
  countryCode = input('', { alias: 'phoneCountryCode' });
  clean(el: HTMLInputElement) { let v = el.value.replace(/(?!^\+)\D/g, ''); if (this.countryCode() && !v.startsWith('+')) v = this.countryCode() + v; writeValue(el, v); }
}

@Directive({ selector: 'input[appDateInput]', standalone: true, host: { '(input)': 'format($event.currentTarget)' } })
export class DateInputDirective {
  separator = input('/', { alias: 'dateSeparator' });
  format(el: HTMLInputElement) { const d = el.value.replace(/\D/g, '').slice(0, 8); writeValue(el, [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join(this.separator())); }
}

@Directive({ selector: 'input[appTrimInput],textarea[appTrimInput]', standalone: true, host: { '(blur)': 'trim($event.currentTarget)' } })
export class TrimInputDirective { trim(el: HTMLInputElement | HTMLTextAreaElement) { writeValue(el, el.value.trim()); } }

@Directive({ selector: 'input[appUppercase],textarea[appUppercase]', standalone: true, host: { '(input)': 'change($event.currentTarget)' } })
export class UppercaseDirective { change(el: HTMLInputElement | HTMLTextAreaElement) { writeValue(el, el.value.toUpperCase()); } }

@Directive({ selector: 'input[appLowercase],textarea[appLowercase]', standalone: true, host: { '(input)': 'change($event.currentTarget)' } })
export class LowercaseDirective { change(el: HTMLInputElement | HTMLTextAreaElement) { writeValue(el, el.value.toLowerCase()); } }

@Directive({ selector: 'input[appSlugInput]', standalone: true, host: { '(input)': 'change($event.currentTarget)' } })
export class SlugInputDirective { change(el: HTMLInputElement) { writeValue(el, el.value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')); } }

@Directive({ selector: 'input[appPreventEmoji],textarea[appPreventEmoji]', standalone: true, host: { '(input)': 'clean($event.currentTarget)' } })
export class PreventEmojiDirective { clean(el: HTMLInputElement | HTMLTextAreaElement) { writeValue(el, el.value.replace(/[\p{Extended_Pictographic}\p{Emoji_Presentation}]/gu, '')); } }

@Directive({ selector: 'input[appNoSpecialCharacters],textarea[appNoSpecialCharacters]', standalone: true, host: { '(input)': 'clean($event.currentTarget)' } })
export class NoSpecialCharactersDirective {
  allowed = input('A-Za-z0-9\\s', { alias: 'allowedCharacters' });
  clean(el: HTMLInputElement | HTMLTextAreaElement) { writeValue(el, el.value.replace(new RegExp(`[^${this.allowed()}]`, 'gu'), '')); }
}

@Directive({ selector: 'input[appMaxWords],textarea[appMaxWords]', standalone: true, host: { '(input)': 'limit($event.currentTarget)' } })
export class MaxWordsDirective {
  maximum = input(100, { alias: 'appMaxWords', transform: numberAttribute }); wordCount = output<number>();
  limit(el: HTMLInputElement | HTMLTextAreaElement) { const words = el.value.trim() ? el.value.trim().split(/\s+/) : []; writeValue(el, words.slice(0, this.maximum()).join(' ')); this.wordCount.emit(Math.min(words.length, this.maximum())); }
}

export type PasswordStrength = 'empty' | 'weak' | 'medium' | 'strong';
@Directive({ selector: 'input[appPasswordStrength]', standalone: true, host: { '(input)': 'check($event.currentTarget.value)' } })
export class PasswordStrengthDirective {
  passwordStrength = output<PasswordStrength>();
  check(v: string) { if (!v) return this.passwordStrength.emit('empty'); const n = [v.length >= 12, /[a-z]/.test(v) && /[A-Z]/.test(v), /\d/.test(v), /[^\w]/.test(v)].filter(Boolean).length; this.passwordStrength.emit(n === 4 ? 'strong' : n >= 2 ? 'medium' : 'weak'); }
}

@Directive({ selector: '[appMatchField]', standalone: true, providers: [{ provide: NG_VALIDATORS, useExisting: forwardRef(() => MatchFieldDirective), multi: true }] })
export class MatchFieldDirective implements Validator {
  field = input.required<string>({ alias: 'appMatchField' });
  validate(control: AbstractControl): ValidationErrors | null { return control.parent?.get(this.field())?.value === control.value ? null : { matchField: this.field() }; }
}

@Directive({ selector: 'input[appDebounceInput],textarea[appDebounceInput]', standalone: true, host: { '(input)': 'queue($event.currentTarget.value)' } })
export class DebounceInputDirective {
  delay = input(300, { alias: 'debounceTime', transform: numberAttribute }); debouncedInput = output<string>();
  private timer?: ReturnType<typeof setTimeout>;
  constructor() { inject(DestroyRef).onDestroy(() => clearTimeout(this.timer)); }
  queue(value: string) { clearTimeout(this.timer); this.timer = setTimeout(() => this.debouncedInput.emit(value), this.delay()); }
}

@Directive({ selector: 'textarea[appAutoGrowTextarea]', standalone: true, host: { '(input)': 'resize($event.currentTarget)' } })
export class AutoGrowTextareaDirective { resize(el: HTMLTextAreaElement) { el.style.height = 'auto'; el.style.height = `${el.scrollHeight}px`; } }

@Directive({ selector: 'input[appSelectOnFocus],textarea[appSelectOnFocus]', standalone: true, host: { '(focus)': '$event.currentTarget.select()' } })
export class SelectOnFocusDirective {}

@Directive({ selector: '[appFormError]', standalone: true, host: { '[attr.aria-describedby]': 'errorId()' } })
export class FormErrorDirective {
  errorId = input<string>();
  // Angular 22 Signal Forms: render errors with @if and field().errors() in the template.
  // This directive connects the input to that error element through aria-describedby.
}

@Directive({ selector: 'form[appUnsavedChanges]', standalone: true, host: { '(input)': 'mark()', '(submit)': 'reset()' } })
export class UnsavedChangesDirective {
  unsavedChanges = output<boolean>(); private dirty = false;
  mark() { if (!this.dirty) { this.dirty = true; this.unsavedChanges.emit(true); } }
  reset() { this.dirty = false; this.unsavedChanges.emit(false); }
}

@Directive({ selector: 'button[appDisableOnSubmit]', standalone: true, host: { '[disabled]': 'submitting()', '[attr.aria-busy]': 'submitting()' } })
export class DisableOnSubmitDirective { submitting = input(false, { alias: 'appDisableOnSubmit' }); }
```

## 36–42: Structural rendering

Angular's built-in `@if` and `@for` should be preferred for normal conditions and repetition. These custom structural directives are useful when a domain policy must be reusable.

```ts
import { Directive, DestroyRef, TemplateRef, ViewContainerRef, afterNextRender, effect, inject, input, numberAttribute } from '@angular/core';

abstract class ConditionalView {
  protected template = inject(TemplateRef); protected container = inject(ViewContainerRef); private shown = false;
  protected render(show: boolean) { if (show === this.shown) return; this.shown = show; this.container.clear(); if (show) this.container.createEmbeddedView(this.template); }
}

@Directive({ selector: '[appHasRole]', standalone: true })
export class HasRoleDirective extends ConditionalView {
  role = input('', { alias: 'appHasRole' }); private access = inject(ACCESS_CONTEXT);
  constructor() { super(); effect(() => this.render(this.access.hasRole(this.role()))); }
}

@Directive({ selector: '[appHasPermission]', standalone: true })
export class HasPermissionDirective extends ConditionalView {
  permission = input('', { alias: 'appHasPermission' }); private access = inject(ACCESS_CONTEXT);
  constructor() { super(); effect(() => this.render(this.access.hasPermission(this.permission()))); }
}

@Directive({ selector: '[appFeatureFlag]', standalone: true })
export class FeatureFlagDirective extends ConditionalView {
  flag = input('', { alias: 'appFeatureFlag' }); private flags = inject(FEATURE_FLAGS);
  constructor() { super(); effect(() => this.render(this.flags.enabled(this.flag()))); }
}

@Directive({ selector: '[appIfAuthenticated]', standalone: true })
export class IfAuthenticatedDirective extends ConditionalView {
  expected = input(true, { alias: 'appIfAuthenticated' }); private access = inject(ACCESS_CONTEXT);
  constructor() { super(); effect(() => this.render(this.access.authenticated() === this.expected())); }
}

@Directive({ selector: '[appIfMobile]', standalone: true })
export class IfMobileDirective extends ConditionalView {
  breakpoint = input(767, { alias: 'appIfMobile', transform: numberAttribute });
  constructor() { super(); const destroyRef = inject(DestroyRef); afterNextRender(() => { const query = matchMedia(`(max-width:${this.breakpoint()}px)`); const update = () => this.render(query.matches); query.addEventListener('change', update); update(); destroyRef.onDestroy(() => query.removeEventListener('change', update)); }); }
}

@Directive({ selector: '[appIfEmpty]', standalone: true })
export class IfEmptyDirective extends ConditionalView {
  value = input<{ length: number } | null> (null, { alias: 'appIfEmpty' });
  constructor() { super(); effect(() => this.render(!this.value()?.length)); }
}

@Directive({ selector: '[appRepeat]', standalone: true })
export class RepeatDirective {
  count = input(0, { alias: 'appRepeat', transform: numberAttribute });
  private template = inject<TemplateRef<{ $implicit: number; index: number }>>(TemplateRef); private container = inject(ViewContainerRef);
  constructor() { effect(() => { this.container.clear(); for (let index = 0; index < this.count(); index++) this.container.createEmbeddedView(this.template, { $implicit: index, index }); }); }
  static ngTemplateContextGuard(_d: RepeatDirective, c: unknown): c is { $implicit: number; index: number } { return true; }
}
```

## 43–50: Performance and accessibility

```ts
import { Directive, DestroyRef, ElementRef, afterNextRender, booleanAttribute, inject, input, numberAttribute, output } from '@angular/core';

@Directive({ selector: 'img[appLazyImage]', standalone: true })
export class LazyImageDirective {
  source = input.required<string>({ alias: 'appLazyImage' }); margin = input('200px', { alias: 'lazyRootMargin' });
  private el = inject<ElementRef<HTMLImageElement>>(ElementRef);
  constructor() { const destroyRef = inject(DestroyRef); afterNextRender(() => { const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { this.el.nativeElement.src = this.source(); observer.disconnect(); } }, { rootMargin: this.margin() }); observer.observe(this.el.nativeElement); destroyRef.onDestroy(() => observer.disconnect()); }); }
}

@Directive({ selector: 'img[appImageFallback]', standalone: true, host: { '(error)': 'fallback($event.currentTarget)' } })
export class ImageFallbackDirective {
  source = input.required<string>({ alias: 'appImageFallback' }); private used = false;
  fallback(img: HTMLImageElement) { if (!this.used) { this.used = true; img.src = this.source(); } }
}

@Directive({ selector: '[appSkeleton]', standalone: true, host: { '[class.app-skeleton]': 'loading()', '[attr.aria-busy]': 'loading()' } })
export class SkeletonDirective { loading = input(false, { alias: 'appSkeleton', transform: booleanAttribute }); }

@Directive({ selector: '[appVirtualItem]', standalone: true })
export class VirtualItemDirective {
  margin = input('300px', { alias: 'virtualRootMargin' }); virtualVisibility = output<boolean>();
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  constructor() { const destroyRef = inject(DestroyRef); afterNextRender(() => { const observer = new IntersectionObserver(([e]) => this.virtualVisibility.emit(e.isIntersecting), { rootMargin: this.margin() }); observer.observe(this.el.nativeElement); destroyRef.onDestroy(() => observer.disconnect()); }); }
}

@Directive({ selector: '[appPreloadOnHover]', standalone: true, host: { '(mouseenter)': 'preload()', '(focusin)': 'preload()' } })
export class PreloadOnHoverDirective {
  loader = input.required<() => void | Promise<void>>({ alias: 'appPreloadOnHover' }); private loaded = false;
  preload() { if (!this.loaded) { this.loaded = true; void this.loader()(); } }
}

@Directive({ selector: '[appFocusTrap]', standalone: true, host: { '(keydown.tab)': 'trap($event)' } })
export class FocusTrapDirective {
  enabled = input(true, { alias: 'appFocusTrap', transform: booleanAttribute }); private el = inject<ElementRef<HTMLElement>>(ElementRef);
  trap(event: KeyboardEvent) { if (!this.enabled()) return; const nodes = [...this.el.nativeElement.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')]; const first = nodes[0], last = nodes.at(-1); if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); } }
}

@Directive({ selector: '[appEscapeClose]', standalone: true, host: { '(document:keydown.escape)': 'appEscapeClose.emit()' } })
export class EscapeCloseDirective { appEscapeClose = output<void>(); }

@Directive({ selector: '[appPreventDoubleClick]', standalone: true, host: { '(click)': 'click($event)' } })
export class PreventDoubleClickDirective {
  delay = input(800, { alias: 'doubleClickDelay', transform: numberAttribute }); safeClick = output<MouseEvent>(); private locked = false; private timer?: ReturnType<typeof setTimeout>;
  constructor() { inject(DestroyRef).onDestroy(() => clearTimeout(this.timer)); }
  click(event: MouseEvent) { if (this.locked) return; this.locked = true; this.safeClick.emit(event); this.timer = setTimeout(() => this.locked = false, this.delay()); }
}
```

## Modern usage

```ts
@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [HighlightDirective, DebounceInputDirective, HasPermissionDirective],
  template: `
    <p appHighlight="#fde68a">Hover me</p>
    <input appDebounceInput [debounceTime]="300" (debouncedInput)="search($event)">
    <button *appHasPermission="'appointment:cancel'">Cancel appointment</button>

    @if (loading()) {
      <div [appSkeleton]="true">Loading</div>
    }
  `,
})
export class DemoComponent {
  loading = signal(false);
  search(value: string) { /* call your store */ }
}
```

## Angular 22 choices used here

| Older compatibility style | Angular 22 teaching style |
|---|---|
| `@Input()` | `input()` / `input.required()` |
| `@Output() new EventEmitter()` | `output()` |
| `@HostListener()` | `host` metadata |
| constructor parameter DI | `inject()` |
| manual coercion | `booleanAttribute` / `numberAttribute` |
| `Subject<void>` cleanup | `DestroyRef.onDestroy()` |
| `*ngIf`, `*ngFor` for ordinary UI | `@if`, `@for` |
| NgModule declaration | standalone directive imports |
| manual reactive forms error DOM | Angular 22 Signal Forms state + template `@if` |

For full overlays, focus management, and virtual scrolling, use Angular CDK rather than growing the teaching versions into a private UI framework.
