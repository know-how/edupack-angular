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

  @ContentChild(FormGroupDirective) formDirective?: FormGroupDirective;
  @ContentChild('[footer]') footerContent?: unknown;
  @ViewChild('backdrop') backdropRef?: ElementRef<HTMLElement>;

  private readonly drafts = new FormDraftService();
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

  ngAfterContentInit(): void {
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
    if (this.formDirective) {
      this.drafts.save(this.effectiveDraftKey, this.formDirective.form.getRawValue());
      this.notifications.showSuccess('Draft saved');
      return;
    }
    const fields = this.snapshotDomFields();
    if (!fields) {
      this.notifications.showWarning('There is nothing to save as a draft yet');
      return;
    }
    this.drafts.save(this.effectiveDraftKey, fields);
    this.notifications.showSuccess('Draft saved');
  }

  submitForm(): void {
    this.formDirective?.onSubmit(new Event('submit', { bubbles: true, cancelable: true }));
  }

  get effectiveDraftKey(): string {
    return this.draftKey || `window-modal:${(this.title || 'untitled').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  }

  private detectFormFields(): void {
    setTimeout(() => {
      this.hasFormFields = this.formFields().length > 0;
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
