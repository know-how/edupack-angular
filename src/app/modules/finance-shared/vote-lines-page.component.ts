import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../utilities/components/window-modal/window-modal.component';
import { NotificationService } from '../../core/services/notification.service';
import { TableColumnHeader } from '../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../utilities/interfaces/CreateButtonInterface';
import {
  DepartmentBudgetSummary,
  DepartmentOption,
  FinanceReferenceService,
  FiscalYearOption
} from './finance-reference.service';

interface VoteLineView {
  id?: number;
  voteCode?: string;
  description?: string;
  costCenterId?: number | null;
  costCenterCode?: string | null;
  costCenterName?: string | null;
  departmentId?: number | null;
  departmentName?: string | null;
  fiscalYearId?: number | null;
  fiscalYearName?: string | null;
  accountNumber?: string | null;
  chartVoteCode?: string | null;
  programme?: string | null;
  subProgramme?: string | null;
  category?: string | null;
  subCategory?: string | null;
  budgetAmount?: number;
  creditTotal?: number;
  debitTotal?: number;
  pendingDebit?: number;
  postedDebit?: number;
  availableBalance?: number;
  status?: string | null;
  notes?: string | null;
}

interface VoteLedgerEntry {
  id?: number;
  source?: string | null;
  externalDoc?: string | null;
  description?: string | null;
  debit?: number;
  credit?: number;
  status?: string | null;
  transactionDate?: string | null;
  createdDate?: string;
}

interface CostCenterOption {
  id?: number;
  code?: string;
  name?: string;
  departmentId?: number | null;
}

interface DepartmentBudgetForm {
  departmentId: number | null;
  costCenterId: number | 'NEW' | null;
  newCostCenterCode: string;
  newCostCenterName: string;
  fiscalYearId: number | null;
  voteCode: string;
  description: string;
  category: string;
  budgetAmount: number | null;
}

interface AccountOption {
  id?: number;
  accountNumber?: string;
  accountName?: string;
}

interface VoteFormModel {
  id: number | null;
  voteCode: string;
  description: string;
  costCenterId: number | null;
  fiscalYearId: number | null;
  accountNumber: string;
  chartVoteCode: string;
  programme: string;
  subProgramme: string;
  category: string;
  subCategory: string;
  budgetAmount: number | null;
  status: string;
  notes: string;
}

interface LedgerFormModel {
  type: 'CREDIT' | 'DEBIT';
  amount: number | null;
  description: string;
  source: string;
  status: string;
  transactionDate: string;
}

@Component({
  selector: 'app-vote-lines-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BreadcrumbComponent,
    DataGridComponent,
    WindowModalComponent
  ],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb [name]="'Vote Lines'"></app-breadcrumb>

      <nav class="vote-tabs" role="tablist" aria-label="Vote line views">
        <button type="button" class="vote-tab" role="tab" [class.active]="activeTab === 'votelines'"
          [attr.aria-selected]="activeTab === 'votelines'" (click)="setTab('votelines')">
          <span class="material-icons">receipt_long</span>
          <span>Vote Lines</span>
        </button>
        <button type="button" class="vote-tab" role="tab" [class.active]="activeTab === 'budgets'"
          [attr.aria-selected]="activeTab === 'budgets'" (click)="setTab('budgets')">
          <span class="material-icons">account_balance</span>
          <span>Department Budgets</span>
        </button>
      </nav>

      @if (activeTab === 'votelines') {
      <div class="vote-summary">
        <span>Vote Lines - shared vote codes used by Voucher and Procurement</span>
        <strong>Available {{ totalAvailable() | number: '1.2-2' }}</strong>
      </div>
      } @else {
      <div class="vote-summary">
        <span>Department Budgets - roll-up of vote lines by department and cost centre</span>
        <strong>Budgeted {{ totalBudgeted() | number: '1.2-2' }}</strong>
      </div>
      }

      @if (activeTab === 'budgets') {
      <div class="section-card">
        <div class="section-head">
          <div>
            <h4 class="section-title"><i class="ti-bar-chart"></i> Department Budgets</h4>
            <p class="section-subtitle">
              Department budget = sum of its cost centres' vote lines for the fiscal year.
              Use "Add Department Budget" to create a cost centre (if needed) and vote line for a department.
            </p>
          </div>
          <button type="button" class="btn primary small" (click)="openDepartmentBudgetModal()">
            Add Department Budget
          </button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Fiscal Year</th>
                <th>Cost Centres</th>
                <th>Vote Lines</th>
                <th>Budgeted Amount</th>
                <th>Committed Amount</th>
                <th>Actual Amount</th>
                <th>Available Amount</th>
              </tr>
            </thead>
            <tbody>
              @for (summary of departmentBudgets; track (summary.departmentId ?? $index) + '-' + (summary.fiscalYearId ?? $index)) {
              <tr>
                <td>{{ summary.departmentCode ? summary.departmentCode + ' - ' : '' }}{{ summary.departmentName || '-' }}</td>
                <td>{{ summary.fiscalYearName || '-' }}</td>
                <td>{{ summary.costCenterCount ?? 0 }}</td>
                <td>{{ summary.voteLineCount ?? 0 }}</td>
                <td>{{ summary.budgetedAmount | number: '1.2-2' }}</td>
                <td>{{ summary.committedAmount | number: '1.2-2' }}</td>
                <td>{{ summary.actualAmount | number: '1.2-2' }}</td>
                <td>{{ summary.availableAmount | number: '1.2-2' }}</td>
              </tr>
              } @empty {
              <tr>
                <td colspan="8" class="empty-note">No vote lines linked to departments yet.</td>
              </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
      }

      @if (activeTab === 'votelines') {
      <app-data-grid [data]="rows" [columnHeaders]="columns" [actions]="actions"
        [createButton]="createButton" (openCreateModal)="openCreate()"
        [totalElements]="rows.length" [loading]="loading">
      </app-data-grid>
      }
    </main>

    @if (modalOpen) {
    <app-window-modal [title]="form.id != null ? 'Edit Vote Line' : 'New Vote Line'" icon="ti-receipt"
      subtitle="Vote codes are maintained in Financials and picked across modules" width="860px"
      (closeEvent)="closeModal()">
      <div class="modal-body">
        <div class="nm-grid nm-grid-2">
          <div class="nm-field">
            <label class="nm-label" for="voteCode">Vote code<span class="nm-required">*</span></label>
            <input id="voteCode" class="nm-input" [(ngModel)]="form.voteCode" placeholder="e.g. 50101" maxlength="64">
          </div>
          <div class="nm-field">
            <label class="nm-label" for="voteStatus">Status</label>
            <select id="voteStatus" class="nm-select" [(ngModel)]="form.status">
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
          <div class="nm-field nm-span-2">
            <label class="nm-label" for="voteDescription">Description<span class="nm-required">*</span></label>
            <input id="voteDescription" class="nm-input" [(ngModel)]="form.description"
              placeholder="e.g. Office stationery and consumables" maxlength="500">
          </div>
          <div class="nm-field">
            <label class="nm-label" for="voteCostCenter">Cost centre<span class="nm-required">*</span></label>
            <select id="voteCostCenter" class="nm-select" [(ngModel)]="form.costCenterId">
              <option [ngValue]="null">Select cost centre</option>
              @for (center of costCenters; track center.id ?? $index) {
              <option [ngValue]="center.id">{{ center.code }} - {{ center.name }}</option>
              }
            </select>
          </div>
          <div class="nm-field">
            <label class="nm-label" for="voteFiscalYear">Fiscal year<span class="nm-required">*</span></label>
            <select id="voteFiscalYear" class="nm-select" [(ngModel)]="form.fiscalYearId">
              <option [ngValue]="null">Select fiscal year</option>
              @for (fy of fiscalYears; track fy.id ?? $index) {
              <option [ngValue]="fy.id">{{ fy.yearName }}{{ fy.status ? ' (' + fy.status + ')' : '' }}</option>
              }
            </select>
          </div>
          <div class="nm-field">
            <label class="nm-label" for="voteAccount">Chart of accounts</label>
            <select id="voteAccount" class="nm-select" [(ngModel)]="form.accountNumber">
              <option [ngValue]="''">Select account</option>
              @for (account of accounts; track account.id ?? $index) {
              <option [ngValue]="account.accountNumber">{{ account.accountNumber }} - {{ account.accountName }}</option>
              }
            </select>
          </div>
          <div class="nm-field">
            <label class="nm-label" for="voteBudget">Appropriation / budget amount</label>
            <input id="voteBudget" class="nm-input" type="number" min="0" step="0.01" [(ngModel)]="form.budgetAmount">
          </div>
          <div class="nm-field">
            <label class="nm-label" for="voteChartCode">National chart vote code</label>
            <input id="voteChartCode" class="nm-input" [(ngModel)]="form.chartVoteCode" maxlength="64">
          </div>
          <div class="nm-field">
            <label class="nm-label" for="voteProgramme">Programme</label>
            <input id="voteProgramme" class="nm-input" [(ngModel)]="form.programme" maxlength="120">
          </div>
          <div class="nm-field">
            <label class="nm-label" for="voteSubProgramme">Sub-programme</label>
            <input id="voteSubProgramme" class="nm-input" [(ngModel)]="form.subProgramme" maxlength="120">
          </div>
          <div class="nm-field">
            <label class="nm-label" for="voteCategory">Expense category</label>
            <input id="voteCategory" class="nm-input" [(ngModel)]="form.category" placeholder="e.g. Fuel, Printing, Training" maxlength="120">
          </div>
          <div class="nm-field">
            <label class="nm-label" for="voteSubCategory">Sub-category</label>
            <input id="voteSubCategory" class="nm-input" [(ngModel)]="form.subCategory" maxlength="120">
          </div>
          <div class="nm-field nm-span-2">
            <label class="nm-label" for="voteNotes">Notes</label>
            <textarea id="voteNotes" class="nm-textarea" rows="2" [(ngModel)]="form.notes" maxlength="500"></textarea>
          </div>
        </div>
      </div>
      <div footer class="footer-actions">
        <button type="button" class="btn ghost" (click)="closeModal()">Cancel</button>
        <button type="button" class="btn primary" [disabled]="saving" (click)="save()">
          {{ form.id != null ? 'Update' : 'Save' }}
        </button>
      </div>
    </app-window-modal>
    }

    @if (budgetModalOpen) {
    <app-window-modal title="Add Department Budget" icon="ti-wallet"
      subtitle="Creates a vote line under a cost centre belonging to the department" width="760px"
      (closeEvent)="closeDepartmentBudgetModal()">
      <div class="modal-body">
        <div class="nm-grid nm-grid-2">
          <div class="nm-field">
            <label class="nm-label" for="dbDepartment">Department<span class="nm-required">*</span></label>
            <select id="dbDepartment" class="nm-select" [(ngModel)]="budgetForm.departmentId"
              (ngModelChange)="onBudgetDepartmentChange()">
              <option [ngValue]="null">Select department</option>
              @for (dept of departments; track dept.id ?? $index) {
              <option [ngValue]="dept.id">{{ dept.code }} - {{ dept.name }}</option>
              }
            </select>
          </div>
          <div class="nm-field">
            <label class="nm-label" for="dbFiscalYear">Fiscal year<span class="nm-required">*</span></label>
            <select id="dbFiscalYear" class="nm-select" [(ngModel)]="budgetForm.fiscalYearId">
              <option [ngValue]="null">Select fiscal year</option>
              @for (fy of fiscalYears; track fy.id ?? $index) {
              <option [ngValue]="fy.id">{{ fy.yearName }}{{ fy.status ? ' (' + fy.status + ')' : '' }}</option>
              }
            </select>
          </div>
          <div class="nm-field nm-span-2">
            <label class="nm-label" for="dbCostCenter">Cost centre<span class="nm-required">*</span></label>
            <select id="dbCostCenter" class="nm-select" [(ngModel)]="budgetForm.costCenterId"
              [disabled]="budgetForm.departmentId == null">
              <option [ngValue]="null">{{ budgetForm.departmentId == null ? 'Select department first' : 'Select cost centre' }}</option>
              @for (center of budgetCostCenters(); track center.id ?? $index) {
              <option [ngValue]="center.id">{{ center.code }} - {{ center.name }}</option>
              }
              <option [ngValue]="'NEW'">+ New cost centre for this department</option>
            </select>
          </div>
          @if (budgetForm.costCenterId === 'NEW') {
          <div class="nm-field">
            <label class="nm-label" for="dbNewCode">New cost centre code<span class="nm-required">*</span></label>
            <input id="dbNewCode" class="nm-input" [(ngModel)]="budgetForm.newCostCenterCode" maxlength="50"
              placeholder="e.g. CC-IT-OPS">
          </div>
          <div class="nm-field">
            <label class="nm-label" for="dbNewName">New cost centre name<span class="nm-required">*</span></label>
            <input id="dbNewName" class="nm-input" [(ngModel)]="budgetForm.newCostCenterName" maxlength="255"
              placeholder="e.g. School of Information Cost Center">
          </div>
          }
          <div class="nm-field">
            <label class="nm-label" for="dbVoteCode">Vote code<span class="nm-required">*</span></label>
            <input id="dbVoteCode" class="nm-input" [(ngModel)]="budgetForm.voteCode" maxlength="64"
              placeholder="e.g. VL-IT-OPS">
          </div>
          <div class="nm-field">
            <label class="nm-label" for="dbCategory">Expense category</label>
            <input id="dbCategory" class="nm-input" [(ngModel)]="budgetForm.category" maxlength="120"
              placeholder="e.g. IT Licences, Training">
          </div>
          <div class="nm-field nm-span-2">
            <label class="nm-label" for="dbDescription">Budget line name / description<span class="nm-required">*</span></label>
            <input id="dbDescription" class="nm-input" [(ngModel)]="budgetForm.description" maxlength="500"
              placeholder="e.g. School of Information operating budget">
          </div>
          <div class="nm-field">
            <label class="nm-label" for="dbAmount">Budgeted amount<span class="nm-required">*</span></label>
            <input id="dbAmount" class="nm-input" type="number" min="0.01" step="0.01"
              [(ngModel)]="budgetForm.budgetAmount">
          </div>
        </div>
      </div>
      <div footer class="footer-actions">
        <button type="button" class="btn ghost" (click)="closeDepartmentBudgetModal()">Cancel</button>
        <button type="button" class="btn primary" [disabled]="budgetSaving" (click)="saveDepartmentBudget()">
          {{ budgetSaving ? 'Saving...' : (budgetForm.costCenterId === 'NEW' ? 'Create Cost Centre & Budget' : 'Save Budget') }}
        </button>
      </div>
    </app-window-modal>
    }

    @if (ledgerOpen && ledgerVote) {
    <app-window-modal [title]="'Vote Ledger - ' + (ledgerVote.voteCode || '')" icon="ti-book"
      [subtitle]="ledgerVote.description || ''" width="1000px" height="85vh" (closeEvent)="closeLedger()">
      <div class="modal-body">
        <div class="nm-grid nm-grid-4">
          <div class="nm-field">
            <span class="nm-label">Budget / credits</span>
            <strong>{{ ledgerVote.creditTotal | number: '1.2-2' }}</strong>
          </div>
          <div class="nm-field">
            <span class="nm-label">Debits committed</span>
            <strong>{{ ledgerVote.debitTotal | number: '1.2-2' }}</strong>
          </div>
          <div class="nm-field">
            <span class="nm-label">Pending</span>
            <strong>{{ ledgerVote.pendingDebit | number: '1.2-2' }}</strong>
          </div>
          <div class="nm-field">
            <span class="nm-label">Available balance</span>
            <strong>{{ ledgerVote.availableBalance | number: '1.2-2' }}</strong>
          </div>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Source</th>
                <th>Document</th>
                <th>Description</th>
                <th>Debit</th>
                <th>Credit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              @for (entry of ledgerEntries; track entry.id ?? $index) {
              <tr>
                <td>{{ (entry.transactionDate || entry.createdDate) | date: 'dd MMM yyyy' }}</td>
                <td>{{ entry.source || '-' }}</td>
                <td>{{ entry.externalDoc || '-' }}</td>
                <td>{{ entry.description || '-' }}</td>
                <td>{{ entry.debit | number: '1.2-2' }}</td>
                <td>{{ entry.credit | number: '1.2-2' }}</td>
                <td>{{ entry.status || '-' }}</td>
              </tr>
              } @empty {
              <tr>
                <td colspan="7" class="empty-note">No ledger entries for this vote line yet.</td>
              </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="section-card">
          <div class="section-head">
            <div>
              <h4 class="section-title"><i class="ti-plus"></i> Post ledger adjustment</h4>
              <p class="section-subtitle">Credit increases the available balance; debit reduces it.</p>
            </div>
          </div>
          <div class="nm-grid nm-grid-3">
            <div class="nm-field">
              <label class="nm-label" for="ledgerType">Entry type</label>
              <select id="ledgerType" class="nm-select" [(ngModel)]="ledgerForm.type">
                <option value="CREDIT">Credit (fund / increase)</option>
                <option value="DEBIT">Debit (commit / reduce)</option>
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label" for="ledgerAmount">Amount<span class="nm-required">*</span></label>
              <input id="ledgerAmount" class="nm-input" type="number" min="0.01" step="0.01"
                [(ngModel)]="ledgerForm.amount">
            </div>
            <div class="nm-field">
              <label class="nm-label" for="ledgerDate">Transaction date</label>
              <input id="ledgerDate" class="nm-input" type="date" [(ngModel)]="ledgerForm.transactionDate">
            </div>
            <div class="nm-field">
              <label class="nm-label" for="ledgerSource">Source</label>
              <input id="ledgerSource" class="nm-input" [(ngModel)]="ledgerForm.source" placeholder="MANUAL">
            </div>
            <div class="nm-field">
              <label class="nm-label" for="ledgerStatus">Status</label>
              <select id="ledgerStatus" class="nm-select" [(ngModel)]="ledgerForm.status">
                <option value="POSTED">Posted</option>
                <option value="PENDING">Pending</option>
              </select>
            </div>
            <div class="nm-field nm-span-3">
              <label class="nm-label" for="ledgerDescription">Description</label>
              <input id="ledgerDescription" class="nm-input" [(ngModel)]="ledgerForm.description"
                placeholder="Reason for adjustment">
            </div>
          </div>
          <div class="actions-row" style="margin-top: 12px;">
            <button type="button" class="btn primary small" [disabled]="ledgerSaving" (click)="postLedgerEntry()">
              Post Entry
            </button>
          </div>
        </div>
      </div>
      <div footer class="footer-actions">
        <button type="button" class="btn ghost" (click)="closeLedger()">Close</button>
      </div>
    </app-window-modal>
    }
  `,
  styles: [`
    :host { display: block; }
    .vote-tabs {
      display: flex; align-items: center; gap: 8px; margin: 8px 0 12px;
      padding-bottom: 8px; border-bottom: 1px solid var(--border-color, rgba(148, 163, 184, 0.18));
    }
    .vote-tab {
      display: inline-flex; align-items: center; gap: 7px; height: 36px; padding: 0 14px;
      border-radius: 9px; border: 1px solid var(--border-glass, rgba(148, 163, 184, 0.22));
      background: rgba(255, 255, 255, 0.03); color: var(--text-secondary, #64748b);
      font-size: 12px; font-weight: 650; cursor: pointer;
      transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease;
    }
    .vote-tab .material-icons { font-size: 17px; }
    .vote-tab:hover { border-color: rgba(120, 190, 255, 0.4); color: var(--text-primary, #0f172a); }
    .vote-tab.active {
      background: rgba(59, 156, 255, 0.15); border-color: rgba(59, 156, 255, 0.48);
      color: var(--text-primary, #0f172a);
    }
    .vote-summary {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      margin: 8px 0 12px; padding: 10px 14px; border-radius: 10px;
      border: 1px solid var(--border-glass, rgba(148, 163, 184, 0.22));
      background: rgba(59, 156, 255, 0.06); font-size: 12px; color: var(--text-secondary, #64748b);
    }
    .vote-summary strong { color: var(--text-primary, #0f172a); font-size: 14px; }
    .modal-body { display: flex; flex-direction: column; gap: 16px; padding: 18px 20px; }
    .section-card {
      padding: 14px 16px; border: 1px solid var(--border-glass, rgba(148, 163, 184, 0.22));
      border-radius: 12px; background: rgba(59, 156, 255, 0.04);
    }
    .section-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
    .section-title { display: flex; align-items: center; gap: 7px; margin: 0; font-size: 11.5px; font-weight: 700; letter-spacing: 0.07em; text-transform: uppercase; color: var(--text-secondary, #64748b); }
    .section-subtitle { margin: 4px 0 0; font-size: 11px; color: var(--text-tertiary, #94a3b8); }
    .table-wrap { overflow-x: auto; border: 1px solid var(--border-glass, rgba(148, 163, 184, 0.22)); border-radius: 10px; }
    .data-table { width: 100%; border-collapse: collapse; font-size: 12px; }
    .data-table th { padding: 8px 10px; text-align: left; font-size: 9px; letter-spacing: 0.07em; text-transform: uppercase; color: var(--text-tertiary, #94a3b8); border-bottom: 1px solid var(--border-color, rgba(148, 163, 184, 0.18)); white-space: nowrap; }
    .data-table td { padding: 8px 10px; border-bottom: 1px solid var(--border-color, rgba(148, 163, 184, 0.14)); color: var(--text-primary, #0f172a); }
    .data-table tbody tr:last-child td { border-bottom: none; }
    .empty-note { text-align: center; padding: 18px; color: var(--text-tertiary, #94a3b8); font-size: 11.5px; }
    .actions-row { display: flex; gap: 8px; justify-content: flex-end; }
    .footer-actions { display: flex; justify-content: flex-end; gap: 8px; }
  `]
})
export class VoteLinesPageComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly reference = inject(FinanceReferenceService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly base = environment.apiUrl;

  activeTab: 'votelines' | 'budgets' = 'votelines';

  rows: VoteLineView[] = [];
  loading = false;
  costCenters: CostCenterOption[] = [];
  accounts: AccountOption[] = [];
  fiscalYears: FiscalYearOption[] = [];
  departments: DepartmentOption[] = [];
  departmentBudgets: DepartmentBudgetSummary[] = [];

  budgetModalOpen = false;
  budgetSaving = false;
  budgetForm: DepartmentBudgetForm = this.blankDepartmentBudget();

  columns: TableColumnHeader[] = [
    { header: 'Vote Code', value: 'voteCode' },
    { header: 'Description', value: 'description' },
    { header: 'Cost Centre', value: 'costCenterName' },
    { header: 'Department', value: 'departmentName' },
    { header: 'Fiscal Year', value: 'fiscalYearName' },
    { header: 'Account', value: 'accountNumber' },
    { header: 'Budget', value: 'budgetAmount' },
    { header: 'Debits', value: 'debitTotal' },
    { header: 'Available', value: 'availableBalance' },
    { header: 'Status', value: 'status', dataType: 'status' }
  ];

  actions: TableActionInterface[] = [
    { label: 'Ledger', icon: 'book', color: 'primary', function: row => this.openLedger(row as VoteLineView) },
    { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEdit(row as VoteLineView) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.deleteVote(row as VoteLineView) }
  ];

  createButton: CreateButtonInterface[] = [
    { label: 'Add Vote Line', icon: 'add', modalId: 'create', function: () => {} }
  ];

  modalOpen = false;
  saving = false;
  form: VoteFormModel = this.blankVote();

  ledgerOpen = false;
  ledgerVote: VoteLineView | null = null;
  ledgerEntries: VoteLedgerEntry[] = [];
  ledgerSaving = false;
  ledgerForm: LedgerFormModel = this.blankLedger();

  ngOnInit(): void {
    this.loadVoteLines();
    this.loadReferences();
    this.loadDepartmentBudgets();
  }

  totalAvailable(): number {
    return this.rows.reduce((total, row) => total + Number(row.availableBalance ?? 0), 0);
  }

  totalBudgeted(): number {
    return this.departmentBudgets.reduce((total, row) => total + Number(row.budgetedAmount ?? 0), 0);
  }

  setTab(tab: 'votelines' | 'budgets'): void {
    if (this.activeTab === tab) {
      return;
    }
    this.activeTab = tab;
    if (tab === 'budgets') {
      this.loadDepartmentBudgets();
    } else {
      this.loadVoteLines();
    }
    this.cdr.markForCheck();
  }

  loadVoteLines(): void {
    this.loading = true;
    this.http.get<VoteLineView[]>(`${this.base}/v1/finance/vote-lines`).subscribe({
      next: rows => {
        this.rows = rows ?? [];
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.loading = false;
        this.rows = [];
        this.notifications.showError(this.errorMessage(err, 'Could not load vote lines'));
        this.cdr.markForCheck();
      }
    });
  }

  private loadReferences(): void {
    this.reference.getCostCenters().subscribe({
      next: rows => { this.costCenters = rows ?? []; this.cdr.markForCheck(); },
      error: () => { this.costCenters = []; }
    });
    this.reference.getFiscalYears().subscribe({
      next: rows => { this.fiscalYears = rows ?? []; this.cdr.markForCheck(); },
      error: () => { this.fiscalYears = []; }
    });
    this.reference.getDepartments().subscribe({
      next: rows => { this.departments = rows ?? []; this.cdr.markForCheck(); },
      error: () => { this.departments = []; }
    });
    this.http.get<AccountOption[]>(`${this.base}/v1/finance/chart-of-accounts`).subscribe({
      next: rows => { this.accounts = rows ?? []; this.cdr.markForCheck(); },
      error: () => { this.accounts = []; }
    });
  }

  budgetCostCenters(): CostCenterOption[] {
    if (this.budgetForm.departmentId == null) {
      return [];
    }
    return this.costCenters.filter(center =>
      Number(center.departmentId) === Number(this.budgetForm.departmentId));
  }

  openDepartmentBudgetModal(): void {
    const openYear = this.fiscalYears.find(fy => (fy.status || '').toUpperCase() === 'OPEN')
      ?? this.fiscalYears[0];
    this.budgetForm = { ...this.blankDepartmentBudget(), fiscalYearId: openYear?.id ?? null };
    this.budgetModalOpen = true;
    this.cdr.markForCheck();
  }

  closeDepartmentBudgetModal(): void {
    this.budgetModalOpen = false;
    this.cdr.markForCheck();
  }

  onBudgetDepartmentChange(): void {
    const department = this.departments.find(dept => Number(dept.id) === Number(this.budgetForm.departmentId));
    const centers = this.budgetCostCenters();
    this.budgetForm.costCenterId = centers.length === 0 ? 'NEW' : null;
    if (department) {
      const codeSuffix = (department.code || 'DEPT').toUpperCase();
      this.budgetForm.newCostCenterCode = `CC-${codeSuffix}-MAIN`;
      this.budgetForm.newCostCenterName = `${department.name} Cost Center`;
    }
  }

  async saveDepartmentBudget(): Promise<void> {
    const form = this.budgetForm;
    if (form.departmentId == null) {
      this.notifications.showWarning('Select the department');
      return;
    }
    if (form.fiscalYearId == null) {
      this.notifications.showWarning('Select the fiscal year');
      return;
    }
    if (form.costCenterId == null) {
      this.notifications.showWarning('Select or create a cost centre for this department');
      return;
    }
    if (form.costCenterId === 'NEW') {
      if (!form.newCostCenterCode.trim() || !form.newCostCenterName.trim()) {
        this.notifications.showWarning('New cost centre code and name are required');
        return;
      }
    }
    const voteCode = form.voteCode.trim();
    const description = form.description.trim();
    if (!voteCode) {
      this.notifications.showWarning('Vote code is required');
      return;
    }
    if (!description) {
      this.notifications.showWarning('Budget line name / description is required');
      return;
    }
    const amount = Number(form.budgetAmount ?? 0);
    if (!Number.isFinite(amount) || amount <= 0) {
      this.notifications.showWarning('Enter a budgeted amount greater than zero');
      return;
    }

    this.budgetSaving = true;
    try {
      let costCenterId = form.costCenterId as number | null;
      if (form.costCenterId === 'NEW') {
        const created = await firstValueFrom(this.reference.createCostCenter({
          code: form.newCostCenterCode.trim().toUpperCase(),
          name: form.newCostCenterName.trim(),
          departmentId: Number(form.departmentId),
          description: `${form.newCostCenterName.trim()} - created with department budget`
        }));
        costCenterId = created.id ?? null;
      }
      if (costCenterId == null) {
        throw new Error('Cost centre could not be created');
      }
      await firstValueFrom(this.http.post(`${this.base}/v1/finance/vote-lines`, {
        voteCode,
        description,
        costCenterId,
        fiscalYearId: form.fiscalYearId,
        category: this.trimOrNull(form.category),
        budgetAmount: amount,
        status: 'ACTIVE'
      }));
      this.budgetSaving = false;
      this.budgetModalOpen = false;
      this.notifications.showSuccess('Department budget line created');
      this.loadReferences();
      this.loadVoteLines();
      this.loadDepartmentBudgets();
      this.activeTab = 'budgets';
      this.cdr.markForCheck();
    } catch (err) {
      this.budgetSaving = false;
      this.notifications.showError(this.errorMessage(err, 'Could not create department budget'));
      this.cdr.markForCheck();
    }
  }

  private loadDepartmentBudgets(): void {
    this.reference.getDepartmentBudgets().subscribe({
      next: rows => {
        this.departmentBudgets = rows ?? [];
        this.cdr.markForCheck();
      },
      error: () => { this.departmentBudgets = []; }
    });
  }

  openCreate(): void {
    const openYear = this.fiscalYears.find(fy => (fy.status || '').toUpperCase() === 'OPEN')
      ?? this.fiscalYears[0];
    this.form = { ...this.blankVote(), fiscalYearId: openYear?.id ?? null };
    this.modalOpen = true;
    this.cdr.markForCheck();
  }

  openEdit(row: VoteLineView): void {
    this.form = {
      id: row.id ?? null,
      voteCode: row.voteCode ?? '',
      description: row.description ?? '',
      costCenterId: row.costCenterId ?? null,
      fiscalYearId: row.fiscalYearId ?? null,
      accountNumber: row.accountNumber ?? '',
      chartVoteCode: row.chartVoteCode ?? '',
      programme: row.programme ?? '',
      subProgramme: row.subProgramme ?? '',
      category: row.category ?? '',
      subCategory: row.subCategory ?? '',
      budgetAmount: row.budgetAmount ?? 0,
      status: row.status ?? 'ACTIVE',
      notes: row.notes ?? ''
    };
    this.modalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.modalOpen = false;
    this.cdr.markForCheck();
  }

  save(): void {
    const voteCode = this.form.voteCode.trim();
    const description = this.form.description.trim();
    if (!voteCode) {
      this.notifications.showWarning('Vote code is required');
      return;
    }
    if (!description) {
      this.notifications.showWarning('Vote description is required');
      return;
    }
    if (this.form.costCenterId == null) {
      this.notifications.showWarning('Select the cost centre for this vote line');
      return;
    }
    if (this.form.fiscalYearId == null) {
      this.notifications.showWarning('Select the fiscal year for this vote line');
      return;
    }
    const payload = {
      voteCode,
      description,
      costCenterId: this.form.costCenterId,
      fiscalYearId: this.form.fiscalYearId,
      accountNumber: this.trimOrNull(this.form.accountNumber),
      chartVoteCode: this.trimOrNull(this.form.chartVoteCode),
      programme: this.trimOrNull(this.form.programme),
      subProgramme: this.trimOrNull(this.form.subProgramme),
      category: this.trimOrNull(this.form.category),
      subCategory: this.trimOrNull(this.form.subCategory),
      budgetAmount: Number(this.form.budgetAmount ?? 0),
      status: this.form.status || 'ACTIVE',
      notes: this.trimOrNull(this.form.notes)
    };
    this.saving = true;
    const request = this.form.id != null
      ? this.http.put<VoteLineView>(`${this.base}/v1/finance/vote-lines/${this.form.id}`, payload)
      : this.http.post<VoteLineView>(`${this.base}/v1/finance/vote-lines`, payload);
    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess(this.form.id != null ? 'Vote line updated' : 'Vote line created');
        this.loadVoteLines();
        this.loadDepartmentBudgets();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not save vote line'));
        this.cdr.markForCheck();
      }
    });
  }

  async deleteVote(row: VoteLineView): Promise<void> {
    if (row.id == null) {
      return;
    }
    const confirmed = await this.notifications.confirm(
      'Delete vote line?',
      `Remove vote line ${row.voteCode || ''}? Transactions already posted remain in the ledger.`,
      'Delete'
    );
    if (!confirmed) {
      return;
    }
    this.http.delete<void>(`${this.base}/v1/finance/vote-lines/${row.id}`).subscribe({
      next: () => {
        this.notifications.showSuccess('Vote line deleted');
        this.loadVoteLines();
        this.loadDepartmentBudgets();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not delete vote line'));
        this.cdr.markForCheck();
      }
    });
  }

  openLedger(row: VoteLineView): void {
    if (row.id == null) {
      return;
    }
    this.ledgerVote = row;
    this.ledgerEntries = [];
    this.ledgerForm = this.blankLedger();
    this.ledgerOpen = true;
    this.loadLedger(row.id);
    this.cdr.markForCheck();
  }

  closeLedger(): void {
    this.ledgerOpen = false;
    this.ledgerVote = null;
    this.cdr.markForCheck();
  }

  loadLedger(voteLineId: number): void {
    this.http.get<VoteLedgerEntry[]>(`${this.base}/v1/finance/vote-lines/${voteLineId}/ledger`).subscribe({
      next: entries => {
        this.ledgerEntries = entries ?? [];
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.ledgerEntries = [];
        this.notifications.showError(this.errorMessage(err, 'Could not load vote ledger'));
        this.cdr.markForCheck();
      }
    });
  }

  postLedgerEntry(): void {
    const voteId = this.ledgerVote?.id;
    const amount = Number(this.ledgerForm.amount ?? 0);
    if (voteId == null) {
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      this.notifications.showWarning('Enter an amount greater than zero');
      return;
    }
    const payload = {
      debit: this.ledgerForm.type === 'DEBIT' ? amount : 0,
      credit: this.ledgerForm.type === 'CREDIT' ? amount : 0,
      source: this.trimOrNull(this.ledgerForm.source) || 'MANUAL',
      externalDoc: null,
      status: this.ledgerForm.status || 'POSTED',
      description: this.trimOrNull(this.ledgerForm.description),
      transactionDate: this.ledgerForm.transactionDate || null
    };
    this.ledgerSaving = true;
    this.http.post(`${this.base}/v1/finance/vote-lines/${voteId}/ledger`, payload).subscribe({
      next: () => {
        this.ledgerSaving = false;
        this.notifications.showSuccess('Ledger entry posted');
        this.ledgerForm = this.blankLedger();
        this.loadVoteLines();
        this.loadDepartmentBudgets();
        this.loadLedger(voteId);
        this.refreshLedgerVote(voteId);
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.ledgerSaving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not post ledger entry'));
        this.cdr.markForCheck();
      }
    });
  }

  private refreshLedgerVote(voteId: number): void {
    this.http.get<VoteLineView>(`${this.base}/v1/finance/vote-lines/${voteId}`).subscribe({
      next: view => {
        this.ledgerVote = view;
        this.cdr.markForCheck();
      },
      error: () => {}
    });
  }

  private blankDepartmentBudget(): DepartmentBudgetForm {
    return {
      departmentId: null,
      costCenterId: null,
      newCostCenterCode: '',
      newCostCenterName: '',
      fiscalYearId: null,
      voteCode: '',
      description: '',
      category: '',
      budgetAmount: null
    };
  }

  private blankVote(): VoteFormModel {
    return {
      id: null,
      voteCode: '',
      description: '',
      costCenterId: null,
      fiscalYearId: null,
      accountNumber: '',
      chartVoteCode: '',
      programme: '',
      subProgramme: '',
      category: '',
      subCategory: '',
      budgetAmount: 0,
      status: 'ACTIVE',
      notes: ''
    };
  }

  private blankLedger(): LedgerFormModel {
    const today = new Date();
    const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    return { type: 'CREDIT', amount: null, description: '', source: 'MANUAL', status: 'POSTED', transactionDate: iso };
  }

  private trimOrNull(value: string | null | undefined): string | null {
    const trimmed = (value || '').trim();
    return trimmed ? trimmed : null;
  }

  private errorMessage(err: unknown, fallback: string): string {
    const error = err as { error?: { message?: string }; message?: string };
    return error?.error?.message || error?.message || fallback;
  }
}
