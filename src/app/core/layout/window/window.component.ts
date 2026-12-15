import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ElementRef,
  Input,
  NgZone,
  ViewChild,
  effect,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { WindowInstance } from '../../services/window.interface';
import { WindowService } from '../../services/window.service';
import { shakeAnimation } from '../../animations/shake-animation';

type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

@Component({
  selector: 'app-window',
  standalone: true,
  imports: [CommonModule],
  animations: [shakeAnimation],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      #windowFrame
      class="window-frame"
      (pointerdown)="onFocus()"
      [style.z-index]="window.zIndex"
      [style.top.px]="window.position?.y ?? 50"
      [style.left.px]="window.position?.x ?? 50"
      [style.width.px]="window.width"
      [style.height.px]="window.height"
      [class.active]="window.isActive"
      [class.blocked]="window.blockedBy"
      [class.maximized]="window.state === 'maximized'"
      [class.closing]="window.state === 'closing'"
      [hidden]="window.state === 'minimized'"
      [@shake]="shakeState">
      
      <!-- Blocked Overlay -->
      @if (window.blockedBy) {
        <div class="blocked-overlay" (click)="onBlockedClick()"></div>
      }
      
      <!-- Header / Title Bar -->
      <div class="window-header" (pointerdown)="onHeaderPointerDown($event)" (dblclick)="onTitlebarDblClick($event)">
        <div class="window-title">
          <span class="material-icons window-icon" *ngIf="window.icon">{{window.icon}}</span>
          <span>{{ window.title }}</span>
        </div>
        <div class="window-controls">
          <button class="control-btn minimize" (click)="minimize($event)" *ngIf="window.minimizable" [disabled]="window.blockedBy">
             <span class="material-icons">remove</span>
          </button>
          <div class="snap-control-wrap" *ngIf="window.maximizable"
               (mouseenter)="scheduleSnapMenu(true, $event)"
               (mouseleave)="scheduleSnapMenu(false)">
            <button class="control-btn maximize" (click)="toggleMaximize($event)" [disabled]="window.blockedBy"
                    [attr.aria-label]="window.state === 'maximized' ? 'Restore' : 'Maximize'">
               <span class="material-icons">{{ window.state === 'maximized' ? 'filter_none' : 'crop_square' }}</span>
            </button>
          </div>
          <button class="control-btn close" (click)="close($event)" *ngIf="window.closable" [disabled]="window.blockedBy">
             <span class="material-icons">close</span>
          </button>
        </div>
      </div>

      <!-- Content Area -->
      <div class="window-content">
        <ng-container *ngComponentOutlet="window.component; inputs: window.inputs"></ng-container>
      </div>

      <!-- Resize Handles - Only when resizable (Net Metering: 8 handles, hidden when maximized) -->
      @if (window.state !== 'maximized' && window.state !== 'closing' && !window.blockedBy) {
          <div class="resize-handle n"  (pointerdown)="onResizeStart($event, 'n')"></div>
          <div class="resize-handle s"  (pointerdown)="onResizeStart($event, 's')"></div>
          <div class="resize-handle e"  (pointerdown)="onResizeStart($event, 'e')"></div>
          <div class="resize-handle w"  (pointerdown)="onResizeStart($event, 'w')"></div>
          <div class="resize-handle ne" (pointerdown)="onResizeStart($event, 'ne')"></div>
          <div class="resize-handle nw" (pointerdown)="onResizeStart($event, 'nw')"></div>
          <div class="resize-handle se" (pointerdown)="onResizeStart($event, 'se')"></div>
          <div class="resize-handle sw" (pointerdown)="onResizeStart($event, 'sw')"></div>
      }

    </div>

    <!-- Snap layouts are rendered outside the window frame so no clipping,
         stacking context or glass-filter ancestor can hide them. -->
    @if (snapMenuOpen) {
      <div class="snap-menu"
           [style.top.px]="snapMenuTop"
           [style.left.px]="snapMenuLeft"
           (mouseenter)="keepSnapMenuOpen()"
           (mouseleave)="scheduleSnapMenu(false)">
        <span class="snap-menu-title">Snap layout</span>
        <div class="snap-menu-grid">
          <button type="button" class="snap-choice half-left" title="Snap left" (click)="snapTo('left', $event)">
            <span class="snap-pane"></span><span class="snap-pane"></span>
          </button>
          <button type="button" class="snap-choice half-right" title="Snap right" (click)="snapTo('right', $event)">
            <span class="snap-pane"></span><span class="snap-pane"></span>
          </button>
          <button type="button" class="snap-choice quarters" title="Snap to top-left" (click)="snapTo('tl', $event)">
            <span class="snap-pane"></span><span class="snap-pane"></span><span class="snap-pane"></span><span class="snap-pane"></span>
          </button>
          <button type="button" class="snap-choice quarters" title="Snap to bottom-right" (click)="snapTo('br', $event)">
            <span class="snap-pane"></span><span class="snap-pane"></span><span class="snap-pane"></span><span class="snap-pane"></span>
          </button>
        </div>
        <button type="button" class="snap-full" (click)="snapTo('top', $event)">
          <span class="material-icons">crop_square</span> Maximize
        </button>
      </div>
    }

    <!-- Windows-11-style snap layout preview (drag near an edge/corner) -->
    <div #snapPreviewEl class="snap-preview" style="display:none" aria-hidden="true"></div>
  `,
  styles: [`
    .window-frame {
      position: fixed;
      background: var(--window-shell-bg, var(--bg-glass));
      backdrop-filter: var(--window-shell-blur, blur(42px) saturate(165%));
      -webkit-backdrop-filter: var(--window-shell-blur, blur(42px) saturate(165%));
      border-radius: var(--window-shell-radius, 10px);
      box-shadow: var(--window-shell-shadow,
        0 2px 8px rgba(0, 0, 0, 0.18),
        0 22px 56px rgba(0, 4, 14, 0.42),
        inset 0 1px 0 rgba(255, 255, 255, 0.08));
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid var(--window-shell-border, var(--border-glass));
    }

    /* Net Metering close animation: fade + scale down, then removed by the service (~190ms) */
    /* [hidden] must beat the flex display used for the frame, otherwise the
       minimize button updates state but the window remains on screen. */
    .window-frame[hidden] {
      display: none !important;
    }

    .window-frame.closing {
      pointer-events: none;
      animation: windowClose 0.18s ease both;
    }

    @keyframes windowClose {
      from { opacity: 1; transform: scale(1)    translateY(0); }
      to   { opacity: 0; transform: scale(0.9) translateY(6px); }
    }

    /* Transition only when NOT resizing to avoid lag */
    .window-frame:not(.resizing) {
        transition: box-shadow 0.15s, transform 0.15s;
    }

    .window-frame.active {
      background: var(--window-shell-bg-active, var(--bg-glass-active));
      box-shadow: var(--window-shell-shadow-active,
        0 4px 12px rgba(0, 0, 0, 0.22),
        0 28px 68px rgba(0, 4, 16, 0.5),
        0 0 0 1px rgba(76, 194, 255, 0.34),
        0 0 38px -8px rgba(47, 134, 255, 0.5),
        inset 0 1px 0 rgba(255, 255, 255, 0.1));
      border-color: var(--window-shell-border-active, rgba(76, 194, 255, 0.5));
      transform: translateY(-2px);
    }

    /* Focus glow ring (Windows 11 accent focus) */
    .window-frame.active .window-header {
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.1),
        inset 0 -1px 0 rgba(76, 194, 255, 0.14);
    }

    /* Maximized: fill the workspace above the floating taskbar (Net Metering
       bounds to the taskbar inset so content never sits underneath it) */
    .window-frame.maximized {
      top: 0 !important;
      left: 0 !important;
      width: 100% !important;
      height: calc(100vh - 58px) !important;
      transform: none !important;
      border-radius: 0;
      border-left: none;
      border-right: none;
      border-bottom: none;
      backdrop-filter: var(--window-shell-blur, blur(42px) saturate(165%));
    }

    /* When the taskbar is auto-hidden the workspace collapses to a thin
       hot-edge (Net Metering --w11-workspace-inset: 8px), so maximized
       windows reclaim the full viewport. */
    :host-context(body[data-taskbar-hidden]) .window-frame.maximized {
      height: calc(100vh - 8px) !important;
    }

    .window-header {
      position: relative;
      z-index: 40;
      height: 38px; /* Win11 window header height */
      background: var(--window-header-bg, var(--bg-secondary));
      backdrop-filter: blur(20px) saturate(150%);
      -webkit-backdrop-filter: blur(20px) saturate(150%);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 0 0 12px;
      cursor: default;
      user-select: none;
      border-bottom: 1px solid var(--window-header-border, var(--border-color));
      flex-shrink: 0;
      transition: background 0.15s ease, box-shadow 0.15s ease;
    }

    .window-frame.active .window-header {
        background: var(--window-header-bg-active, var(--bg-active));
    }

    .window-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
      font-size: 12.5px;
      letter-spacing: 0.15px;
      color: var(--text-primary);
    }

    .window-icon {
        font-size: 16px;
        color: var(--window-icon-color, #8fe2ff);
        filter: drop-shadow(0 0 8px rgba(76, 194, 255, 0.35));
    }

    .window-controls {
      display: flex;
      align-items: center;
      height: 100%;
    }

    .snap-control-wrap {
      position: relative;
      z-index: 60;
      height: 100%;
      display: flex;
      align-items: center;
    }

    .snap-menu {
      position: fixed;
      width: 240px;
      padding: 10px;
      border-radius: var(--glass-radius, 10px);
      border: 1px solid color-mix(in srgb, var(--glass-tint, var(--surface)) calc(var(--glass-border, .7) * 100%), transparent);
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.055), rgba(255, 255, 255, 0.012)),
        color-mix(in srgb, var(--glass-tint, var(--surface)) calc(var(--glass-alpha, .62) * 100%), transparent);
      backdrop-filter: blur(var(--glass-blur, 22px)) saturate(var(--glass-sat, 150%));
      -webkit-backdrop-filter: blur(var(--glass-blur, 22px)) saturate(var(--glass-sat, 150%));
      box-shadow: var(--elev-3);
      z-index: 999999;
      animation: snapMenuIn .12s ease;
    }

    @keyframes snapMenuIn {
      from { opacity: 0; transform: translateY(-4px) scale(.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .snap-menu-title {
      display: block;
      margin-bottom: 7px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: .06em;
      text-transform: uppercase;
      color: var(--text-tertiary);
    }

    .snap-menu-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }

    .snap-choice {
      height: 64px;
      padding: 5px;
      border-radius: 7px;
      border: 1px solid var(--border-color);
      background: rgba(255, 255, 255, .035);
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3px;
      cursor: pointer;
    }

    .snap-choice:hover {
      border-color: var(--accent-primary);
      background: rgba(59, 156, 255, .12);
    }

    .snap-choice.quarters { grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; }
    .snap-choice.half-left .snap-pane:last-child { opacity: .25; }
    .snap-choice.half-right .snap-pane:first-child { opacity: .25; }
    .snap-choice.quarters .snap-pane { min-height: 21px; }

    .snap-pane {
      border-radius: 3px;
      background: color-mix(in srgb, var(--accent-primary) 55%, transparent);
    }

    .snap-full {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      width: 100%;
      height: 30px;
      margin-top: 6px;
      border-radius: 6px;
      border: 1px solid var(--border-color);
      background: transparent;
      color: var(--text-secondary);
      font-size: 10.5px;
      font-weight: 600;
      cursor: pointer;
    }

    .snap-full:hover { background: var(--bg-hover); color: var(--text-primary); }
    .snap-full .material-icons { font-size: 14px; }

    .control-btn {
      background: transparent;
      border: none;
      width: 44px; /* Win11 control width */
      height: 100%; /* Full header height, Win11 style */
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 0;
      cursor: pointer;
      color: var(--text-secondary);
      transition: background-color 0.1s ease, color 0.1s ease;
    }
    
    .control-btn:hover {
        background-color: var(--bg-hover);
        box-shadow: inset 0 0 0 1px rgba(0, 120, 212, 0.25), 0 0 12px rgba(0, 120, 212, 0.15);
    }

    .control-btn.close:hover {
        background-color: #c42b1c; /* Win11 close red */
        color: white;
        box-shadow: 0 0 14px rgba(196, 43, 28, 0.45);
    }
    
    .control-btn .material-icons {
        font-size: 18px;
    }

    .window-content {
      flex: 1;
      overflow: auto;
      background: var(--window-content-bg, var(--bg-primary));
      position: relative;
      z-index: 1;
    }

    .window-frame.blocked {
      opacity: 0.7;
      pointer-events: none;
    }

    .blocked-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.05);
      z-index: 999;
      cursor: not-allowed;
      pointer-events: all;
    }

    .control-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    /* Resize Handles â€” 8 directions (Net Metering parity) */
    .resize-handle {
        position: absolute;
        z-index: 100;
    }

    .resize-handle.n  { top: 0;    left: 8px;  right: 8px;  height: 6px;  cursor: n-resize; }
    .resize-handle.s  { bottom: 0; left: 8px;  right: 8px;  height: 6px;  cursor: s-resize; }
    .resize-handle.e  { right: 0;  top: 8px;   bottom: 8px; width: 6px;   cursor: e-resize; }
    .resize-handle.w  { left: 0;   top: 8px;   bottom: 8px; width: 6px;   cursor: w-resize; }
    .resize-handle.ne { top: 0;    right: 0;   width: 14px; height: 14px; cursor: ne-resize; }
    .resize-handle.nw { top: 0;    left: 0;    width: 14px; height: 14px; cursor: nw-resize; }
    .resize-handle.se { bottom: 0; right: 0;   width: 14px; height: 14px; cursor: se-resize; }
    .resize-handle.sw { bottom: 0; left: 0;    width: 14px; height: 14px; cursor: sw-resize; }

    /* Visible strip on the bottom edge (kept from the original design) */
    .resize-handle.s {
        background: rgba(0, 0, 0, 0.2);
        border-top: 1px solid rgba(255, 255, 255, 0.3);
        transition: background 0.2s;
    }
    .resize-handle.s:hover {
        background: var(--accent-primary);
    }

    /* ---- Windows 11 snap assist ---- */

    /* Translucent layout preview shown while dragging toward an edge/corner. */
    .snap-preview {
        position: fixed;
        z-index: 99998;
        pointer-events: none;
        border-radius: 10px;
        background: linear-gradient(135deg, rgba(15, 98, 254, 0.16), rgba(15, 98, 254, 0.05));
        border: 1.5px solid rgba(15, 98, 254, 0.55);
        box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, 0.10),
            0 6px 28px rgba(15, 98, 254, 0.20);
        animation: snapPreviewIn 0.14s ease;
    }

    @keyframes snapPreviewIn {
        from { opacity: 0; transform: scale(0.98); }
        to   { opacity: 1; transform: scale(1); }
    }
  `]
})
export class WindowComponent implements AfterViewInit {
  @Input({ required: true }) window!: WindowInstance;
  @ViewChild('windowFrame', { static: true }) frameRef!: ElementRef<HTMLDivElement>;
  @ViewChild('snapPreviewEl') snapPreviewEl?: ElementRef<HTMLDivElement>;
  windowService = inject(WindowService);
  elementRef = inject(ElementRef);
  private readonly ngZone = inject(NgZone);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);
  shakeState: 'idle' | 'shaking' = 'idle';

  /** Windows-11 snap assist state. */
  snapActive: string | null = null;
  preSnapBounds: { x: number; y: number; width: number; height: number } | null = null;
  snapMenuOpen = false;
  snapMenuTop = 80;
  snapMenuLeft = 80;
  private snapMenuTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly SNAP_BAND = 24; // px from the workspace edge that triggers a zone

  /** The active window stays attached; inactive/minimized windows skip CD entirely. */
  private cdActive = true;
  private destroyed = false;

  private dragPointerId: number | null = null;
  private dragStartX = 0;
  private dragStartY = 0;
  private dragBaseX = 0;
  private dragBaseY = 0;
  private dragLatestX = 0;
  private dragLatestY = 0;
  private dragMoved = false;
  private readonly dragMoveHandler = (event: PointerEvent) => this.onDragPointerMove(event);
  private readonly dragEndHandler = (event: PointerEvent) => this.onDragPointerUp(event);

  private resizePointerId: number | null = null;
  private resizeDirection: ResizeDirection | null = null;
  private resizeStartX = 0;
  private resizeStartY = 0;
  private resizeStartBounds = { x: 0, y: 0, width: 0, height: 0 };
  private resizeLatestBounds = { x: 0, y: 0, width: 0, height: 0 };
  private readonly resizeMoveHandler = (event: PointerEvent) => this.onResizePointerMove(event);
  private readonly resizeEndHandler = (event: PointerEvent) => this.onResizePointerUp(event);

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.detachPointerListeners();
    });

    effect(() => {
      const id = this.window?.id;
      if (!id) return;
      const active = this.windowService.activeWindowId() === id;
      if (active === this.cdActive) return;
      this.cdActive = active;

      if (active) {
        this.cdr.reattach();
        queueMicrotask(() => {
          if (!this.destroyed) this.cdr.detectChanges();
        });
      }
    });
  }

  ngAfterViewInit() {
    // A maximized window must never carry a stale drag transform
    if (this.window.state === 'maximized') {
      this.clearFrameTransform();
    }

    this.playOpenAnimation();
  }

  private get frame(): HTMLElement | null {
    return this.frameRef?.nativeElement ?? null;
  }

  private clearFrameTransform(): void {
    const frame = this.frame;
    if (!frame) return;
    frame.style.transform = '';
    frame.style.transition = '';
  }

  /**
   * Net Metering open animation: rAF-driven transition (opacity 0.22s ease +
   * transform 0.28s springy cubic-bezier) â€” same curve/timing as the reference.
   *
   * Driven via requestAnimationFrame (not a mount CSS animation) so a window
   * opened while the tab is hidden/throttled resumes the moment it becomes
   * visible instead of freezing at opacity 0. A safety timer guarantees the
   * window can never remain invisible.
   */
  private playOpenAnimation(): void {
    const el = this.elementRef.nativeElement as HTMLElement;
    if (this.window.state === 'closing') return;

    el.style.opacity = '0';
    el.style.transform = 'scale(0.88) translateY(12px)';
    el.style.transition = 'none';

    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.transition = 'opacity 0.22s ease, transform 0.28s cubic-bezier(0.34, 1.26, 0.64, 1)';
      el.style.opacity = '1';
      el.style.transform = 'scale(1) translateY(0)';
    }));

    // Clear the inline styles once the transition completes so the CSS
    // .active lift and hover transitions take over again.
    setTimeout(() => {
      if (this.dragPointerId !== null || this.resizePointerId !== null) return;
      el.style.opacity = '';
      el.style.transform = '';
      el.style.transition = '';
    }, 500);

    // Safety: if rAF was throttled away entirely, never leave the window invisible.
    setTimeout(() => {
      if (getComputedStyle(el).opacity === '0') {
        el.style.transition = 'none';
        el.style.opacity = '1';
        el.style.transform = '';
      }
    }, 1200);
  }

  onFocus() {
    if (!this.window.isActive) {
      this.windowService.focus(this.window.id);
    }
  }

  minimize(event: MouseEvent) {
    event.stopPropagation();
    this.windowService.minimize(this.window.id);
  }

  toggleMaximize(event?: MouseEvent) {
    if (event) event.stopPropagation();
    this.snapMenuOpen = false;
    // A snapped window maximizes from its resting bounds (Win11 behavior)
    if (this.window.snapZone) {
      this.unsnap(false);
    }
    if (this.window.state === 'maximized') {
      this.windowService.restore(this.window.id);
    } else {
      this.windowService.maximize(this.window.id);
      this.clearFrameTransform();
    }
  }

  /** Hover the maximize button briefly to reveal the Windows 11 snap layouts. */
  scheduleSnapMenu(open: boolean, event?: MouseEvent): void {
    if (this.snapMenuTimer) {
      clearTimeout(this.snapMenuTimer);
    }
    const anchor = event?.currentTarget as HTMLElement | null;
    if (open && anchor) {
      const rect = anchor.getBoundingClientRect();
      const width = 240;
      this.snapMenuTop = Math.round(rect.bottom + 6);
      this.snapMenuLeft = Math.round(Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8)));
    }
    this.snapMenuTimer = setTimeout(() => {
      this.snapMenuOpen = open;
      this.cdr.markForCheck();
    }, open ? 350 : 180);
  }

  keepSnapMenuOpen(): void {
    if (this.snapMenuTimer) {
      clearTimeout(this.snapMenuTimer);
      this.snapMenuTimer = null;
    }
    this.snapMenuOpen = true;
    this.cdr.markForCheck();
  }

  snapTo(zone: string, event: MouseEvent): void {
    event.stopPropagation();
    this.snapMenuOpen = false;
    if (this.window.state === 'maximized') {
      this.windowService.restore(this.window.id);
    }
    this.applySnap(zone);
    this.windowService.focus(this.window.id);
  }

  /** Title-bar double click: unsnap if snapped, otherwise toggle maximize (Win11). */
  onTitlebarDblClick(event: MouseEvent) {
    if (this.window.snapZone) {
      event.stopPropagation();
      this.unsnap(true);
    } else {
      this.toggleMaximize(event);
    }
  }

  close(event: MouseEvent) {
    event.stopPropagation();
    const success = this.windowService.close(this.window.id);
    if (!success) {
      // Window is blocked, trigger shake animation
      this.triggerShake();
    }
  }

  triggerShake() {
    this.shakeState = 'shaking';
    setTimeout(() => {
      this.shakeState = 'idle';
    }, 400);
  }

  onBlockedClick() {
    // Focus the blocking window when user clicks on blocked overlay
    if (this.window.blockedBy) {
      this.windowService.focus(this.window.blockedBy);
    }
  }

  /**
   * Drag is handled entirely outside Angular's zone. The frame is moved with a
   * compositor-friendly transform on every pointermove; state is committed once
   * on pointerup, so a 60â€“120Hz drag causes zero Angular change-detection passes.
   */
  onHeaderPointerDown(event: PointerEvent) {
    if (event.button !== 0) return;
    const target = event.target as HTMLElement;
    if (target.closest('.window-controls')) return;
    if (this.window.state !== 'open' || this.window.blockedBy) return;

    event.preventDefault();
    this.onFocus();

    if (this.window.snapZone) {
      this.unsnap(false);
    }

    const pos = this.window.position ?? { x: 0, y: 0 };
    this.dragBaseX = pos.x;
    this.dragBaseY = pos.y;
    this.preSnapBounds = {
      x: pos.x,
      y: pos.y,
      width: this.window.width ?? 400,
      height: this.window.height ?? 300
    };

    this.dragPointerId = event.pointerId;
    this.dragStartX = event.clientX;
    this.dragStartY = event.clientY;
    this.dragLatestX = event.clientX;
    this.dragLatestY = event.clientY;
    this.dragMoved = false;

    const frame = this.frame;
    if (frame) {
      frame.classList.add('dragging');
      frame.style.transition = 'none';
      frame.style.transform = 'translate3d(0, 0, 0)';
    }

    this.ngZone.runOutsideAngular(() => {
      document.addEventListener('pointermove', this.dragMoveHandler, { passive: false });
      document.addEventListener('pointerup', this.dragEndHandler);
      document.addEventListener('pointercancel', this.dragEndHandler);
    });

    this.hidePreview();
  }

  onDragPointerMove(event: PointerEvent) {
    if (this.dragPointerId !== event.pointerId) return;
    event.preventDefault();

    const dx = event.clientX - this.dragStartX;
    const dy = event.clientY - this.dragStartY;
    this.dragLatestX = event.clientX;
    this.dragLatestY = event.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 3) this.dragMoved = true;

    const frame = this.frame;
    if (frame) {
      frame.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }

    if (!this.window.isModal) {
      const zone = this.computeZone({ x: event.clientX, y: event.clientY });
      if (zone !== this.snapActive) {
        this.snapActive = zone;
        if (zone) this.renderPreview(zone);
        else this.hidePreview();
      }
    }
  }

  onDragPointerUp(event: PointerEvent) {
    if (this.dragPointerId !== event.pointerId) return;

    this.removeDragListeners();
    this.dragPointerId = null;

    const frame = this.frame;
    if (frame) frame.classList.remove('dragging');

    if (this.snapActive) {
      const zone = this.snapActive;
      this.snapActive = null;
      this.applySnap(zone);
      return;
    }

    this.hidePreview();
    if (!this.dragMoved) {
      this.clearFrameTransform();
      return;
    }

    const dx = event.clientX - this.dragStartX;
    const dy = event.clientY - this.dragStartY;
    const width = this.window.width || 400;
    const height = this.window.height || 300;
    const taskbarHeight = this.getTaskbarHeight();

    let x = this.dragBaseX + dx;
    let y = this.dragBaseY + dy;
    x = Math.max(0, Math.min(x, window.innerWidth - width - 10));
    y = Math.max(0, Math.min(y, window.innerHeight - height - taskbarHeight));

    if (frame) {
      frame.style.transform = '';
      frame.style.left = `${x}px`;
      frame.style.top = `${y}px`;
      frame.style.transition = '';
    }

    this.ngZone.run(() => this.windowService.updatePosition(this.window.id, { x, y }));
  }

  /** Snap directly to the zone bounds; the DOM is written first, state after. */
  private applySnap(zone: string) {
    const rect = this.zoneRectFor(zone);
    this.preSnapBounds = this.preSnapBounds ?? {
      x: this.dragBaseX,
      y: this.dragBaseY,
      width: this.window.width ?? 400,
      height: this.window.height ?? 300
    };

    this.window.snapZone = zone as WindowInstance['snapZone'];
    this.window.position = { x: rect.x, y: rect.y };
    this.window.width = rect.width;
    this.window.height = rect.height;

    const frame = this.frame;
    if (frame) {
      frame.style.transform = '';
      frame.style.left = `${rect.x}px`;
      frame.style.top = `${rect.y}px`;
      frame.style.width = `${rect.width}px`;
      frame.style.height = `${rect.height}px`;
      frame.style.transition = '';
    }

    this.windowService.setSnap(this.window.id, zone as WindowInstance['snapZone'], rect);
    this.hidePreview();
  }

  /** Restore a snapped window to its resting bounds. */
  unsnap(animated: boolean) {
    const pb = this.preSnapBounds;
    if (!pb) return;

    this.window.snapZone = undefined;
    this.window.position = { x: pb.x, y: pb.y };
    this.window.width = pb.width;
    this.window.height = pb.height;

    const frame = this.frame;
    if (frame) {
      frame.style.transform = '';
      frame.style.left = `${pb.x}px`;
      frame.style.top = `${pb.y}px`;
      frame.style.width = `${pb.width}px`;
      frame.style.height = `${pb.height}px`;
      frame.style.transition = '';
    }

    this.windowService.clearSnap(this.window.id, pb);
  }

  private removeDragListeners(): void {
    document.removeEventListener('pointermove', this.dragMoveHandler);
    document.removeEventListener('pointerup', this.dragEndHandler);
    document.removeEventListener('pointercancel', this.dragEndHandler);
  }

  private computeZone(p: { x: number; y: number }): string | null {
    const rect = this.workspaceRect();
    const band = this.SNAP_BAND;
    const nearLeft = p.x <= rect.x + band;
    const nearRight = p.x >= rect.x + rect.width - band;
    const nearTop = p.y <= rect.y + band;
    const nearBottom = p.y >= rect.y + rect.height - band;
    if (nearLeft && nearTop) return 'tl';
    if (nearRight && nearTop) return 'tr';
    if (nearLeft && nearBottom) return 'bl';
    if (nearRight && nearBottom) return 'br';
    if (nearLeft) return 'left';
    if (nearRight) return 'right';
    if (nearTop) return 'top';
    if (nearBottom) return 'bottom';
    return null;
  }

  /** Workspace bounds in viewport coords (windows are position: fixed). */
  private workspaceRect() {
    const taskbarHeight = this.getTaskbarHeight();
    return { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight - taskbarHeight };
  }

  /** Target rect for a snap zone (edges = halves, corners = quarters, top = full). */
  private zoneRectFor(zone: string) {
    const w = window.innerWidth;
    const h = window.innerHeight - this.getTaskbarHeight();
    const halfW = Math.round(w / 2);
    const halfH = Math.round(h / 2);
    switch (zone) {
      case 'left':   return { x: 0, y: 0, width: halfW, height: h };
      case 'right':  return { x: halfW, y: 0, width: w - halfW, height: h };
      case 'top':    return { x: 0, y: 0, width: w, height: h };
      case 'bottom': return { x: 0, y: halfH, width: w, height: h - halfH };
      case 'tl':     return { x: 0, y: 0, width: halfW, height: halfH };
      case 'tr':     return { x: halfW, y: 0, width: w - halfW, height: halfH };
      case 'bl':     return { x: 0, y: halfH, width: halfW, height: h - halfH };
      case 'br':     return { x: halfW, y: halfH, width: w - halfW, height: h - halfH };
      default:       return { x: 0, y: 0, width: w, height: h };
    }
  }

    private getTaskbarHeight(): number {
    const bodyHidden = document.body.getAttribute('data-taskbar-hidden') === 'true';
    const bodyRevealed = document.body.getAttribute('data-taskbar-reveal') === 'true';
    return (bodyHidden && !bodyRevealed) ? 8 : 58;
  }

  private renderPreview(zone: string) {
    const el = this.snapPreviewEl?.nativeElement;
    if (!el) return;
    const rect = this.zoneRectFor(zone);
    el.style.display = 'block';
    el.style.left = rect.x + 'px';
    el.style.top = rect.y + 'px';
    el.style.width = rect.width + 'px';
    el.style.height = rect.height + 'px';
    // Restart the pop-in animation when the zone changes
    el.style.animation = 'none';
    void el.offsetHeight;
    el.style.animation = '';
  }

  private hidePreview() {
    const el = this.snapPreviewEl?.nativeElement;
    if (el) el.style.display = 'none';
  }

  // Resizing is also zone-free: styles are written directly during the drag,
  // and the final bounds are committed to the store once on pointerup.
  onResizeStart(event: PointerEvent, direction: ResizeDirection) {
    event.preventDefault();
    event.stopPropagation();

    if (this.window.state !== 'open' || this.window.blockedBy) return;
    this.onFocus();
    if (this.window.snapZone) this.unsnap(false);

    const pos = this.window.position ?? { x: 0, y: 0 };
    this.resizePointerId = event.pointerId;
    this.resizeDirection = direction;
    this.resizeStartX = event.clientX;
    this.resizeStartY = event.clientY;
    this.resizeStartBounds = {
      x: pos.x,
      y: pos.y,
      width: this.window.width || 800,
      height: this.window.height || 600
    };
    this.resizeLatestBounds = { ...this.resizeStartBounds };

    document.body.style.userSelect = 'none';
    document.body.style.cursor = `${direction}-resize`;

    const frame = this.frame;
    if (frame) frame.classList.add('resizing');

    this.ngZone.runOutsideAngular(() => {
      document.addEventListener('pointermove', this.resizeMoveHandler, { passive: false });
      document.addEventListener('pointerup', this.resizeEndHandler);
      document.addEventListener('pointercancel', this.resizeEndHandler);
    });
  }

  onResizePointerMove(event: PointerEvent) {
    if (this.resizePointerId !== event.pointerId || !this.resizeDirection) return;
    event.preventDefault();

    const dx = event.clientX - this.resizeStartX;
    const dy = event.clientY - this.resizeStartY;
    const start = this.resizeStartBounds;
    const minW = 300;
    const minH = 200;

    let width = start.width;
    let height = start.height;
    let left = start.x;
    let top = start.y;

    if (this.resizeDirection.includes('e')) {
      width = Math.max(minW, start.width + dx);
    }
    if (this.resizeDirection.includes('s')) {
      height = Math.max(minH, start.height + dy);
    }
    if (this.resizeDirection.includes('w')) {
      const nextWidth = Math.max(minW, start.width - dx);
      width = nextWidth;
      left = start.x + (start.width - nextWidth);
    }
    if (this.resizeDirection.includes('n')) {
      const nextHeight = Math.max(minH, start.height - dy);
      height = nextHeight;
      top = start.y + (start.height - nextHeight);
    }

    this.resizeLatestBounds = { x: left, y: top, width, height };

    const frame = this.frame;
    if (frame) {
      frame.style.left = `${left}px`;
      frame.style.top = `${top}px`;
      frame.style.width = `${width}px`;
      frame.style.height = `${height}px`;
    }
  }

  onResizePointerUp(event: PointerEvent) {
    if (this.resizePointerId !== event.pointerId) return;

    this.removeResizeListeners();
    this.resizePointerId = null;
    this.resizeDirection = null;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';

    const frame = this.frame;
    if (frame) frame.classList.remove('resizing');

    this.window.position = { x: this.resizeLatestBounds.x, y: this.resizeLatestBounds.y };
    this.window.width = this.resizeLatestBounds.width;
    this.window.height = this.resizeLatestBounds.height;

    this.ngZone.run(() => this.windowService.setBounds(this.window.id, this.resizeLatestBounds));
  }

  private removeResizeListeners(): void {
    document.removeEventListener('pointermove', this.resizeMoveHandler);
    document.removeEventListener('pointerup', this.resizeEndHandler);
    document.removeEventListener('pointercancel', this.resizeEndHandler);
  }

  private detachPointerListeners(): void {
    this.removeDragListeners();
    this.removeResizeListeners();
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }
}
