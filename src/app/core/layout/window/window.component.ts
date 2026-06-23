import { Component, Input, inject, ViewChild, ViewContainerRef, ComponentRef, AfterViewInit, OnDestroy, HostListener, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { WindowInstance } from '../../services/window.interface';
import { WindowService } from '../../services/window.service';
import { shakeAnimation } from '../../animations/shake-animation';

@Component({
  selector: 'app-window',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  animations: [shakeAnimation],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div 
      class="window-frame"
      cdkDrag
      [cdkDragBoundary]="'.desktop-container'"
      (cdkDragEnded)="onDragEnd($event)"
      (mousedown)="onFocus()"
      [style.z-index]="window.zIndex"
      [style.top.px]="window.position?.y || 50"
      [style.left.px]="window.position?.x || 50"
      [style.width.px]="window.width"
      [style.height.px]="window.height"
      [class.active]="window.isActive"
      [class.blocked]="window.blockedBy"
      [class.maximized]="window.state === 'maximized'"
      [hidden]="window.state === 'minimized'"
      [@shake]="shakeState">
      
      <!-- Blocked Overlay -->
      @if (window.blockedBy) {
        <div class="blocked-overlay" (click)="onBlockedClick()"></div>
      }
      
      <!-- Header / Title Bar -->
      <div class="window-header" cdkDragHandle (dblclick)="toggleMaximize()">
        <div class="window-title">
          <span class="material-icons window-icon" *ngIf="window.icon">{{window.icon}}</span>
          <span>{{ window.title }}</span>
        </div>
        <div class="window-controls">
          <button class="control-btn minimize" (click)="minimize($event)" *ngIf="window.minimizable" [disabled]="window.blockedBy">
             <span class="material-icons">remove</span>
          </button>
          <button class="control-btn maximize" (click)="toggleMaximize($event)" *ngIf="window.maximizable" [disabled]="window.blockedBy">
             <span class="material-icons">{{ window.state === 'maximized' ? 'filter_none' : 'crop_square' }}</span>
          </button>
          <button class="control-btn close" (click)="close($event)" *ngIf="window.closable" [disabled]="window.blockedBy">
             <span class="material-icons">close</span>
          </button>
        </div>
      </div>

      <!-- Content Area -->
      <div class="window-content">
        <ng-container *ngComponentOutlet="window.component; inputs: window.inputs"></ng-container>
      </div>

      <!-- Resize Handles - Only if not maximized -->
      @if (window.state !== 'maximized' && !window.blockedBy) {
          <div class="resize-handle right" (mousedown)="onResizeStart($event, 'right')"></div>
          <div class="resize-handle bottom" (mousedown)="onResizeStart($event, 'bottom')"></div>
          <div class="resize-handle bottom-right" (mousedown)="onResizeStart($event, 'bottom-right')"></div>
      }

    </div>
  `,
  styles: [`
    .window-frame {
      position: fixed;
      background: var(--bg-glass);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border-radius: 12px;
      box-shadow: 
        var(--shadow-md),
        var(--shadow-sm),
        var(--shadow-glass);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid var(--border-glass);
      animation: windowOpen 0.14s cubic-bezier(0.2, 0, 0.3, 1) both;
    }

    @keyframes windowOpen {
      from { opacity: 0; transform: scale(0.94) translateY(6px); }
      to   { opacity: 1; transform: scale(1)    translateY(0); }
    }

    /* Transition only when NOT resizing to avoid lag */
    .window-frame:not(.resizing) {
        transition: box-shadow 0.15s, transform 0.15s;
    }

    .window-frame.active {
      background: var(--bg-glass-active);
      box-shadow: 
        var(--shadow-lg),
        var(--shadow-md),
        inset 0 0 0 1px rgba(66, 153, 225, 0.3),
        0 0 0 1px var(--border-active);
      border-color: var(--border-active);
      transform: translateY(-2px);
    }

    .window-frame.maximized {
      top: 0 !important;
      left: 0 !important;
      width: 100% !important;
      height: 100% !important;
      transform: none !important;
      border-radius: 0;
      backdrop-filter: blur(30px) saturate(180%);
    }

    .window-header {
      height: 48px; /* Slightly taller for ease of grab */
      background: var(--bg-secondary);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
      cursor: default;
      user-select: none;
      border-bottom: 1px solid var(--border-color);
      flex-shrink: 0;
    }
    
    .window-frame.active .window-header {
        background: var(--bg-active, rgba(0,0,0,0.1));
    }

    .window-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
      font-size: 0.9rem;
      color: var(--text-primary);
    }
    
    .window-icon {
        font-size: 18px;
        color: var(--text-secondary);
    }

    .window-controls {
      display: flex;
      align-items: center;
    }

    .control-btn {
      background: transparent;
      border: none;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
      cursor: pointer;
      color: var(--text-secondary);
    }
    
    .control-btn:hover {
        background-color: var(--bg-hover);
    }

    .control-btn.close:hover {
        background-color: #ef4444;
        color: white;
    }
    
    .control-btn .material-icons {
        font-size: 18px;
    }

    .window-content {
      flex: 1;
      overflow: auto;
      background: var(--bg-primary);
      position: relative;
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
    
    /* Resize Handles */
    .resize-handle {
        position: absolute;
        z-index: 100;
    }
    
    .resize-handle.right {
        top: 0;
        right: 0;
        bottom: 10px; /* Leave space for corner */
        width: 6px;
        cursor: e-resize;
    }
    
    .resize-handle.bottom {
        left: 0;
        bottom: 0;
        right: 10px; /* Leave space for corner */
        height: 6px;
        cursor: n-resize;
        /* Visible highlighted strip as requested */
        background: rgba(0, 0, 0, 0.2); 
        border-top: 1px solid rgba(255, 255, 255, 0.3);
        transition: background 0.2s;
    }

    .resize-handle.bottom:hover {
        background: var(--accent-primary);
    }
    
    .resize-handle.bottom-right {
        bottom: 0;
        right: 0;
        width: 12px;
        height: 12px;
        cursor: nwse-resize;
        background: transparent; /* Corner triggers both */
        z-index: 101;
    }
  `]
})
export class WindowComponent {
  @Input({ required: true }) window!: WindowInstance;
  windowService = inject(WindowService);
  shakeState: 'idle' | 'shaking' = 'idle';

  isResizing = false;
  resizeDirection: 'right' | 'bottom' | 'bottom-right' | null = null;
  startMouseX = 0;
  startMouseY = 0;
  startWidth = 0;
  startHeight = 0;

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (!this.isResizing) return;
    this.handleResize(event);
  }

  @HostListener('window:mouseup')
  onMouseUp() {
    if (this.isResizing) {
      this.isResizing = false;
      this.resizeDirection = null;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }
  }

  onFocus() {
    this.windowService.focus(this.window.id);
  }

  minimize(event: MouseEvent) {
    event.stopPropagation();
    this.windowService.minimize(this.window.id);
  }

  toggleMaximize(event?: MouseEvent) {
    if (event) event.stopPropagation();
    if (this.window.state === 'maximized') {
      this.windowService.restore(this.window.id);
    } else {
      this.windowService.maximize(this.window.id);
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

  onDragEnd(event: any) {
    const distance = event.source.getFreeDragPosition();
    if (distance.x === 0 && distance.y === 0) return;

    // Get current window position from the service
    const currentPos = this.window.position || { x: 0, y: 0 };

    // Calculate new position by adding the drag distance
    const newPos = {
      x: currentPos.x + distance.x,
      y: currentPos.y + distance.y
    };

    // Clamp to viewport to prevent windows going off-screen
    const frameEl = event.source.getRootElement();
    const winWidth = this.window.width || 400;
    const winHeight = this.window.height || 300;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const taskbarHeight = 60;

    newPos.x = Math.max(0, Math.min(newPos.x, viewportWidth - winWidth - 10));
    newPos.y = Math.max(0, Math.min(newPos.y, viewportHeight - winHeight - taskbarHeight));

    // Update the window service with the new position
    this.windowService.updatePosition(this.window.id, newPos);

    // Reset the CDK drag transform since we've baked it into the position
    setTimeout(() => {
      event.source.setFreeDragPosition({ x: 0, y: 0 });
    });
  }

  // Resizing Logic
  onResizeStart(event: MouseEvent, direction: 'right' | 'bottom' | 'bottom-right') {
    event.preventDefault();
    event.stopPropagation();

    this.isResizing = true;
    this.resizeDirection = direction;
    this.startMouseX = event.clientX;
    this.startMouseY = event.clientY;
    this.startWidth = this.window.width || 300;
    this.startHeight = this.window.height || 200;

    document.body.style.userSelect = 'none'; // Prevent text selection

    this.onFocus(); // Focus window when starting resize
  }

  handleResize(event: MouseEvent) {
    if (this.resizeDirection === 'right' || this.resizeDirection === 'bottom-right') {
      const deltaX = event.clientX - this.startMouseX;
      const newWidth = Math.max(300, this.startWidth + deltaX); // Min width 300
      this.window.width = newWidth;
    }

    if (this.resizeDirection === 'bottom' || this.resizeDirection === 'bottom-right') {
      const deltaY = event.clientY - this.startMouseY;
      const newHeight = Math.max(200, this.startHeight + deltaY); // Min height 200
      this.window.height = newHeight;
    }
  }
}
