# 50 Practical Angular Custom Directives

This example library contains all 50 directives from the idea list. Every directive is standalone and works with Angular 17+ (including the Angular 22+ course target).

## Run the type check

```bash
npm install
npm run typecheck
```

Copy `src/lib` into an Angular application or import individual directives from `src/public-api.ts`. Standalone directives must be added to a component's `imports` array.

```ts
@Component({
  standalone: true,
  imports: [HighlightDirective, DebounceInputDirective, PreventDoubleClickDirective],
  templateUrl: './demo.component.html',
})
export class DemoComponent {}
```

## UI and interaction (1–15)

```html
<p [appHighlight]="'#fde68a'">Hover me</p>
<input [appAutoFocus]="true">
<aside (appClickOutside)="closeMenu()">Menu</aside>
<button (appLongPress)="openActions()" [longPressDuration]="700">Hold</button>
<div (appDoubleClick)="edit()">Double-click</div>
<article appDraggable [dragData]="product">Product</article>
<section appDropZone (filesDropped)="upload($event)">Drop files</section>
<aside appResizable [minWidth]="200">Resizable panel</aside>
<header [appSticky]="0">Sticky header</header>
<div [appScrollIntoView]="hasError">First error</div>
<div class="scroll" appInfiniteScroll (appInfiniteScroll)="loadMore()"></div>
<button appTooltip="Delete permanently">Delete</button>
<button appPopover="Extra information">Details</button>
<button appRipple>Save</button>
<button [appCopyToClipboard]="inviteUrl" (copied)="showResult($event)">Copy</button>
```

| # | Directive | Purpose |
|---:|---|---|
| 1 | `appHighlight` | Background highlight on hover |
| 2 | `appAutoFocus` | Focus after view initialization |
| 3 | `appClickOutside` | Emit clicks outside the host |
| 4 | `appLongPress` | Emit after a pointer hold |
| 5 | `appDoubleClick` | Explicit double-click output |
| 6 | `appDraggable` | HTML drag source with JSON data |
| 7 | `appDropZone` | Receive files or serialized data |
| 8 | `appResizable` | Pointer-driven horizontal resize |
| 9 | `appSticky` | Apply sticky positioning |
| 10 | `appScrollIntoView` | Scroll when a condition becomes true |
| 11 | `appInfiniteScroll` | Emit near a scroll container's end |
| 12 | `appTooltip` | Small accessible hover/focus hint |
| 13 | `appPopover` | Click-triggered floating content |
| 14 | `appRipple` | Click ripple feedback |
| 15 | `appCopyToClipboard` | Clipboard write with success output |

## Inputs and forms (16–35)

```html
<input appNumbersOnly>
<input appDecimalInput [decimalPlaces]="2">
<input appCurrencyInput currency="EUR" currencyLocale="fr-FR">
<input appPhoneInput phoneCountryCode="+855">
<input appDateInput dateSeparator="/" placeholder="DD/MM/YYYY">
<input appTrimInput>
<input appUppercase>
<input appLowercase>
<input appSlugInput>
<input appPreventEmoji>
<input appNoSpecialCharacters allowedCharacters="A-Za-zÀ-ÿ\\s'-">
<textarea [appMaxWords]="100" (wordCount)="count = $event"></textarea>
<input type="password" appPasswordStrength (passwordStrength)="strength = $event">
<input formControlName="confirmPassword" appMatchField="password">
<input appDebounceInput [debounceTime]="300" (debouncedInput)="search($event)">
<textarea appAutoGrowTextarea></textarea>
<input appSelectOnFocus>
<input formControlName="email" appFormError [errorMessages]="{ required: 'Required' }">
<form appUnsavedChanges (unsavedChanges)="dirty = $event"></form>
<button [appDisableOnSubmit]="saving">Save</button>
```

| # | Directive | Purpose |
|---:|---|---|
| 16 | `appNumbersOnly` | Remove non-digits |
| 17 | `appDecimalInput` | Enforce decimal precision |
| 18 | `appCurrencyInput` | Format currency on blur |
| 19 | `appPhoneInput` | Normalize phone input |
| 20 | `appDateInput` | Format `DD/MM/YYYY`-style input |
| 21 | `appTrimInput` | Trim on blur |
| 22 | `appUppercase` | Convert typed text to uppercase |
| 23 | `appLowercase` | Convert typed text to lowercase |
| 24 | `appSlugInput` | Generate a URL slug |
| 25 | `appPreventEmoji` | Remove emoji characters |
| 26 | `appNoSpecialCharacters` | Keep a configurable character set |
| 27 | `appMaxWords` | Limit and report words |
| 28 | `appPasswordStrength` | Emit a simple strength category |
| 29 | `appMatchField` | Cross-field validator |
| 30 | `appDebounceInput` | Debounced value output |
| 31 | `appAutoGrowTextarea` | Resize with content |
| 32 | `appSelectOnFocus` | Select content on focus |
| 33 | `appFormError` | Render the first validation error |
| 34 | `appUnsavedChanges` | Emit form dirty/saved state |
| 35 | `appDisableOnSubmit` | Disable and set `aria-busy` |

For locale-aware production phone/date parsing, use a specialized library. These two examples deliberately demonstrate directive mechanics, not every international numbering system or calendar.

## Authorization and structural rendering (36–42)

```html
<button *appHasRole="'ADMIN'">Admin action</button>
<button *appHasPermission="'appointment:cancel'">Cancel</button>
<section *appFeatureFlag="'new-dashboard'">New dashboard</section>
<nav *appIfAuthenticated>Account</nav>
<nav *appIfMobile="767">Mobile menu</nav>
<p *appIfEmpty="products">No products</p>
<div *appRepeat="5; let index">Skeleton {{ index + 1 }}</div>
```

Provide adapters once at application bootstrap:

```ts
bootstrapApplication(AppComponent, {
  providers: [
    { provide: AUTHORIZATION_CONTEXT, useExisting: AuthStore },
    { provide: FEATURE_FLAG_CONTEXT, useExisting: FeatureFlagStore },
  ],
});
```

| # | Directive | Purpose |
|---:|---|---|
| 36 | `appHasRole` | Render for a role |
| 37 | `appHasPermission` | Render for a permission |
| 38 | `appFeatureFlag` | Render an enabled feature |
| 39 | `appIfAuthenticated` | Render for authenticated users |
| 40 | `appIfMobile` | Render below a breakpoint |
| 41 | `appIfEmpty` | Render for empty collections |
| 42 | `appRepeat` | Repeat a template N times |

Client-side permission directives improve UX but do not provide security. The backend must authorize every protected operation.

## Performance and accessibility (43–50)

```html
<img [appLazyImage]="product.image" alt="Product">
<img [src]="product.image" appImageFallback="/assets/fallback.png" alt="Product">
<article [appSkeleton]="loading">Content</article>
<article appVirtualItem (virtualVisibility)="visible = $event">Large item</article>
<a [appPreloadOnHover]="preloadDashboard">Dashboard</a>
<dialog [appFocusTrap]="open">...</dialog>
<dialog (appEscapeClose)="close()">...</dialog>
<button appPreventDoubleClick [doubleClickDelay]="1000" (safeClick)="save()">Save</button>
```

| # | Directive | Purpose |
|---:|---|---|
| 43 | `appLazyImage` | Load near the viewport |
| 44 | `appImageFallback` | Replace a failed image once |
| 45 | `appSkeleton` | Toggle skeleton state and `aria-busy` |
| 46 | `appVirtualItem` | Report viewport proximity |
| 47 | `appPreloadOnHover` | Run a preload callback once |
| 48 | `appFocusTrap` | Cycle Tab focus inside an overlay |
| 49 | `appEscapeClose` | Emit on Escape |
| 50 | `appPreventDoubleClick` | Emit one safe click per cooldown |

## Production notes developers often miss

- Directives must remove document listeners, observers, timers, and created DOM nodes in `ngOnDestroy`.
- Use `Renderer2` where possible and guard browser-only APIs when the application uses SSR.
- Input masking is presentation; validate the final value in the form and again on the server.
- A tooltip/popover in a design system should normally use Angular CDK Overlay for positioning, collision handling, scrolling, and accessibility.
- A serious focus trap should use Angular CDK `CdkTrapFocus`; this implementation teaches the underlying behavior.
- `appVirtualItem` reports visibility but leaves state ownership to its component. For large fixed lists, prefer Angular CDK virtual scrolling.
- Avoid attaching several directives that rewrite the same input value. Compose the behavior intentionally or create one domain-specific value accessor.
