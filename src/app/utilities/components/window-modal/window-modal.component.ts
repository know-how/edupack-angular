import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-window-modal',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, DragDropModule],
  templateUrl: './window-modal.component.html',
  styleUrls: ['./window-modal.component.scss']
})
export class WindowModalComponent {
  @Input() title: string = 'Window';
  @Input() icon: string = 'ti-layout-grid2'; // Default icon
  /** Page/module context line beneath the title (toolbar breadcrumb parity). */
  @Input() subtitle: string = '';
  @Input() width: string = '600px'; // Slightly smaller default width
  @Input() height: string = 'auto'; // Default to flexible height
  @Output() closeEvent = new EventEmitter<void>();

  isMaximized = false;
  isMinimized = false;
  isClosing = false;

  close() {
    this.isClosing = true;
    setTimeout(() => {
      this.closeEvent.emit();
    }, 300); // Wait for animation
  }

  toggleMaximize() {
    this.isMaximized = !this.isMaximized;
    this.isMinimized = false; // Expanding restores if minimized
  }

  minimize() {
    this.isMinimized = !this.isMinimized;
    if (this.isMinimized) {
      this.isMaximized = false; // Reset max if minimizing
    }
  }
}
