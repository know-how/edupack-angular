import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { EntityPickerComponent } from '../../../shared/ui/entity-picker/entity-picker.component';
import { EntityLookupService } from '../../../core/services/entity-lookup.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { FeeItem, FeesManagementService } from '../services/fees-management.service';

@Component({
  selector: 'app-fee-items-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent, EntityPickerComponent],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb [title]="'Fee Items'" [breadcrumb]="['Fees Management', 'Fee Items']"></app-breadcrumb>
      <app-data-grid [data]="rows" [columnHeaders]="columns" [actions]="actions"
        [createButton]="createButton" (openCreateModal)="openCreate()"
        [loading]="loading" [totalElements]="rows.length">
      </app-data-grid>
    </main>

    <app-window-modal *ngIf="isModalOpen" (closeEvent)="closeModal()" [title]="isEditing ? 'Edit Fee Item' : 'Add Fee Item'"
      subtitle="Fees Management > Fee Items" width="620px">
      <form id="feeItemForm" [formGroup]="form" (ngSubmit)="save()" class="nm-form fee-modal-form">
        <div class="nm-grid nm-grid-2">
          <div class="nm-field">
            <label class="nm-label" for="fi-code">Fee Code<span class="nm-required">*</span></label>
            <input id="fi-code" class="nm-input" formControlName="feeCode" placeholder="e.g. TUITION" style="text-transform:uppercase" />
            @if (error) { <small class="nm-error">{{ error }}</small> }
          </div>
          <div class="nm-field">
            <label class="nm-label" for="fi-name">Name<span class="nm-required">*</span></label>
            <input id="fi-name" class="nm-input" formControlName="name" placeholder="e.g. Tuition Fee" />
          </div>
          <div class="nm-field">
            <label class="nm-label" for="fi-cat">Category<span class="nm-required">*</span></label>
            <select id="fi-cat" class="nm-select" formControlName="category">
              @for (c of categories; track c.value) { <option [value]="c.value">{{ c.label }}</option> }
            </select>
          </div>
          <div class="nm-field">
            <label class="nm-label">GL Account<span class="nm-required">*</span></label>
            <ep-entity-picker label="GL Account" lookupUrl="/v1/finance/lookup/chart-of-accounts"
              placeholder="Search chart of accounts..." formControlName="glAccountId"></ep-entity-picker>
          </div>
          <div class="nm-field nm-span-2">
            <label class="nm-label" for="fi-desc">Description</label>
            <textarea id="fi-desc" class="nm-textarea" rows="2" formControlName="description"></textarea>
          </div>
          <div class="nm-field nm-span-2 toggle-row">
            <label class="nm-check"><input type="checkbox" formControlName="refundable" /> Refundable</label>
            <label class="nm-check"><input type="checkbox" formControlName="active" /> Active</label>
          </div>
        </div>
      </form>
      <div footer>
        <button type="button" class="btn-ghost" (click)="closeModal()">Cancel</button>
        <button type="submit" form="feeItemForm" class="btn-primary" [disabled]="form.invalid || saving">
          {{ saving ? 'Saving...' : 'Save' }}
        </button>
      </div>
    </app-window-modal>
  `,
  styles: [`
    .fee-modal-form { padding: 18px 20px; }
    .toggle-row { display: flex; gap: 18px; align-items: center; padding: 4px 0; }
    .nm-check { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-primary); }
    .btn-ghost { height: 34px; padding: 0 13px; border-radius: 8px; border: 1px solid var(--border-glass); background: transparent; color: var(--text-primary); cursor: pointer; }
    .btn-primary { height: 34px; padding: 0 15px; border-radius: 8px; border: none; background: var(--grad-primary); color: #fff; font-weight: 650; cursor: pointer; }
    .btn-primary:disabled { opacity: .55; cursor: default; }
  `]
})
export class FeeItemsPageComponent implements OnInit {
  private readonly service = inject(FeesManagementService);
  private readonly lookup = inject(EntityLookupService);
  private readonly fb = inject(FormBuilder);
  private readonly toastr = inject(ToastrService);

  rows: any[] = [];
  loading = false;
  isModalOpen = false;
  isEditing = false;
  saving = false;
  editingId: number | null = null;
  error = '';
  categories = [
    { value: 'TUITION', label: 'Tuition' },
    { value: 'ACCOMMODATION', label: 'Accommodation' },
    { value: 'EXAMINATION', label: 'Examination' },
    { value: 'LEVY', label: 'Levy' },
    { value: 'OTHER', label: 'Other' }
  ];
  columns: TableColumnHeader[] = [
    { value: 'feeCode', header: 'Fee Code' },
    { value: 'name', header: 'Name' },
    { value: 'category', header: 'Category' },
    { value: 'glAccountLabel', header: 'GL Account' },
    { value: 'refundableLabel', header: 'Refundable' },
    { value: 'activeLabel', header: 'Active' }
  ];
  actions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEdit(row) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.remove(row) }
  ];
  createButton: CreateButtonInterface[] = [
    { label: 'Add Fee Item', icon: 'add', modalId: 'create', function: () => {} }
  ];
  form: FormGroup;

  constructor() {
    this.form = this.fb.group({
      feeCode: ['', Validators.required],
      name: ['', Validators.required],
      category: ['TUITION', Validators.required],
      glAccountId: [null, Validators.required],
      description: [''],
      refundable: [false],
      active: [true]
    });
  }

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.service.listFeeItems().subscribe({
      next: items => {
        this.rows = items.map(i => ({
          ...i,
          glAccountLabel: i.glAccount?.label || '—',
          refundableLabel: i.refundable ? 'Yes' : 'No',
          activeLabel: i.active === false ? 'No' : 'Yes'
        }));
        this.loading = false;
      },
      error: err => { this.loading = false; this.toastr.error(err?.error?.message || 'Could not load fee items'); }
    });
  }

  openCreate(): void {
    this.isEditing = false;
    this.editingId = null;
    this.error = '';
    this.form.reset({ feeCode: '', name: '', category: 'TUITION', glAccountId: null, description: '', refundable: false, active: true });
    this.isModalOpen = true;
  }

  openEdit(row: FeeItem): void {
    this.isEditing = true;
    this.editingId = row.id || null;
    this.error = '';
    this.form.reset({
      feeCode: row.feeCode || '',
      name: row.name || '',
      category: row.category || 'OTHER',
      glAccountId: row.glAccount?.id ?? null,
      description: row.description || '',
      refundable: !!row.refundable,
      active: row.active !== false
    });
    this.isModalOpen = true;
  }

  closeModal(): void { this.isModalOpen = false; }

  save(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const value = this.form.getRawValue();
    const payload: FeeItem = {
      feeCode: String(value.feeCode || '').trim().toUpperCase(),
      name: String(value.name || '').trim(),
      category: value.category,
      glAccountId: value.glAccountId,
      description: value.description || '',
      refundable: !!value.refundable,
      active: value.active !== false
    };
    this.saving = true;
    this.error = '';
    const request = this.isEditing && this.editingId
      ? this.service.updateFeeItem(this.editingId, payload)
      : this.service.createFeeItem(payload);
    request.subscribe({
      next: () => {
        this.saving = false;
        this.lookup.invalidate('/v1/fees-management/fee-items/lookup');
        this.toastr.success('Fee item saved');
        this.closeModal();
        this.load();
      },
      error: err => {
        this.saving = false;
        this.error = err?.error?.message || 'Could not save fee item';
        this.toastr.error(this.error);
      }
    });
  }

  remove(row: FeeItem): void {
    if (!row.id || !confirm(`Delete fee item "${row.name}"?`)) return;
    this.service.deleteFeeItem(row.id).subscribe({
      next: () => {
        this.lookup.invalidate('/v1/fees-management/fee-items/lookup');
        this.toastr.success('Fee item deleted');
        this.load();
      },
      error: err => this.toastr.error(err?.error?.message || 'Could not delete fee item')
    });
  }
}
