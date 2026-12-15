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
import { VoucherStage, VoucherStageApprover } from '../interfaces/voucher.interfaces';

type StageForm = {
  name: string;
  priority: number | null;
  allocation: string;
};

type ApproverForm = {
  employeeId: number | null;
  employeeId2: number | null;
};

@Component({
  selector: 'app-voucher-stages',
  standalone: true,
  imports: [CommonModule, FormsModule, DataGridComponent, BreadcrumbComponent, WindowModalComponent],
  template: `
    <main class="pageWrapper stage-page">
      <app-breadcrumb title="Approval Stages" [breadcrumb]="['Voucher Management', 'Approval Stages']"></app-breadcrumb>

      <app-data-grid
        [data]="stages"
        [columnHeaders]="tableColumns"
        [actions]="tableActions"
        [createButton]="createButtons"
        [contextMenuOnly]="true"
        [virtualScroll]="false"
        [totalElements]="stages.length"
        [pageSize]="50"
        [pageIndex]="0"
        (openCreateModal)="openCreateStage()">
      </app-data-grid>
    </main>

    @if (stageModalOpen) {
      <app-window-modal [title]="editingStage ? 'Edit Approval Stage' : 'New Approval Stage'"
        subtitle="Voucher Management" icon="ti-flow-tree" width="620px" height="auto"
        (closeEvent)="closeStageModal()">
        <div class="nm-form">
          <div class="nm-field">
            <label class="nm-label" for="stageName">Stage name<span class="nm-required">*</span></label>
            <input id="stageName" class="nm-input" [(ngModel)]="stageForm.name" placeholder="e.g. Finance Manager" />
          </div>
          <div class="nm-grid">
            <div class="nm-field">
              <label class="nm-label" for="stagePriority">Priority</label>
              <input id="stagePriority" class="nm-input" type="number" min="0" [(ngModel)]="stageForm.priority" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="stageAllocation">Allocation</label>
              <select id="stageAllocation" class="nm-select" [(ngModel)]="stageForm.allocation">
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>
        </div>
        <div footer class="stage-footer">
          <button type="button" class="stage-btn ghost" (click)="closeStageModal()">Cancel</button>
          <button type="button" class="stage-btn primary" [disabled]="stageSaving" (click)="saveStage()">
            {{ stageSaving ? 'Saving...' : 'Save stage' }}
          </button>
        </div>
      </app-window-modal>
    }

    @if (approverModalOpen) {
      <app-window-modal title="Stage Approvers" [subtitle]="approverStage?.name || 'Voucher Management'"
        icon="ti-user" width="760px" height="auto" (closeEvent)="closeApproverModal()">
        <div class="stage-section">
          <h4 class="stage-section-title">Add approver</h4>
          <div class="nm-grid">
            <div class="nm-field">
              <label class="nm-label" for="employeeId">Employee ID</label>
              <input id="employeeId" class="nm-input" type="number" min="1" [(ngModel)]="approverForm.employeeId" />
            </div>
            <div class="nm-field">
              <label class="nm-label" for="employeeId2">Alternate Employee ID</label>
              <input id="employeeId2" class="nm-input" type="number" min="1" [(ngModel)]="approverForm.employeeId2" />
            </div>
          </div>
          <div class="stage-section-actions">
            <button type="button" class="stage-btn primary" [disabled]="approverSaving" (click)="addApprover()">
              {{ approverSaving ? 'Adding...' : 'Add approver' }}
            </button>
          </div>
        </div>

        @if (approversLoading) {
          <p class="stage-empty">Loading approvers...</p>
        } @else if (approvers.length === 0) {
          <p class="stage-empty">No approvers assigned to this stage yet.</p>
        } @else {
          <div class="stage-table-wrap">
            <table class="stage-table">
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Alternate Employee ID</th>
                </tr>
              </thead>
              <tbody>
                @for (approver of approvers; track approver.id) {
                  <tr>
                    <td>{{ approver.employeeId ?? '-' }}</td>
                    <td>{{ approver.employeeId2 ?? '-' }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
        <div footer class="stage-footer">
          <button type="button" class="stage-btn ghost" (click)="closeApproverModal()">Close</button>
        </div>
      </app-window-modal>
    }
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .stage-page { display: flex; flex-direction: column; gap: 14px; }
    .stage-footer { display: flex; justify-content: flex-end; gap: 8px; }
    .stage-btn { display: inline-flex; align-items: center; justify-content: center; height: 36px; padding: 0 15px; border-radius: 9px; border: 1px solid var(--border-glass); background: rgba(255, 255, 255, 0.04); color: var(--text-primary); font-size: 12px; font-weight: 650; cursor: pointer; }
    .stage-btn.primary { border-color: transparent; background: linear-gradient(135deg, #22d3ee, #3b82f6); color: #fff; }
    .stage-btn.ghost { background: transparent; color: var(--text-secondary); }
    .stage-btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .stage-section { display: flex; flex-direction: column; gap: 10px; padding-bottom: 16px; margin-bottom: 14px; border-bottom: 1px solid var(--border-color); }
    .stage-section-title { margin: 0; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-secondary); }
    .stage-section-actions { display: flex; justify-content: flex-end; }
    .stage-table-wrap { max-height: 320px; overflow: auto; border: 1px solid var(--border-glass); border-radius: 10px; }
    .stage-table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    .stage-table th { position: sticky; top: 0; z-index: 1; padding: 9px 11px; text-align: left; font-size: 9px; letter-spacing: 0.07em; text-transform: uppercase; color: var(--text-tertiary); background: rgba(13, 31, 58, 0.96); border-bottom: 1px solid var(--border-color); }
    .stage-table td { padding: 9px 11px; color: var(--text-primary); border-bottom: 1px solid var(--border-color); }
    .stage-table tr:last-child td { border-bottom: none; }
    .stage-empty { margin: 0; padding: 18px; border: 1px dashed var(--border-glass); border-radius: 10px; color: var(--text-tertiary); font-size: 11.5px; text-align: center; }
  `],
})
export class VoucherStagesComponent implements OnInit {
  private readonly voucherService = inject(VoucherService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  stages: VoucherStage[] = [];
  stageModalOpen = false;
  stageSaving = false;
  editingStage: VoucherStage | null = null;
  stageForm: StageForm = this.emptyStageForm();

  approverModalOpen = false;
  approverSaving = false;
  approversLoading = false;
  approverStage: VoucherStage | null = null;
  approvers: VoucherStageApprover[] = [];
  approverForm: ApproverForm = { employeeId: null, employeeId2: null };

  readonly tableColumns: TableColumnHeader[] = [
    { value: 'name', header: 'Stage Name' },
    { value: 'priority', header: 'Priority' },
    { value: 'allocation', header: 'Allocation' },
  ];

  readonly tableActions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEditStage(row as VoucherStage) },
    { label: 'Approvers', icon: 'group', color: 'primary', function: row => this.openApprovers(row as VoucherStage) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => void this.deleteStage(row as VoucherStage) },
  ];

  readonly createButtons: CreateButtonInterface[] = [
    { label: 'Add Stage', icon: 'add', modalId: 'stage', function: () => {} },
  ];

  ngOnInit(): void {
    this.loadStages();
  }

  loadStages(): void {
    this.voucherService.listStages().subscribe({
      next: stages => {
        this.stages = stages ?? [];
        this.cdr.markForCheck();
      },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not load approval stages')),
    });
  }

  openCreateStage(): void {
    this.editingStage = null;
    this.stageForm = this.emptyStageForm();
    this.stageModalOpen = true;
  }

  openEditStage(stage: VoucherStage): void {
    this.editingStage = stage;
    this.stageForm = {
      name: stage.name,
      priority: stage.priority ?? 0,
      allocation: stage.allocation ?? 'Yes',
    };
    this.stageModalOpen = true;
  }

  closeStageModal(): void {
    this.stageModalOpen = false;
  }

  saveStage(): void {
    const name = this.stageForm.name.trim();
    if (!name) {
      this.notifications.showWarning('Stage name is required');
      return;
    }
    const request = {
      name,
      priority: this.stageForm.priority ?? 0,
      allocation: this.stageForm.allocation || 'Yes',
    };
    const editingStageId = this.editingStage?.id;
    this.stageSaving = true;
    const call = editingStageId
      ? this.voucherService.updateStage(editingStageId, request)
      : this.voucherService.createStage(request);
    call.subscribe({
      next: () => {
        this.stageSaving = false;
        this.stageModalOpen = false;
        this.notifications.showSuccess(this.editingStage ? 'Stage updated' : 'Stage created');
        this.loadStages();
      },
      error: (error: unknown) => {
        this.stageSaving = false;
        this.notifications.showError(this.errorMessage(error, 'Could not save stage'));
      },
    });
  }

  async deleteStage(stage: VoucherStage): Promise<void> {
    if (!stage.id) {
      return;
    }
    const confirmed = await this.notifications.confirm(
      'Delete stage?',
      `Delete stage "${stage.name}"? Approvers linked to it will no longer be used.`,
      'Delete'
    );
    if (!confirmed) {
      return;
    }
    this.voucherService.deleteStage(stage.id).subscribe({
      next: () => {
        this.notifications.showSuccess('Stage deleted');
        this.loadStages();
      },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not delete stage')),
    });
  }

  openApprovers(stage: VoucherStage): void {
    if (!stage.id) {
      return;
    }
    this.approverStage = stage;
    this.approverForm = { employeeId: null, employeeId2: null };
    this.approverModalOpen = true;
    this.loadApprovers(stage.id);
  }

  closeApproverModal(): void {
    this.approverModalOpen = false;
  }

  private loadApprovers(stageId: number): void {
    this.approversLoading = true;
    this.voucherService.listStageApprovers(stageId).subscribe({
      next: approvers => {
        this.approvers = approvers ?? [];
        this.approversLoading = false;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.approversLoading = false;
        this.notifications.showError(this.errorMessage(error, 'Could not load stage approvers'));
        this.cdr.markForCheck();
      },
    });
  }

  addApprover(): void {
    const stage = this.approverStage;
    if (!stage?.id) {
      return;
    }
    if (this.approverForm.employeeId == null && this.approverForm.employeeId2 == null) {
      this.notifications.showWarning('Enter at least one employee ID');
      return;
    }
    this.approverSaving = true;
    this.voucherService
      .addStageApprover(stage.id, {
        employeeId: this.approverForm.employeeId,
        employeeId2: this.approverForm.employeeId2,
      })
      .subscribe({
        next: approver => {
          this.approvers = [...this.approvers, approver];
          this.approverForm = { employeeId: null, employeeId2: null };
          this.approverSaving = false;
          this.notifications.showSuccess('Approver added');
          this.cdr.markForCheck();
        },
        error: (error: unknown) => {
          this.approverSaving = false;
          this.notifications.showError(this.errorMessage(error, 'Could not add approver'));
        },
      });
  }

  private emptyStageForm(): StageForm {
    return { name: '', priority: 0, allocation: 'Yes' };
  }

  private errorMessage(error: unknown, fallback: string): string {
    const message = (error as { error?: { message?: string } })?.error?.message;
    return message || fallback;
  }
}
