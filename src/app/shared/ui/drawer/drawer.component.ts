import { Component, ContentChild, ElementRef, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Generic right-side slide-in drawer (details / history / workflow timeline).
 *
 *   <app-drawer [open]="drawerOpen" title="Campus details" icon="ti-building"
 *               (closed)="drawerOpen = false">
 *     <p>Detail content...</p>
 *   </app-drawer>
 */
@Component({
  selector: 'app-drawer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './drawer.component.html',
  styleUrl: './drawer.component.scss',
})
export class DrawerComponent {
  @Input() open = false;
  @Input() title = '';
  @Input() icon = '';
  @Input() subtitle = '';
  @Input() width = 420;
  /** Emitted when the user requests a close (backdrop / X / Escape). */
  @Output() closed = new EventEmitter<void>();

  @ContentChild('footer', { read: ElementRef }) footer?: ElementRef;

  close(): void {
    this.closed.emit();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) this.close();
  }
}
