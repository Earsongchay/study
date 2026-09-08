import {
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnDestroy,
  Output,
  Renderer2,
  forwardRef,
  inject,
} from '@angular/core';
import { AbstractControl, NG_VALIDATORS, NgControl, ValidationErrors, Validator } from '@angular/forms';

type InputRef = ElementRef<HTMLInputElement>;

function replaceInputValue(input: HTMLInputElement | HTMLTextAreaElement, value: string): void {
  if (input.value === value) return;
  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

@Directive({ selector: 'input[appNumbersOnly]', standalone: true })
export class NumbersOnlyDirective {
  @HostListener('input', ['$event.target']) sanitize(input: HTMLInputElement): void {
    replaceInputValue(input, input.value.replace(/\D+/g, ''));
  }
}

@Directive({ selector: 'input[appDecimalInput]', standalone: true })
export class DecimalInputDirective {
  @Input() decimalPlaces = 2;
  @HostListener('input', ['$event.target']) sanitize(input: HTMLInputElement): void {
    const escaped = Math.max(0, this.decimalPlaces);
    let value = input.value.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1');
    const [whole, fraction] = value.split('.');
    value = fraction === undefined ? whole : `${whole}.${fraction.slice(0, escaped)}`;
    replaceInputValue(input, value);
  }
}

@Directive({ selector: 'input[appCurrencyInput]', standalone: true })
export class CurrencyInputDirective {
  @Input() currency = 'USD';
  @Input() currencyLocale = 'en-US';
  @HostListener('focus', ['$event.target']) focus(input: HTMLInputElement): void {
    const parsed = Number(input.dataset['rawValue'] ?? input.value.replace(/[^\d.-]/g, ''));
    if (Number.isFinite(parsed)) input.value = String(parsed);
  }
  @HostListener('blur', ['$event.target']) blur(input: HTMLInputElement): void {
    const parsed = Number(input.value.replace(/[^\d.-]/g, ''));
    if (!Number.isFinite(parsed)) return;
    input.dataset['rawValue'] = String(parsed);
    input.value = new Intl.NumberFormat(this.currencyLocale, { style: 'currency', currency: this.currency }).format(parsed);
  }
}

@Directive({ selector: 'input[appPhoneInput]', standalone: true })
export class PhoneInputDirective {
  @Input() phoneCountryCode = '';
  @HostListener('input', ['$event.target']) sanitize(input: HTMLInputElement): void {
    let value = input.value.replace(/(?!^\+)\D/g, '');
    if (this.phoneCountryCode && !value.startsWith('+')) value = `${this.phoneCountryCode}${value}`;
    replaceInputValue(input, value);
  }
}

@Directive({ selector: 'input[appDateInput]', standalone: true })
export class DateInputDirective {
  @Input() dateSeparator = '/';
  @HostListener('input', ['$event.target']) format(input: HTMLInputElement): void {
    const digits = input.value.replace(/\D/g, '').slice(0, 8);
    const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean);
    replaceInputValue(input, parts.join(this.dateSeparator));
  }
}

@Directive({ selector: 'input[appTrimInput],textarea[appTrimInput]', standalone: true })
export class TrimInputDirective {
  @HostListener('blur', ['$event.target']) trim(input: HTMLInputElement | HTMLTextAreaElement): void {
    replaceInputValue(input, input.value.trim());
  }
}

@Directive({ selector: 'input[appUppercase],textarea[appUppercase]', standalone: true })
export class UppercaseDirective {
  @HostListener('input', ['$event.target']) change(input: HTMLInputElement | HTMLTextAreaElement): void {
    replaceInputValue(input, input.value.toUpperCase());
  }
}

@Directive({ selector: 'input[appLowercase],textarea[appLowercase]', standalone: true })
export class LowercaseDirective {
  @HostListener('input', ['$event.target']) change(input: HTMLInputElement | HTMLTextAreaElement): void {
    replaceInputValue(input, input.value.toLowerCase());
  }
}

@Directive({ selector: 'input[appSlugInput]', standalone: true })
export class SlugInputDirective {
  @HostListener('input', ['$event.target']) slug(input: HTMLInputElement): void {
    const value = input.value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    replaceInputValue(input, value);
  }
}

@Directive({ selector: 'input[appPreventEmoji],textarea[appPreventEmoji]', standalone: true })
export class PreventEmojiDirective {
  @HostListener('input', ['$event.target']) sanitize(input: HTMLInputElement | HTMLTextAreaElement): void {
    replaceInputValue(input, input.value.replace(/[\p{Extended_Pictographic}\p{Emoji_Presentation}]/gu, ''));
  }
}

@Directive({ selector: 'input[appNoSpecialCharacters],textarea[appNoSpecialCharacters]', standalone: true })
export class NoSpecialCharactersDirective {
  @Input() allowedCharacters = 'A-Za-z0-9\\s';
  @HostListener('input', ['$event.target']) sanitize(input: HTMLInputElement | HTMLTextAreaElement): void {
    const invalid = new RegExp(`[^${this.allowedCharacters}]`, 'gu');
    replaceInputValue(input, input.value.replace(invalid, ''));
  }
}

@Directive({ selector: 'input[appMaxWords],textarea[appMaxWords]', standalone: true })
export class MaxWordsDirective {
  @Input() appMaxWords = 100;
  @Output() wordCount = new EventEmitter<number>();
  @HostListener('input', ['$event.target']) limit(input: HTMLInputElement | HTMLTextAreaElement): void {
    const words = input.value.trim() ? input.value.trim().split(/\s+/) : [];
    if (words.length > this.appMaxWords) replaceInputValue(input, words.slice(0, this.appMaxWords).join(' '));
    this.wordCount.emit(Math.min(words.length, this.appMaxWords));
  }
}

export type PasswordStrength = 'empty' | 'weak' | 'medium' | 'strong';
@Directive({ selector: 'input[appPasswordStrength]', standalone: true })
export class PasswordStrengthDirective {
  @Output() passwordStrength = new EventEmitter<PasswordStrength>();
  @HostListener('input', ['$event.target.value']) check(value: string): void {
    if (!value) return this.passwordStrength.emit('empty');
    const score = [value.length >= 12, /[a-z]/.test(value) && /[A-Z]/.test(value), /\d/.test(value), /[^\w]/.test(value)].filter(Boolean).length;
    this.passwordStrength.emit(score >= 4 ? 'strong' : score >= 2 ? 'medium' : 'weak');
  }
}

@Directive({
  selector: '[appMatchField]',
  standalone: true,
  providers: [{ provide: NG_VALIDATORS, useExisting: forwardRef(() => MatchFieldDirective), multi: true }],
})
export class MatchFieldDirective implements Validator {
  @Input({ required: true }) appMatchField = '';
  validate(control: AbstractControl): ValidationErrors | null {
    const sibling = control.parent?.get(this.appMatchField);
    return sibling && control.value !== sibling.value ? { matchField: { field: this.appMatchField } } : null;
  }
}

@Directive({ selector: 'input[appDebounceInput],textarea[appDebounceInput]', standalone: true })
export class DebounceInputDirective implements OnDestroy {
  @Input() debounceTime = 300;
  @Output() debouncedInput = new EventEmitter<string>();
  private timer?: ReturnType<typeof setTimeout>;
  @HostListener('input', ['$event.target.value']) input(value: string): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => this.debouncedInput.emit(value), this.debounceTime);
  }
  ngOnDestroy(): void { if (this.timer) clearTimeout(this.timer); }
}

@Directive({ selector: 'textarea[appAutoGrowTextarea]', standalone: true })
export class AutoGrowTextareaDirective {
  @HostListener('input', ['$event.target']) resize(textarea: HTMLTextAreaElement): void {
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  }
}

@Directive({ selector: 'input[appSelectOnFocus],textarea[appSelectOnFocus]', standalone: true })
export class SelectOnFocusDirective {
  @HostListener('focus', ['$event.target']) select(input: HTMLInputElement | HTMLTextAreaElement): void { input.select(); }
}

@Directive({ selector: '[appFormError]', standalone: true })
export class FormErrorDirective implements OnDestroy {
  @Input() errorMessages: Record<string, string> = {};
  private readonly control = inject(NgControl, { self: true });
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private message?: HTMLElement;
  private subscription = this.control.statusChanges?.subscribe(() => this.render());
  @HostListener('blur') render(): void {
    this.message?.remove(); this.message = undefined;
    const errors = this.control.errors;
    if (!errors || !this.control.touched) return;
    const key = Object.keys(errors)[0];
    const message = this.renderer.createElement('small') as HTMLElement;
    message.textContent = this.errorMessages[key] ?? key;
    this.renderer.setStyle(message, 'color', '#b91c1c');
    this.renderer.insertBefore(this.el.nativeElement.parentNode, message, this.el.nativeElement.nextSibling);
    this.message = message;
  }
  ngOnDestroy(): void { this.subscription?.unsubscribe(); this.message?.remove(); }
}

@Directive({ selector: 'form[appUnsavedChanges]', standalone: true })
export class UnsavedChangesDirective {
  @Output() unsavedChanges = new EventEmitter<boolean>();
  private dirty = false;
  @HostListener('input') changed(): void { if (!this.dirty) { this.dirty = true; this.unsavedChanges.emit(true); } }
  @HostListener('submit') saved(): void { this.dirty = false; this.unsavedChanges.emit(false); }
}

@Directive({ selector: 'button[appDisableOnSubmit]', standalone: true })
export class DisableOnSubmitDirective {
  private readonly el = inject<ElementRef<HTMLButtonElement>>(ElementRef);
  @Input() set appDisableOnSubmit(submitting: boolean) {
    this.el.nativeElement.disabled = submitting;
    this.el.nativeElement.setAttribute('aria-busy', String(submitting));
  }
}
