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
import {
  ProcurementOrderHeader,
  ProcurementOrderVariation,
  ProcurementService,
  VariationRequest
} from '../services/procurement.service';

interface VariationFormModel {
  orderId: number | null;
  amount: number | null;
  variationDate: string;
  type: string;
  notes: string;
  requestedBy: string;
}

@Component({
  selector: 'app-variation-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BreadcrumbComponent,
    DataGridComponent,
    WindowModalComponent
  ],
  templateUrl: './variation-list.component.html',
  styleUrl: './variation-list.component.scss'
})
export class VariationListComponent implements OnInit {
  private readonly service = inject(ProcurementService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: ProcurementOrderVariation[] = [];
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  currentSort: string[] = ['id', 'asc'];
  loading = false;

  orders: ProcurementOrderHeader[] = [];
  ordersLoading = false;

  columns: TableColumnHeader[] = [
    { header: 'Order', value: 'header.orderNumber' },
    { header: 'Amount', value: 'amount' },
    { header: 'Variance', value: 'variance' },
    { header: 'Variation Date', value: 'variationDate', dataType: 'date' },
    { header: 'Status', value: 'status', dataType: 'status' },
    { header: 'Requested By', value: 'requestedBy' }
  ];

  actions: TableActionInterface[] = [
    { label: 'Approve', icon: 'check_circle', color: 'primary', function: row => this.approve(row as ProcurementOrderVariation) },
    { label: 'Reject', icon: 'cancel', color: 'warn', function: row => this.reject(row as ProcurementOrderVariation) }
  ];

  createButton: CreateButtonInterface[] = [
    { label: 'New Variation', icon: 'add', modalId: 'create', function: () => {} }
  ];

  modalOpen = false;
  saving = false;
  actionId: number | null = null;
  variationForm: VariationFormModel = this.blankVariation();

  ngOnInit(): void {
    this.loadVariations();
  }

  loadVariations(): void {
    this.loading = true;
    this.service.getVariations(this.pageIndex, this.pageSize, this.currentSort).subscribe({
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
        this.notifications.showError(this.errorMessage(err, 'Could not load order variations'));
        this.cdr.markForCheck();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadVariations();
  }

  onSortChange(event: Sort): void {
    this.currentSort = event.direction ? [event.active, event.direction] : ['id', 'asc'];
    this.pageIndex = 0;
    this.loadVariations();
  }

  openCreate(): void {
    this.variationForm = this.blankVariation();
    this.modalOpen = true;
    this.loadOrders();
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.modalOpen = false;
    this.cdr.markForCheck();
  }

  selectedOrder(): ProcurementOrderHeader | undefined {
    const orderId = this.variationForm.orderId;
    return orderId == null ? undefined : this.orders.find(order => order.id === orderId);
  }

  variancePreview(): number | null {
    const order = this.selectedOrder();
    if (order == null || this.variationForm.amount == null) {
      return null;
    }
    return Number(this.variationForm.amount) - Number(order.totalAmount ?? 0);
  }

  saveVariation(): void {
    const orderId = this.variationForm.orderId;
    if (orderId == null) {
      this.notifications.showWarning('Select the purchase order being varied');
      return;
    }
    const amount = Number(this.variationForm.amount ?? 0);
    if (amount < 0) {
      this.notifications.showWarning('Variation amount cannot be negative');
      return;
    }
    const order = this.selectedOrder();
    if (order != null && amount < Number(order.totalAmount ?? 0)) {
      this.notifications.showWarning('Variation amount cannot be less than the original order total');
      return;
    }
    const payload: VariationRequest = {
      amount,
      variance: this.variancePreview(),
      variationDate: this.variationForm.variationDate || null,
      type: this.trimOrNull(this.variationForm.type),
      notes: this.trimOrNull(this.variationForm.notes),
      requestedBy: this.trimOrNull(this.variationForm.requestedBy)
    };
    this.saving = true;
    this.service.createVariation(orderId, payload).subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess('Order variation created');
        this.loadVariations();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not create order variation'));
        this.cdr.markForCheck();
      }
    });
  }

  async approve(variation: ProcurementOrderVariation): Promise<void> {
    const variationId = variation.id;
    if (variationId == null || this.actionId != null) {
      return;
    }
    if ((variation.status || '').toUpperCase() !== 'PENDING') {
      this.notifications.showWarning('Only pending variations can be approved');
      return;
    }
    const confirmed = await this.notifications.confirm(
      'Approve variation?',
      `Approve variation ${variationId} for order ${variation.header?.orderNumber || ''}?`,
      'Approve'
    );
    if (!confirmed) {
      return;
    }
    this.actionId = variationId;
    this.service.approveVariation(variationId, {}).subscribe({
      next: () => {
        this.actionId = null;
        this.notifications.showSuccess('Variation approved');
        this.loadVariations();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.actionId = null;
        this.notifications.showError(this.errorMessage(err, 'Could not approve variation'));
        this.cdr.markForCheck();
      }
    });
  }

  async reject(variation: ProcurementOrderVariation): Promise<void> {
    const variationId = variation.id;
    if (variationId == null || this.actionId != null) {
      return;
    }
    if ((variation.status || '').toUpperCase() !== 'PENDING') {
      this.notifications.showWarning('Only pending variations can be rejected');
      return;
    }
    const confirmed = await this.notifications.confirm(
      'Reject variation?',
      `Reject variation ${variationId} for order ${variation.header?.orderNumber || ''}?`,
      'Reject'
    );
    if (!confirmed) {
      return;
    }
    this.actionId = variationId;
    this.service.rejectVariation(variationId, {}).subscribe({
      next: () => {
        this.actionId = null;
        this.notifications.showSuccess('Variation rejected');
        this.loadVariations();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.actionId = null;
        this.notifications.showError(this.errorMessage(err, 'Could not reject variation'));
        this.cdr.markForCheck();
      }
    });
  }

  private loadOrders(): void {
    this.ordersLoading = true;
    this.service.getOrders(0, 200, ['id', 'desc']).subscribe({
      next: page => {
        this.orders = page.content ?? [];
        this.ordersLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.orders = [];
        this.ordersLoading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load purchase orders'));
        this.cdr.markForCheck();
      }
    });
  }

  private blankVariation(): VariationFormModel {
    return {
      orderId: null,
      amount: null,
      variationDate: '',
      type: '',
      notes: '',
      requestedBy: ''
    };
  }

  private trimOrNull(value: string): string | null {
    const trimmed = (value || '').trim();
    return trimmed ? trimmed : null;
  }

  private errorMessage(err: unknown, fallback: string): string {
    const error = err as { error?: { message?: string }; message?: string };
    return error?.error?.message || error?.message || fallback;
  }
}
