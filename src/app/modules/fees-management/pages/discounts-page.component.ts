import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { EntityPickerComponent } from '../../../shared/ui/entity-picker/entity-picker.component';
import { EntityLookupService, LookupItem } from '../../../core/services/entity-lookup.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { Discount, FeesManagementService } from '../services/fees-management.service';

@Component({
  selector: 'app-discounts-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent, EntityPickerComponent],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb [title]="'Discounts'" [breadcrumb]="['Fees Management', 'Discounts']"></app-breadcrumb>
      <app-data-grid [data]="rows" [columnHeaders]="columns" [actions]="actions"
        [createButton]="createButton" (openCreateModal)="openCreate()"
        [loading]="loading" [totalElements]="rows.length">
      </app-data-grid>
    </main>

    <app-window-modal *ngIf="isModalOpen" (closeEvent)="closeModal()" [title]="isEditing ? 'Edit Discount' : 'Add Discount'"
      subtitle="Fees Management > Discounts" width="680px">
      <form id="discountForm" [formGroup]="form" (ngSubmit)="save()" class="nm-form discount-modal-form">
        <div class="nm-grid nm-grid-2">
          <div class="nm-field">
            <label class="nm-label">Code *</label>
            <input class="nm-input" formControlName="code" placeholder="e.g. EARLY10" style="text-transform:uppercase" />
          </div>
          <div class="nm-field">
            <label class="nm-label">Name *</label>
            <input class="nm-input" formControlName="name" placeholder="e.g. Early Payment Discount" />
          </div>
          <div class="nm-field">
            <label class="nm-label">Type *</label>
            <select class="nm-select" formControlName="discountType">
              <option value="PERCENTAGE">Percentage (%)</option>
              <option value="FIXED">Fixed amount</option>
            </select>
          </div>
          <div class="nm-field">
            <label class="nm-label">Value *</label>
            <input class="nm-input" type="number" min="0.01" step="0.01" formControlName="value" />
          </div>
          <div class="nm-field">
            <label class="nm-label">Valid From</label>
            <input class="nm-input" type="date" formControlName="validFrom" />
          </div>
          <div class="nm-field">
            <label class="nm-label">Valid To</label>
            <input class="nm-input" type="date" formControlName="validTo" />
          </div>
          <div class="nm-field nm-span-2">
            <label class="nm-label">Applicable Fee Items</label>
            <ep-entity-picker label="Applicable Fee Items" lookupUrl="/v1/fees-management/fee-items/lookup"
              [multiple]="true" placeholder="Search fee items..." formControlName="feeItemIds"
              [initialItems]="feeItemInitial"></ep-entity-picker>
          </div>
          <div class="nm-field nm-span-2">
            <label class="nm-label">Description</label>
            <textarea class="nm-textarea" rows="2" formControlName="description"></textarea>
          </div>
          <div class="nm-field nm-span-2 toggle-row">
            <label class="nm-check"><input type="checkbox" formControlName="requiresApproval" /> Requires approval</label>
            <label class="nm-check"><input type="checkbox" formControlName="active" /> Active</label>
          </div>
        </div>
      </form>
      <div footer>
        <button type="button" class="btn-ghost" (click)="closeModal()">Cancel</button>
        <button type="submit" form="discountForm" class="btn-primary" [disabled]="form.invalid || saving">{{ saving ? 'Saving...' : 'Save' }}</button>
      </div>
    </app-window-modal>
  `,
  styles: [`
    .discount-modal-form { padding: 18px 20px; }
    .nm-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .nm-grid { display: grid; gap: 10px 14px; }
    .nm-grid-2 { grid-template-columns: repeat(2, minmax(0,1fr)); }
    .nm-span-2 { grid-column: span 2; }
    .nm-label { font-size: 10.5px; font-weight: 650; color: var(--text-secondary); }
    .nm-input, .nm-select, .nm-textarea { padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); color: var(--text-primary); font-size: 11.5px; box-sizing: border-box; width: 100%; }
    .nm-input, .nm-select { height: 34px; }
    .toggle-row { display: flex; gap: 18px; align-items: center; }
    .nm-check { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-primary); }
    .btn-ghost { height: 34px; padding: 0 13px; border-radius: 8px; border: 1px solid var(--border-glass); background: transparent; color: var(--text-primary); cursor: pointer; }
    .btn-primary { height: 34px; padding: 0 15px; border-radius: 8px; border: none; background: var(--grad-primary); color: #fff; font-weight: 650; cursor: pointer; }
  `]
})
export class DiscountsPageComponent implements OnInit {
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
  feeItemInitial: LookupItem[] = [];
  columns: TableColumnHeader[] = [
    { value: 'code', header: 'Code' },
    { value: 'name', header: 'Name' },
    { value: 'discountTypeLabel', header: 'Type' },
    { value: 'valueLabel', header: 'Value' },
    { value: 'validRange', header: 'Validity' },
    { value: 'feeItemsLabel', header: 'Fee Items' },
    { value: 'activeLabel', header: 'Active' }
  ];
  actions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEdit(row) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.remove(row) }
  ];
  createButton: CreateButtonInterface[] = [
    { label: 'Add Discount', icon: 'add', modalId: 'create', function: () => {} }
  ];
  form: FormGroup;

  constructor() {
    this.form = this.fb.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      description: [''],
      discountType: ['PERCENTAGE', Validators.required],
      value: [null, [Validators.required, Validators.min(0.01)]],
      validFrom: [''],
      validTo: [''],
      feeItemIds: [[]],
      requiresApproval: [false],
      active: [true]
    });
  }

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.service.listDiscounts().subscribe({
      next: items => {
        this.rows = (items || []).map(d => ({
          ...d,
          discountTypeLabel: d.discountType === 'FIXED' ? 'Fixed' : 'Percentage',
          valueLabel: d.discountType === 'FIXED' ? String(d.value) : `${d.value}%`,
          validRange: `${d.validFrom || '—'} → ${d.validTo || '—'}`,
          feeItemsLabel: (d.feeItems || []).map((i: any) => i.name || i.label).join(', ') || 'All',
          activeLabel: d.active === false ? 'No' : 'Yes'
        }));
        this.loading = false;
      },
      error: err => { this.loading = false; this.toastr.error(err?.error?.message || 'Could not load discounts'); }
    });
  }

  openCreate(): void {
    this.isEditing = false;
    this.editingId = null;
    this.feeItemInitial = [];
    this.form.reset({
      code: '', name: '', description: '', discountType: 'PERCENTAGE', value: null,
      validFrom: '', validTo: '', feeItemIds: [], requiresApproval: false, active: true
    });
    this.isModalOpen = true;
  }

  openEdit(row: Discount): void {
    this.isEditing = true;
    this.editingId = row.id || null;
    this.feeItemInitial = (row.feeItems || []).map((i: any) => ({ id: i.id, label: i.label || i.name, code: i.code }));
    this.form.reset({
      code: row.code || '',
      name: row.name || '',
      description: row.description || '',
      discountType: row.discountType || 'PERCENTAGE',
      value: row.value,
      validFrom: row.validFrom || '',
      validTo: row.validTo || '',
      feeItemIds: (row.feeItems || []).map((i: any) => i.id),
      requiresApproval: !!row.requiresApproval,
      active: row.active !== false
    });
    this.isModalOpen = true;
  }

  closeModal(): void { this.isModalOpen = false; }

  save(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    const payload: Discount = {
      code: String(v.code || '').trim().toUpperCase(),
      name: String(v.name || '').trim(),
      description: v.description || '',
      discountType: v.discountType,
      value: Number(v.value),
      validFrom: v.validFrom || null,
      validTo: v.validTo || null,
      requiresApproval: !!v.requiresApproval,
      active: v.active !== false,
      feeItemIds: (v.feeItemIds || []).map(Number)
    };
    this.saving = true;
    const req = this.isEditing && this.editingId
      ? this.service.updateDiscount(this.editingId, payload)
      : this.service.createDiscount(payload);
    req.subscribe({
      next: () => {
        this.saving = false;
        this.lookup.invalidate('/v1/fees-management/discounts/lookup');
        this.toastr.success('Discount saved');
        this.closeModal();
        this.load();
      },
      error: err => { this.saving = false; this.toastr.error(err?.error?.message || 'Could not save discount'); }
    });
  }

  remove(row: Discount): void {
    if (!row.id || !confirm(`Delete discount "${row.name}"?`)) return;
    this.service.deleteDiscount(row.id).subscribe({
      next: () => { this.lookup.invalidate('/v1/fees-management/discounts/lookup'); this.toastr.success('Discount deleted'); this.load(); },
      error: err => this.toastr.error(err?.error?.message || 'Could not delete discount')
    });
  }
}
