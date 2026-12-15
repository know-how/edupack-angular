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
import { FinancialVoteLine, VoucherClassification } from '../interfaces/voucher.interfaces';

type SettingsTab = 'classifications' | 'votes';

type ClassificationForm = {
  title: string;
  status: string;
};

@Component({
  selector: 'app-voucher-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, DataGridComponent, BreadcrumbComponent, WindowModalComponent],
  template: `
    <main class="pageWrapper settings-page">
      <app-breadcrumb title="Voucher Settings" [breadcrumb]="['Voucher Management', 'Settings']"></app-breadcrumb>

      <nav class="settings-tabs" aria-label="Voucher settings sections">
        <button type="button" class="settings-tab" [class.active]="activeTab === 'classifications'"
          (click)="switchTab('classifications')">
          <span class="material-icons">category</span>Classifications
        </button>
        <button type="button" class="settings-tab" [class.active]="activeTab === 'votes'"
          (click)="switchTab('votes')">
          <span class="material-icons">account_balance_wallet</span>Vote Codes
        </button>
      </nav>

      @if (activeTab === 'classifications') {
        <app-data-grid
          [data]="classifications"
          [columnHeaders]="classificationColumns"
          [actions]="noActions"
          [createButton]="classificationCreateButtons"
          [contextMenuOnly]="true"
          [virtualScroll]="false"
          [totalElements]="classifications.length"
          [pageSize]="50"
          [pageIndex]="0"
          (openCreateModal)="openClassificationModal()">
        </app-data-grid>
      } @else {
        <div class="settings-note">
          Vote lines (vote codes) are created and maintained in Financials &gt; Vote Lines and are shared with
          Voucher Management and Procurement.
        </div>
        <app-data-grid
          [data]="votes"
          [columnHeaders]="voteColumns"
          [actions]="noActions"
          [virtualScroll]="false"
          [totalElements]="votes.length"
          [pageSize]="50"
          [pageIndex]="0">
        </app-data-grid>
      }
    </main>

    @if (classificationModalOpen) {
      <app-window-modal title="New Classification" subtitle="Voucher Settings" icon="ti-tag"
        width="560px" height="auto" (closeEvent)="closeClassificationModal()">
        <div class="nm-form">
          <div class="nm-field">
            <label class="nm-label" for="classificationTitle">Title<span class="nm-required">*</span></label>
            <input id="classificationTitle" class="nm-input" [(ngModel)]="classificationForm.title" />
          </div>
          <div class="nm-field">
            <label class="nm-label" for="classificationStatus">Status</label>
            <select id="classificationStatus" class="nm-select" [(ngModel)]="classificationForm.status">
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </div>
        <div footer class="settings-footer">
          <button type="button" class="settings-btn ghost" (click)="closeClassificationModal()">Cancel</button>
          <button type="button" class="settings-btn primary" [disabled]="classificationSaving"
            (click)="saveClassification()">
            {{ classificationSaving ? 'Saving...' : 'Create classification' }}
          </button>
        </div>
      </app-window-modal>
    }

  `,
  styles: [`
    :host { display: block; height: 100%; }
    .settings-page { display: flex; flex-direction: column; gap: 14px; }
    .settings-tabs { display: flex; gap: 8px; }
    .settings-tab { display: inline-flex; align-items: center; gap: 7px; height: 36px; padding: 0 14px; border-radius: 9px; border: 1px solid var(--border-glass); background: transparent; color: var(--text-secondary); font-size: 12px; font-weight: 650; cursor: pointer; }
    .settings-tab .material-icons { font-size: 17px; }
    .settings-tab.active { background: rgba(34, 211, 238, 0.12); border-color: rgba(34, 211, 238, 0.4); color: var(--text-primary); }
    .settings-footer { display: flex; justify-content: flex-end; gap: 8px; }
    .settings-btn { display: inline-flex; align-items: center; justify-content: center; height: 36px; padding: 0 15px; border-radius: 9px; border: 1px solid var(--border-glass); background: rgba(255, 255, 255, 0.04); color: var(--text-primary); font-size: 12px; font-weight: 650; cursor: pointer; }
    .settings-btn.primary { border-color: transparent; background: linear-gradient(135deg, #22d3ee, #3b82f6); color: #fff; }
    .settings-btn.ghost { background: transparent; color: var(--text-secondary); }
    .settings-btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .settings-note { padding: 10px 14px; border-radius: 9px; border: 1px solid var(--border-glass); background: rgba(59, 156, 255, 0.06); color: var(--text-secondary); font-size: 11.5px; }
  `],
})
export class VoucherSettingsComponent implements OnInit {
  private readonly voucherService = inject(VoucherService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  activeTab: SettingsTab = 'classifications';

  classifications: VoucherClassification[] = [];
  votes: FinancialVoteLine[] = [];

  classificationModalOpen = false;
  classificationSaving = false;
  classificationForm: ClassificationForm = { title: '', status: 'ACTIVE' };

  readonly noActions: TableActionInterface[] = [];

  readonly classificationColumns: TableColumnHeader[] = [
    { value: 'title', header: 'Classification Title' },
    { value: 'status', header: 'Status', dataType: 'status' },
  ];

  readonly voteColumns: TableColumnHeader[] = [
    { value: 'voteCode', header: 'Vote Code' },
    { value: 'description', header: 'Description' },
    { value: 'costCenterName', header: 'Cost Centre' },
    { value: 'availableBalance', header: 'Available Balance' },
    { value: 'status', header: 'Status', dataType: 'status' },
  ];

  readonly classificationCreateButtons: CreateButtonInterface[] = [
    { label: 'Add Classification', icon: 'add', modalId: 'classification', function: () => {} },
  ];

  ngOnInit(): void {
    this.loadClassifications();
    this.loadVotes();
  }

  switchTab(tab: SettingsTab): void {
    this.activeTab = tab;
  }

  loadClassifications(): void {
    this.voucherService.listClassifications().subscribe({
      next: rows => {
        this.classifications = rows ?? [];
        this.cdr.markForCheck();
      },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not load classifications')),
    });
  }

  loadVotes(): void {
    this.voucherService.listFinancialVoteLines().subscribe({
      next: rows => {
        this.votes = rows ?? [];
        this.cdr.markForCheck();
      },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not load vote lines')),
    });
  }

  openClassificationModal(): void {
    this.classificationForm = { title: '', status: 'ACTIVE' };
    this.classificationModalOpen = true;
  }

  closeClassificationModal(): void {
    this.classificationModalOpen = false;
  }

  saveClassification(): void {
    const title = this.classificationForm.title.trim();
    if (!title) {
      this.notifications.showWarning('Classification title is required');
      return;
    }
    this.classificationSaving = true;
    this.voucherService
      .createClassification({ title, status: this.classificationForm.status || 'ACTIVE' })
      .subscribe({
        next: () => {
          this.classificationSaving = false;
          this.classificationModalOpen = false;
          this.notifications.showSuccess('Classification created');
          this.loadClassifications();
        },
        error: (error: unknown) => {
          this.classificationSaving = false;
          this.notifications.showError(this.errorMessage(error, 'Could not create classification'));
        },
      });
  }

  private errorMessage(error: unknown, fallback: string): string {
    const message = (error as { error?: { message?: string } })?.error?.message;
    return message || fallback;
  }
}
