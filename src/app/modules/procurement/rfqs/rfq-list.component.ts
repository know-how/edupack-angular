import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { forkJoin } from 'rxjs';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { NotificationService } from '../../../core/services/notification.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import {
  ComparativeRequest,
  CreateRfqRequest,
  ProcurementComparativeSchedule,
  ProcurementEgpSettings,
  ProcurementEgpSubmission,
  ProcurementOrderHeader,
  ProcurementRequisitionHeader,
  ProcurementRequisitionLine,
  ProcurementRfqHeader,
  ProcurementRfqHistory,
  ProcurementRfqLine,
  ProcurementRfqResponse,
  ProcurementRfqStage,
  ProcurementService,
  ProcurementSupplier,
  RfqResponseRequest,
  UpdateEgpSettingsRequest
} from '../services/procurement.service';

interface RfqCreateFormModel {
  startDate: string;
  endDate: string;
  category: string;
  description: string;
}

interface RfqResponseFormModel {
  supplierId: number | null;
  quoteUrl: string;
  dateReceived: string;
  notes: string;
}

interface ComparativeFormModel {
  rfqLineId: number | null;
  supplierId: number | null;
  amountQuoted: number | null;
  tax: string;
  paymentTerms: string;
  quoteValidity: string;
  deliveryPeriod: string;
  hasVat: string;
  hasPraz: string;
  hasTax: string;
  hasSpecs: string;
}

interface SelectableRequisitionLine extends ProcurementRequisitionLine {
  selected: boolean;
}

@Component({
  selector: 'app-rfq-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BreadcrumbComponent,
    DataGridComponent,
    WindowModalComponent
  ],
  templateUrl: './rfq-list.component.html',
  styleUrl: './rfq-list.component.scss'
})
export class RfqListComponent implements OnInit {
  private readonly service = inject(ProcurementService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: ProcurementRfqHeader[] = [];
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  currentSort: string[] = ['id', 'asc'];
  loading = false;

  suppliers: ProcurementSupplier[] = [];
  readonly complianceOptions = ['YES', 'NO'];

  columns: TableColumnHeader[] = [
    { header: 'RFQ Number', value: 'rfqNumber' },
    { header: 'Start Date', value: 'startDate', dataType: 'date' },
    { header: 'End Date', value: 'endDate', dataType: 'date' },
    { header: 'Category', value: 'category' },
    { header: 'Status', value: 'status', dataType: 'status' },
    { header: 'eGP', value: 'egpStatus', dataType: 'status' }
  ];

  actions: TableActionInterface[] = [
    { label: 'Manage', icon: 'settings', color: 'primary', function: row => this.openManage(row as ProcurementRfqHeader) }
  ];

  createButton: CreateButtonInterface[] = [
    { label: 'New RFQ', icon: 'add', modalId: 'create', function: () => {} }
  ];

  createOpen = false;
  createSaving = false;
  rfqForm: RfqCreateFormModel = this.blankRfq();
  requisitions: ProcurementRequisitionHeader[] = [];
  requisitionsLoading = false;
  selectedRequisitionId: number | null = null;
  availableLines: SelectableRequisitionLine[] = [];
  linesLoading = false;

  manageOpen = false;
  manageLoading = false;
  managedRfq: ProcurementRfqHeader | null = null;
  rfqLines: ProcurementRfqLine[] = [];
  responses: ProcurementRfqResponse[] = [];
  comparatives: ProcurementComparativeSchedule[] = [];
  responseSaving = false;
  comparativeSaving = false;
  responseForm: RfqResponseFormModel = this.blankResponse();
  comparativeForm: ComparativeFormModel = this.blankComparative();

  rfqHistory: ProcurementRfqHistory[] = [];
  decision = { approver: '', comment: '' };
  stagesOpen = false;
  stages: ProcurementRfqStage[] = [];
  newStage: { name: string; priority: number } = { name: '', priority: 1 };
  stageSaving = false;

  egpSettings: ProcurementEgpSettings | null = null;
  egpSettingsOpen = false;
  egpSaving = false;
  egpForm: UpdateEgpSettingsRequest = this.blankEgpSettings();
  egpPushing = false;
  egpSubmissions: ProcurementEgpSubmission[] = [];

  ngOnInit(): void {
    this.loadRfqs();
    this.loadSuppliers();
    this.loadEgpSettings();
  }

  loadRfqs(): void {
    this.loading = true;
    this.service.getRfqs(this.pageIndex, this.pageSize, this.currentSort).subscribe({
      next: page => {
        this.rows = page.content ?? [];
        this.totalElements = Number(page.totalElements ?? 0);
        this.pageSize = Number(page.size ?? this.pageSize);
        this.pageIndex = Number(page.number ?? this.pageIndex);
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.loading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load RFQs'));
        this.cdr.markForCheck();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadRfqs();
  }

  onSortChange(event: Sort): void {
    this.currentSort = event.direction ? [event.active, event.direction] : ['id', 'asc'];
    this.pageIndex = 0;
    this.loadRfqs();
  }

  openCreate(): void {
    this.rfqForm = this.blankRfq();
    this.selectedRequisitionId = null;
    this.availableLines = [];
    this.createOpen = true;
    this.loadRequisitions();
    this.loadSuppliers();
    this.cdr.markForCheck();
  }

  closeCreate(): void {
    this.createOpen = false;
    this.cdr.markForCheck();
  }

  onRequisitionChange(requisitionId: number | null): void {
    this.selectedRequisitionId = requisitionId ?? null;
    this.availableLines = [];
    if (this.selectedRequisitionId == null) {
      this.cdr.markForCheck();
      return;
    }
    this.linesLoading = true;
    this.service.getRequisitionLines(this.selectedRequisitionId).subscribe({
      next: lines => {
        this.availableLines = (lines ?? [])
          .filter(line => (line.status || '').toUpperCase() !== 'REJECTED')
          .map(line => ({ ...line, selected: false }));
        this.linesLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.availableLines = [];
        this.linesLoading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load requisition lines'));
        this.cdr.markForCheck();
      }
    });
  }

  selectedLineCount(): number {
    return this.availableLines.filter(line => line.selected).length;
  }

  saveRfq(): void {
    const requisitionLineIds = this.availableLines
      .filter(line => line.selected && line.id != null)
      .map(line => line.id as number);
    if (requisitionLineIds.length === 0) {
      this.notifications.showWarning('Select at least one requisition line');
      return;
    }
    if (this.rfqForm.startDate && this.rfqForm.endDate && this.rfqForm.endDate < this.rfqForm.startDate) {
      this.notifications.showWarning('RFQ end date cannot be before the start date');
      return;
    }
    const payload: CreateRfqRequest = {
      requisitionLineIds,
      startDate: this.rfqForm.startDate || null,
      endDate: this.rfqForm.endDate || null,
      category: this.trimOrNull(this.rfqForm.category),
      description: this.trimOrNull(this.rfqForm.description)
    };
    this.createSaving = true;
    this.service.createRfq(payload).subscribe({
      next: created => {
        this.createSaving = false;
        this.createOpen = false;
        this.notifications.showSuccess(`RFQ ${created.rfqNumber || ''} created`);
        this.loadRfqs();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.createSaving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not create RFQ'));
        this.cdr.markForCheck();
      }
    });
  }

  openManage(rfq: ProcurementRfqHeader): void {
    if (rfq.id == null) {
      return;
    }
    this.managedRfq = rfq;
    this.manageOpen = true;
    this.responses = [];
    this.rfqLines = [];
    this.comparatives = [];
    this.rfqHistory = [];
    this.egpSubmissions = [];
    this.decision = { approver: '', comment: '' };
    this.responseForm = this.blankResponse();
    this.comparativeForm = this.blankComparative();
    this.loadWorkspace(rfq.id);
    this.loadSuppliers();
    this.cdr.markForCheck();
  }

  closeManage(): void {
    this.manageOpen = false;
    this.managedRfq = null;
    this.cdr.markForCheck();
  }

  addResponse(): void {
    const rfqId = this.managedRfq?.id;
    const supplierId = this.responseForm.supplierId;
    if (rfqId == null) {
      return;
    }
    if (supplierId == null) {
      this.notifications.showWarning('Select a supplier for the response');
      return;
    }
    const payload: RfqResponseRequest = {
      supplierId,
      quoteUrl: this.trimOrNull(this.responseForm.quoteUrl),
      dateReceived: this.responseForm.dateReceived || null,
      notes: this.trimOrNull(this.responseForm.notes)
    };
    this.responseSaving = true;
    this.service.addRfqResponse(rfqId, payload).subscribe({
      next: created => {
        this.responseSaving = false;
        this.responses = [created, ...this.responses];
        this.responseForm = this.blankResponse();
        this.notifications.showSuccess('RFQ response recorded');
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.responseSaving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not record RFQ response'));
        this.cdr.markForCheck();
      }
    });
  }

  async closeRfq(): Promise<void> {
    const rfqId = this.managedRfq?.id;
    if (rfqId == null) {
      return;
    }
    const confirmed = await this.notifications.confirm(
      'Close RFQ?',
      'Closing the RFQ prevents new supplier responses from being recorded.',
      'Close RFQ'
    );
    if (!confirmed) {
      return;
    }
    this.service.closeRfq(rfqId).subscribe({
      next: updated => {
        this.managedRfq = updated;
        this.notifications.showSuccess('RFQ closed');
        this.loadRfqs();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not close RFQ'));
        this.cdr.markForCheck();
      }
    });
  }

  recordComparative(): void {
    const rfqId = this.managedRfq?.id;
    const lineId = this.comparativeForm.rfqLineId;
    const supplierId = this.comparativeForm.supplierId;
    const amountQuoted = Number(this.comparativeForm.amountQuoted ?? 0);
    if (rfqId == null) {
      return;
    }
    if (lineId == null) {
      this.notifications.showWarning('Select the RFQ line being quoted');
      return;
    }
    if (supplierId == null) {
      this.notifications.showWarning('Select the quoting supplier');
      return;
    }
    if (amountQuoted < 0) {
      this.notifications.showWarning('Quoted amount cannot be negative');
      return;
    }
    const payload: ComparativeRequest = {
      supplierId,
      amountQuoted,
      tax: this.trimOrNull(this.comparativeForm.tax),
      paymentTerms: this.trimOrNull(this.comparativeForm.paymentTerms),
      quoteValidity: this.trimOrNull(this.comparativeForm.quoteValidity),
      deliveryPeriod: this.trimOrNull(this.comparativeForm.deliveryPeriod),
      hasVat: this.comparativeForm.hasVat || null,
      hasPraz: this.comparativeForm.hasPraz || null,
      hasTax: this.comparativeForm.hasTax || null,
      hasSpecs: this.comparativeForm.hasSpecs || null
    };
    this.comparativeSaving = true;
    this.service.recordComparative(lineId, payload).subscribe({
      next: () => {
        this.comparativeSaving = false;
        this.comparativeForm = { ...this.blankComparative(), rfqLineId: lineId };
        this.notifications.showSuccess('Comparative quote recorded');
        this.reloadComparative(rfqId);
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.comparativeSaving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not record comparative quote'));
        this.cdr.markForCheck();
      }
    });
  }

  recommend(comparative: ProcurementComparativeSchedule): void {
    const comparativeId = comparative.id;
    if (comparativeId == null) {
      return;
    }
    this.service.recommendComparative(comparativeId).subscribe({
      next: () => {
        this.notifications.showSuccess('Comparative quote recommended');
        if (this.managedRfq?.id != null) {
          this.reloadComparative(this.managedRfq.id);
        }
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not recommend comparative quote'));
        this.cdr.markForCheck();
      }
    });
  }

  async award(comparative: ProcurementComparativeSchedule): Promise<void> {
    const comparativeId = comparative.id;
    if (comparativeId == null) {
      return;
    }
    const supplierName = comparative.supplier?.name || 'this supplier';
    const confirmed = await this.notifications.confirm(
      'Award quote?',
      `Award the RFQ line to ${supplierName}? A purchase order will be created.`,
      'Award'
    );
    if (!confirmed) {
      return;
    }
    this.service.awardComparative(comparativeId).subscribe({
      next: (order: ProcurementOrderHeader) => {
        this.notifications.showSuccess(`Purchase order ${order.orderNumber || ''} created`);
        if (this.managedRfq?.id != null) {
          this.reloadComparative(this.managedRfq.id);
        }
        this.loadRfqs();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not award comparative quote'));
        this.cdr.markForCheck();
      }
    });
  }

  statusClass(status: string | null | undefined): string {
    return `status-pill ${(status || 'unknown').toLowerCase().replace(/_/g, '-')}`;
  }

  responseSupplierName(response: ProcurementRfqResponse): string {
    return response.supplier?.name || '-';
  }

  comparativeLineLabel(comparative: ProcurementComparativeSchedule): string {
    const specification = comparative.rfqLine?.requisitionLine?.itemSpecification;
    const lineId = comparative.rfqLine?.id ?? comparative.requisitionLineId ?? '-';
    return specification ? `Line #${lineId} - ${specification}` : `Line #${lineId}`;
  }

  private loadRequisitions(): void {
    this.requisitionsLoading = true;
    this.service.getRequisitions(0, 100, ['id', 'desc']).subscribe({
      next: page => {
        this.requisitions = page.content ?? [];
        this.requisitionsLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.requisitions = [];
        this.requisitionsLoading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load requisitions'));
        this.cdr.markForCheck();
      }
    });
  }

  private loadSuppliers(): void {
    this.service.getSuppliers(0, 250, ['name', 'asc']).subscribe({
      next: page => {
        this.suppliers = page.content ?? [];
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.suppliers = [];
        this.notifications.showError(this.errorMessage(err, 'Could not load suppliers'));
        this.cdr.markForCheck();
      }
    });
  }

  approveRfq(): void {
    const rfqId = this.managedRfq?.id;
    if (rfqId == null) {
      return;
    }
    this.service.approveRfq(rfqId, {
      approver: this.trimOrNull(this.decision.approver),
      comment: this.trimOrNull(this.decision.comment)
    }).subscribe({
      next: updated => {
        this.managedRfq = updated;
        this.decision = { approver: '', comment: '' };
        this.notifications.showSuccess('RFQ stage approved');
        this.loadRfqs();
        this.loadWorkspace(rfqId);
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not approve RFQ'));
        this.cdr.markForCheck();
      }
    });
  }

  rejectRfq(): void {
    const rfqId = this.managedRfq?.id;
    if (rfqId == null) {
      return;
    }
    this.service.rejectRfq(rfqId, {
      approver: this.trimOrNull(this.decision.approver),
      comment: this.trimOrNull(this.decision.comment)
    }).subscribe({
      next: updated => {
        this.managedRfq = updated;
        this.decision = { approver: '', comment: '' };
        this.notifications.showSuccess('RFQ rejected');
        this.loadRfqs();
        this.loadWorkspace(rfqId);
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not reject RFQ'));
        this.cdr.markForCheck();
      }
    });
  }

  openStages(): void {
    this.stagesOpen = true;
    this.loadStages();
  }

  closeStages(): void {
    this.stagesOpen = false;
  }

  loadStages(): void {
    this.service.getRfqStages().subscribe({
      next: stages => {
        this.stages = stages ?? [];
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not load RFQ stages'));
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
    this.service.createRfqStage({ name, priority }).subscribe({
      next: () => {
        this.stageSaving = false;
        this.newStage = { name: '', priority: 1 };
        this.notifications.showSuccess('Stage added');
        this.loadStages();
      },
      error: (err: unknown) => {
        this.stageSaving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not add RFQ stage'));
        this.cdr.markForCheck();
      }
    });
  }

  removeStage(stage: ProcurementRfqStage): void {
    if (stage.id == null) {
      return;
    }
    this.service.deleteRfqStage(stage.id).subscribe({
      next: () => {
        this.notifications.showSuccess('Stage deleted');
        this.loadStages();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not delete RFQ stage'));
        this.cdr.markForCheck();
      }
    });
  }

  canPushToEgp(): boolean {
    const status = (this.managedRfq?.status || '').toUpperCase();
    const egpStatus = (this.managedRfq?.egpStatus || 'NOT_PUSHED').toUpperCase();
    return (status === 'OPEN' || status === 'CLOSED')
      && egpStatus !== 'SUBMITTED' && egpStatus !== 'PUBLISHED';
  }

  isRfqApproved(): boolean {
    const status = (this.managedRfq?.status || '').toUpperCase();
    return status === 'OPEN' || status === 'CLOSED';
  }

  async pushToEgp(): Promise<void> {
    const rfqId = this.managedRfq?.id;
    if (rfqId == null || this.egpPushing) {
      return;
    }
    const confirmed = await this.notifications.confirm(
      'Push RFQ to eGP Zimbabwe?',
      `Publish ${this.managedRfq?.rfqNumber || 'this RFQ'} to the e-Government Procurement portal.`,
      'Push to eGP'
    );
    if (!confirmed) {
      return;
    }
    this.egpPushing = true;
    this.service.pushRfqToEgp(rfqId).subscribe({
      next: updated => {
        this.egpPushing = false;
        this.managedRfq = updated;
        if ((updated.egpStatus || '').toUpperCase() === 'FAILED') {
          this.notifications.showError(updated.egpResponseMessage || 'eGP push failed');
        } else {
          this.notifications.showSuccess(
            `RFQ pushed to eGP${updated.egpReference ? ' - ' + updated.egpReference : ''}`
          );
        }
        this.loadRfqs();
        this.loadWorkspace(rfqId);
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.egpPushing = false;
        this.notifications.showError(this.errorMessage(err, 'Could not push RFQ to eGP'));
        this.cdr.markForCheck();
      }
    });
  }

  openEgpSettings(): void {
    this.service.getEgpSettings().subscribe({
      next: settings => {
        this.egpSettings = settings;
        this.egpForm = {
          enabled: settings.enabled,
          simulationMode: settings.simulationMode,
          environment: settings.environment || 'SANDBOX',
          baseUrl: settings.baseUrl || '',
          apiKey: '',
          entityCode: settings.entityCode || '',
          entityName: settings.entityName || '',
          publishPath: settings.publishPath || '/tenders/publish',
          defaultCurrency: settings.defaultCurrency || 'USD',
          defaultCategory: settings.defaultCategory || 'Goods',
          timeoutSeconds: settings.timeoutSeconds ?? 30
        };
        this.egpSettingsOpen = true;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not load eGP settings'));
        this.cdr.markForCheck();
      }
    });
  }

  closeEgpSettings(): void {
    this.egpSettingsOpen = false;
    this.cdr.markForCheck();
  }

  saveEgpSettings(): void {
    const payload: UpdateEgpSettingsRequest = {
      enabled: this.egpForm.enabled,
      simulationMode: this.egpForm.simulationMode,
      environment: this.egpForm.environment || 'SANDBOX',
      baseUrl: this.trimOrNull(this.egpForm.baseUrl),
      apiKey: this.trimOrNull(this.egpForm.apiKey),
      entityCode: this.trimOrNull(this.egpForm.entityCode),
      entityName: this.trimOrNull(this.egpForm.entityName),
      publishPath: this.trimOrNull(this.egpForm.publishPath),
      defaultCurrency: this.trimOrNull(this.egpForm.defaultCurrency),
      defaultCategory: this.trimOrNull(this.egpForm.defaultCategory),
      timeoutSeconds: Number(this.egpForm.timeoutSeconds ?? 30)
    };
    this.egpSaving = true;
    this.service.updateEgpSettings(payload).subscribe({
      next: settings => {
        this.egpSaving = false;
        this.egpSettings = settings;
        this.egpSettingsOpen = false;
        this.notifications.showSuccess('eGP settings saved');
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.egpSaving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not save eGP settings'));
        this.cdr.markForCheck();
      }
    });
  }

  private loadEgpSettings(): void {
    this.service.getEgpSettings().subscribe({
      next: settings => {
        this.egpSettings = settings;
        this.cdr.markForCheck();
      },
      error: () => {
        this.egpSettings = null;
      }
    });
  }

  private blankEgpSettings(): UpdateEgpSettingsRequest {
    return {
      enabled: true,
      simulationMode: true,
      environment: 'SANDBOX',
      baseUrl: 'https://egp.gov.zw/api/v1',
      apiKey: '',
      entityCode: '',
      entityName: '',
      publishPath: '/tenders/publish',
      defaultCurrency: 'USD',
      defaultCategory: 'Goods',
      timeoutSeconds: 30
    };
  }

  private loadWorkspace(rfqId: number): void {
    this.manageLoading = true;
    forkJoin({
      responses: this.service.getRfqResponses(rfqId),
      lines: this.service.getRfqLines(rfqId),
      comparative: this.service.getRfqComparative(rfqId),
      history: this.service.getRfqHistory(rfqId),
      submissions: this.service.getEgpSubmissions(rfqId)
    }).subscribe({
      next: result => {
        this.responses = result.responses ?? [];
        this.rfqLines = result.lines ?? [];
        this.comparatives = result.comparative ?? [];
        this.rfqHistory = result.history ?? [];
        this.egpSubmissions = result.submissions ?? [];
        this.manageLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.manageLoading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load the RFQ workspace'));
        this.cdr.markForCheck();
      }
    });
  }

  private reloadComparative(rfqId: number): void {
    this.service.getRfqComparative(rfqId).subscribe({
      next: comparatives => {
        this.comparatives = comparatives ?? [];
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not refresh comparative schedules'));
        this.cdr.markForCheck();
      }
    });
  }

  private blankRfq(): RfqCreateFormModel {
    return { startDate: '', endDate: '', category: '', description: '' };
  }

  private blankResponse(): RfqResponseFormModel {
    return { supplierId: null, quoteUrl: '', dateReceived: '', notes: '' };
  }

  private blankComparative(): ComparativeFormModel {
    return {
      rfqLineId: null,
      supplierId: null,
      amountQuoted: null,
      tax: '',
      paymentTerms: '',
      quoteValidity: '',
      deliveryPeriod: '',
      hasVat: 'NO',
      hasPraz: 'NO',
      hasTax: 'NO',
      hasSpecs: 'NO'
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
