import {
  AfterViewInit,
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  NgZone,
  OnDestroy,
  Output,
  Renderer2,
  inject,
} from '@angular/core';

type HTMLElementRef = ElementRef<HTMLElement>;

@Directive({ selector: '[appHighlight]', standalone: true })
export class HighlightDirective {
  @Input() appHighlight = '#fff3b0';
  private readonly el = inject<HTMLElementRef>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private original = '';

  @HostListener('mouseenter') enter(): void {
    this.original = this.el.nativeElement.style.backgroundColor;
    this.renderer.setStyle(this.el.nativeElement, 'background-color', this.appHighlight);
  }
  @HostListener('mouseleave') leave(): void {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', this.original);
  }
}

@Directive({ selector: '[appAutoFocus]', standalone: true })
export class AutoFocusDirective implements AfterViewInit {
  @Input() appAutoFocus = true;
  private readonly el = inject<ElementRef<HTMLElement & { focus(): void }>>(ElementRef);
  ngAfterViewInit(): void {
    if (this.appAutoFocus) queueMicrotask(() => this.el.nativeElement.focus());
  }
}

@Directive({ selector: '[appClickOutside]', standalone: true })
export class ClickOutsideDirective implements OnDestroy {
  @Output() appClickOutside = new EventEmitter<MouseEvent>();
  private readonly el = inject<HTMLElementRef>(ElementRef);
  private readonly remove = inject(Renderer2).listen('document', 'click', (event: MouseEvent) => {
    if (!this.el.nativeElement.contains(event.target as Node)) this.appClickOutside.emit(event);
  });
  ngOnDestroy(): void { this.remove(); }
}

@Directive({ selector: '[appLongPress]', standalone: true })
export class LongPressDirective implements OnDestroy {
  @Input() longPressDuration = 600;
  @Output() appLongPress = new EventEmitter<PointerEvent>();
  private timer?: ReturnType<typeof setTimeout>;
  @HostListener('pointerdown', ['$event']) start(event: PointerEvent): void {
    this.cancel();
    this.timer = setTimeout(() => this.appLongPress.emit(event), this.longPressDuration);
  }
  @HostListener('pointerup') @HostListener('pointercancel') @HostListener('pointerleave')
  cancel(): void { if (this.timer) clearTimeout(this.timer); this.timer = undefined; }
  ngOnDestroy(): void { this.cancel(); }
}

@Directive({ selector: '[appDoubleClick]', standalone: true })
export class DoubleClickDirective {
  @Output() appDoubleClick = new EventEmitter<MouseEvent>();
  @HostListener('dblclick', ['$event']) emit(event: MouseEvent): void { this.appDoubleClick.emit(event); }
}

@Directive({ selector: '[appDraggable]', standalone: true })
export class DraggableDirective {
  @Input() dragData: unknown;
  @Output() dragStarted = new EventEmitter<DragEvent>();
  private readonly el = inject<HTMLElementRef>(ElementRef);
  constructor() { this.el.nativeElement.draggable = true; }
  @HostListener('dragstart', ['$event']) start(event: DragEvent): void {
    if (event.dataTransfer) event.dataTransfer.setData('application/json', JSON.stringify(this.dragData ?? null));
    this.dragStarted.emit(event);
  }
}

@Directive({ selector: '[appDropZone]', standalone: true })
export class DropZoneDirective {
  @Output() filesDropped = new EventEmitter<File[]>();
  @Output() dataDropped = new EventEmitter<string>();
  @HostListener('dragover', ['$event']) over(event: DragEvent): void { event.preventDefault(); }
  @HostListener('drop', ['$event']) drop(event: DragEvent): void {
    event.preventDefault();
    const transfer = event.dataTransfer;
    if (!transfer) return;
    if (transfer.files.length) this.filesDropped.emit(Array.from(transfer.files));
    else this.dataDropped.emit(transfer.getData('application/json') || transfer.getData('text/plain'));
  }
}

@Directive({ selector: '[appResizable]', standalone: true })
export class ResizableDirective implements OnDestroy {
  @Input() minWidth = 120;
  @Output() resized = new EventEmitter<number>();
  private readonly el = inject<HTMLElementRef>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private removeMove?: () => void;
  private removeUp?: () => void;

  @HostListener('pointerdown', ['$event']) start(event: PointerEvent): void {
    const startX = event.clientX;
    const startWidth = this.el.nativeElement.getBoundingClientRect().width;
    this.removeMove = this.renderer.listen('document', 'pointermove', (e: PointerEvent) => {
      const width = Math.max(this.minWidth, startWidth + e.clientX - startX);
      this.renderer.setStyle(this.el.nativeElement, 'width', `${width}px`);
      this.resized.emit(width);
    });
    this.removeUp = this.renderer.listen('document', 'pointerup', () => this.stop());
  }
  private stop(): void { this.removeMove?.(); this.removeUp?.(); this.removeMove = this.removeUp = undefined; }
  ngOnDestroy(): void { this.stop(); }
}

@Directive({ selector: '[appSticky]', standalone: true })
export class StickyDirective {
  private readonly el = inject<HTMLElementRef>(ElementRef);
  private readonly renderer = inject(Renderer2);
  @Input() set appSticky(top: number | string) {
    this.renderer.setStyle(this.el.nativeElement, 'position', 'sticky');
    this.renderer.setStyle(this.el.nativeElement, 'top', typeof top === 'number' ? `${top}px` : top || '0');
    this.renderer.setStyle(this.el.nativeElement, 'z-index', '10');
  }
}

@Directive({ selector: '[appScrollIntoView]', standalone: true })
export class ScrollIntoViewDirective {
  private readonly el = inject<HTMLElementRef>(ElementRef);
  @Input() set appScrollIntoView(show: boolean) {
    if (show) queueMicrotask(() => this.el.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  }
}

@Directive({ selector: '[appInfiniteScroll]', standalone: true })
export class InfiniteScrollDirective {
  @Input() infiniteScrollThreshold = 120;
  @Output() appInfiniteScroll = new EventEmitter<void>();
  private pending = false;
  @HostListener('scroll', ['$event.target']) scroll(target: HTMLElement): void {
    const remaining = target.scrollHeight - target.scrollTop - target.clientHeight;
    if (remaining <= this.infiniteScrollThreshold && !this.pending) {
      this.pending = true;
      this.appInfiniteScroll.emit();
      queueMicrotask(() => { this.pending = false; });
    }
  }
}

@Directive({ selector: '[appTooltip]', standalone: true })
export class TooltipDirective implements OnDestroy {
  @Input() appTooltip = '';
  private tip?: HTMLElement;
  private readonly el = inject<HTMLElementRef>(ElementRef);
  private readonly renderer = inject(Renderer2);
  @HostListener('mouseenter') @HostListener('focusin') show(): void {
    if (!this.appTooltip || this.tip) return;
    const tip = this.renderer.createElement('span') as HTMLElement;
    tip.textContent = this.appTooltip;
    Object.assign(tip.style, { position: 'fixed', zIndex: '1000', padding: '4px 8px', background: '#111', color: '#fff', borderRadius: '4px', fontSize: '12px' });
    this.renderer.appendChild(document.body, tip);
    const rect = this.el.nativeElement.getBoundingClientRect();
    tip.style.left = `${rect.left}px`; tip.style.top = `${rect.bottom + 6}px`;
    this.tip = tip;
  }
  @HostListener('mouseleave') @HostListener('focusout') hide(): void { this.tip?.remove(); this.tip = undefined; }
  ngOnDestroy(): void { this.hide(); }
}

@Directive({ selector: '[appPopover]', standalone: true })
export class PopoverDirective implements OnDestroy {
  @Input() appPopover = '';
  private popover?: HTMLElement;
  private readonly renderer = inject(Renderer2);
  @HostListener('click', ['$event']) toggle(event: MouseEvent): void {
    if (this.popover) { this.close(); return; }
    const popover = this.renderer.createElement('div') as HTMLElement;
    popover.textContent = this.appPopover;
    Object.assign(popover.style, { position: 'fixed', left: `${event.clientX}px`, top: `${event.clientY + 8}px`, zIndex: '1000', padding: '12px', background: '#fff', border: '1px solid #ddd', borderRadius: '6px', boxShadow: '0 6px 20px #0002' });
    this.renderer.appendChild(document.body, popover);
    this.popover = popover;
  }
  close(): void { this.popover?.remove(); this.popover = undefined; }
  ngOnDestroy(): void { this.close(); }
}

@Directive({ selector: '[appRipple]', standalone: true })
export class RippleDirective {
  private readonly el = inject<HTMLElementRef>(ElementRef);
  private readonly renderer = inject(Renderer2);
  constructor() { this.renderer.setStyle(this.el.nativeElement, 'position', 'relative'); this.renderer.setStyle(this.el.nativeElement, 'overflow', 'hidden'); }
  @HostListener('click', ['$event']) ripple(event: MouseEvent): void {
    const rect = this.el.nativeElement.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const node = this.renderer.createElement('span') as HTMLElement;
    Object.assign(node.style, { position: 'absolute', pointerEvents: 'none', borderRadius: '50%', width: `${size}px`, height: `${size}px`, left: `${event.clientX - rect.left - size / 2}px`, top: `${event.clientY - rect.top - size / 2}px`, background: '#ffffff66', transform: 'scale(0)', transition: 'transform 450ms, opacity 450ms' });
    this.renderer.appendChild(this.el.nativeElement, node);
    requestAnimationFrame(() => { node.style.transform = 'scale(1)'; node.style.opacity = '0'; });
    setTimeout(() => node.remove(), 500);
  }
}

@Directive({ selector: '[appCopyToClipboard]', standalone: true })
export class CopyToClipboardDirective {
  @Input() appCopyToClipboard = '';
  @Output() copied = new EventEmitter<boolean>();
  @HostListener('click') async copy(): Promise<void> {
    try { await navigator.clipboard.writeText(this.appCopyToClipboard); this.copied.emit(true); }
    catch { this.copied.emit(false); }
  }
}
