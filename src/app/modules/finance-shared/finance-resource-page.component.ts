import { Component, Input, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../environments/environment';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { FormDraftService } from '../../utilities/services/form-draft.service';
import { FiltableSelectInputComponent } from '../../utilities/components/filtable-select-input/filtable-select-input.component';
import { DetailField, RowDetailDrawerComponent } from '../../shared/ui/row-detail-drawer/row-detail-drawer.component';

export interface FinanceColumn {
  label: string;
  key: string;
  type?: 'text' | 'currency' | 'date' | 'status';
}

export interface FinanceField {
  key: string;
  label: string;
  type?: 'text' | 'number' | 'date' | 'textarea' | 'select' | 'searchable-select';
  required?: boolean;
  options?: { label: string; value: string | number | boolean }[];
  optionsEndpoint?: string;
  optionLabelKey?: string;
  optionValueKey?: string;
  optionDescriptionKey?: string;
  syncKey?: string;
  placeholder?: string;
}

@Component({
  selector: 'app-finance-resource-page',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent, FiltableSelectInputComponent, RowDetailDrawerComponent],
  template: `
    <main class="pageWrapper resource-page">
      <app-breadcrumb [title]="title" [breadcrumb]="[group, title]"></app-breadcrumb>

      <section class="panel">
        <header class="panel-head">
          <div>
            <h2>{{ title }}</h2>
            <p>{{ subtitle }}</p>
          </div>
          <div class="head-actions">
            <input class="search" [(ngModel)]="query" placeholder="Search records..." />
            @if (!readOnly && fields.length) {
              <button type="button" class="nm-btn primary" (click)="openCreate()">
                <span class="material-icons">add</span>Add
              </button>
            }
          </div>
        </header>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                @for (column of columns; track column.key) { <th>{{ column.label }}</th> }
                @if (!readOnly) { <th></th> }
              </tr>
            </thead>
            <tbody>
              @for (row of filtered; track row.id) {
                <tr class="clickable-row" (click)="selectedRow = row">
                  @for (column of columns; track column.key) {
                    <td>
                      @switch (column.type) {
                        @case ('currency') { {{ value(row, column.key) | currency }} }
                        @case ('date') { {{ value(row, column.key) | date: 'dd MMM yyyy' }} }
                        @case ('status') { <span class="status-chip">{{ value(row, column.key) || 'N/A' }}</span> }
                        @default { {{ value(row, column.key) }} }
                      }
                    </td>
                  }
                  @if (!readOnly) {
                    <td class="actions">
                      @if ((row.status || '').toUpperCase() === 'DRAFT' && (updateEndpoint || createEndpoint)) {
                        <button type="button" class="icon-btn" title="Commit Draft" (click)="$event.stopPropagation(); commitDraft(row)">
                          <span class="material-icons">task_alt</span>
                        </button>
                      }
                      @if (fields.length) {
                        <button type="button" class="icon-btn" title="Edit" (click)="$event.stopPropagation(); openEdit(row)">
                          <span class="material-icons">edit_note</span>
                        </button>
                      }
                      @if (deleteEndpoint) {
                        <button type="button" class="icon-btn danger" title="Delete" (click)="$event.stopPropagation(); remove(row)">
                          <span class="material-icons">delete</span>
                        </button>
                      }
                    </td>
                  }
                </tr>
              } @empty {
                <tr><td [attr.colspan]="columns.length + (readOnly ? 0 : 1)" class="empty">No records found.</td></tr>
              }
            </tbody>
          </table>
        </div>
      </section>

      @if (modalOpen) {
        <div class="modal">
          <div class="modal-card">
            <header>
              <span class="material-icons">{{ editing ? 'edit_note' : 'add_circle' }}</span>
              <div><strong>{{ editing ? 'Edit' : 'New' }} {{ title.replace(' Management','') }}</strong><small>{{ group }}</small></div>
              <button type="button" class="modal-close material-icons" (click)="modalOpen = false">close</button>
            </header>
            <form (ngSubmit)="save()">
              <div class="modal-body nm-form">
                <div class="nm-grid nm-grid-2">
                  @for (field of fields; track field.key) {
                    <div class="nm-field" [class.span-2]="field.type === 'textarea' || field.type === 'searchable-select'">
                      @if (field.type !== 'searchable-select') {
                        <label class="nm-label">{{ field.label }}@if (field.required) {<span class="nm-required">*</span>}</label>
                      }
                      @switch (field.type) {
                        @case ('textarea') {
                          <textarea class="nm-textarea" rows="3" [(ngModel)]="form[field.key]" [name]="field.key" [placeholder]="field.placeholder || ''"></textarea>
                        }
                        @case ('searchable-select') {
                          <app-filtable-select-input
                            [options]="field.options || []"
                            [label]="field.label + (field.required ? ' *' : '')"
                            displayKey="label"
                            valueKey="value"
                            [ngModel]="form[field.key]"
                            (ngModelChange)="onSelectChange(field, $event)"
                            [name]="field.key">
                          </app-filtable-select-input>
                        }
                        @case ('select') {
                          <select class="nm-select" [(ngModel)]="form[field.key]" [name]="field.key">
                            <option [ngValue]="null">Select</option>
                            @for (option of field.options || []; track option.value) {
                              <option [ngValue]="option.value">{{ option.label }}</option>
                            }
                          </select>
                        }
                        @case ('date') {
                          <input type="date" class="nm-input" [(ngModel)]="form[field.key]" [name]="field.key" />
                        }
                        @case ('number') {
                          <input type="number" class="nm-input" [(ngModel)]="form[field.key]" [name]="field.key" [placeholder]="field.placeholder || ''" />
                        }
                        @default {
                          <input class="nm-input" [(ngModel)]="form[field.key]" [name]="field.key" [placeholder]="field.placeholder || ''" />
                        }
                      }
                    </div>
                  }
                </div>
              </div>
              <div class="modal-actions">
                <button type="button" class="nm-btn ghost" (click)="modalOpen = false"><span class="material-icons">close</span>Cancel</button>
                <button type="button" class="nm-btn draft" (click)="saveDraft()"><span class="material-icons">save</span>Save as Draft</button>
                <button type="submit" class="nm-btn primary" [disabled]="saving"><span class="material-icons">save</span>{{ saving ? 'Saving...' : 'Save' }}</button>
              </div>
            </form>
          </div>
        </div>
      }
      <app-row-detail-drawer [open]="!!selectedRow" [title]="detailTitle"
                               [fields]="detailFields" (closed)="selectedRow = null">
      </app-row-detail-drawer>
    </main>
  `,
  styles: [`
    .resource-page { display: flex; flex-direction: column; gap: 14px; }
    .resource-page tbody tr.clickable-row { cursor: pointer; }
    .panel { padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .panel-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
    .panel-head h2 { margin: 0; font-size: 15px; color: var(--text-primary); }
    .panel-head p { margin: 2px 0 0; font-size: 10.5px; color: var(--text-secondary); }
    .head-actions { display: flex; gap: 7px; align-items: center; }
    .search { height: 34px; width: min(260px, 34vw); padding: 0 10px; border-radius: 8px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); color: var(--text-primary); font-size: 11.5px; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    th { text-align: left; padding: 8px; color: var(--text-tertiary); font-size: 9.5px; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--border-color); white-space: nowrap; }
    td { padding: 9px 8px; border-bottom: 1px solid var(--border-color); color: var(--text-primary); }
    .status-chip { padding: 2px 8px; border-radius: 999px; background: rgba(59,156,255,.13); color: #7dc0ff; font-size: 9px; font-weight: 700; }
    .actions { display: flex; gap: 4px; }
    .icon-btn { display: grid; place-items: center; width: 27px; height: 27px; border-radius: 6px; border: 1px solid var(--border-color); background: transparent; color: var(--text-secondary); cursor: pointer; }
    .icon-btn .material-icons { font-size: 15px; }
    .icon-btn:hover { background: var(--bg-hover); color: var(--text-primary); }
    .icon-btn.danger:hover { color: #f87171; border-color: rgba(239,68,68,.35); }
    .empty { text-align: center; color: var(--text-tertiary); padding: 24px; }
    .nm-btn { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 13px; border: 1px solid transparent; border-radius: 8px; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .nm-btn.primary { background: var(--grad-primary); color: #fff; }
    .nm-btn.ghost { background: transparent; border-color: var(--border-glass); color: var(--text-primary); }
    .nm-btn.draft { background: rgba(255,255,255,.04); border-color: var(--border-glass); color: var(--text-secondary); }
    .nm-btn.draft:hover { color: var(--text-primary); border-color: var(--accent-primary); }
    .nm-btn .material-icons { font-size: 16px; }
    .modal { position: fixed; inset: 0; z-index: 20000; display: grid; place-items: center; padding: 22px; background: rgba(1,6,18,.55); backdrop-filter: blur(4px); }
    .modal-card { width: min(900px, 95vw); max-height: 90vh; overflow: hidden; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); color: var(--text-primary); box-shadow: var(--elev-3); }
    .modal-card > header { display: flex; align-items: center; gap: 9px; padding: 12px 14px; border-bottom: 1px solid var(--border-color); }
    .modal-card > header > .material-icons { color: var(--accent-primary); }
    .modal-card > header div { display: flex; flex-direction: column; flex: 1; }
    .modal-card > header strong { font-size: 13px; }
    .modal-card > header small { font-size: 10px; color: var(--text-secondary); }
    .modal-close { width: 32px; height: 32px; border: none; border-radius: 7px; background: transparent; color: var(--text-secondary); cursor: pointer; }
    .modal-close:hover { background: #c42b1c; color: #fff; }
    .modal-body { padding: 16px; overflow-y: auto; max-height: 64vh; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 7px; padding: 11px 16px; border-top: 1px solid var(--border-color); }
    .span-2 { grid-column: span 2; }
    app-filtable-select-input { display: block; width: 100%; }
    app-filtable-select-input .mat-mdc-form-field { width: 100%; }
    @media (max-width: 700px) { .panel-head { flex-direction: column; align-items: stretch; } .head-actions { flex-direction: column; align-items: stretch; } .search { width: 100%; } .span-2 { grid-column: span 1; } }
  `]
})
export class FinanceResourcePageComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly toastr = inject(ToastrService);
  private readonly drafts = inject(FormDraftService);
  private readonly router = inject(Router);
  private readonly base = environment.apiUrl;

  @Input({ required: true }) title = '';
  @Input({ required: true }) group = '';
  @Input() subtitle = '';
  @Input({ required: true }) listEndpoint = '';
  @Input() createEndpoint = '';
  @Input() updateEndpoint = '';
  @Input() deleteEndpoint = '';
  @Input() updateMethod: 'PUT' | 'PATCH' = 'PUT';
  @Input() columns: FinanceColumn[] = [];
  @Input() fields: FinanceField[] = [];
  @Input() readOnly = false;
  @Input() defaults: Record<string, any> = {};

  rows: any[] = [];
  query = '';
  selectedRow: any | null = null;
  modalOpen = false;
  editing = false;
  saving = false;
  editingId: number | null = null;
  form: Record<string, any> = {};

  get filtered(): any[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.rows;
    return this.rows.filter(row => JSON.stringify(row).toLowerCase().includes(q));
  }

  ngOnInit(): void {
    this.loadFieldOptions();
    this.load();
  }

  private loadFieldOptions(): void {
    this.fields
      .filter(field => field.optionsEndpoint)
      .forEach(field => {
        this.http.get<any[]>(`${this.base}${field.optionsEndpoint}`).subscribe({
          next: data => {
            const labelKey = field.optionLabelKey || 'name';
            const valueKey = field.optionValueKey || 'id';
            const descriptionKey = field.optionDescriptionKey;
            field.options = (data || []).map(item => ({
              label: descriptionKey && item[descriptionKey]
                ? `${item[labelKey]} (${item[descriptionKey]})`
                : item[labelKey],
              value: item[valueKey],
            }));
          },
          error: err => this.toastr.error(err.error?.message || `Could not load ${field.label} options`)
        });
      });
  }

  onSelectChange(field: FinanceField, value: any): void {
    this.form[field.key] = value;
    if (field.syncKey) {
      this.form[field.syncKey] = value;
    }
  }

  load(): void {
    this.http.get<any>(`${this.base}${this.listEndpoint}`).subscribe({
      next: data => this.rows = Array.isArray(data) ? data : (data?.content || []),
      error: err => this.toastr.error(err.error?.message || `Could not load ${this.title}`)
    });
  }

  get draftKey(): string {
    return `finance-resource:${(this.group + ':' + this.title).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  }

  openCreate(): void {
    this.editing = false;
    this.editingId = null;
    this.form = {};
    this.fields.forEach(field => this.form[field.key] = field.type === 'number' ? 0 : '');
    this.form = { ...this.form, ...this.defaults };
    const draft = this.drafts.load<Record<string, unknown>>(this.draftKey);
    if (draft) {
      this.form = { ...this.form, ...draft };
    }
    this.modalOpen = true;
  }

  saveDraft(): void {
    this.drafts.save(this.draftKey, this.form, { title: `${this.title} Draft`, subtitle: this.group, route: this.router.url });
    this.toastr.success('Draft saved');
  }

  openEdit(row: any): void {
    this.editing = true;
    this.editingId = row.id ?? null;
    this.form = {};
    this.fields.forEach(field => this.form[field.key] = this.value(row, field.key));
    this.modalOpen = true;
  }

  save(): void {
    const missing = this.fields.filter(field => field.required && (this.form[field.key] === '' || this.form[field.key] == null));
    if (missing.length) {
      this.toastr.error(`Please complete: ${missing.map(field => field.label).join(', ')}`);
      return;
    }
    const payload = { ...this.form };
    Object.keys(payload).forEach(key => {
      if (payload[key] === '') {
        payload[key] = null;
      }
    });
    this.fields.filter(field => field.type === 'number').forEach(field => payload[field.key] = Number(payload[field.key] || 0));
    this.saving = true;
    const request = this.editing && this.updateEndpoint
      ? this.updateMethod === 'PATCH'
        ? this.http.patch(`${this.base}${this.updateEndpoint}/${this.editingId}`, payload)
        : this.http.put(`${this.base}${this.updateEndpoint}/${this.editingId}`, payload)
      : this.http.post(`${this.base}${this.createEndpoint}`, payload);
    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.drafts.clear(this.draftKey);
        this.toastr.success('Saved');
        this.load();
      },
      error: err => {
        this.saving = false;
        this.toastr.error(err.error?.message || 'Could not save record');
      }
    });
  }

  commitDraft(row: any): void {
    if (!row?.id || !this.updateEndpoint) return;
    const label = `${this.group} ${this.title}`.toLowerCase();
    const targetStatus = label.includes('voucher') ? 'PENDING_APPROVAL' : 'ACTIVE';
    if (!confirm(`Commit this draft and move it to ${targetStatus}?`)) return;
    const payload = { ...row, status: targetStatus };
    const url = `${this.base}${this.updateEndpoint}/${row.id}`;
    const request = this.updateMethod === 'PATCH' ? this.http.patch(url, payload) : this.http.put(url, payload);
    request.subscribe({
      next: () => { this.toastr.success('Draft committed'); this.load(); },
      error: err => this.toastr.error(err.error?.message || 'Could not commit draft')
    });
  }

  remove(row: any): void {
    if (!this.deleteEndpoint || !confirm(`Delete this record?`)) return;
    this.http.delete(`${this.base}${this.deleteEndpoint}/${row.id}`).subscribe({
      next: () => { this.toastr.success('Deleted'); this.load(); },
      error: err => this.toastr.error(err.error?.message || 'Could not delete record')
    });
  }

  value(row: any, path: string): any {
    return path.split('.').reduce((value, key) => value?.[key], row);
  }

  get detailTitle(): string {
    if (!this.selectedRow || !this.columns.length) return 'Record details';
    const value = this.value(this.selectedRow, this.columns[0].key);
    return value === null || value === undefined || value === '' ? 'Record details' : String(value);
  }

  get detailFields(): DetailField[] {
    if (!this.selectedRow) return [];
    const covered = new Set(this.columns.map(column => column.key));
    const fields: DetailField[] = this.columns.map(column => ({
      label: column.label,
      value: this.value(this.selectedRow, column.key),
      dataType: (column.type as DetailField['dataType']) ?? 'text',
    }));
    for (const key of Object.keys(this.selectedRow)) {
      if (covered.has(key) || key === 'id') continue;
      const fieldValue = this.selectedRow[key];
      if (fieldValue === null || fieldValue === undefined) continue;
      if (typeof fieldValue !== 'string' && typeof fieldValue !== 'number' && typeof fieldValue !== 'boolean') continue;
      fields.push({ label: this.prettyLabel(key), value: fieldValue, dataType: 'text' });
    }
    return fields;
  }

  private prettyLabel(key: string): string {
    return key
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ')
      .replace(/^./, first => first.toUpperCase());
  }
}
