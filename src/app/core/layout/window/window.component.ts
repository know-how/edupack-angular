import { Component, Input, inject, ViewChild, ViewContainerRef, ComponentRef, AfterViewInit, OnDestroy } from '@angular/core';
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
  template: `
    <div 
      class="window-frame"
      cdkDrag
      [cdkDragBoundary]="'.desktop-workspace'"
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

    </div>
  `,
  styles: [`
    .window-frame {
      position: absolute;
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
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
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
      height: 40px;
      background: var(--bg-secondary);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 8px;
      cursor: default;
      user-select: none;
      border-bottom: 1px solid var(--border-color);
    }
    
    .window-frame.active .window-header {
        background: #e2e8f0;
    }

    .window-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
      font-size: 0.9rem;
      color: #334155;
    }
    
    .window-icon {
        font-size: 18px;
        color: #64748b;
    }

    .window-controls {
      display: flex;
      align-items: center;
    }

    .control-btn {
      background: transparent;
      border: none;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
      cursor: pointer;
      color: #475569;
    }
    
    .control-btn:hover {
        background-color: rgba(0,0,0,0.05);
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
      background: white;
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
  `]
})
export class WindowComponent {
  @Input({ required: true }) window!: WindowInstance;
  windowService = inject(WindowService);
  shakeState: 'idle' | 'shaking' = 'idle';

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
    // Ideally update position in service to persist via local storage if we wanted
    const element = event.source.getRootElement();
    const transform = element.style.transform;
    // Parsing transform is complex, for now we let CDK handle visual position 
    // but in a real app we'd want to sync this back to the service
  }
}
