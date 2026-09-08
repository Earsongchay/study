import { Directive, Input, OnDestroy, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { AUTHORIZATION_CONTEXT, FEATURE_FLAG_CONTEXT } from './directive-tokens';

abstract class BooleanStructuralDirective {
  protected readonly template = inject<TemplateRef<unknown>>(TemplateRef);
  protected readonly view = inject(ViewContainerRef);
  private visible = false;
  protected render(show: boolean): void {
    if (show === this.visible) return;
    this.visible = show;
    this.view.clear();
    if (show) this.view.createEmbeddedView(this.template);
  }
}

@Directive({ selector: '[appHasRole]', standalone: true })
export class HasRoleDirective extends BooleanStructuralDirective {
  private readonly auth = inject(AUTHORIZATION_CONTEXT);
  @Input() set appHasRole(role: string) { this.render(this.auth.hasRole(role)); }
}

@Directive({ selector: '[appHasPermission]', standalone: true })
export class HasPermissionDirective extends BooleanStructuralDirective {
  private readonly auth = inject(AUTHORIZATION_CONTEXT);
  @Input() set appHasPermission(permission: string) { this.render(this.auth.hasPermission(permission)); }
}

@Directive({ selector: '[appFeatureFlag]', standalone: true })
export class FeatureFlagDirective extends BooleanStructuralDirective {
  private readonly flags = inject(FEATURE_FLAG_CONTEXT);
  @Input() set appFeatureFlag(flag: string) { this.render(this.flags.isEnabled(flag)); }
}

@Directive({ selector: '[appIfAuthenticated]', standalone: true })
export class IfAuthenticatedDirective extends BooleanStructuralDirective {
  private readonly auth = inject(AUTHORIZATION_CONTEXT);
  @Input() set appIfAuthenticated(expected: boolean | '') {
    this.render(this.auth.isAuthenticated() === (expected === '' || expected));
  }
}

@Directive({ selector: '[appIfMobile]', standalone: true })
export class IfMobileDirective extends BooleanStructuralDirective implements OnDestroy {
  private query?: MediaQueryList;
  private listener = () => this.render(Boolean(this.query?.matches));
  @Input() set appIfMobile(breakpoint: number | string) {
    this.query?.removeEventListener('change', this.listener);
    const width = typeof breakpoint === 'number' ? `${breakpoint}px` : breakpoint || '767px';
    this.query = matchMedia(`(max-width: ${width})`);
    this.query.addEventListener('change', this.listener);
    this.listener();
  }
  ngOnDestroy(): void { this.query?.removeEventListener('change', this.listener); }
}

@Directive({ selector: '[appIfEmpty]', standalone: true })
export class IfEmptyDirective extends BooleanStructuralDirective {
  @Input() set appIfEmpty(value: { length: number } | null | undefined) { this.render(!value?.length); }
}

@Directive({ selector: '[appRepeat]', standalone: true })
export class RepeatDirective {
  private readonly template = inject<TemplateRef<{ $implicit: number; index: number }>>(TemplateRef);
  private readonly view = inject(ViewContainerRef);
  @Input() set appRepeat(count: number) {
    this.view.clear();
    for (let index = 0; index < Math.max(0, Math.floor(count)); index++) {
      this.view.createEmbeddedView(this.template, { $implicit: index, index });
    }
  }
  static ngTemplateContextGuard(_directive: RepeatDirective, context: unknown): context is { $implicit: number; index: number } { return true; }
}
