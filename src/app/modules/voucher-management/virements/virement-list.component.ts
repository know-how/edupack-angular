import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { VoucherService } from '../services/voucher.service';
import { FinancialVoteLine, VoucherVirement } from '../interfaces/voucher.interfaces';

type VirementForm = {
  amount: number | null;
  debitVoteCode: string;
  creditVoteCode: string;
  description: string;
  authorisedBy: string;
};

@Component({
  selector: 'app-virement-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DataGridComponent, BreadcrumbComponent, WindowModalComponent],
  template: `
    <main class="pageWrapper virement-page">
      <app-breadcrumb title="Virements" [breadcrumb]="['Voucher Management', 'Virements']"></app-breadcrumb>

      <app-data-grid
        [data]="virements"
        [columnHeaders]="tableColumns"
        [actions]="tableActions"
        [createButton]="createButtons"
        [contextMenuOnly]="true"
        [virtualScroll]="false"
        [totalElements]="virements.length"
        [pageSize]="50"
        [pageIndex]="0"
        (openCreateModal)="openVirementModal()">
      </app-data-grid>
    </main>

    @if (virementModalOpen) {
      <app-window-modal title="New Virement" subtitle="Voucher Management" icon="ti-exchange-vertical"
        width="760px" height="auto" (closeEvent)="closeVirementModal()">
        <div class="nm-form">
          <div class="nm-grid">
            <div class="nm-field">
              <label class="nm-label" for="virementAmount">Amount<span class="nm-required">*</span></label>
              <input id="virementAmount" class="nm-input" type="number" min="0" step="0.01"
                [(ngModel)]="virementForm.amount" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="virementAuthorisedBy">Authorised by</label>
              <input id="virementAuthorisedBy" class="nm-input" [(ngModel)]="virementForm.authorisedBy" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="debitVoteCode">Debit vote line (source)</label>
              <select id="debitVoteCode" class="nm-select" [(ngModel)]="virementForm.debitVoteCode">
                <option value="">Select vote line</option>
                @for (vote of financialVoteLines; track vote.id ?? $index) {
                <option [value]="vote.voteCode">{{ vote.voteCode }} | {{ vote.description }} | Balance {{ vote.availableBalance ?? 0 }}</option>
                }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label" for="creditVoteCode">Credit vote line (destination)</label>
              <select id="creditVoteCode" class="nm-select" [(ngModel)]="virementForm.creditVoteCode">
                <option value="">Select vote line</option>
                @for (vote of financialVoteLines; track vote.id ?? $index) {
                <option [value]="vote.voteCode">{{ vote.voteCode }} | {{ vote.description }} | Balance {{ vote.availableBalance ?? 0 }}</option>
                }
              </select>
            </div>
            <div class="nm-field nm-span-2">
              <label class="nm-label" for="virementDescription">Description</label>
              <textarea id="virementDescription" class="nm-textarea" rows="2"
                [(ngModel)]="virementForm.description"></textarea>
            </div>
          </div>
        </div>
        <div footer class="virement-footer">
          <button type="button" class="virement-btn ghost" (click)="closeVirementModal()">Cancel</button>
          <button type="button" class="virement-btn primary" [disabled]="virementSaving" (click)="saveVirement()">
            {{ virementSaving ? 'Creating...' : 'Create virement' }}
          </button>
        </div>
      </app-window-modal>
    }
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .virement-page { display: flex; flex-direction: column; gap: 14px; }
    .virement-footer { display: flex; justify-content: flex-end; gap: 8px; }
    .virement-btn { display: inline-flex; align-items: center; justify-content: center; height: 36px; padding: 0 15px; border-radius: 9px; border: 1px solid var(--border-glass); background: rgba(255, 255, 255, 0.04); color: var(--text-primary); font-size: 12px; font-weight: 650; cursor: pointer; }
    .virement-btn.primary { border-color: transparent; background: linear-gradient(135deg, #22d3ee, #3b82f6); color: #fff; }
    .virement-btn.ghost { background: transparent; color: var(--text-secondary); }
    .virement-btn:disabled { opacity: 0.55; cursor: not-allowed; }
  `],
})
export class VirementListComponent implements OnInit {
  private readonly voucherService = inject(VoucherService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  virements: VoucherVirement[] = [];
  financialVoteLines: FinancialVoteLine[] = [];
  virementModalOpen = false;
  virementSaving = false;
  virementForm: VirementForm = this.emptyVirementForm();

  readonly tableColumns: TableColumnHeader[] = [
    { value: 'amount', header: 'Amount' },
    { value: 'debitVoteCode', header: 'Debit Vote Code' },
    { value: 'creditVoteCode', header: 'Credit Vote Code' },
    { value: 'description', header: 'Description' },
    { value: 'status', header: 'Status', dataType: 'status' },
  ];

  readonly tableActions: TableActionInterface[] = [
    { label: 'Approve', icon: 'check_circle', color: 'primary', function: row => void this.approve(row as VoucherVirement) },
    { label: 'Reject', icon: 'cancel', color: 'warn', function: row => void this.reject(row as VoucherVirement) },
  ];

  readonly createButtons: CreateButtonInterface[] = [
    { label: 'New Virement', icon: 'add', modalId: 'virement', function: () => {} },
  ];

  ngOnInit(): void {
    this.loadVirements();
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

  loadVirements(): void {
    this.voucherService.listVirements().subscribe({
      next: virements => {
        this.virements = virements ?? [];
        this.cdr.markForCheck();
      },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not load virements')),
    });
  }

  openVirementModal(): void {
    this.virementForm = this.emptyVirementForm();
    this.virementModalOpen = true;
    this.loadFinancialVoteLines();
  }

  closeVirementModal(): void {
    this.virementModalOpen = false;
  }

  saveVirement(): void {
    if (this.virementForm.amount == null || this.virementForm.amount <= 0) {
      this.notifications.showWarning('Enter an amount greater than zero');
      return;
    }
    if (!this.virementForm.debitVoteCode || !this.virementForm.creditVoteCode) {
      this.notifications.showWarning('Select both debit and credit vote lines');
      return;
    }
    if (this.virementForm.debitVoteCode === this.virementForm.creditVoteCode) {
      this.notifications.showWarning('Debit and credit vote lines must be different');
      return;
    }
    this.virementSaving = true;
    this.voucherService
      .createVirement({
        amount: this.virementForm.amount,
        debitVoteCode: this.virementForm.debitVoteCode || null,
        creditVoteCode: this.virementForm.creditVoteCode || null,
        description: this.virementForm.description || null,
        authorisedBy: this.virementForm.authorisedBy || null,
      })
      .subscribe({
        next: () => {
          this.virementSaving = false;
          this.virementModalOpen = false;
          this.notifications.showSuccess('Virement created');
          this.loadVirements();
        },
        error: (error: unknown) => {
          this.virementSaving = false;
          this.notifications.showError(this.errorMessage(error, 'Could not create virement'));
        },
      });
  }

  async approve(virement: VoucherVirement): Promise<void> {
    if (virement.status !== 'PENDING') {
      this.notifications.showWarning('Only PENDING virements can be approved');
      return;
    }
    if (!virement.id) {
      return;
    }
    const authorisedBy = await this.notifications.prompt('Approve virement', 'Authorised by', '', 'Your name');
    if (!authorisedBy || !authorisedBy.trim()) {
      return;
    }
    this.voucherService.approveVirement(virement.id, { authorisedBy: authorisedBy.trim() }).subscribe({
      next: () => {
        this.notifications.showSuccess('Virement approved');
        this.loadVirements();
      },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not approve virement')),
    });
  }

  async reject(virement: VoucherVirement): Promise<void> {
    if (virement.status !== 'PENDING') {
      this.notifications.showWarning('Only PENDING virements can be rejected');
      return;
    }
    if (!virement.id) {
      return;
    }
    const authorisedBy = await this.notifications.prompt('Reject virement', 'Authorised by', '', 'Your name');
    if (!authorisedBy || !authorisedBy.trim()) {
      return;
    }
    this.voucherService.rejectVirement(virement.id, { authorisedBy: authorisedBy.trim() }).subscribe({
      next: () => {
        this.notifications.showSuccess('Virement rejected');
        this.loadVirements();
      },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not reject virement')),
    });
  }

  private emptyVirementForm(): VirementForm {
    return { amount: null, debitVoteCode: '', creditVoteCode: '', description: '', authorisedBy: '' };
  }

  private errorMessage(error: unknown, fallback: string): string {
    const message = (error as { error?: { message?: string } })?.error?.message;
    return message || fallback;
  }
}
