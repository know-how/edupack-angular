import { AfterContentInit, Component, ContentChild, ElementRef, HostListener, Input, inject } from '@angular/core';
import { FormGroupDirective } from '@angular/forms';
import { Router } from '@angular/router';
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

  private readonly drafts = inject(FormDraftService);
  private readonly router = inject(Router);
  private readonly notifications = new NotificationService();
  hasSavedDraft = false;
  showDraftPreview = false;
  draftPreview: Array<{ key: string; value: unknown }> = [];

  ngAfterContentInit(): void {
    this.hasSavedDraft = this.drafts.exists(this.effectiveDraftKey);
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
    this.drafts.save(this.effectiveDraftKey, this.formDirective.form.getRawValue(), {
      title: this.title, route: this.router.url
    });
    this.hasSavedDraft = true;
    this.notifications.showSuccess('Draft saved. Use View Draft to review or commit it.');
  }

  viewDraft(): void {
    const saved = this.drafts.load<any>(this.effectiveDraftKey);
    if (!saved) {
      this.hasSavedDraft = false;
      this.notifications.showWarning('No saved draft found');
      return;
    }
    if (Array.isArray(saved)) {
      this.draftPreview = saved.map((item, index) => ({
        key: item?.key ?? `Field ${index + 1}`,
        value: item && typeof item === 'object' && 'value' in item ? item.value : item
      }));
    } else if (saved && typeof saved === 'object') {
      this.draftPreview = Object.entries(saved).map(([key, value]) => ({ key, value }));
    } else {
      this.draftPreview = [{ key: 'Value', value: saved }];
    }
    this.showDraftPreview = true;
  }

  closeDraftPreview(): void {
    this.showDraftPreview = false;
  }

  discardDraft(): void {
    this.drafts.clear(this.effectiveDraftKey);
    this.hasSavedDraft = false;
    this.showDraftPreview = false;
    this.draftPreview = [];
    this.notifications.showSuccess('Draft discarded');
  }

  commitDraft(): void {
    this.showDraftPreview = false;
    this.drafts.clear(this.effectiveDraftKey);
    this.hasSavedDraft = false;
    this.formDirective?.onSubmit(new Event('submit', { bubbles: true, cancelable: true }));
  }

  formatDraftValue(value: unknown): string {
    if (value === null || value === undefined || value === '') return '—';
    if (typeof value === 'object') {
      try { return JSON.stringify(value); } catch { return String(value); }
    }
    return String(value);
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
