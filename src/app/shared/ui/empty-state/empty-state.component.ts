import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Shared empty/zero-data state (Phase 4 shared/ui library).
 * Replaces ad-hoc "No records" rows and placeholder screens.
 */
@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="empty-state" role="status" [attr.aria-label]="title">
      <div class="empty-icon" aria-hidden="true">
        <i class="{{ icon }}"></i>
      </div>
      <h3 class="empty-title">{{ title }}</h3>
      @if (message) {
        <p class="empty-message">{{ message }}</p>
      }
      @if (actionLabel) {
        <button type="button" class="empty-action" (click)="action.emit()">
          <i class="ti-plus" aria-hidden="true"></i> {{ actionLabel }}
        </button>
      }
    </div>
  `,
  styleUrls: ['./empty-state.component.scss']
})
export class EmptyStateComponent {
  @Input() icon = 'ti-inbox';
  @Input() title = 'Nothing here yet';
  @Input() message = '';
  @Input() actionLabel = '';
  @Output() action = new EventEmitter<void>();
}
