import {
  AfterContentInit,
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  ViewChild,
  inject
} from '@angular/core';
import { FormGroupDirective } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { FormDraftService } from '../../services/form-draft.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-window-modal',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, DragDropModule],
  templateUrl: './window-modal.component.html',
  styleUrls: ['./window-modal.component.scss']
})
export class WindowModalComponent implements AfterContentInit, AfterViewInit, OnDestroy {
  @Input() title: string = 'Window';
  @Input() icon: string = 'ti-layout-grid2'; // Default icon
  /** Page/module context line beneath the title (toolbar breadcrumb parity). */
  @Input() subtitle: string = '';
  @Input() width: string = '600px'; // Slightly smaller default width
  @Input() height: string = 'auto'; // Default to flexible height
  @Input() draftKey = '';
  /** Show the standard "Save as Draft" action. Read-only modals can opt out. */
  @Input() showDraft = true;
  @Output() closeEvent = new EventEmitter<void>();
  /** Fired by the standard Save button when the modal has no angular form controller. */
  @Output() saveEvent = new EventEmitter<void>();

  @ContentChild(FormGroupDirective) formDirective?: FormGroupDirective;
  @ContentChild('[footer]') footerContent?: unknown;
  @ViewChild('backdrop') backdropRef?: ElementRef<HTMLElement>;

  private readonly drafts = inject(FormDraftService);
  private readonly router = inject(Router);
  private readonly notifications = new NotificationService();
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly cdr = inject(ChangeDetectorRef);
  private resizeObserver?: ResizeObserver;
  private observedParent?: HTMLElement;
  private movedBackdrop?: HTMLElement;

  computedWidth = this.width;
  isMaximized = false;
  isMinimized = false;
  isClosing = false;
  hasFormFields = false;
  hasCustomFooter = false;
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

  ngAfterViewInit(): void {
    const hostElement = this.host.nativeElement as HTMLElement;
    this.observedParent = (hostElement.closest('.window-frame')
      ?? hostElement.closest('.window-content')
      ?? hostElement.parentElement) as HTMLElement | undefined;

    // MDI window frames use backdrop-filter/transform, which makes them the
    // containing block for position: fixed. Reparenting the overlay to <body>
    // keeps modals centered in the viewport and prevents footers being clipped.
    const backdrop = this.backdropRef?.nativeElement;
    if (backdrop && backdrop.parentElement !== document.body) {
      document.body.appendChild(backdrop);
      this.movedBackdrop = backdrop;
    }

    this.syncWidth();
    this.detectFormFields();
    if (!this.formDirective) {
      this.restoreDomDraft();
    }
    if (typeof ResizeObserver !== 'undefined' && this.observedParent) {
      this.resizeObserver = new ResizeObserver(() => this.syncWidth());
      this.resizeObserver.observe(this.observedParent);
    }
    window.addEventListener('resize', this.syncWidth);
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    window.removeEventListener('resize', this.syncWidth);
    if (this.movedBackdrop) {
      this.host.nativeElement.appendChild(this.movedBackdrop);
      this.movedBackdrop = undefined;
    }
  }

  private syncWidth = (): void => {
    const parentWidth = this.observedParent?.getBoundingClientRect().width
      || window.innerWidth;
    const available = Math.max(320, parentWidth - 24);
    const requested = this.parseWidth(this.width);
    const desired = Math.max(requested, parentWidth * 0.75);
    this.computedWidth = `${Math.round(Math.min(available, desired))}px`;
    this.cdr.detectChanges();
  };

  private parseWidth(value: string): number {
    const parsed = Number.parseFloat((value || '').replace('px', ''));
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 600;
  }

  onSubmit(): void {
    Promise.resolve().then(() => {
      if (this.formDirective?.form.valid) {
        this.drafts.clear(this.effectiveDraftKey);
      }
    });
  }

  saveDraft(): void {
    const meta = { title: this.title, subtitle: this.subtitle, route: this.router.url };
    if (this.formDirective) {
      this.drafts.save(this.effectiveDraftKey, this.formDirective.form.getRawValue(), meta);
      this.hasSavedDraft = true;
      this.notifications.showSuccess('Draft saved. Use View Draft to review or commit it.');
      this.cdr.markForCheck();
      return;
    }
    const fields = this.snapshotDomFields();
    if (!fields) {
      this.notifications.showWarning('There is nothing to save as a draft yet');
      return;
    }
    this.drafts.save(this.effectiveDraftKey, fields, meta);
    this.hasSavedDraft = true;
    this.notifications.showSuccess('Draft saved. Use View Draft to review or commit it.');
    this.cdr.markForCheck();
  }

  viewDraft(): void {
    const saved = this.drafts.load<any>(this.effectiveDraftKey);
    if (!saved) {
      this.hasSavedDraft = false;
      this.notifications.showWarning('No saved draft found');
      return;
    }
    this.draftPreview = this.toPreviewEntries(saved);
    this.showDraftPreview = true;
    this.cdr.markForCheck();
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
    this.cdr.markForCheck();
  }

  commitDraft(): void {
    this.showDraftPreview = false;
    this.drafts.clear(this.effectiveDraftKey);
    this.hasSavedDraft = false;
    this.submitForm();
  }

  private toPreviewEntries(value: any): Array<{ key: string; value: unknown }> {
    if (Array.isArray(value)) {
      return value.map((item, index) => ({
        key: item?.key ?? `Field ${index + 1}`,
        value: item && typeof item === 'object' && 'value' in item ? item.value : item
      }));
    }
    if (value && typeof value === 'object') {
      return Object.entries(value).map(([key, val]) => ({ key, value: val }));
    }
    return [{ key: 'Value', value }];
  }

  formatDraftValue(value: unknown): string {
    if (value === null || value === undefined || value === '') return '—';
    if (typeof value === 'object') {
      try { return JSON.stringify(value); } catch { return String(value); }
    }
    return String(value);
  }


  submitForm(): void {
    if (this.formDirective) {
      this.formDirective.onSubmit(new Event('submit', { bubbles: true, cancelable: true }));
      return;
    }
    this.saveEvent.emit();
  }

  get effectiveDraftKey(): string {
    return this.draftKey || `window-modal:${(this.title || 'untitled').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  }

  private detectFormFields(): void {
    setTimeout(() => {
      this.hasFormFields = this.formFields().length > 0;
      this.hasCustomFooter = !!this.backdropRef?.nativeElement.querySelector('.window-footer [footer]');
      this.cdr.markForCheck();
    }, 0);
  }

  private formFields(): Array<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement> {
    const root = this.backdropRef?.nativeElement;
    if (!root) return [];
    return Array.from(root.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      '.window-content input, .window-content select, .window-content textarea'
    )).filter(field => {
      if (field instanceof HTMLInputElement) {
        return !['file', 'password', 'button', 'submit', 'reset', 'hidden'].includes(field.type);
      }
      return true;
    });
  }

  private snapshotDomFields(): Array<{ key: string; value: string; checked?: boolean }> | null {
    const fields = this.formFields();
    if (fields.length === 0) return null;
    return fields.map((field, index) => ({
      key: this.fieldKey(field, index),
      value: field.value ?? '',
      checked: field instanceof HTMLInputElement && (field.type === 'checkbox' || field.type === 'radio')
        ? field.checked
        : undefined,
    }));
  }

  private restoreDomDraft(): void {
    const draft = this.drafts.load<Array<{ key: string; value: string; checked?: boolean }>>(this.effectiveDraftKey);
    if (!Array.isArray(draft) || draft.length === 0) return;
    setTimeout(() => {
      const fields = this.formFields();
      fields.forEach((field, index) => {
        const key = this.fieldKey(field, index);
        const saved = draft.find(item => item.key === key) ?? draft[index];
        if (!saved) return;
        if (field instanceof HTMLInputElement && (field.type === 'checkbox' || field.type === 'radio')) {
          field.checked = !!saved.checked;
        } else {
          field.value = saved.value ?? '';
        }
        field.dispatchEvent(new Event('input', { bubbles: true }));
        field.dispatchEvent(new Event('change', { bubbles: true }));
      });
    }, 0);
  }

  private fieldKey(field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, index: number): string {
    return field.id
      || field.getAttribute('name')
      || field.getAttribute('formcontrolname')
      || field.getAttribute('aria-label')
      || `field-${index}`;
  }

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
