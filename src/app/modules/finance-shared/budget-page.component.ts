import { ChangeDetectorRef, Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { NotificationService } from '../../core/services/notification.service';
import { DraftEntry, FormDraftService } from '../../utilities/services/form-draft.service';
import { environment } from '../../../environments/environment';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../shared/ui/data-grid/data-grid.component';
import { FiltableSelectInputComponent } from '../../utilities/components/filtable-select-input/filtable-select-input.component';
import { WindowModalComponent } from '../../utilities/components/window-modal/window-modal.component';
import { CreateButtonInterface } from '../../utilities/interfaces/CreateButtonInterface';
import { TableActionInterface } from '../../utilities/interfaces/TableActionInterface';
import { TableColumnHeader } from '../../utilities/interfaces/TableColumnHeader';
import { DepartmentInterface, SectionInterface, SubDepartmentInterface } from '../human-resource/hr/interfaces';
import { CurrencyService, SystemCurrency } from '../parameters/services/currency.service';
import { CostCenterOption, FinanceReferenceService, FiscalYearOption } from './finance-reference.service';

interface Budget {
  id: number;
  name: string;
  fiscalYearId: number;
  departmentId?: number | null;
  costCenterId?: number | null;
  departmentName?: string;
  costCenterName?: string;
  accountNumber?: string;
  budgetAmount: number;
  consumedAmount?: number;
  currency?: string;
  status?: string;
  budgetType?: string;
}

interface BudgetAllocation {
  id?: number;
  unitId: number;
  unitType: 'SUB_DEPARTMENT' | 'SECTION';
  unitName: string;
  unitCode?: string;
  parentUnitId?: number | null;
  parentUnitName?: string;
  amount: number;
  allocationPercent?: number;
  notes?: string;
}

type SharingScheme = 'DEPARTMENT_ONLY' | 'EQUAL_SUBDEPARTMENTS' | 'EQUAL_SECTIONS' | 'CUSTOM';

interface BudgetDraftValue {
  editing: boolean;
  form: Record<string, any>;
  departmentId: number | null;
  sharingScheme: SharingScheme;
  allocations: BudgetAllocation[];
}

@Component({
  selector: 'app-budget-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    BreadcrumbComponent,
    DataGridComponent,
    FiltableSelectInputComponent,
    WindowModalComponent,
  ],
  template: `
    <main class="pageWrapper budget-page">
      <app-breadcrumb [title]="title" [breadcrumb]="[group, title]"></app-breadcrumb>

      @if (subtitle) {
        <div class="budget-info">
          <span class="material-icons">info</span>
          <span>{{ subtitle }}</span>
        </div>
      }

      <app-data-grid [data]="rows" [columnHeaders]="columns" [actions]="actions"
                     [createButton]="createButton" (openCreateModal)="openCreate()"
                     [totalElements]="rows.length">
      </app-data-grid>

      <section class="drafts-bar">
        <button type="button" class="drafts-toggle" (click)="draftsOpen = !draftsOpen">
          <span class="material-icons">draft</span>
          <span>Drafts</span>
          <span class="drafts-count">{{ draftsList.length }}</span>
          <span class="material-icons">{{ draftsOpen ? 'expand_less' : 'expand_more' }}</span>
        </button>
      </section>

      @if (draftsOpen) {
        <section class="drafts-panel">
          @if (draftsList.length === 0) {
            <div class="drafts-empty">
              <span class="material-icons">draft</span>
              <span>No saved drafts yet. Use â€œSave as Draftâ€ while creating a budget to park it here.</span>
            </div>
          } @else {
            @for (draft of draftsList; track draft.id) {
              <div class="draft-row">
                <div class="draft-info">
                  <strong>{{ draft.name }}</strong>
                  <span class="draft-meta">Saved {{ draft.savedAt | date: 'dd MMM yyyy HH:mm' }}</span>
                  <span class="draft-meta">{{ draft.value.form['budgetAmount'] | currency: draft.value.form['currency'] }}</span>
                </div>
                <div class="draft-actions">
                  <button type="button" class="draft-btn resume" (click)="resumeDraft(draft)">
                    <span class="material-icons">play_arrow</span>Resume
                  </button>
                  <button type="button" class="draft-btn danger" title="Discard draft" (click)="discardDraft(draft)">
                    <span class="material-icons">delete</span>
                  </button>
                </div>
              </div>
            }
          }
        </section>
      }
    </main>

      <app-window-modal *ngIf="modalOpen" (closeEvent)="closeModal()"
        [title]="editing ? 'Edit Budget' : 'Create Budget'" [subtitle]="group + ' > ' + title"
        width="1050px" height="auto" draftKey="budgets:managed" [showDraft]="false">
      <form [formGroup]="form" (ngSubmit)="save()" class="nm-form budget-form">
        <div class="nm-grid nm-grid-3">
          <div class="nm-field nm-span-2">
            <label class="nm-label" for="budgetName">Budget name<span class="nm-required">*</span></label>
            <input id="budgetName" class="nm-input" formControlName="name" placeholder="e.g. 2026 Academic Department Budget" />
          </div>
          <div class="nm-field">
            <label class="nm-label" for="budgetYear">Fiscal year<span class="nm-required">*</span></label>
            <select id="budgetYear" class="nm-select" formControlName="fiscalYearId">
              <option [ngValue]="null">Select fiscal year</option>
              @for (fy of fiscalYears; track fy.id ?? $index) {
                <option [ngValue]="fy.id">{{ fy.yearName }}{{ fy.status ? ' (' + fy.status + ')' : '' }}</option>
              }
            </select>
          </div>

          <div class="nm-field nm-span-2">
            <label class="nm-label">Department<span class="nm-required">*</span></label>
              <app-filtable-select-input
                [options]="departmentOptions"
                displayKey="label"
                valueKey="value"
                label=""
                placeholder="Search departments..."
                [ngModel]="departmentId"
                (ngModelChange)="onDepartmentChange($event)"
                [ngModelOptions]="{ standalone: true }"
                name="departmentId">
              </app-filtable-select-input>
          </div>
          <div class="nm-field">
            <label class="nm-label" for="budgetCostCenter">Cost centre<span class="nm-required">*</span></label>
            <select id="budgetCostCenter" class="nm-select" formControlName="costCenterId"
              [disabled]="departmentId == null">
              <option [ngValue]="null">{{ departmentId == null ? 'Select department first' : 'Select cost centre' }}</option>
              @for (center of filteredCostCenters; track center.id ?? $index) {
                <option [ngValue]="center.id">{{ center.code }} - {{ center.name }}</option>
              }
            </select>
          </div>
          <div class="nm-field">
            <label class="nm-label" for="budgetAccount">Ledger account number</label>
            <input id="budgetAccount" class="nm-input" formControlName="accountNumber" placeholder="e.g. 5000" />
          </div>

          <div class="nm-field">
            <label class="nm-label" for="budgetAmount">Budget amount<span class="nm-required">*</span></label>
            <input id="budgetAmount" class="nm-input" type="number" min="0" step="0.01"
                   formControlName="budgetAmount" (input)="onBudgetAmountChange()" />
          </div>
          <div class="nm-field">
            <label class="nm-label" for="budgetCurrency">Currency</label>
            <select id="budgetCurrency" class="nm-select" formControlName="currency">
              <option *ngFor="let currency of currencies" [value]="currency.code">
                {{ currency.code }} - {{ currency.name }}
              </option>
            </select>
          </div>
          <div class="nm-field">
            <label class="nm-label" for="budgetStatus">Status</label>
            <select id="budgetStatus" class="nm-select" formControlName="status">
              <option value="ACTIVE">Active</option>
              <option value="CLOSED">Closed</option>
              <option value="REVISED">Revised</option>
            </select>
          </div>

          <div class="nm-field nm-span-3" *ngIf="departmentId">
            <div class="allocation-head">
              <div>
                <div class="allocation-title">
                  <span class="material-icons">account_tree</span>
                  Budget sharing
                </div>
                <p>Share this departmental budget with its sub-departments or sections. The unallocated balance remains at department level.</p>
              </div>
              <div class="scheme-field">
                <label class="nm-label" for="sharingScheme">Sharing scheme</label>
                <select id="sharingScheme" class="nm-select" [(ngModel)]="sharingScheme"
                        [ngModelOptions]="{ standalone: true }" (ngModelChange)="applyScheme($event)">
                  <option value="DEPARTMENT_ONLY">Keep at department only</option>
                  <option value="EQUAL_SUBDEPARTMENTS">Equal across sub-departments</option>
                  <option value="EQUAL_SECTIONS">Equal across sections</option>
                  <option value="CUSTOM">Custom percentages / amounts</option>
                </select>
              </div>
            </div>

            <div class="allocation-summary">
              <span>Budget: <strong>{{ budgetAmount | currency: form.value.currency }}</strong></span>
              <span>Allocated: <strong>{{ allocatedTotal | currency: form.value.currency }}</strong></span>
              <span [class.overallocated]="allocatedTotal > budgetAmount">Unallocated: <strong>{{ (budgetAmount - allocatedTotal) | currency: form.value.currency }}</strong></span>
            </div>

            <div class="allocation-table-wrap" *ngIf="allocations.length > 0">
              <table class="allocation-table">
                <thead>
                  <tr>
                    <th>Level</th>
                    <th>Unit</th>
                    <th>Share (%)</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let row of allocations; trackBy: trackAllocation"
                      [class.section-row]="row.unitType === 'SECTION'">
                    <td>
                      <span class="unit-chip" [class.section]="row.unitType === 'SECTION'">
                        {{ row.unitType === 'SECTION' ? 'Section' : 'Sub-department' }}
                      </span>
                    </td>
                    <td>
                      <div class="unit-name">{{ row.unitName }}</div>
                      <div class="unit-parent" *ngIf="row.unitType === 'SECTION'">{{ row.parentUnitName }}</div>
                    </td>
                    <td>
                      <input class="share-input" type="number" min="0" max="100" step="0.01"
                             [ngModel]="row.allocationPercent || 0"
                             (ngModelChange)="updatePercent(row, $event)"
                             [ngModelOptions]="{ standalone: true }" />
                    </td>
                    <td>
                      <input class="share-input" type="number" min="0" step="0.01"
                             [ngModel]="row.amount || 0"
                             (ngModelChange)="updateAmount(row, $event)"
                             [ngModelOptions]="{ standalone: true }" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="allocation-empty" *ngIf="allocations.length === 0">
              <span class="material-icons">account_tree</span>
              <span>No sub-departments or sections exist for this department yet.</span>
            </div>
            <div class="allocation-error" *ngIf="allocatedTotal > budgetAmount">
              Allocated amounts exceed the budget. Reduce a share before saving.
            </div>
          </div>
        </div>
      </form>
      <div footer class="budget-footer">
        <button type="button" class="nm-btn ghost" (click)="closeModal()">
          <span class="material-icons">close</span>Cancel
        </button>
        <button type="button" class="nm-btn draft" (click)="saveDraftBudget()">
          <span class="material-icons">save</span>Save as Draft
        </button>
        <button type="button" class="nm-btn primary" (click)="save()">
          <span class="material-icons">check</span>Save
        </button>
      </div>
    </app-window-modal>
  `,
  styles: [`
    .budget-page { display: flex; flex-direction: column; gap: 14px; }
    .budget-info { display: flex; align-items: flex-start; gap: 8px; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--border-glass); background: rgba(59,156,255,.06); color: var(--text-secondary); font-size: 11.5px; line-height: 1.5; }
    .budget-info .material-icons { font-size: 17px; color: #22d3ee; flex-shrink: 0; }
    .budget-form { padding: 18px 20px; }
    .allocation-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; padding: 14px 16px; border: 1px solid var(--border-glass); border-radius: 11px; background: rgba(59,156,255,.06); }
    .allocation-title { display: flex; align-items: center; gap: 7px; font-size: 12px; font-weight: 700; color: var(--text-primary); }
    .allocation-title .material-icons { font-size: 17px; color: #22d3ee; }
    .allocation-head p { margin: 4px 0 0; max-width: 590px; font-size: 10.5px; line-height: 1.5; color: var(--text-secondary); }
    .scheme-field { min-width: 245px; display: flex; flex-direction: column; gap: 5px; }
    .allocation-summary { display: flex; flex-wrap: wrap; gap: 18px; padding: 10px 4px 2px; font-size: 11px; color: var(--text-secondary); }
    .allocation-summary strong { color: var(--text-primary); }
    .overallocated, .overallocated strong { color: #f87171 !important; }
    .allocation-table-wrap { margin-top: 9px; border: 1px solid var(--border-glass); border-radius: 10px; overflow: auto; }
    .allocation-table { width: 100%; border-collapse: collapse; font-size: 11px; }
    .allocation-table th { text-align: left; padding: 8px 10px; font-size: 8.5px; letter-spacing: .07em; text-transform: uppercase; color: var(--text-tertiary); border-bottom: 1px solid var(--border-color); }
    .allocation-table td { padding: 7px 10px; border-bottom: 1px solid var(--border-color); vertical-align: middle; }
    .allocation-table tr:last-child td { border-bottom: none; }
    .allocation-table .section-row { background: rgba(255,255,255,.018); }
    .unit-chip { display: inline-block; padding: 2px 7px; border-radius: 999px; background: rgba(59,156,255,.14); color: #7dc0ff; font-size: 8px; font-weight: 700; white-space: nowrap; }
    .unit-chip.section { background: rgba(168,85,247,.14); color: #c4b5fd; }
    .unit-name { font-weight: 550; color: var(--text-primary); }
    .unit-parent { margin-top: 2px; font-size: 9px; color: var(--text-tertiary); }
    .share-input { width: 120px; height: 31px; padding: 0 8px; border-radius: 7px; border: 1px solid var(--border-glass); background: rgba(255,255,255,.04); color: var(--text-primary); font-size: 11px; outline: none; }
    .share-input:focus { border-color: #22d3ee; box-shadow: 0 0 0 1px #22d3ee; }
    .allocation-empty { display: flex; align-items: center; gap: 8px; margin-top: 9px; padding: 15px; border: 1px dashed var(--border-glass); border-radius: 9px; color: var(--text-tertiary); font-size: 10.5px; }
    .allocation-empty .material-icons { font-size: 18px; }
    .allocation-error { margin-top: 7px; color: #f87171; font-size: 10.5px; }
    @media (max-width: 800px) {
      .budget-form { padding: 14px; }
      .allocation-head { flex-direction: column; }
      .scheme-field { width: 100%; }
    }
    .budget-footer { display: flex; justify-content: flex-end; align-items: center; gap: 8px; }
    .nm-btn { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 15px; border-radius: 9px; border: 1px solid transparent; font-size: 12px; font-weight: 650; cursor: pointer; }
    .nm-btn .material-icons { font-size: 17px; }
    .nm-btn.primary { background: linear-gradient(135deg, #22d3ee, #3b82f6); color: #fff; }
    .nm-btn.ghost { background: transparent; border-color: var(--border-glass); color: var(--text-secondary); }
    .nm-btn.ghost:hover { color: var(--text-primary); border-color: var(--accent-primary); }
    .nm-btn.draft { background: rgba(255,255,255,.05); border-color: var(--border-glass); color: var(--text-primary); }
    .nm-btn.draft:hover { border-color: #22d3ee; }
    .drafts-bar { display: flex; justify-content: flex-end; }
    .drafts-toggle { display: inline-flex; align-items: center; gap: 7px; height: 34px; padding: 0 13px; border-radius: 9px; border: 1px solid var(--border-glass); background: rgba(59,156,255,.07); color: var(--text-primary); font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .drafts-toggle:hover { border-color: #22d3ee; }
    .drafts-toggle .material-icons { font-size: 17px; color: #7dc0ff; }
    .drafts-count { display: inline-grid; place-items: center; min-width: 21px; height: 21px; padding: 0 6px; border-radius: 999px; background: #22d3ee; color: #06202a; font-size: 10.5px; font-weight: 800; }
    .drafts-panel { display: flex; flex-direction: column; gap: 8px; padding: 13px 14px; border: 1px solid var(--border-glass); border-radius: 12px; background: rgba(255,255,255,.02); }
    .drafts-empty { display: flex; align-items: center; gap: 8px; color: var(--text-tertiary); font-size: 11px; }
    .drafts-empty .material-icons { font-size: 18px; }
    .draft-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 9px 11px; border: 1px solid var(--border-color); border-radius: 9px; }
    .draft-info { display: flex; align-items: baseline; gap: 12px; min-width: 0; }
    .draft-info strong { font-size: 12px; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .draft-meta { font-size: 10.5px; color: var(--text-secondary); white-space: nowrap; }
    .draft-actions { display: flex; gap: 6px; }
    .draft-btn { display: inline-flex; align-items: center; gap: 5px; height: 30px; padding: 0 11px; border-radius: 7px; border: 1px solid var(--border-glass); background: rgba(59,156,255,.12); color: #7dc0ff; font-size: 11px; font-weight: 650; cursor: pointer; }
    .draft-btn .material-icons { font-size: 15px; }
    .draft-btn:hover { border-color: #22d3ee; }
    .draft-btn.danger { background: transparent; color: var(--text-secondary); }
    .draft-btn.danger:hover { color: #f87171; border-color: rgba(239,68,68,.35); }
  `],
})
export class BudgetPageComponent implements OnInit {
  @Input() title = 'Cost Centre Budgets';
  @Input() group = 'Financials';
  @Input() subtitle = '';
  @Input() budgetType = 'GENERAL';

  private readonly http = inject(HttpClient);
  private readonly fb = inject(FormBuilder);
  private readonly notifications = inject(NotificationService);
  private readonly reference = inject(FinanceReferenceService);
  private readonly currenciesService = inject(CurrencyService);
  private readonly draftStore = inject(FormDraftService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly base = environment.apiUrl;

  columns: TableColumnHeader[] = [
    { value: 'name', header: 'Budget name' },
    { value: 'departmentName', header: 'Department / Cost centre' },
    { value: 'budgetAmount', header: 'Budget' },
    { value: 'consumedAmount', header: 'Consumed' },
    { value: 'status', header: 'Status' },
  ];

  actions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEdit(row as Budget) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.remove(row as Budget) },
  ];

  createButton: CreateButtonInterface[] = [
    { label: 'Add Budget', icon: 'add', modalId: 'create', function: () => {} },
  ];

  rows: Budget[] = [];
  departments: DepartmentInterface[] = [];
  subDepartments: SubDepartmentInterface[] = [];
  sections: SectionInterface[] = [];
  currencies: SystemCurrency[] = [];
  fiscalYears: FiscalYearOption[] = [];
  costCenters: CostCenterOption[] = [];
  departmentOptions: { label: string; value: number }[] = [];

  form: FormGroup;
  modalOpen = false;
  editing = false;
  departmentId: number | null = null;
  sharingScheme: SharingScheme = 'DEPARTMENT_ONLY';
  allocations: BudgetAllocation[] = [];
  draftsList: DraftEntry<BudgetDraftValue>[] = [];
  draftsOpen = false;
  private resumedDraftId: string | null = null;
  private orgLoaded: Promise<void> | null = null;

  private get draftCollection(): string {
    return `budgets:${(this.budgetType || 'GENERAL').toUpperCase()}`;
  }

  constructor() {
    this.form = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      fiscalYearId: [null, Validators.required],
      departmentId: [null, Validators.required],
      costCenterId: [null, Validators.required],
      accountNumber: [''],
      budgetAmount: [0, [Validators.required, Validators.min(0.01)]],
      currency: ['USD'],
      status: ['ACTIVE'],
    });
  }

  ngOnInit(): void {
    this.migrateLegacyDrafts();
    this.refreshDrafts();
    this.orgLoaded = this.loadOrganisation();
    this.loadBudgets();
    this.currenciesService.findAll().subscribe({
      next: currencies => {
        this.currencies = currencies ?? [];
        this.cdr.markForCheck();
      },
      error: () => this.currencies = [],
    });
  }

  get budgetAmount(): number {
    return Number(this.form.get('budgetAmount')?.value || 0);
  }

  get allocatedTotal(): number {
    return this.allocations.reduce((sum, row) => sum + Number(row.amount || 0), 0);
  }

  get filteredCostCenters(): CostCenterOption[] {
    if (this.departmentId == null) {
      return [];
    }
    return this.costCenters.filter(center => Number(center.departmentId) === Number(this.departmentId));
  }

  loadBudgets(): void {
    const query = this.budgetType ? `?budgetType=${encodeURIComponent(this.budgetType)}` : '';
    this.http.get<Budget[]>(`${this.base}/v1/finance/budgets${query}`).subscribe({
      next: budgets => {
        const departmentNames = new Map(this.departments.map(dept => [Number(dept.id), dept.name]));
        const costCenterNames = new Map(this.costCenters.map(center => [Number(center.id), center.name]));
        this.rows = (budgets ?? []).map(budget => {
          const departmentName = budget.departmentId
            ? (departmentNames.get(Number(budget.departmentId)) || `#${budget.departmentId}`)
            : '-';
          const costCenterName = budget.costCenterId
            ? costCenterNames.get(Number(budget.costCenterId)) : null;
          return {
            ...budget,
            costCenterName: costCenterName ?? undefined,
            departmentName: costCenterName ? `${departmentName} / ${costCenterName}` : departmentName,
          };
        });
        this.cdr.markForCheck();
      },
      error: err => this.notifications.showError(err.error?.message || 'Could not load budgets'),
    });
  }

  private consumeResumedDraft(): void {
    if (this.resumedDraftId) {
      this.draftStore.removeDraftEntry(this.draftCollection, this.resumedDraftId);
      this.resumedDraftId = null;
      this.refreshDrafts();
    }
  }

  async openCreate(): Promise<void> {
    await this.orgLoaded;
    this.editing = false;
    this.resumedDraftId = null;
    const openYear = this.fiscalYears.find(fy => (fy.status || '').toUpperCase() === 'OPEN')
      ?? this.fiscalYears[0];
    this.form.reset({
      id: null,
      name: '',
      fiscalYearId: openYear?.id ?? null,
      departmentId: null,
      costCenterId: null,
      accountNumber: '',
      budgetAmount: 0,
      currency: 'USD',
      status: 'ACTIVE',
    });
    this.departmentId = null;
    this.sharingScheme = 'DEPARTMENT_ONLY';
    this.allocations = [];
    this.modalOpen = true;
  }

  async openEdit(budget: Budget): Promise<void> {
    await this.orgLoaded;
    this.editing = true;
    const knownCostCenter = this.costCenters.some(center =>
      Number(center.id) === Number(budget.costCenterId));
    this.form.patchValue({
      ...budget,
      departmentId: budget.departmentId ?? null,
      costCenterId: knownCostCenter ? budget.costCenterId : null,
    });
    this.departmentId = budget.departmentId ?? null;
    this.sharingScheme = 'CUSTOM';
    this.modalOpen = true;
    this.http.get<BudgetAllocation[]>(`${this.base}/v1/finance/budgets/${budget.id}/allocations`).subscribe({
      next: allocations => {
        this.allocations = (allocations ?? []).map(row => ({
          ...row,
          amount: Number(row.amount || 0),
          allocationPercent: Number(row.allocationPercent || 0),
        }));
      },
      error: err => this.notifications.showError(err.error?.message || 'Could not load budget allocations'),
    });
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  refreshDrafts(): void {
    this.draftsList = this.draftStore.listDrafts<BudgetDraftValue>(this.draftCollection);
  }

  /** One-time import of drafts saved by the previous single-slot behaviour. */
  private migrateLegacyDrafts(): void {
    for (const legacyKey of ['window-modal:create budget', 'window-modal:edit budget']) {
      const legacy = this.draftStore.load<Record<string, any>>(legacyKey);
      if (legacy) {
        const name = `${legacy['name'] || 'Untitled budget'}`;
        this.draftStore.saveDraftEntry<BudgetDraftValue>(this.draftCollection, name, {
          editing: false,
          form: legacy,
          departmentId: legacy['departmentId'] != null ? Number(legacy['departmentId']) : null,
          sharingScheme: 'DEPARTMENT_ONLY',
          allocations: [],
        });
        this.draftStore.clear(legacyKey);
      }
    }
  }

  saveDraftBudget(): void {
    const rawName = `${this.form.get('name')?.value || ''}`.trim();
    if (this.resumedDraftId) {
      this.draftStore.removeDraftEntry(this.draftCollection, this.resumedDraftId);
      this.resumedDraftId = null;
    }
    const entry = this.draftStore.saveDraftEntry<BudgetDraftValue>(
      this.draftCollection,
      rawName || 'Untitled budget',
      {
        editing: this.editing,
        form: this.form.getRawValue(),
        departmentId: this.departmentId,
        sharingScheme: this.sharingScheme,
        allocations: this.allocations.map(row => ({ ...row })),
      }
    );
    this.resumedDraftId = entry.id;
    this.refreshDrafts();
    this.notifications.showSuccess(`Draft saved â€” find it under Drafts (${this.draftsList.length})`);
  }

  resumeDraft(draft: DraftEntry<BudgetDraftValue>): void {
    const value = draft.value;
    this.editing = value.editing;
    this.form.patchValue(value.form ?? {});
    this.departmentId = value.departmentId != null ? Number(value.departmentId) : null;
    this.form.patchValue({ departmentId: this.departmentId });
    const costCenterId = this.form.get('costCenterId')?.value;
    if (costCenterId != null && !this.costCenters.some(center => Number(center.id) === Number(costCenterId))) {
      this.form.patchValue({ costCenterId: null });
    }
    this.sharingScheme = value.sharingScheme || 'DEPARTMENT_ONLY';
    this.allocations = (value.allocations ?? []).map(row => ({
      ...row,
      amount: Number(row.amount || 0),
      allocationPercent: Number(row.allocationPercent || 0),
    }));
    this.resumedDraftId = draft.id;
    this.draftsOpen = false;
    this.modalOpen = true;
    this.notifications.showInfo(`Draft "${draft.name}" resumed`);
  }

  async discardDraft(draft: DraftEntry<BudgetDraftValue>): Promise<void> {
    const confirmed = await this.notifications.confirm(
      'Discard draft?',
      `Discard draft "${draft.name}"? This cannot be undone.`,
      'Discard'
    );
    if (!confirmed) {
      return;
    }
    this.draftStore.removeDraftEntry(this.draftCollection, draft.id);
    if (this.resumedDraftId === draft.id) {
      this.resumedDraftId = null;
    }
    this.refreshDrafts();
    this.notifications.showSuccess('Draft discarded');
  }

  onDepartmentChange(departmentId: number | null): void {
    this.departmentId = departmentId ? Number(departmentId) : null;
    this.form.patchValue({
      departmentId: this.departmentId,
      costCenterId: null,
    });
    this.sharingScheme = 'DEPARTMENT_ONLY';
    this.allocations = [];
  }

  applyScheme(scheme: SharingScheme): void {
    this.sharingScheme = scheme;
    if (!this.departmentId || scheme === 'DEPARTMENT_ONLY') {
      this.allocations = [];
      return;
    }

    const subDepartments = this.subDepartmentsFor(this.departmentId);
    if (scheme === 'EQUAL_SUBDEPARTMENTS') {
      this.allocations = subDepartments.map(sub => this.allocationForSubDepartment(sub));
      this.equalise(this.allocations);
      return;
    }

    if (scheme === 'EQUAL_SECTIONS') {
      this.allocations = subDepartments
        .flatMap(sub => this.sectionsFor(Number(sub.id)).map(section => this.allocationForSection(section, sub)));
      this.equalise(this.allocations);
      return;
    }

    this.allocations = [
      ...subDepartments.map(sub => this.allocationForSubDepartment(sub)),
      ...subDepartments.flatMap(sub =>
        this.sectionsFor(Number(sub.id)).map(section => this.allocationForSection(section, sub))
      ),
    ];
  }

  onBudgetAmountChange(): void {
    if (this.sharingScheme === 'EQUAL_SUBDEPARTMENTS'
      || this.sharingScheme === 'EQUAL_SECTIONS'
      || this.sharingScheme === 'CUSTOM') {
      this.allocations.forEach(row => {
        row.amount = this.round(this.budgetAmount * (Number(row.allocationPercent || 0) / 100));
      });
    }
  }

  updatePercent(row: BudgetAllocation, percent: number): void {
    row.allocationPercent = Number(percent || 0);
    row.amount = this.round(this.budgetAmount * (row.allocationPercent / 100));
  }

  updateAmount(row: BudgetAllocation, amount: number): void {
    row.amount = Number(amount || 0);
    row.allocationPercent = this.budgetAmount > 0
      ? this.round((row.amount / this.budgetAmount) * 100)
      : 0;
  }

  trackAllocation(_index: number, row: BudgetAllocation): string {
    return `${row.unitType}:${row.unitId}`;
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.notifications.showWarning('Please complete all required fields');
      return;
    }
    const selectedDepartmentId = this.departmentId
      ?? Number(this.form.get('departmentId')?.value || 0) ?? null;
    if (!selectedDepartmentId) {
      this.notifications.showWarning('Select the department');
      return;
    }
    const selectedCostCenterId = this.form.get('costCenterId')?.value;
    if (selectedCostCenterId == null) {
      this.notifications.showWarning('Select the cost centre for this budget');
      return;
    }
    if (!this.filteredCostCenters.some(center => Number(center.id) === Number(selectedCostCenterId))) {
      this.notifications.showWarning('Selected cost centre does not belong to the selected department');
      return;
    }
    if (this.form.get('fiscalYearId')?.value == null) {
      this.notifications.showWarning('Select the fiscal year');
      return;
    }
    this.departmentId = selectedDepartmentId;
    if (this.allocatedTotal > this.budgetAmount + 0.001) {
      this.notifications.showError('Allocated amount exceeds the budget');
      return;
    }

    const payload = {
      ...this.form.getRawValue(),
      departmentId: this.departmentId,
      costCenterId: Number(selectedCostCenterId),
      budgetType: this.budgetType,
    };
    const request = this.editing && payload.id
      ? this.http.put<Budget>(`${this.base}/v1/finance/budgets/${payload.id}`, payload)
      : this.http.post<Budget>(`${this.base}/v1/finance/budgets`, payload);

    request.subscribe({
      next: budget => {
        const allocations = this.allocations
          .filter(row => Number(row.amount || 0) > 0)
          .map(row => ({
            unitId: row.unitId,
            unitType: row.unitType,
            unitName: row.unitName,
            unitCode: row.unitCode,
            parentUnitId: row.parentUnitId ?? null,
            parentUnitName: row.parentUnitName,
            amount: Number(row.amount || 0),
            allocationPercent: Number(row.allocationPercent || 0),
            notes: row.notes,
          }));
        this.http.put(`${this.base}/v1/finance/budgets/${budget.id}/allocations`, { allocations }).subscribe({
          next: () => {
            this.notifications.showSuccess(this.editing ? 'Budget updated' : 'Budget created');
            this.consumeResumedDraft();
            this.modalOpen = false;
            this.loadBudgets();
          },
          error: err => this.notifications.showError(err.error?.message || 'Budget saved but allocations failed'),
        });
      },
      error: err => this.notifications.showError(err.error?.message || 'Could not save budget'),
    });
  }

  async remove(budget: Budget): Promise<void> {
    const confirmed = await this.notifications.confirm(
      'Delete budget?',
      `Delete budget "${budget.name}"? This cannot be undone.`,
      'Delete'
    );
    if (!confirmed) {
      return;
    }
    this.http.delete(`${this.base}/v1/finance/budgets/${budget.id}`).subscribe({
      next: () => {
        this.notifications.showSuccess('Budget deleted');
        this.loadBudgets();
      },
      error: err => this.notifications.showError(err.error?.message || 'Could not delete budget'),
    });
  }

  private async loadOrganisation(): Promise<void> {
    try {
      const [departments, subDepartments, sections, fiscalYears, costCenters] = await Promise.all([
        firstValueFrom(this.reference.getDepartments()),
        firstValueFrom(this.reference.getSubDepartments()),
        firstValueFrom(this.reference.getSections()),
        firstValueFrom(this.reference.getFiscalYears()),
        firstValueFrom(this.reference.getCostCenters()),
      ]);
      this.departments = (departments ?? []) as unknown as DepartmentInterface[];
      this.subDepartments = (subDepartments ?? []).map(sub => ({
        ...sub,
        department: { id: sub.departmentId },
      })) as unknown as SubDepartmentInterface[];
      this.sections = (sections ?? []).map(section => ({
        ...section,
        subDepartment: { id: section.subDepartmentId },
      })) as unknown as SectionInterface[];
      this.fiscalYears = fiscalYears ?? [];
      this.costCenters = costCenters ?? [];
      this.departmentOptions = this.departments
        .filter(dept => dept.id != null)
        .map(dept => ({
          label: `${dept.name} (${dept.code})`,
          value: Number(dept.id),
        }));
      this.cdr.markForCheck();
      this.loadBudgets();
    } catch {
      this.notifications.showError('Could not load organisation structure');
    }
  }

  private subDepartmentsFor(departmentId: number): SubDepartmentInterface[] {
    return this.subDepartments.filter(sub => Number(sub.department?.id) === Number(departmentId));
  }

  private sectionsFor(subDepartmentId: number): SectionInterface[] {
    return this.sections.filter(section => Number(section.subDepartment?.id) === Number(subDepartmentId));
  }

  private allocationForSubDepartment(sub: SubDepartmentInterface): BudgetAllocation {
    return {
      unitId: Number(sub.id),
      unitType: 'SUB_DEPARTMENT',
      unitName: sub.name,
      unitCode: sub.code,
      parentUnitId: this.departmentId,
      parentUnitName: this.departments.find(dept => Number(dept.id) === this.departmentId)?.name,
      amount: 0,
      allocationPercent: 0,
    };
  }

  private allocationForSection(section: SectionInterface, sub: SubDepartmentInterface): BudgetAllocation {
    return {
      unitId: Number(section.id),
      unitType: 'SECTION',
      unitName: section.name,
      unitCode: section.code,
      parentUnitId: Number(sub.id),
      parentUnitName: sub.name,
      amount: 0,
      allocationPercent: 0,
    };
  }

  private equalise(rows: BudgetAllocation[]): void {
    if (rows.length === 0) {
      return;
    }
    const percent = this.round(100 / rows.length);
    rows.forEach((row, index) => {
      row.allocationPercent = index === rows.length - 1
        ? this.round(100 - percent * (rows.length - 1))
        : percent;
      row.amount = this.round(this.budgetAmount * (row.allocationPercent / 100));
    });
    if (this.budgetAmount > 0 && rows.length > 0) {
      const total = rows.reduce((sum, row) => sum + row.amount, 0);
      rows[rows.length - 1].amount = this.round(rows[rows.length - 1].amount + (this.budgetAmount - total));
    }
  }

  private round(value: number): number {
    return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
  }
}

