import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { NotificationService } from '../../../core/services/notification.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { DepartmentOption, FinanceReferenceService } from '../../finance-shared/finance-reference.service';
import {
  CreateRequisitionRequest,
  DecisionRequest,
  ProcurementBudgetLine,
  ProcurementRequisitionHeader,
  ProcurementRequisitionHistory,
  ProcurementRequisitionLine,
  ProcurementRequisitionStage,
  ProcurementService,
  ProcurementUnitOfMeasure,
  ProcurementVoteLine,
  RequisitionLineRequest
} from '../services/procurement.service';

interface RequisitionFormModel {
  requisitionDate: string;
  departmentId: number | null;
  requester: string;
  notes: string;
  budgetId: number | null;
}

interface RequisitionLineDraft {
  key: number;
  itemSpecification: string;
  quantity: number | null;
  unitCost: number | null;
  unitOfMeasureId: number | null;
  voteLineId: number | null;
  fundType: string;
  comments: string;
}

@Component({
  selector: 'app-requisition-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BreadcrumbComponent,
    DataGridComponent,
    WindowModalComponent
  ],
  templateUrl: './requisition-list.component.html',
  styleUrl: './requisition-list.component.scss'
})
export class RequisitionListComponent implements OnInit {
  private readonly service = inject(ProcurementService);
  private readonly reference = inject(FinanceReferenceService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: ProcurementRequisitionHeader[] = [];
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  currentSort: string[] = ['id', 'asc'];
  loading = false;

  unitsOfMeasurement: ProcurementUnitOfMeasure[] = [];
  budgets: ProcurementBudgetLine[] = [];
  voteLines: ProcurementVoteLine[] = [];
  departments: DepartmentOption[] = [];

  columns: TableColumnHeader[] = [
    { header: 'Requisition Date', value: 'requisitionDate', dataType: 'date' },
    { header: 'Department', value: 'departmentName' },
    { header: 'Requester', value: 'requester' },
    { header: 'Status', value: 'status', dataType: 'status' }
  ];

  actions: TableActionInterface[] = [
    { label: 'View', icon: 'visibility', color: 'primary', function: row => this.openView(row as ProcurementRequisitionHeader) }
  ];

  createButton: CreateButtonInterface[] = [
    { label: 'New Requisition', icon: 'add', modalId: 'create', function: () => {} }
  ];

  createOpen = false;
  saving = false;
  requisitionForm: RequisitionFormModel = this.blankRequisition();
  lineDrafts: RequisitionLineDraft[] = [];
  private lineSequence = 0;

  viewOpen = false;
  viewRequisition: ProcurementRequisitionHeader | null = null;
  viewLines: ProcurementRequisitionLine[] = [];
  linesLoading = false;
  linesChanged = false;
  lineActionId: number | null = null;
  decisionApprover = '';
  decisionComment = '';
  expandedLineId: number | null = null;
  historyLoadingId: number | null = null;
  historyByLine: Record<number, ProcurementRequisitionHistory[]> = {};

  requisitionHistory: ProcurementRequisitionHistory[] = [];
  historyLoading = false;
  headerActionSaving = false;

  stagesOpen = false;
  stages: ProcurementRequisitionStage[] = [];
  newStage: { name: string; priority: number } = { name: '', priority: 1 };
  stageSaving = false;

  ngOnInit(): void {
    this.loadRequisitions();
    this.loadUnitsOfMeasurement();
    this.loadBudgets();
    this.loadVoteLines();
    this.loadDepartments();
  }

  loadRequisitions(): void {
    this.loading = true;
    this.service.getRequisitions(this.pageIndex, this.pageSize, this.currentSort).subscribe({
      next: page => {
        this.rows = (page.content ?? []).map(row => ({
          ...row,
          departmentName: this.departmentName(row.departmentId)
        }));
        this.totalElements = Number(page.totalElements ?? 0);
        this.pageSize = Number(page.size ?? this.pageSize);
        this.pageIndex = Number(page.number ?? this.pageIndex);
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.loading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load requisitions'));
        this.cdr.markForCheck();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadRequisitions();
  }

  onSortChange(event: Sort): void {
    this.currentSort = event.direction ? [event.active, event.direction] : ['id', 'asc'];
    this.pageIndex = 0;
    this.loadRequisitions();
  }

  openCreate(): void {
    this.requisitionForm = this.blankRequisition();
    this.lineDrafts = [this.newLineDraft()];
    this.createOpen = true;
    if (this.unitsOfMeasurement.length === 0) {
      this.loadUnitsOfMeasurement();
    }
    if (this.departments.length === 0) {
      this.loadDepartments();
    }
    this.loadBudgets();
    this.loadVoteLines();
    this.cdr.markForCheck();
  }

  departmentName(id: number | null | undefined): string {
    if (id == null) {
      return '-';
    }
    const dept = this.departments.find(item => Number(item.id) === Number(id));
    return dept ? `${dept.code ? dept.code + ' - ' : ''}${dept.name}` : `#${id}`;
  }

  closeCreate(): void {
    this.createOpen = false;
    this.cdr.markForCheck();
  }

  addLine(): void {
    this.lineDrafts = [...this.lineDrafts, this.newLineDraft()];
    this.cdr.markForCheck();
  }

  removeLine(key: number): void {
    if (this.lineDrafts.length <= 1) {
      return;
    }
    this.lineDrafts = this.lineDrafts.filter(line => line.key !== key);
    this.cdr.markForCheck();
  }

  lineTotal(line: RequisitionLineDraft): number {
    return Number(line.quantity ?? 0) * Number(line.unitCost ?? 0);
  }

  createTotal(): number {
    return this.lineDrafts.reduce((total, line) => total + this.lineTotal(line), 0);
  }

  selectedBudget(): ProcurementBudgetLine | null {
    return this.budgets.find(budget => budget.id === this.requisitionForm.budgetId) ?? null;
  }

  viewBudget(): ProcurementBudgetLine | null {
    const id = this.viewRequisition?.budgetId;
    return id == null ? null : (this.budgets.find(budget => budget.id === id) ?? null);
  }

  budgetLabel(budget: ProcurementBudgetLine): string {
    const currency = budget.currency ? ` ${budget.currency}` : '';
    return `${budget.name} (available ${Number(budget.availableAmount ?? 0).toFixed(2)}${currency})`;
  }

  voteLineLabel(line: ProcurementVoteLine): string {
    const balance = Number(line.availableBalance ?? 0).toFixed(2);
    const costCenter = line.costCenterName ? ` | ${line.costCenterName}` : '';
    return `${line.voteCode} | ${line.description || ''}${costCenter} | Balance ${balance}`;
  }

  saveRequisition(): void {
    if (!this.requisitionForm.requisitionDate) {
      this.notifications.showWarning('Requisition date is required');
      return;
    }
    if (this.lineDrafts.length === 0) {
      this.notifications.showWarning('Add at least one requisition line');
      return;
    }
    const budget = this.selectedBudget();
    if (!budget) {
      this.notifications.showWarning(
        this.budgets.length === 0
          ? 'No procurement budgets are available. Create a PROCUREMENT budget in Financials first.'
          : 'Select the financial budget that funds this requisition'
      );
      return;
    }
    if ((budget.status || 'ACTIVE').toUpperCase() !== 'ACTIVE') {
      this.notifications.showWarning('The selected budget is not active');
      return;
    }
    const total = this.createTotal();
    if (total > Number(budget.availableAmount ?? 0)) {
      this.notifications.showWarning(
        `Requisition total ${total.toFixed(2)} exceeds the available budget balance ${Number(budget.availableAmount ?? 0).toFixed(2)}`
      );
      return;
    }
    if (this.voteLines.length === 0) {
      this.notifications.showWarning('No vote lines are available. Create vote lines in Financials first.');
      return;
    }

    const requestedByVote = new Map<number, number>();
    for (const line of this.lineDrafts) {
      if (!line.itemSpecification.trim()) {
        this.notifications.showWarning('Every requisition line needs an item specification');
        return;
      }
      if (Number(line.quantity ?? 0) < 0 || Number(line.unitCost ?? 0) < 0) {
        this.notifications.showWarning('Quantity and unit cost cannot be negative');
        return;
      }
      if (line.voteLineId == null) {
        this.notifications.showWarning('Select a vote line for every requisition line');
        return;
      }
      const voteLine = this.voteLines.find(vote => vote.id === line.voteLineId);
      if (!voteLine) {
        this.notifications.showWarning('Selected vote line is no longer available');
        return;
      }
      const lineAmount = this.lineTotal(line);
      const accumulated = (requestedByVote.get(line.voteLineId) ?? 0) + lineAmount;
      requestedByVote.set(line.voteLineId, accumulated);
      if (accumulated > Number(voteLine.availableBalance ?? 0)) {
        this.notifications.showWarning(
          `Requisitions on vote line ${voteLine.voteCode} total ${accumulated.toFixed(2)} which exceeds the available balance ${Number(voteLine.availableBalance ?? 0).toFixed(2)}`
        );
        return;
      }
    }

    const lines: RequisitionLineRequest[] = this.lineDrafts.map(line => {
      const voteLine = this.voteLines.find(vote => vote.id === line.voteLineId);
      return {
        itemSpecification: line.itemSpecification.trim(),
        quantity: Number(line.quantity ?? 0),
        unitCost: Number(line.unitCost ?? 0),
        unitOfMeasureId: line.unitOfMeasureId ?? null,
        voteLineId: line.voteLineId ?? null,
        voteCode: voteLine?.voteCode ?? null,
        fundType: this.trimOrNull(line.fundType),
        comments: this.trimOrNull(line.comments)
      };
    });
    const payload: CreateRequisitionRequest = {
      requisitionDate: this.requisitionForm.requisitionDate,
      departmentId: this.requisitionForm.departmentId ?? null,
      requester: this.trimOrNull(this.requisitionForm.requester),
      notes: this.trimOrNull(this.requisitionForm.notes),
      budgetId: budget.id ?? null,
      lines
    };

    this.saving = true;
    this.service.createRequisition(payload).subscribe({
      next: () => {
        this.saving = false;
        this.createOpen = false;
        this.notifications.showSuccess('Requisition created');
        this.loadRequisitions();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not create requisition'));
        this.cdr.markForCheck();
      }
    });
  }

  openView(requisition: ProcurementRequisitionHeader): void {
    if (requisition.id == null) {
      return;
    }
    this.viewRequisition = requisition;
    this.viewLines = [];
    this.requisitionHistory = [];
    this.historyByLine = {};
    this.expandedLineId = null;
    this.historyLoadingId = null;
    this.lineActionId = null;
    this.decisionApprover = '';
    this.decisionComment = '';
    this.linesChanged = false;
    this.viewOpen = true;
    this.loadViewLines();
    this.loadRequisitionHistory();
    this.cdr.markForCheck();
  }

  closeView(): void {
    this.viewOpen = false;
    this.viewRequisition = null;
    if (this.linesChanged) {
      this.loadRequisitions();
    }
    this.cdr.markForCheck();
  }

  loadViewLines(): void {
    const requisitionId = this.viewRequisition?.id;
    if (requisitionId == null) {
      return;
    }
    this.linesLoading = true;
    this.service.getRequisitionLines(requisitionId).subscribe({
      next: lines => {
        this.viewLines = lines ?? [];
        this.linesLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.viewLines = [];
        this.linesLoading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load requisition lines'));
        this.cdr.markForCheck();
      }
    });
  }

  loadRequisitionHistory(): void {
    const requisitionId = this.viewRequisition?.id;
    if (requisitionId == null) {
      return;
    }
    this.historyLoading = true;
    this.service.getRequisitionHistory(requisitionId).subscribe({
      next: history => {
        this.requisitionHistory = history ?? [];
        this.historyLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.requisitionHistory = [];
        this.historyLoading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load requisition approval history'));
        this.cdr.markForCheck();
      }
    });
  }

  canDecideRequisition(): boolean {
    return (this.viewRequisition?.status || '').toUpperCase() === 'PENDING';
  }

  isHeaderApproved(): boolean {
    return (this.viewRequisition?.status || '').toUpperCase() === 'APPROVED';
  }

  approveRequisition(): void {
    this.decideRequisition('approve');
  }

  rejectRequisition(): void {
    this.decideRequisition('reject');
  }

  approveLine(line: ProcurementRequisitionLine): void {
    this.decideLine(line, 'approve');
  }

  rejectLine(line: ProcurementRequisitionLine): void {
    this.decideLine(line, 'reject');
  }

  toggleHistory(line: ProcurementRequisitionLine): void {
    if (line.id == null) {
      return;
    }
    if (this.expandedLineId === line.id) {
      this.expandedLineId = null;
      this.cdr.markForCheck();
      return;
    }
    this.expandedLineId = line.id;
    if (!this.historyByLine[line.id]) {
      this.loadHistory(line.id);
    }
    this.cdr.markForCheck();
  }

  isExpanded(line: ProcurementRequisitionLine): boolean {
    return line.id != null && this.expandedLineId === line.id;
  }

  historyFor(line: ProcurementRequisitionLine): ProcurementRequisitionHistory[] {
    return line.id != null ? (this.historyByLine[line.id] ?? []) : [];
  }

  stageLabel(entry: ProcurementRequisitionHistory): string {
    return entry.stage?.name || (entry.line ? 'Line approval' : 'Requisition');
  }

  lineUnitLabel(line: ProcurementRequisitionLine): string {
    if (line.unitOfMeasure) {
      const unit = line.unitOfMeasure;
      return unit.symbol ? `${unit.name} (${unit.symbol})` : (unit.name || '-');
    }
    return line.itemUnit?.unit || '-';
  }

  lineVoteLabel(line: ProcurementRequisitionLine): string {
    const code = line.voteCode || line.voteLine?.voteCode || '-';
    const description = line.voteLine?.description;
    return description ? `${code} - ${description}` : code;
  }

  statusClass(status: string | null | undefined): string {
    return `status-pill ${(status || 'unknown').toLowerCase().replace(/_/g, '-')}`;
  }

  openStages(): void {
    this.stagesOpen = true;
    this.loadStages();
  }

  closeStages(): void {
    this.stagesOpen = false;
    this.cdr.markForCheck();
  }

  loadStages(): void {
    this.service.getRequisitionStages().subscribe({
      next: stages => {
        this.stages = stages ?? [];
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not load requisition stages'));
        this.cdr.markForCheck();
      }
    });
  }

  addStage(): void {
    const name = this.trimOrNull(this.newStage.name);
    const priority = Number(this.newStage.priority ?? 0);
    if (!name) {
      this.notifications.showWarning('Stage name is required');
      return;
    }
    if (!Number.isFinite(priority) || priority < 0) {
      this.notifications.showWarning('Priority must be zero or greater');
      return;
    }
    this.stageSaving = true;
    this.service.createRequisitionStage({ name, priority }).subscribe({
      next: () => {
        this.stageSaving = false;
        this.newStage = { name: '', priority: 1 };
        this.notifications.showSuccess('Stage added');
        this.loadStages();
      },
      error: (err: unknown) => {
        this.stageSaving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not add requisition stage'));
        this.cdr.markForCheck();
      }
    });
  }

  removeStage(stage: ProcurementRequisitionStage): void {
    if (stage.id == null) {
      return;
    }
    this.service.deleteRequisitionStage(stage.id).subscribe({
      next: () => {
        this.notifications.showSuccess('Stage deleted');
        this.loadStages();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not delete requisition stage'));
        this.cdr.markForCheck();
      }
    });
  }

  private decideRequisition(action: 'approve' | 'reject'): void {
    const requisitionId = this.viewRequisition?.id;
    if (requisitionId == null || this.headerActionSaving) {
      return;
    }
    const payload = {
      approver: this.trimOrNull(this.decisionApprover),
      comment: this.trimOrNull(this.decisionComment)
    };
    this.headerActionSaving = true;
    const request = action === 'approve'
      ? this.service.approveRequisition(requisitionId, payload)
      : this.service.rejectRequisition(requisitionId, payload);
    request.subscribe({
      next: updated => {
        this.headerActionSaving = false;
        this.viewRequisition = updated;
        this.linesChanged = true;
        this.decisionComment = '';
        this.notifications.showSuccess(action === 'approve' ? 'Requisition stage approved' : 'Requisition rejected');
        this.loadRequisitions();
        this.loadRequisitionHistory();
        this.loadViewLines();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.headerActionSaving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not update requisition approval'));
        this.cdr.markForCheck();
      }
    });
  }

  private decideLine(line: ProcurementRequisitionLine, action: 'approve' | 'reject'): void {
    const lineId = line.id;
    if (lineId == null || this.lineActionId != null) {
      return;
    }
    const decision: DecisionRequest = {
      approver: this.trimOrNull(this.decisionApprover),
      comments: this.trimOrNull(this.decisionComment)
    };
    this.lineActionId = lineId;
    const request = action === 'approve'
      ? this.service.approveRequisitionLine(lineId, decision)
      : this.service.rejectRequisitionLine(lineId, decision);
    request.subscribe({
      next: updated => {
        this.lineActionId = null;
        this.linesChanged = true;
        if (updated.header) {
          this.viewRequisition = updated.header;
        }
        this.notifications.showSuccess(action === 'approve' ? 'Requisition line approved' : 'Requisition line rejected');
        delete this.historyByLine[lineId];
        this.loadViewLines();
        this.loadRequisitionHistory();
        if (this.expandedLineId === lineId) {
          this.loadHistory(lineId);
        }
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.lineActionId = null;
        this.notifications.showError(this.errorMessage(err, 'Could not update requisition line'));
        this.cdr.markForCheck();
      }
    });
  }

  private loadHistory(lineId: number): void {
    this.historyLoadingId = lineId;
    this.service.getRequisitionLineHistory(lineId).subscribe({
      next: history => {
        this.historyByLine = { ...this.historyByLine, [lineId]: history ?? [] };
        this.historyLoadingId = null;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.historyLoadingId = null;
        this.notifications.showError(this.errorMessage(err, 'Could not load requisition line history'));
        this.cdr.markForCheck();
      }
    });
  }

  private loadUnitsOfMeasurement(): void {
    this.service.getUnitsOfMeasurement().subscribe({
      next: units => {
        this.unitsOfMeasurement = units ?? [];
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.unitsOfMeasurement = [];
        this.notifications.showError(this.errorMessage(err, 'Could not load units of measurement'));
        this.cdr.markForCheck();
      }
    });
  }

  private loadDepartments(): void {
    this.reference.getDepartments().subscribe({
      next: departments => {
        this.departments = departments ?? [];
        this.rows = this.rows.map(row => ({
          ...row,
          departmentName: this.departmentName(row.departmentId)
        }));
        this.cdr.markForCheck();
      },
      error: () => {
        this.departments = [];
        this.cdr.markForCheck();
      }
    });
  }

  private loadBudgets(): void {
    this.service.getBudgetBalances().subscribe({
      next: budgets => {
        this.budgets = budgets ?? [];
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.budgets = [];
        this.notifications.showError(this.errorMessage(err, 'Could not load financial procurement budgets'));
        this.cdr.markForCheck();
      }
    });
  }

  private loadVoteLines(): void {
    this.service.getVoteLines().subscribe({
      next: lines => {
        this.voteLines = lines ?? [];
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.voteLines = [];
        this.notifications.showError(this.errorMessage(err, 'Could not load financial vote lines'));
        this.cdr.markForCheck();
      }
    });
  }

  private blankRequisition(): RequisitionFormModel {
    return { requisitionDate: '', departmentId: null, requester: '', notes: '', budgetId: null };
  }

  private newLineDraft(): RequisitionLineDraft {
    this.lineSequence += 1;
    return {
      key: this.lineSequence,
      itemSpecification: '',
      quantity: 1,
      unitCost: 0,
      unitOfMeasureId: null,
      voteLineId: null,
      fundType: '',
      comments: ''
    };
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
