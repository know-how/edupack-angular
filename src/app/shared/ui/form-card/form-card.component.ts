import { Component, ContentChild, ElementRef, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Shared glass form panel (Fluent/Windows 11 style).
 *
 * Wraps a form's title/icon header and body in one consistent panel so every
 * module's create/edit modal or page shares the same chrome:
 *
 *   <app-form-card title="Create Department" icon="ti-plus" accent="blue">
 *     <form>...</form>
 *     <ng-container actions>
 *       <button mat-flat-button>Save</button>
 *     </ng-container>
 *   </app-form-card>
 *
 * Optional projected slots: `[headerActions]` and `[actions]`.
 */
@Component({
  selector: 'app-form-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './form-card.component.html',
  styleUrl: './form-card.component.scss',
})
export class FormCardComponent {
  @Input() title = '';
  @Input() icon = '';
  @Input() description = '';
  /** Subtle accent color: 'blue' | 'gold' | 'green' | 'purple' | 'orange' | 'navy'. */
  @Input() accent: 'blue' | 'gold' | 'green' | 'purple' | 'orange' | 'navy' = 'blue';
  @Input() padding: 'none' | 'sm' | 'md' | 'lg' = 'md';

  // Consumers project the footer via `<div actions>` (attribute selector), so
  // query the attribute — a template-ref query ('actions') would never match.
  @ContentChild('[headerActions]', { read: ElementRef }) headerActions?: ElementRef;
  @ContentChild('[actions]', { read: ElementRef }) actions?: ElementRef;

  get accentClass(): string {
    return `fc-accent-${this.accent}`;
  }

  get paddingClass(): string {
    return `fc-pad-${this.padding}`;
  }
}
