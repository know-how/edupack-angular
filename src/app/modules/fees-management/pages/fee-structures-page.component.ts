import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { EntityPickerComponent } from '../../../shared/ui/entity-picker/entity-picker.component';
import { EntityLookupService, LookupItem } from '../../../core/services/entity-lookup.service';
import { FeeStructure, FeeStructureDetail, FeeStructureItem, FeesManagementService } from '../services/fees-management.service';

@Component({
  selector: 'app-fee-structures-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, BreadcrumbComponent, EntityPickerComponent],
  template: `
    <main class="pageWrapper fee-page">
      <app-breadcrumb [title]="'Fee Structures'" [breadcrumb]="['Fees Management', 'Fee Structures']"></app-breadcrumb>

      @if (!editing) {
        <section class="panel">
          <header class="panel-head">
            <div><h2>Fee Structures</h2><p>Programme and academic-year fee structures, versions and lifecycles.</p></div>
            <button type="button" class="btn primary" (click)="startCreate()"><span class="material-icons">add</span> New Fee Structure</button>
          </header>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Programme</th><th>Academic Year</th><th>Year</th><th>Currency</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                @for (row of structures; track row.id) {
                  <tr>
                    <td><strong>{{ row.name }}</strong><small>v{{ row.structureVersion || 1 }}</small></td>
                    <td>{{ row.program?.name || '—' }}</td>
                    <td>{{ row.admissionAcademicYear?.name || '—' }}</td>
                    <td>Year {{ row.yearOfStudy }}</td>
                    <td>{{ row.currency?.code || '—' }}</td>
                    <td>{{ row.totalAmount || 0 | currency }}</td>
                    <td><span class="status" [ngClass]="(row.status || 'DRAFT').toLowerCase()">{{ row.status }}</span></td>
                    <td class="row-actions">
                      <button type="button" class="btn tiny ghost" (click)="openEdit(row)">Open</button>
                      @if (row.status === 'DRAFT') {
                        <button type="button" class="btn tiny primary" (click)="publishRow(row)">Publish</button>
                        <button type="button" class="btn tiny danger" (click)="deleteRow(row)">Delete</button>
                      }
                      @if (row.status === 'ACTIVE') {
                        <button type="button" class="btn tiny" (click)="newVersionRow(row)">New Version</button>
                        <button type="button" class="btn tiny ghost" (click)="archiveRow(row)">Archive</button>
                      }
                    </td>
                  </tr>
                } @empty {
                  <tr><td colspan="8" class="empty">No fee structures found. Create one to attach fee items and publish it.</td></tr>
                }
              </tbody>
            </table>
          </div>
        </section>
      } @else {
        <section class="panel editor">
          <header class="panel-head">
            <div>
              <button type="button" class="btn tiny ghost" (click)="backToList()"><span class="material-icons">arrow_back</span> Back</button>
              <h2>{{ editingId ? 'Edit Fee Structure' : 'New Fee Structure' }}</h2>
              <p>{{ headerForm.get('name')?.value || 'Set programme, year of study, currency and effective dates.' }}</p>
            </div>
            <div class="editor-actions">
              @if (currentStatus === 'DRAFT') {
                <button type="button" class="btn" (click)="saveDraft()" [disabled]="saving">Save Draft</button>
                <button type="button" class="btn primary" (click)="publishCurrent()" [disabled]="saving">Publish</button>
              }
              @if (editingId && currentStatus === 'ACTIVE') {
                <button type="button" class="btn primary" (click)="newVersionCurrent()">Create New Version</button>
                <button type="button" class="btn ghost" (click)="archiveCurrent()">Archive</button>
                <button type="button" class="btn" (click)="duplicateMode = !duplicateMode"><span class="material-icons">content_copy</span> Duplicate</button>
              }
              @if (editingId && currentStatus === 'DRAFT') {
                <button type="button" class="btn danger" (click)="deleteCurrent()">Delete Draft</button>
              }
            </div>
          </header>

          <form [formGroup]="headerForm" class="header-grid">
            <div class="nm-field span-2">
              <label class="nm-label">Structure name</label>
              <input class="nm-input" formControlName="name" placeholder="Auto-generated from programme, year of study and academic year" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Programme *</label>
              <ep-entity-picker label="Programme" lookupUrl="/api/v1/curriculum/programs/lookup"
                placeholder="Search programmes..." formControlName="program"
                [initialItems]="programInitial" (selectedItemChange)="onProgramPicked($event)"></ep-entity-picker>
            </div>
            <div class="nm-field">
              <label class="nm-label">Academic Year *</label>
              <ep-entity-picker label="Academic Year" lookupUrl="/api/v1/admissions/setup/academic-years/lookup"
                placeholder="Search academic years..." formControlName="admissionAcademicYear"
                [initialItems]="yearInitial"></ep-entity-picker>
            </div>
            <div class="nm-field">
              <label class="nm-label">Year of Study *</label>
              <select class="nm-select" formControlName="yearOfStudy">
                @for (y of yearOptions; track y) { <option [ngValue]="y">Year {{ y }}</option> }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Student Category</label>
              <select class="nm-select" formControlName="studentCategory">
                <option value="LOCAL">Local</option>
                <option value="REGIONAL">Regional</option>
                <option value="INTERNATIONAL">International</option>
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Currency *</label>
              <ep-entity-picker label="Currency" lookupUrl="/v1/settings/lookup/currencies"
                placeholder="Search currencies..." formControlName="currency"
                [initialItems]="currencyInitial"></ep-entity-picker>
            </div>
            <div class="nm-field">
              <label class="nm-label">Effective From</label>
              <input class="nm-input" type="date" formControlName="effectiveFrom" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Effective To</label>
              <input class="nm-input" type="date" formControlName="effectiveTo" />
            </div>
          </form>

          @if (duplicateMode) {
            <div class="duplicate-bar">
              <strong>Duplicate to another academic year</strong>
              <ep-entity-picker label="Target Academic Year" lookupUrl="/api/v1/admissions/setup/academic-years/lookup"
                placeholder="Search academic year..." [ngModel]="duplicateYearId" (ngModelChange)="duplicateYearId = $event"
                [ngModelOptions]="{ standalone: true }"></ep-entity-picker>
              <button type="button" class="btn primary" [disabled]="!duplicateYearId || saving" (click)="duplicateCurrent()">Create Draft Copy</button>
            </div>
          }

          @if (editingId) {
            <div class="items-section">
              <header class="items-head">
                <div><h3>Fee Items</h3><p>Attach fee items with amount, mandatory flag, frequency and due offset.</p></div>
                <div class="total-box">Total <strong>{{ total | currency }}</strong> · {{ detail?.items?.length || 0 }} item(s)</div>
              </header>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Fee Item</th><th>Amount</th><th>Mandatory</th><th>Frequency</th><th>Due Offset (days)</th><th>Sort</th><th></th></tr></thead>
                  <tbody>
                    @for (item of detail?.items || []; track item.id) {
                      <tr>
                        <td><strong>{{ item.feeItem?.name }}</strong><small>{{ item.feeItem?.code }}</small></td>
                        <td><input class="nm-input mini" type="number" min="0.0001" step="0.01" [(ngModel)]="item.amount" [ngModelOptions]="{standalone:true}" [disabled]="!isDraft" (change)="saveItem(item)" /></td>
                        <td><input type="checkbox" [(ngModel)]="item.mandatory" [ngModelOptions]="{standalone:true}" [disabled]="!isDraft" (change)="saveItem(item)" /></td>
                        <td>
                          <select class="nm-select mini" [(ngModel)]="item.billingFrequency" [ngModelOptions]="{standalone:true}" [disabled]="!isDraft" (change)="saveItem(item)">
                            <option value="ONCE_OFF">Once-off</option><option value="PER_SEMESTER">Per semester</option><option value="PER_YEAR">Per year</option>
                          </select>
                        </td>
                        <td><input class="nm-input mini" type="number" min="0" [(ngModel)]="item.dueOffsetDays" [ngModelOptions]="{standalone:true}" [disabled]="!isDraft" (change)="saveItem(item)" /></td>
                        <td><input class="nm-input mini" type="number" [(ngModel)]="item.sortOrder" [ngModelOptions]="{standalone:true}" [disabled]="!isDraft" (change)="saveItem(item)" /></td>
                        <td>@if (isDraft) { <button type="button" class="btn tiny danger" (click)="removeItem(item)">Remove</button> }</td>
                      </tr>
                    } @empty { <tr><td colspan="7" class="empty">No fee items attached yet. Add fee items below before publishing.</td></tr> }
                  </tbody>
                </table>
              </div>
              @if (isDraft) {
                <div class="add-item-row">
                  <ep-entity-picker label="Add Fee Item" lookupUrl="/v1/fees-management/fee-items/lookup"
                    placeholder="Search fee items..." [ngModel]="newItem.feeItemId" (ngModelChange)="newItem.feeItemId = $event"
                    [ngModelOptions]="{standalone: true}"></ep-entity-picker>
                  <input class="nm-input" type="number" min="0.0001" step="0.01" placeholder="Amount" [(ngModel)]="newItem.amount" [ngModelOptions]="{standalone:true}" />
                  <select class="nm-select" [(ngModel)]="newItem.billingFrequency" [ngModelOptions]="{standalone:true}">
                    <option value="ONCE_OFF">Once-off</option><option value="PER_SEMESTER">Per semester</option><option value="PER_YEAR">Per year</option>
                  </select>
                  <label class="nm-check"><input type="checkbox" [(ngModel)]="newItem.mandatory" [ngModelOptions]="{standalone:true}" /> Mandatory</label>
                  <button type="button" class="btn primary" (click)="addItem()" [disabled]="!newItem.feeItemId || !newItem.amount || saving">Add Line</button>
                </div>
              }
            </div>
          }
        </section>
      }
    </main>
  `,
  styles: [`
    .fee-page { display: flex; flex-direction: column; }
    .panel { padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); color: var(--text-primary); }
    .panel-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 14px; flex-wrap: wrap; }
    .panel-head h2 { margin: 3px 0 0; font-size: 16px; }
    .panel-head p { margin: 2px 0 0; font-size: 11px; color: var(--text-secondary); }
    .editor-actions { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
    .btn { display: inline-flex; align-items: center; gap: 4px; height: 32px; padding: 0 11px; border-radius: 8px; border: 1px solid var(--border-glass); background: rgba(148,163,184,.08); color: var(--text-primary); font-size: 11px; font-weight: 650; cursor: pointer; }
    .btn.primary { background: var(--grad-primary); color: #fff; border-color: transparent; }
    .btn.ghost { background: transparent; }
    .btn.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .btn.tiny { height: 26px; padding: 0 8px; font-size: 10px; }
    .btn:disabled { opacity: .5; cursor: default; }
    .btn .material-icons { font-size: 15px; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    th { text-align: left; padding: 8px; color: var(--text-tertiary); font-size: 9px; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--border-color); white-space: nowrap; }
    td { padding: 8px; border-bottom: 1px solid var(--border-color); vertical-align: middle; }
    td small { display: block; font-size: 10px; color: var(--text-tertiary); }
    .row-actions { display: flex; gap: 4px; flex-wrap: wrap; }
    .empty { text-align: center; color: var(--text-tertiary); padding: 22px; }
    .status { padding: 2px 8px; border-radius: 999px; background: rgba(148,163,184,.12); font-size: 9px; font-weight: 750; }
    .status.active { color: #86efac; background: rgba(34,197,94,.15); }
    .status.draft { color: #fbbf24; background: rgba(245,158,11,.15); }
    .status.archived { color: #94a3b8; }
    .header-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 10px 14px; }
    .nm-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .span-2 { grid-column: span 2; }
    .nm-label { font-size: 10.5px; font-weight: 650; color: var(--text-secondary); }
    .nm-input, .nm-select { height: 34px; padding: 0 9px; border-radius: 8px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); color: var(--text-primary); font-size: 11.5px; width: 100%; box-sizing: border-box; }
    .mini { height: 28px !important; padding: 0 6px !important; font-size: 11px !important; min-width: 62px; }
    .items-section { margin-top: 18px; border-top: 1px solid var(--border-color); padding-top: 14px; }
    .items-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; flex-wrap: wrap; }
    .items-head h3 { margin: 0; font-size: 13px; }
    .items-head p { margin: 2px 0 0; font-size: 10.5px; color: var(--text-secondary); }
    .total-box { font-size: 11.5px; color: var(--text-secondary); background: rgba(139,92,246,.1); border: 1px solid rgba(139,92,246,.25); padding: 5px 9px; border-radius: 8px; }
    .add-item-row { display: grid; grid-template-columns: 2fr 110px 150px 100px 110px; gap: 8px; align-items: center; margin-top: 10px; }
    .nm-check { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; }
    .duplicate-bar { display: flex; align-items: center; gap: 10px; margin-top: 12px; padding: 10px; border-radius: 9px; border: 1px solid rgba(139,92,246,.3); background: rgba(139,92,246,.08); flex-wrap: wrap; }
    .duplicate-bar ep-entity-picker { width: 260px; }
    @media (max-width: 900px) { .header-grid { grid-template-columns: 1fr; } .span-2 { grid-column: span 1; } .add-item-row { grid-template-columns: 1fr; } }
  `]
})
export class FeeStructuresPageComponent implements OnInit {
  private readonly service = inject(FeesManagementService);
  private readonly lookup = inject(EntityLookupService);
  private readonly fb = inject(FormBuilder);
  private readonly toastr = inject(ToastrService);

  structures: FeeStructure[] = [];
  editing = false;
  editingId: number | null = null;
  detail: FeeStructureDetail | null = null;
  saving = false;
  duplicateMode = false;
  duplicateYearId: number | null = null;
  programInitial: LookupItem[] = [];
  yearInitial: LookupItem[] = [];
  currencyInitial: LookupItem[] = [];
  yearOptions = [1, 2, 3, 4, 5, 6];
  headerForm: FormGroup;
  newItem: any = this.blankItem();

  constructor() {
    this.headerForm = this.fb.group({
      name: [''],
      program: [null, Validators.required],
      admissionAcademicYear: [null, Validators.required],
      yearOfStudy: [1, Validators.required],
      studentCategory: ['LOCAL', Validators.required],
      currency: [null, Validators.required],
      effectiveFrom: [''],
      effectiveTo: ['']
    });
  }

  ngOnInit(): void { this.load(); }

  get total(): number {
    return (this.detail?.items || []).reduce((sum, item) => sum + Number(item.amount || 0), 0);
  }
  get isDraft(): boolean { return !this.editingId || (this.detail?.structure?.status || 'DRAFT') === 'DRAFT'; }
  get currentStatus(): string { return this.detail?.structure?.status || 'DRAFT'; }

  load(): void {
    this.service.listFeeStructures().subscribe({
      next: rows => this.structures = rows || [],
      error: err => this.toastr.error(err?.error?.message || 'Could not load fee structures')
    });
  }

  startCreate(): void {
    this.editing = true;
    this.editingId = null;
    this.detail = null;
    this.duplicateMode = false;
    this.duplicateYearId = null;
    this.programInitial = []; this.yearInitial = []; this.currencyInitial = [];
    this.yearOptions = [1, 2, 3, 4, 5, 6];
    this.newItem = this.blankItem();
    this.headerForm.reset({
      name: '', program: null, admissionAcademicYear: null, yearOfStudy: 1,
      studentCategory: 'LOCAL', currency: null, effectiveFrom: new Date().toISOString().slice(0, 10), effectiveTo: ''
    });
  }

  openEdit(row: FeeStructure): void {
    if (!row.id) return;
    this.editing = true;
    this.editingId = row.id;
    this.duplicateMode = false;
    this.loadDetail(row.id);
  }

  loadDetail(id: number): void {
    this.service.detailFeeStructure(id).subscribe({
      next: detail => {
        this.detail = detail;
        const s = detail.structure;
        this.programInitial = this.toInitial(s.program);
        this.yearInitial = this.toInitial(s.admissionAcademicYear);
        this.currencyInitial = this.toInitial(s.currency);
        this.updateYearOptions(s.program);
        this.headerForm.reset({
          name: s.name || '',
          program: s.program?.id ?? null,
          admissionAcademicYear: s.admissionAcademicYear?.id ?? null,
          yearOfStudy: s.yearOfStudy || 1,
          studentCategory: s.studentCategory || 'LOCAL',
          currency: s.currency?.id ?? null,
          effectiveFrom: s.effectiveFrom || '',
          effectiveTo: s.effectiveTo || ''
        });
      },
      error: err => this.toastr.error(err?.error?.message || 'Could not load fee structure')
    });
  }

  toInitial(summary: any): LookupItem[] {
    if (!summary?.id) return [];
    return [{ id: summary.id, label: summary.label || summary.name || `#${summary.id}`, code: summary.code }];
  }

  onProgramPicked(item: any): void {
    if (item && !Array.isArray(item)) this.updateYearOptions(item.meta ? { duration: item.meta.duration } : null);
  }

  updateYearOptions(program: any): void {
    const duration = Number(String(program?.duration || '').match(/\d+/)?.[0] || 6);
    const max = Math.max(1, Math.min(12, duration || 6));
    this.yearOptions = Array.from({ length: max }, (_, i) => i + 1);
    const current = Number(this.headerForm.get('yearOfStudy')?.value || 1);
    if (current > max) this.headerForm.patchValue({ yearOfStudy: 1 });
  }

  backToList(): void {
    this.editing = false;
    this.editingId = null;
    this.detail = null;
    this.load();
  }

  headerPayload(): any {
    const v = this.headerForm.getRawValue();
    return {
      name: (v.name || '').trim() || undefined,
      program: v.program,
      admissionAcademicYear: v.admissionAcademicYear,
      yearOfStudy: Number(v.yearOfStudy || 1),
      studentCategory: v.studentCategory,
      currency: v.currency,
      effectiveFrom: v.effectiveFrom || null,
      effectiveTo: v.effectiveTo || null
    };
  }

  private persistHeader(after?: (id: number) => void): void {
    if (this.headerForm.invalid || !this.headerForm.value.program || !this.headerForm.value.admissionAcademicYear || !this.headerForm.value.currency) {
      this.toastr.error('Select programme, academic year and currency');
      return;
    }
    this.saving = true;
    const payload = this.headerPayload();
    const request = this.editingId
      ? this.service.updateFeeStructure(this.editingId, payload)
      : this.service.createFeeStructure(payload);
    request.subscribe({
      next: saved => {
        this.saving = false;
        this.editingId = saved.id!;
        this.lookup.invalidate('/v1/fees-management/fee-structures/lookup');
        this.toastr.success('Draft saved');
        if (after) after(saved.id!);
        else this.loadDetail(saved.id!);
      },
      error: err => { this.saving = false; this.toastr.error(err?.error?.message || 'Could not save fee structure'); }
    });
  }

  saveDraft(): void { this.persistHeader(); }

  publishCurrent(): void {
    this.persistHeader(id => {
      this.service.publishFeeStructure(id).subscribe({
        next: () => { this.toastr.success('Fee structure published and locked'); this.loadDetail(id); },
        error: err => this.toastr.error(err?.error?.message || 'Could not publish fee structure')
      });
    });
  }

  archiveCurrent(): void {
    if (!this.editingId || !confirm('Archive this fee structure? It will no longer be available for new billing.')) return;
    this.service.archiveFeeStructure(this.editingId).subscribe({
      next: () => { this.toastr.success('Fee structure archived'); this.loadDetail(this.editingId!); },
      error: err => this.toastr.error(err?.error?.message || 'Could not archive')
    });
  }

  newVersionCurrent(): void {
    if (!this.editingId) return;
    this.service.newFeeStructureVersion(this.editingId).subscribe({
      next: copy => { this.toastr.success('New DRAFT version created'); this.loadDetail(copy.id!); },
      error: err => this.toastr.error(err?.error?.message || 'Could not create new version')
    });
  }

  duplicateCurrent(): void {
    if (!this.editingId || !this.duplicateYearId) return;
    this.service.duplicateFeeStructure(this.editingId, this.duplicateYearId).subscribe({
      next: copy => { this.toastr.success('Draft copy created for selected academic year'); this.duplicateMode = false; this.duplicateYearId = null; this.loadDetail(copy.id!); },
      error: err => this.toastr.error(err?.error?.message || 'Could not duplicate structure')
    });
  }

  addItem(): void {
    if (!this.editingId || !this.newItem.feeItemId || !this.newItem.amount) {
      this.toastr.error('Choose a fee item and enter an amount');
      return;
    }
    this.saving = true;
    this.service.createStructureItem({
      feeStructure: this.editingId,
      feeItem: this.newItem.feeItemId,
      amount: Number(this.newItem.amount),
      mandatory: !!this.newItem.mandatory,
      billingFrequency: this.newItem.billingFrequency,
      dueOffsetDays: Number(this.newItem.dueOffsetDays || 0),
      sortOrder: (this.detail?.items?.length || 0)
    }).subscribe({
      next: () => {
        this.saving = false;
        this.newItem = this.blankItem();
        this.lookup.invalidate('/v1/fees-management/fee-structures/lookup');
        this.loadDetail(this.editingId!);
      },
      error: err => { this.saving = false; this.toastr.error(err?.error?.message || 'Could not add fee item'); }
    });
  }

  saveItem(item: FeeStructureItem): void {
    if (!this.editingId || !item.id) return;
    this.service.updateStructureItem(item.id, {
      id: item.id,
      feeStructure: this.editingId,
      feeItem: item.feeItem?.id,
      amount: Number(item.amount),
      mandatory: !!item.mandatory,
      billingFrequency: item.billingFrequency,
      dueOffsetDays: Number(item.dueOffsetDays || 0),
      sortOrder: Number(item.sortOrder || 0)
    }).subscribe({
      next: () => { this.lookup.invalidate('/v1/fees-management/fee-structures/lookup'); this.loadDetail(this.editingId!); },
      error: err => { this.toastr.error(err?.error?.message || 'Could not update fee item'); this.loadDetail(this.editingId!); }
    });
  }

  removeItem(item: FeeStructureItem): void {
    if (!item.id || !confirm('Remove this fee item line?')) return;
    this.service.deleteStructureItem(item.id).subscribe({
      next: () => { this.loadDetail(this.editingId!); },
      error: err => this.toastr.error(err?.error?.message || 'Could not remove fee item')
    });
  }

  publishRow(row: FeeStructure): void {
    if (!row.id || !confirm(`Publish "${row.name}"? Published structures are locked.`)) return;
    this.service.publishFeeStructure(row.id).subscribe({
      next: () => { this.toastr.success('Published'); this.load(); },
      error: err => this.toastr.error(err?.error?.message || 'Could not publish')
    });
  }

  archiveRow(row: FeeStructure): void {
    if (!row.id || !confirm(`Archive "${row.name}"?`)) return;
    this.service.archiveFeeStructure(row.id).subscribe({
      next: () => { this.toastr.success('Archived'); this.load(); },
      error: err => this.toastr.error(err?.error?.message || 'Could not archive')
    });
  }

  newVersionRow(row: FeeStructure): void {
    if (!row.id) return;
    this.service.newFeeStructureVersion(row.id).subscribe({
      next: copy => { this.toastr.success('New draft version created'); this.openEdit(copy); },
      error: err => this.toastr.error(err?.error?.message || 'Could not create version')
    });
  }

  deleteRow(row: FeeStructure): void {
    if (!row.id || !confirm(`Delete draft "${row.name}"?`)) return;
    this.service.deleteFeeStructure(row.id).subscribe({
      next: () => { this.toastr.success('Draft deleted'); this.load(); },
      error: err => this.toastr.error(err?.error?.message || 'Could not delete draft')
    });
  }

  deleteCurrent(): void {
    if (!this.editingId || !confirm('Delete this draft fee structure?')) return;
    this.service.deleteFeeStructure(this.editingId).subscribe({
      next: () => { this.toastr.success('Draft deleted'); this.backToList(); },
      error: err => this.toastr.error(err?.error?.message || 'Could not delete draft')
    });
  }

  blankItem(): any {
    return { feeItemId: null, amount: null, billingFrequency: 'PER_YEAR', mandatory: true, dueOffsetDays: 0 };
  }
}
