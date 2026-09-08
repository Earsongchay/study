import {
  AfterViewInit,
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnDestroy,
  Output,
  Renderer2,
  inject,
} from '@angular/core';

@Directive({ selector: 'img[appLazyImage]', standalone: true })
export class LazyImageDirective implements AfterViewInit, OnDestroy {
  @Input({ required: true }) appLazyImage = '';
  @Input() lazyRootMargin = '200px';
  private readonly el = inject<ElementRef<HTMLImageElement>>(ElementRef);
  private observer?: IntersectionObserver;
  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { this.el.nativeElement.src = this.appLazyImage; this.observer?.disconnect(); }
    }, { rootMargin: this.lazyRootMargin });
    this.observer.observe(this.el.nativeElement);
  }
  ngOnDestroy(): void { this.observer?.disconnect(); }
}

@Directive({ selector: 'img[appImageFallback]', standalone: true })
export class ImageFallbackDirective {
  @Input({ required: true }) appImageFallback = '';
  private applied = false;
  @HostListener('error', ['$event.target']) fallback(image: HTMLImageElement): void {
    if (!this.applied) { this.applied = true; image.src = this.appImageFallback; }
  }
}

@Directive({ selector: '[appSkeleton]', standalone: true })
export class SkeletonDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  @Input() set appSkeleton(loading: boolean) {
    loading ? this.renderer.addClass(this.el.nativeElement, 'app-skeleton') : this.renderer.removeClass(this.el.nativeElement, 'app-skeleton');
    this.renderer.setAttribute(this.el.nativeElement, 'aria-busy', String(loading));
  }
}

@Directive({ selector: '[appVirtualItem]', standalone: true })
export class VirtualItemDirective implements AfterViewInit, OnDestroy {
  @Input() virtualRootMargin = '300px';
  @Output() virtualVisibility = new EventEmitter<boolean>();
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;
  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(([entry]) => this.virtualVisibility.emit(entry.isIntersecting), { rootMargin: this.virtualRootMargin });
    this.observer.observe(this.el.nativeElement);
  }
  ngOnDestroy(): void { this.observer?.disconnect(); }
}

@Directive({ selector: '[appPreloadOnHover]', standalone: true })
export class PreloadOnHoverDirective {
  @Input({ required: true }) appPreloadOnHover: (() => void | Promise<void>) | undefined;
  private loaded = false;
  @HostListener('mouseenter') @HostListener('focusin') preload(): void {
    if (!this.loaded) { this.loaded = true; void this.appPreloadOnHover?.(); }
  }
}

@Directive({ selector: '[appFocusTrap]', standalone: true })
export class FocusTrapDirective implements AfterViewInit {
  @Input() appFocusTrap = true;
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  ngAfterViewInit(): void { if (this.appFocusTrap) queueMicrotask(() => this.focusables()[0]?.focus()); }
  @HostListener('keydown', ['$event']) trap(event: KeyboardEvent): void {
    if (!this.appFocusTrap || event.key !== 'Tab') return;
    const nodes = this.focusables();
    if (!nodes.length) return;
    const first = nodes[0], last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
  private focusables(): HTMLElement[] {
    return Array.from(this.el.nativeElement.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'));
  }
}

@Directive({ selector: '[appEscapeClose]', standalone: true })
export class EscapeCloseDirective {
  @Output() appEscapeClose = new EventEmitter<void>();
  @HostListener('document:keydown.escape') close(): void { this.appEscapeClose.emit(); }
}

@Directive({ selector: '[appPreventDoubleClick]', standalone: true })
export class PreventDoubleClickDirective implements OnDestroy {
  @Input() doubleClickDelay = 800;
  @Output() safeClick = new EventEmitter<MouseEvent>();
  private locked = false;
  private timer?: ReturnType<typeof setTimeout>;
  @HostListener('click', ['$event']) click(event: MouseEvent): void {
    event.stopImmediatePropagation();
    if (this.locked) return;
    this.locked = true;
    this.safeClick.emit(event);
    this.timer = setTimeout(() => { this.locked = false; }, this.doubleClickDelay);
  }
  ngOnDestroy(): void { if (this.timer) clearTimeout(this.timer); }
}
