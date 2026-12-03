import { Component, ElementRef, EventEmitter, HostListener, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ContextMenuItem {
  label: string;
  icon?: string;
  /** 'warn' | 'accent' | 'primary' | 'default' */
  color?: string;
  disabled?: boolean;
  separatorAfter?: boolean;
  function?: (row: any) => void;
}

/**
 * Windows 11 / Fluent right-click context menu.
 *
 * Reusable across grids, trees and any row-level surface:
 *
 *   @if (menu) {
 *     <app-context-menu [x]="menu.x" [y]="menu.y" [items]="menu.items"
 *       (itemClick)="onMenuItem($event)" (closed)="menu = null">
 *     </app-context-menu>
 *   }
 */
@Component({
  selector: 'app-context-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './context-menu.component.html',
  styleUrl: './context-menu.component.scss',
})
export class ContextMenuComponent {
  @Input() x = 0;
  @Input() y = 0;
  @Input() items: ContextMenuItem[] = [];
  @Input() title = 'Actions';
  /** Re-emitted with the clicked item; the consumer owns invoking item.function. */
  @Output() itemClick = new EventEmitter<ContextMenuItem>();
  @Output() closed = new EventEmitter<void>();

  /** Keyboard navigation index. */
  activeIndex = -1;

  private readonly elRef = inject(ElementRef<HTMLElement>);

  @HostListener('document:click')
  onDocClick(): void {
    this.closed.emit();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closed.emit();
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(): void {
    this.closed.emit();
  }

  select(item: ContextMenuItem): void {
    if (item.disabled) return;
    this.itemClick.emit(item);
    this.closed.emit();
  }

  /** Prevent the opening right-click from immediately closing us via document:click. */
  stop(event: Event): void {
    event.stopPropagation();
  }

  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    const enabled = this.items.map((it, i) => ({ it, i })).filter(x => !x.it.disabled);
    if (enabled.length === 0) return;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.activeIndex = enabled[(enabled.findIndex(x => x.i === this.activeIndex) + 1) % enabled.length].i;
        this.focusActive();
        break;
      case 'ArrowUp':
        event.preventDefault();
        {
          const idx = enabled.findIndex(x => x.i === this.activeIndex);
          const prev = (idx - 1 + enabled.length) % enabled.length;
          this.activeIndex = enabled[prev].i;
          this.focusActive();
        }
        break;
      case 'Enter':
        event.preventDefault();
        {
          const current = enabled.find(x => x.i === this.activeIndex);
          if (current) this.select(current.it);
        }
        break;
      case 'Escape':
        this.closed.emit();
        break;
    }
  }

  private focusActive(): void {
    const el = (this.elRef.nativeElement as HTMLElement).querySelector(`[data-menu-index="${this.activeIndex}"]`) as HTMLElement | null;
    el?.focus();
  }
}
