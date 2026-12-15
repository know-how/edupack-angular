import { AfterContentInit, Component, ContentChild, ElementRef, HostListener, Input } from '@angular/core';
import { FormGroupDirective } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormDraftService } from '../../../utilities/services/form-draft.service';
import { NotificationService } from '../../../core/services/notification.service';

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
export class FormCardComponent implements AfterContentInit {
  @Input() title = '';
  @Input() icon = '';
  @Input() description = '';
  /** Subtle accent color: 'blue' | 'gold' | 'green' | 'purple' | 'orange' | 'navy'. */
  @Input() accent: 'blue' | 'gold' | 'green' | 'purple' | 'orange' | 'navy' = 'blue';
  @Input() padding: 'none' | 'sm' | 'md' | 'lg' = 'md';
  @Input() draftKey = '';

  // Consumers project the footer via `<div actions>` (attribute selector), so
  // query the attribute â€” a template-ref query ('actions') would never match.
  @ContentChild('[headerActions]', { read: ElementRef }) headerActions?: ElementRef;
  @ContentChild('[actions]', { read: ElementRef }) actions?: ElementRef;
  @ContentChild(FormGroupDirective) formDirective?: FormGroupDirective;

  private readonly drafts = new FormDraftService();
  private readonly notifications = new NotificationService();

  ngAfterContentInit(): void {
    if (!this.formDirective) return;
    const draft = this.drafts.load<Record<string, unknown>>(this.effectiveDraftKey);
    if (draft) {
      this.formDirective.form.patchValue(draft);
    }
  }

  @HostListener('submit')
  onSubmit(): void {
    Promise.resolve().then(() => {
      if (this.formDirective?.form.valid) {
        this.drafts.clear(this.effectiveDraftKey);
      }
    });
  }

  saveDraft(): void {
    if (!this.formDirective) return;
    this.drafts.save(this.effectiveDraftKey, this.formDirective.form.getRawValue());
    this.notifications.showSuccess('Draft saved');
  }

  get effectiveDraftKey(): string {
    return this.draftKey || `form-card:${(this.title || 'untitled').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  }

  get accentClass(): string {
    return `fc-accent-${this.accent}`;
  }

  get paddingClass(): string {
    return `fc-pad-${this.padding}`;
  }
}
