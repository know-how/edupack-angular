import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { VoucherService } from '../services/voucher.service';
import {
  AddVoucherAttachmentRequest,
  FinancialVoteLine,
  RequestVoucherBankChangeRequest,
  Voucher,
  VoucherAttachment,
  VoucherBankChange,
  VoucherHistory,
} from '../interfaces/voucher.interfaces';

type DirectVoucherForm = {
  dateRequested: string;
  description: string;
  initiator: string;
  category: string;
  beneficiary: string;
  beneficiaryAccount: string;
  voteCode: string;
  sourceAccount: string;
  hasTax: string;
  voucherAmount: number | null;
};

type OrderVoucherForm = {
  orderNo: number | null;
  voucherAmount: number | null;
  beneficiary: string;
  voteCode: string;
  sourceAccount: string;
  hasTax: string;
};

type PaymentForm = {
  amount: number | null;
  paymentDate: string;
  sourceAccount: string;
  reference: string;
  paidBy: string;
};

type AttachmentForm = {
  attachmentType: string;
  path: string;
  notes: string;
};

type BankChangeForm = {
  oldAccount: string;
  newAccount: string;
  requestedBy: string;
  notes: string;
};

type DecisionMode = 'approve' | 'reject';

const todayIso = (): string => new Date().toISOString().substring(0, 10);

const VOUCHER_STATUSES = ['PENDING', 'APPROVED', 'REJECTED', 'PAID', 'REVERSED'];

@Component({
  selector: 'app-voucher-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DataGridComponent, BreadcrumbComponent, WindowModalComponent],
  template: `
    <main class="pageWrapper voucher-page">
      <app-breadcrumb title="Vouchers" [breadcrumb]="['Voucher Management', 'Vouchers']"></app-breadcrumb>

      <app-data-grid
        [data]="vouchers"
        [columnHeaders]="tableColumns"
        [actions]="tableActions"
        [createButton]="createButtons"
        [filterFields]="filterFields"
        [serverSideFiltering]="true"
        [contextMenuOnly]="true"
        [loading]="isLoading"
        [totalElements]="totalElements"
        [pageSize]="pageSize"
        [pageIndex]="pageIndex"
        [currentSort]="currentSort"
        (openCreateModal)="openCreateModal($event)"
        (filterChange)="onFilterChange($event)"
        (searchInput)="onSearchInput($event)"
        (pageChange)="onPageChange($event)"
        (sortChange)="onSortChange($event)">
      </app-data-grid>
    </main>

    @if (directModalOpen) {
      <app-window-modal title="New Direct Voucher" subtitle="Voucher Management" icon="ti-receipt"
        width="860px" height="auto" (closeEvent)="closeDirectModal()">
        <div class="nm-form">
          <div class="nm-grid nm-grid-3">
            <div class="nm-field">
              <label class="nm-label" for="directDate">Date requested<span class="nm-required">*</span></label>
              <input id="directDate" class="nm-input" type="date" [(ngModel)]="directForm.dateRequested" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="directInitiator">Initiator</label>
              <input id="directInitiator" class="nm-input" [(ngModel)]="directForm.initiator" placeholder="Requesting officer" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="directCategory">Category</label>
              <input id="directCategory" class="nm-input" [(ngModel)]="directForm.category" placeholder="e.g. Travel" />
            </div>
            <div class="nm-field nm-span-3">
              <label class="nm-label" for="directDescription">Description</label>
              <textarea id="directDescription" class="nm-textarea" rows="2"
                [(ngModel)]="directForm.description" placeholder="Purpose of this voucher"></textarea>
            </div>
            <div class="nm-field">
              <label class="nm-label" for="directBeneficiary">Beneficiary</label>
              <input id="directBeneficiary" class="nm-input" [(ngModel)]="directForm.beneficiary" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="directBeneficiaryAccount">Beneficiary account</label>
              <input id="directBeneficiaryAccount" class="nm-input" [(ngModel)]="directForm.beneficiaryAccount" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="directVoteCode">Vote line<span class="nm-required">*</span></label>
              <select id="directVoteCode" class="nm-select" [(ngModel)]="directForm.voteCode">
                <option value="">Select vote line</option>
                @for (vote of financialVoteLines; track vote.id ?? $index) {
                <option [value]="vote.voteCode">{{ vote.voteCode }} | {{ vote.description }} | Balance {{ vote.availableBalance ?? 0 }}</option>
                }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label" for="directSourceAccount">Source account</label>
              <input id="directSourceAccount" class="nm-input" [(ngModel)]="directForm.sourceAccount" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="directHasTax">Has tax</label>
              <select id="directHasTax" class="nm-select" [(ngModel)]="directForm.hasTax">
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label" for="directAmount">Voucher amount<span class="nm-required">*</span></label>
              <input id="directAmount" class="nm-input" type="number" min="0" step="0.01"
                [(ngModel)]="directForm.voucherAmount" />
            </div>
          </div>
        </div>
        <div footer class="voucher-footer">
          <button type="button" class="voucher-btn ghost" (click)="closeDirectModal()">Cancel</button>
          <button type="button" class="voucher-btn primary" [disabled]="directSaving" (click)="submitDirect()">
            {{ directSaving ? 'Creating...' : 'Create voucher' }}
          </button>
        </div>
      </app-window-modal>
    }

    @if (orderModalOpen) {
      <app-window-modal title="Voucher From Order" subtitle="Voucher Management" icon="ti-shopping-cart"
        width="820px" height="auto" (closeEvent)="closeOrderModal()">
        <div class="nm-form">
          <div class="nm-grid nm-grid-3">
            <div class="nm-field">
              <label class="nm-label" for="orderNo">Order number<span class="nm-required">*</span></label>
              <input id="orderNo" class="nm-input" type="number" min="1" [(ngModel)]="orderForm.orderNo" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="orderAmount">Amount<span class="nm-required">*</span></label>
              <input id="orderAmount" class="nm-input" type="number" min="0" step="0.01"
                [(ngModel)]="orderForm.voucherAmount" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="orderHasTax">Has tax</label>
              <select id="orderHasTax" class="nm-select" [(ngModel)]="orderForm.hasTax">
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
            </div>
            <div class="nm-field nm-span-2">
              <label class="nm-label" for="orderBeneficiary">Supplier / Beneficiary<span class="nm-required">*</span></label>
              <input id="orderBeneficiary" class="nm-input" [(ngModel)]="orderForm.beneficiary" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="orderVoteCode">Vote line<span class="nm-required">*</span></label>
              <select id="orderVoteCode" class="nm-select" [(ngModel)]="orderForm.voteCode">
                <option value="">Select vote line</option>
                @for (vote of financialVoteLines; track vote.id ?? $index) {
                <option [value]="vote.voteCode">{{ vote.voteCode }} | {{ vote.description }} | Balance {{ vote.availableBalance ?? 0 }}</option>
                }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label" for="orderSourceAccount">Source account</label>
              <input id="orderSourceAccount" class="nm-input" [(ngModel)]="orderForm.sourceAccount" />
            </div>
          </div>
        </div>
        <div footer class="voucher-footer">
          <button type="button" class="voucher-btn ghost" (click)="closeOrderModal()">Cancel</button>
          <button type="button" class="voucher-btn primary" [disabled]="orderSaving" (click)="submitOrder()">
            {{ orderSaving ? 'Creating...' : 'Create from order' }}
          </button>
        </div>
      </app-window-modal>
    }

    @if (decisionModalOpen) {
      <app-window-modal [title]="decisionMode === 'approve' ? 'Approve Voucher' : 'Reject Voucher'"
        [subtitle]="decisionVoucher?.voucherNumber || ('Voucher #' + (decisionVoucher?.id ?? ''))"
        icon="ti-check-box" width="560px" height="auto" (closeEvent)="closeDecisionModal()">
        <div class="nm-form">
          <div class="nm-field">
            <label class="nm-label" for="decisionApprover">Approver<span class="nm-required">*</span></label>
            <input id="decisionApprover" class="nm-input" [(ngModel)]="decisionApprover" placeholder="Your name" />
          </div>
          <div class="nm-field">
            <label class="nm-label" for="decisionComment">Comment</label>
            <textarea id="decisionComment" class="nm-textarea" rows="3" [(ngModel)]="decisionComment"></textarea>
          </div>
        </div>
        <div footer class="voucher-footer">
          <button type="button" class="voucher-btn ghost" (click)="closeDecisionModal()">Cancel</button>
          <button type="button" class="voucher-btn primary" [disabled]="decisionSaving" (click)="submitDecision()">
            {{ decisionMode === 'approve' ? 'Approve' : 'Reject' }}
          </button>
        </div>
      </app-window-modal>
    }

    @if (payModalOpen) {
      <app-window-modal title="Pay Voucher"
        [subtitle]="payVoucherTarget?.voucherNumber || ('Voucher #' + (payVoucherTarget?.id ?? ''))"
        icon="ti-wallet" width="720px" height="auto" (closeEvent)="closePayModal()">
        <div class="nm-form">
          <div class="nm-grid">
            <div class="nm-field">
              <label class="nm-label" for="payAmount">Amount<span class="nm-required">*</span></label>
              <input id="payAmount" class="nm-input" type="number" min="0" step="0.01" [(ngModel)]="payForm.amount" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="payDate">Payment date<span class="nm-required">*</span></label>
              <input id="payDate" class="nm-input" type="date" [(ngModel)]="payForm.paymentDate" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="paySourceAccount">Source account</label>
              <input id="paySourceAccount" class="nm-input" [(ngModel)]="payForm.sourceAccount" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="payReference">Reference</label>
              <input id="payReference" class="nm-input" [(ngModel)]="payForm.reference" />
            </div>
            <div class="nm-field nm-span-2">
              <label class="nm-label" for="payPaidBy">Paid by</label>
              <input id="payPaidBy" class="nm-input" [(ngModel)]="payForm.paidBy" />
            </div>
          </div>
        </div>
        <div footer class="voucher-footer">
          <button type="button" class="voucher-btn ghost" (click)="closePayModal()">Cancel</button>
          <button type="button" class="voucher-btn primary" [disabled]="paySaving" (click)="submitPay()">
            {{ paySaving ? 'Processing...' : 'Pay voucher' }}
          </button>
        </div>
      </app-window-modal>
    }

    @if (historyModalOpen) {
      <app-window-modal title="Voucher History"
        [subtitle]="historyVoucher?.voucherNumber || ('Voucher #' + (historyVoucher?.id ?? ''))"
        icon="ti-time" width="900px" height="auto" (closeEvent)="closeHistoryModal()">
        @if (historyLoading) {
          <p class="voucher-empty">Loading history...</p>
        } @else if (historyRows.length === 0) {
          <p class="voucher-empty">No approval history has been recorded for this voucher.</p>
        } @else {
          <div class="voucher-table-wrap">
            <table class="voucher-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Approver</th>
                  <th>Stage</th>
                  <th>Outcome</th>
                  <th>Comment</th>
                </tr>
              </thead>
              <tbody>
                @for (row of historyRows; track row.id) {
                  <tr>
                    <td>{{ row.actionDate || '-' }}</td>
                    <td>{{ row.approver || '-' }}</td>
                    <td>{{ row.stageId ?? '-' }}</td>
                    <td><span class="voucher-chip">{{ row.outcome || '-' }}</span></td>
                    <td>{{ row.comment || '-' }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
        <div footer class="voucher-footer">
          <button type="button" class="voucher-btn ghost" (click)="closeHistoryModal()">Close</button>
        </div>
      </app-window-modal>
    }

    @if (attachmentsModalOpen) {
      <app-window-modal title="Voucher Attachments"
        [subtitle]="attachmentsVoucher?.voucherNumber || ('Voucher #' + (attachmentsVoucher?.id ?? ''))"
        icon="ti-clip" width="900px" height="auto" (closeEvent)="closeAttachmentsModal()">
        <div class="voucher-section">
          <h4 class="voucher-section-title">Add attachment</h4>
          <div class="nm-grid nm-grid-3">
            <div class="nm-field">
              <label class="nm-label" for="attachmentType">Type</label>
              <input id="attachmentType" class="nm-input" [(ngModel)]="attachmentForm.attachmentType" placeholder="Invoice" />
            </div>
            <div class="nm-field nm-span-2">
              <label class="nm-label" for="attachmentPath">Path / URL<span class="nm-required">*</span></label>
              <input id="attachmentPath" class="nm-input" [(ngModel)]="attachmentForm.path" placeholder="https://... or file path" />
            </div>
            <div class="nm-field nm-span-3">
              <label class="nm-label" for="attachmentNotes">Notes</label>
              <input id="attachmentNotes" class="nm-input" [(ngModel)]="attachmentForm.notes" />
            </div>
          </div>
          <div class="voucher-section-actions">
            <button type="button" class="voucher-btn primary" [disabled]="attachmentSaving" (click)="submitAttachment()">
              {{ attachmentSaving ? 'Adding...' : 'Add attachment' }}
            </button>
          </div>
        </div>
        @if (attachmentsLoading) {
          <p class="voucher-empty">Loading attachments...</p>
        } @else if (attachments.length === 0) {
          <p class="voucher-empty">No attachments yet.</p>
        } @else {
          <div class="voucher-table-wrap">
            <table class="voucher-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Path</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                @for (row of attachments; track row.id) {
                  <tr>
                    <td>{{ row.attachmentType || '-' }}</td>
                    <td class="voucher-break">{{ row.path }}</td>
                    <td>{{ row.notes || '-' }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
        <div footer class="voucher-footer">
          <button type="button" class="voucher-btn ghost" (click)="closeAttachmentsModal()">Close</button>
        </div>
      </app-window-modal>
    }

    @if (bankChangeModalOpen) {
      <app-window-modal title="Bank Account Changes"
        [subtitle]="bankChangeVoucher?.voucherNumber || ('Voucher #' + (bankChangeVoucher?.id ?? ''))"
        icon="ti-credit-card" width="920px" height="auto" (closeEvent)="closeBankChangeModal()">
        <div class="voucher-section">
          <h4 class="voucher-section-title">Request change</h4>
          <div class="nm-grid">
            <div class="nm-field">
              <label class="nm-label" for="bankOldAccount">Old account</label>
              <input id="bankOldAccount" class="nm-input" [(ngModel)]="bankChangeForm.oldAccount" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="bankNewAccount">New account<span class="nm-required">*</span></label>
              <input id="bankNewAccount" class="nm-input" [(ngModel)]="bankChangeForm.newAccount" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="bankRequestedBy">Requested by</label>
              <input id="bankRequestedBy" class="nm-input" [(ngModel)]="bankChangeForm.requestedBy" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="bankNotes">Notes</label>
              <input id="bankNotes" class="nm-input" [(ngModel)]="bankChangeForm.notes" />
            </div>
          </div>
          <div class="voucher-section-actions">
            <button type="button" class="voucher-btn primary" [disabled]="bankChangeSaving" (click)="submitBankChange()">
              {{ bankChangeSaving ? 'Requesting...' : 'Request change' }}
            </button>
          </div>
        </div>

        @if (bankChanges.length === 0) {
          <p class="voucher-empty">No bank change requests captured in this session for this voucher.</p>
        } @else {
          <div class="voucher-table-wrap">
            <table class="voucher-table">
              <thead>
                <tr>
                  <th>Old account</th>
                  <th>New account</th>
                  <th>Requested by</th>
                  <th>Status</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (row of bankChanges; track row.id) {
                  <tr>
                    <td>{{ row.oldAccount || '-' }}</td>
                    <td>{{ row.newAccount || '-' }}</td>
                    <td>{{ row.requestedBy || '-' }}</td>
                    <td><span class="voucher-chip">{{ row.status || '-' }}</span></td>
                    <td>{{ row.notes || '-' }}</td>
                    <td>
                      @if (row.status === 'PENDING') {
                        <div class="voucher-row-actions">
                          <button type="button" class="voucher-btn small" (click)="approveBankChange(row)">Approve</button>
                          <button type="button" class="voucher-btn small danger" (click)="rejectBankChange(row)">Reject</button>
                        </div>
                      } @else {
                        <span class="voucher-muted">{{ row.approvedBy || '-' }}</span>
                      }
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
        <div footer class="voucher-footer">
          <button type="button" class="voucher-btn ghost" (click)="closeBankChangeModal()">Close</button>
        </div>
      </app-window-modal>
    }
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .voucher-page { display: flex; flex-direction: column; gap: 14px; }
    .voucher-footer { display: flex; justify-content: flex-end; gap: 8px; }
    .voucher-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 36px; padding: 0 15px; border-radius: 9px; border: 1px solid var(--border-glass); background: rgba(255, 255, 255, 0.04); color: var(--text-primary); font-size: 12px; font-weight: 650; cursor: pointer; }
    .voucher-btn.primary { border-color: transparent; background: linear-gradient(135deg, #22d3ee, #3b82f6); color: #fff; }
    .voucher-btn.ghost { background: transparent; color: var(--text-secondary); }
    .voucher-btn.small { height: 28px; padding: 0 10px; font-size: 11px; }
    .voucher-btn.danger { color: #f87171; border-color: rgba(239, 68, 68, 0.35); background: transparent; }
    .voucher-btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .voucher-section { display: flex; flex-direction: column; gap: 10px; padding-bottom: 16px; margin-bottom: 14px; border-bottom: 1px solid var(--border-color); }
    .voucher-section-title { margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-secondary); }
    .voucher-section-actions { display: flex; justify-content: flex-end; }
    .voucher-table-wrap { max-height: 340px; overflow: auto; border: 1px solid var(--border-glass); border-radius: 10px; }
    .voucher-table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    .voucher-table th { position: sticky; top: 0; z-index: 1; padding: 9px 11px; text-align: left; font-size: 9px; letter-spacing: 0.07em; text-transform: uppercase; color: var(--text-tertiary); background: rgba(13, 31, 58, 0.96); border-bottom: 1px solid var(--border-color); }
    .voucher-table td { padding: 9px 11px; vertical-align: top; color: var(--text-primary); border-bottom: 1px solid var(--border-color); }
    .voucher-table tr:last-child td { border-bottom: none; }
    .voucher-break { word-break: break-all; }
    .voucher-chip { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 999px; background: rgba(34, 211, 238, 0.12); color: #7dd3fc; font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
    .voucher-empty { margin: 0; padding: 18px; border: 1px dashed var(--border-glass); border-radius: 10px; color: var(--text-tertiary); font-size: 11.5px; text-align: center; }
    .voucher-muted { color: var(--text-tertiary); font-size: 10.5px; }
    .voucher-row-actions { display: flex; gap: 6px; }
  `],
})
export class VoucherListComponent implements OnInit, OnDestroy {
  private readonly voucherService = inject(VoucherService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroy$ = new Subject<void>();
  private readonly searchSubject = new Subject<string>();

  vouchers: Voucher[] = [];
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  currentSort: string[] = ['id', 'desc'];
  isLoading = false;
  private statusFilter = '';
  private searchQuery = '';

  readonly tableColumns: TableColumnHeader[] = [
    { value: 'voucherNumber', header: 'Voucher #' },
    { value: 'dateRequested', header: 'Date Requested' },
    { value: 'beneficiary', header: 'Beneficiary' },
    { value: 'voucherAmount', header: 'Amount' },
    { value: 'category', header: 'Category' },
    { value: 'status', header: 'Status', dataType: 'status' },
    { value: 'stage.name', header: 'Stage' },
  ];

  readonly tableActions: TableActionInterface[] = [
    { label: 'Approve', icon: 'check_circle', color: 'primary', function: row => this.openDecision(row as Voucher, 'approve') },
    { label: 'Reject', icon: 'cancel', color: 'warn', function: row => this.openDecision(row as Voucher, 'reject') },
    { label: 'Pay', icon: 'payments', color: 'primary', function: row => this.openPay(row as Voucher) },
    { label: 'Reverse', icon: 'undo', color: 'warn', function: row => void this.reverse(row as Voucher) },
    { label: 'History', icon: 'history', color: 'primary', function: row => this.openHistory(row as Voucher) },
    { label: 'Attachments', icon: 'attach_file', color: 'primary', function: row => this.openAttachments(row as Voucher) },
    { label: 'Bank change', icon: 'account_balance', color: 'primary', function: row => this.openBankChanges(row as Voucher) },
  ];

  readonly createButtons: CreateButtonInterface[] = [
    { label: 'New Voucher', icon: 'add', modalId: 'direct', function: () => {} },
    { label: 'From Order', icon: 'receipt_long', modalId: 'order', function: () => {} },
  ];

  readonly filterFields: TableFilterField[] = [
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: VOUCHER_STATUSES.map(status => ({ label: status, value: status })),
      colSpan: 'col-md-3',
    },
  ];

  financialVoteLines: FinancialVoteLine[] = [];

  directModalOpen = false;
  directSaving = false;
  directForm: DirectVoucherForm = this.emptyDirectForm();

  orderModalOpen = false;
  orderSaving = false;
  orderForm: OrderVoucherForm = this.emptyOrderForm();

  decisionModalOpen = false;
  decisionSaving = false;
  decisionMode: DecisionMode = 'approve';
  decisionVoucher: Voucher | null = null;
  decisionApprover = '';
  decisionComment = '';

  payModalOpen = false;
  paySaving = false;
  payVoucherTarget: Voucher | null = null;
  payForm: PaymentForm = this.emptyPaymentForm();

  historyModalOpen = false;
  historyLoading = false;
  historyVoucher: Voucher | null = null;
  historyRows: VoucherHistory[] = [];

  attachmentsModalOpen = false;
  attachmentsLoading = false;
  attachmentSaving = false;
  attachmentsVoucher: Voucher | null = null;
  attachments: VoucherAttachment[] = [];
  attachmentForm: AttachmentForm = this.emptyAttachmentForm();

  bankChangeModalOpen = false;
  bankChangeSaving = false;
  bankChangeVoucher: Voucher | null = null;
  bankChanges: VoucherBankChange[] = [];
  bankChangeForm: BankChangeForm = this.emptyBankChangeForm();
  private readonly bankChangesByVoucher = new Map<number, VoucherBankChange[]>();

  ngOnInit(): void {
    this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe(term => {
        this.searchQuery = term;
        this.pageIndex = 0;
        this.loadData();
      });
    this.loadData();
    this.loadFinancialVoteLines();
  }

  private loadFinancialVoteLines(): void {
    this.voucherService.listFinancialVoteLines().subscribe({
      next: lines => {
        this.financialVoteLines = lines ?? [];
        this.cdr.markForCheck();
      },
      error: () => {
        this.financialVoteLines = [];
      },
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadData(): void {
    this.isLoading = true;
    this.voucherService
      .listVouchers(this.pageIndex, this.pageSize, this.statusFilter, this.searchQuery, this.currentSort)
      .subscribe({
        next: page => {
          this.vouchers = page.content ?? [];
          this.totalElements = page.totalElements ?? this.vouchers.length;
          if (page.size) {
            this.pageSize = page.size;
          }
          if (page.number != null) {
            this.pageIndex = page.number;
          }
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (error: unknown) => {
          this.isLoading = false;
          this.notifications.showError(this.errorMessage(error, 'Could not load vouchers'));
          this.cdr.markForCheck();
        },
      });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }

  onSortChange(event: Sort): void {
    this.currentSort = event.direction ? [event.active, event.direction] : ['id', 'desc'];
    this.pageIndex = 0;
    this.loadData();
  }

  onSearchInput(term: string): void {
    this.searchSubject.next(term);
  }

  onFilterChange(filters: Record<string, unknown>): void {
    this.statusFilter = String(filters['status'] ?? '');
    this.pageIndex = 0;
    this.loadData();
  }

  openCreateModal(actionId: string): void {
    if (actionId === 'order') {
      this.openOrderModal();
    } else {
      this.openDirectModal();
    }
  }

  openDirectModal(): void {
    this.directForm = this.emptyDirectForm();
    this.directModalOpen = true;
    this.loadFinancialVoteLines();
  }

  closeDirectModal(): void {
    this.directModalOpen = false;
  }

  submitDirect(): void {
    if (!this.directForm.dateRequested) {
      this.notifications.showWarning('Select the date requested');
      return;
    }
    if (this.directForm.voucherAmount == null || this.directForm.voucherAmount <= 0) {
      this.notifications.showWarning('Enter a voucher amount greater than zero');
      return;
    }
    if (!this.directForm.voteCode) {
      this.notifications.showWarning('Select a vote line');
      return;
    }
    const selectedVote = this.financialVoteLines.find(vote => vote.voteCode === this.directForm.voteCode);
    if (selectedVote && Number(selectedVote.availableBalance ?? 0) < this.directForm.voucherAmount) {
      this.notifications.showWarning(
        `Voucher amount exceeds the available balance (${Number(selectedVote.availableBalance ?? 0).toFixed(2)}) on vote line ${selectedVote.voteCode}`
      );
      return;
    }
    this.directSaving = true;
    this.voucherService
      .createDirectVoucher({
        dateRequested: this.directForm.dateRequested,
        description: this.directForm.description || null,
        initiator: this.directForm.initiator || null,
        category: this.directForm.category || null,
        beneficiary: this.directForm.beneficiary || null,
        beneficiaryAccount: this.directForm.beneficiaryAccount || null,
        voteCode: this.directForm.voteCode || null,
        sourceAccount: this.directForm.sourceAccount || null,
        hasTax: this.directForm.hasTax || null,
        voucherAmount: this.directForm.voucherAmount,
      })
      .subscribe({
        next: () => {
          this.directSaving = false;
          this.directModalOpen = false;
          this.notifications.showSuccess('Voucher created and routed for approval');
          this.loadData();
        },
        error: (error: unknown) => {
          this.directSaving = false;
          this.notifications.showError(this.errorMessage(error, 'Could not create voucher'));
        },
      });
  }

  openOrderModal(): void {
    this.orderForm = this.emptyOrderForm();
    this.orderModalOpen = true;
    this.loadFinancialVoteLines();
  }

  closeOrderModal(): void {
    this.orderModalOpen = false;
  }

  submitOrder(): void {
    if (this.orderForm.orderNo == null || this.orderForm.orderNo <= 0) {
      this.notifications.showWarning('Enter a valid order number');
      return;
    }
    if (this.orderForm.voucherAmount == null || this.orderForm.voucherAmount <= 0) {
      this.notifications.showWarning('Enter an amount greater than zero');
      return;
    }
    if (!this.orderForm.voteCode) {
      this.notifications.showWarning('Select a vote line');
      return;
    }
    const selectedVote = this.financialVoteLines.find(vote => vote.voteCode === this.orderForm.voteCode);
    if (selectedVote && Number(selectedVote.availableBalance ?? 0) < this.orderForm.voucherAmount) {
      this.notifications.showWarning(
        `Voucher amount exceeds the available balance (${Number(selectedVote.availableBalance ?? 0).toFixed(2)}) on vote line ${selectedVote.voteCode}`
      );
      return;
    }
    this.orderSaving = true;
    this.voucherService
      .createOrderVoucher({
        orderNo: this.orderForm.orderNo,
        voucherAmount: this.orderForm.voucherAmount,
        beneficiary: this.orderForm.beneficiary || null,
        voteCode: this.orderForm.voteCode || null,
        sourceAccount: this.orderForm.sourceAccount || null,
        hasTax: this.orderForm.hasTax || null,
      })
      .subscribe({
        next: () => {
          this.orderSaving = false;
          this.orderModalOpen = false;
          this.notifications.showSuccess('Order voucher created and routed for approval');
          this.loadData();
        },
        error: (error: unknown) => {
          this.orderSaving = false;
          this.notifications.showError(this.errorMessage(error, 'Could not create order voucher'));
        },
      });
  }

  openDecision(voucher: Voucher, mode: DecisionMode): void {
    if (voucher.status !== 'PENDING') {
      this.notifications.showWarning('Only PENDING vouchers can be approved or rejected');
      return;
    }
    this.decisionVoucher = voucher;
    this.decisionMode = mode;
    this.decisionApprover = '';
    this.decisionComment = '';
    this.decisionModalOpen = true;
  }

  closeDecisionModal(): void {
    this.decisionModalOpen = false;
  }

  submitDecision(): void {
    const voucher = this.decisionVoucher;
    const approver = this.decisionApprover.trim();
    const voucherId = voucher?.id;
    if (!voucherId) {
      return;
    }
    if (!approver) {
      this.notifications.showWarning('An approver is required');
      return;
    }
    this.decisionSaving = true;
    const request = { approver, comment: this.decisionComment.trim() || null };
    const call = this.decisionMode === 'approve'
      ? this.voucherService.approveVoucher(voucherId, request)
      : this.voucherService.rejectVoucher(voucherId, request);
    call.subscribe({
      next: () => {
        this.decisionSaving = false;
        this.decisionModalOpen = false;
        this.notifications.showSuccess(this.decisionMode === 'approve' ? 'Voucher approved' : 'Voucher rejected');
        this.loadData();
      },
      error: (error: unknown) => {
        this.decisionSaving = false;
        this.notifications.showError(this.errorMessage(error, 'Could not update voucher'));
      },
    });
  }

  openPay(voucher: Voucher): void {
    if (voucher.status !== 'APPROVED') {
      this.notifications.showWarning('Only APPROVED vouchers can be paid');
      return;
    }
    this.payVoucherTarget = voucher;
    this.payForm = {
      amount: voucher.voucherAmount ?? null,
      paymentDate: todayIso(),
      sourceAccount: voucher.sourceAccount ?? '',
      reference: '',
      paidBy: '',
    };
    this.payModalOpen = true;
  }

  closePayModal(): void {
    this.payModalOpen = false;
  }

  submitPay(): void {
    const voucher = this.payVoucherTarget;
    const voucherId = voucher?.id;
    if (!voucherId) {
      return;
    }
    if (this.payForm.amount == null || this.payForm.amount <= 0) {
      this.notifications.showWarning('Enter a payment amount greater than zero');
      return;
    }
    if (!this.payForm.paymentDate) {
      this.notifications.showWarning('Select the payment date');
      return;
    }
    this.paySaving = true;
    this.voucherService
      .payVoucher(voucherId, {
        amount: this.payForm.amount,
        paymentDate: this.payForm.paymentDate,
        sourceAccount: this.payForm.sourceAccount || null,
        reference: this.payForm.reference || null,
        paidBy: this.payForm.paidBy || null,
      })
      .subscribe({
        next: () => {
          this.paySaving = false;
          this.payModalOpen = false;
          this.notifications.showSuccess('Voucher paid and voucher number allocated');
          this.loadData();
        },
        error: (error: unknown) => {
          this.paySaving = false;
          this.notifications.showError(this.errorMessage(error, 'Could not pay voucher'));
        },
      });
  }

  async reverse(voucher: Voucher): Promise<void> {
    if (voucher.status !== 'APPROVED') {
      this.notifications.showWarning('Only APPROVED vouchers can be reversed');
      return;
    }
    if (!voucher.id) {
      return;
    }
    const confirmed = await this.notifications.confirm(
      'Reverse voucher?',
      `Reverse voucher ${voucher.voucherNumber || '#' + voucher.id}? This cannot be undone.`,
      'Reverse'
    );
    if (!confirmed) {
      return;
    }
    const actor = await this.notifications.prompt('Reverse voucher', 'Actor', '', 'Your name');
    if (!actor || !actor.trim()) {
      this.notifications.showWarning('An actor is required');
      return;
    }
    this.voucherService.reverseVoucher(voucher.id, actor.trim()).subscribe({
      next: () => {
        this.notifications.showSuccess('Voucher reversed');
        this.loadData();
      },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not reverse voucher')),
    });
  }

  openHistory(voucher: Voucher): void {
    if (!voucher.id) {
      return;
    }
    this.historyVoucher = voucher;
    this.historyRows = [];
    this.historyLoading = true;
    this.historyModalOpen = true;
    this.voucherService.getHistory(voucher.id).subscribe({
      next: rows => {
        this.historyRows = rows ?? [];
        this.historyLoading = false;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.historyLoading = false;
        this.notifications.showError(this.errorMessage(error, 'Could not load voucher history'));
        this.cdr.markForCheck();
      },
    });
  }

  closeHistoryModal(): void {
    this.historyModalOpen = false;
  }

  openAttachments(voucher: Voucher): void {
    if (!voucher.id) {
      return;
    }
    this.attachmentsVoucher = voucher;
    this.attachments = [];
    this.attachmentForm = this.emptyAttachmentForm();
    this.attachmentsModalOpen = true;
    this.loadAttachments(voucher.id);
  }

  closeAttachmentsModal(): void {
    this.attachmentsModalOpen = false;
  }

  submitAttachment(): void {
    const voucher = this.attachmentsVoucher;
    const voucherId = voucher?.id;
    if (!voucherId) {
      return;
    }
    if (!this.attachmentForm.path.trim()) {
      this.notifications.showWarning('An attachment path is required');
      return;
    }
    const request: AddVoucherAttachmentRequest = {
      attachmentType: this.attachmentForm.attachmentType || null,
      path: this.attachmentForm.path.trim(),
      notes: this.attachmentForm.notes || null,
    };
    this.attachmentSaving = true;
    this.voucherService.addAttachment(voucherId, request).subscribe({
      next: attachment => {
        this.attachments = [attachment, ...this.attachments];
        this.attachmentForm = this.emptyAttachmentForm();
        this.attachmentSaving = false;
        this.notifications.showSuccess('Attachment added');
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.attachmentSaving = false;
        this.notifications.showError(this.errorMessage(error, 'Could not add attachment'));
      },
    });
  }

  private loadAttachments(voucherId: number): void {
    this.attachmentsLoading = true;
    this.voucherService.listAttachments(voucherId).subscribe({
      next: rows => {
        this.attachments = rows ?? [];
        this.attachmentsLoading = false;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.attachmentsLoading = false;
        this.notifications.showError(this.errorMessage(error, 'Could not load attachments'));
        this.cdr.markForCheck();
      },
    });
  }

  openBankChanges(voucher: Voucher): void {
    if (!voucher.id) {
      return;
    }
    this.bankChangeVoucher = voucher;
    this.bankChanges = [...(this.bankChangesByVoucher.get(voucher.id) ?? [])];
    this.bankChangeForm = {
      oldAccount: voucher.sourceAccount ?? '',
      newAccount: '',
      requestedBy: '',
      notes: '',
    };
    this.bankChangeModalOpen = true;
  }

  closeBankChangeModal(): void {
    this.bankChangeModalOpen = false;
  }

  submitBankChange(): void {
    const voucher = this.bankChangeVoucher;
    const voucherId = voucher?.id;
    if (!voucherId) {
      return;
    }
    if (!this.bankChangeForm.newAccount.trim()) {
      this.notifications.showWarning('Enter the new bank account');
      return;
    }
    const request: RequestVoucherBankChangeRequest = {
      oldAccount: this.bankChangeForm.oldAccount || null,
      newAccount: this.bankChangeForm.newAccount.trim(),
      requestedBy: this.bankChangeForm.requestedBy || null,
      notes: this.bankChangeForm.notes || null,
    };
    this.bankChangeSaving = true;
    this.voucherService.requestBankChange(voucherId, request).subscribe({
      next: change => {
        this.bankChanges = [change, ...this.bankChanges];
        this.bankChangesByVoucher.set(voucherId, [...this.bankChanges]);
        this.bankChangeForm = {
          oldAccount: voucher?.sourceAccount ?? change.oldAccount ?? '',
          newAccount: '',
          requestedBy: '',
          notes: '',
        };
        this.bankChangeSaving = false;
        this.notifications.showSuccess('Bank change requested');
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.bankChangeSaving = false;
        this.notifications.showError(this.errorMessage(error, 'Could not request bank change'));
      },
    });
  }

  async approveBankChange(change: VoucherBankChange): Promise<void> {
    if (!change.id) {
      return;
    }
    const approvedBy = await this.notifications.prompt('Approve bank change', 'Approved by', '', 'Your name');
    if (!approvedBy || !approvedBy.trim()) {
      return;
    }
    this.voucherService.approveBankChange(change.id, approvedBy.trim()).subscribe({
      next: updated => {
        this.replaceBankChange(updated);
        this.notifications.showSuccess('Bank change approved');
      },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not approve bank change')),
    });
  }

  async rejectBankChange(change: VoucherBankChange): Promise<void> {
    if (!change.id) {
      return;
    }
    const approvedBy = await this.notifications.prompt('Reject bank change', 'Rejected by', '', 'Your name');
    if (!approvedBy || !approvedBy.trim()) {
      return;
    }
    this.voucherService.rejectBankChange(change.id, approvedBy.trim()).subscribe({
      next: updated => {
        this.replaceBankChange(updated);
        this.notifications.showSuccess('Bank change rejected');
      },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not reject bank change')),
    });
  }

  private replaceBankChange(updated: VoucherBankChange): void {
    this.bankChanges = this.bankChanges.map(row => (row.id === updated.id ? updated : row));
    const voucherId = this.bankChangeVoucher?.id;
    if (voucherId) {
      this.bankChangesByVoucher.set(voucherId, [...this.bankChanges]);
    }
    this.cdr.markForCheck();
  }

  private emptyDirectForm(): DirectVoucherForm {
    return {
      dateRequested: todayIso(),
      description: '',
      initiator: '',
      category: '',
      beneficiary: '',
      beneficiaryAccount: '',
      voteCode: '',
      sourceAccount: '',
      hasTax: 'No',
      voucherAmount: null,
    };
  }

  private emptyOrderForm(): OrderVoucherForm {
    return {
      orderNo: null,
      voucherAmount: null,
      beneficiary: '',
      voteCode: '',
      sourceAccount: '',
      hasTax: 'No',
    };
  }

  private emptyPaymentForm(): PaymentForm {
    return {
      amount: null,
      paymentDate: todayIso(),
      sourceAccount: '',
      reference: '',
      paidBy: '',
    };
  }

  private emptyAttachmentForm(): AttachmentForm {
    return { attachmentType: '', path: '', notes: '' };
  }

  private emptyBankChangeForm(): BankChangeForm {
    return { oldAccount: '', newAccount: '', requestedBy: '', notes: '' };
  }

  private errorMessage(error: unknown, fallback: string): string {
    const message = (error as { error?: { message?: string } })?.error?.message;
    return message || fallback;
  }
}
