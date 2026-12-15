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
import {
  OrderAttachmentRequest,
  OrderConditionRequest,
  ProcurementOrderAttachment,
  ProcurementOrderCondition,
  ProcurementOrderHeader,
  ProcurementOrderHistory,
  ProcurementService
} from '../services/procurement.service';

type OrderModalMode = 'conditions' | 'attachments' | 'history' | null;

interface OrderConditionFormModel {
  conditionText: string;
}

interface OrderAttachmentFormModel {
  name: string;
  path: string;
}

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BreadcrumbComponent,
    DataGridComponent,
    WindowModalComponent
  ],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss'
})
export class OrderListComponent implements OnInit {
  private readonly service = inject(ProcurementService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: ProcurementOrderHeader[] = [];
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  currentSort: string[] = ['id', 'asc'];
  loading = false;

  columns: TableColumnHeader[] = [
    { header: 'Order Number', value: 'orderNumber' },
    { header: 'Order Date', value: 'orderDate', dataType: 'date' },
    { header: 'Supplier', value: 'supplier.name' },
    { header: 'Total Amount', value: 'totalAmount' },
    { header: 'Status', value: 'status', dataType: 'status' },
    { header: 'Payment Status', value: 'paymentStatus', dataType: 'status' }
  ];

  actions: TableActionInterface[] = [
    { label: 'Submit to Voucher', icon: 'send', color: 'primary', function: row => this.submitToVoucher(row as ProcurementOrderHeader) },
    { label: 'Cancel', icon: 'cancel', color: 'warn', function: row => this.cancelOrder(row as ProcurementOrderHeader) },
    { label: 'Conditions', icon: 'rule', color: 'accent', function: row => this.openOrderModal(row as ProcurementOrderHeader, 'conditions') },
    { label: 'Attachments', icon: 'attach_file', color: 'accent', function: row => this.openOrderModal(row as ProcurementOrderHeader, 'attachments') },
    { label: 'History', icon: 'history', color: 'primary', function: row => this.openOrderModal(row as ProcurementOrderHeader, 'history') }
  ];

  modalOpen = false;
  modalMode: OrderModalMode = null;
  selectedOrder: ProcurementOrderHeader | null = null;
  modalLoading = false;
  conditions: ProcurementOrderCondition[] = [];
  attachments: ProcurementOrderAttachment[] = [];
  history: ProcurementOrderHistory[] = [];
  attachmentsError = '';
  conditionSaving = false;
  attachmentSaving = false;
  conditionForm: OrderConditionFormModel = { conditionText: '' };
  attachmentForm: OrderAttachmentFormModel = { name: '', path: '' };

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.service.getOrders(this.pageIndex, this.pageSize, this.currentSort).subscribe({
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
        this.notifications.showError(this.errorMessage(err, 'Could not load purchase orders'));
        this.cdr.markForCheck();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadOrders();
  }

  onSortChange(event: Sort): void {
    this.currentSort = event.direction ? [event.active, event.direction] : ['id', 'asc'];
    this.pageIndex = 0;
    this.loadOrders();
  }

  submitToVoucher(order: ProcurementOrderHeader): void {
    const orderId = order.id;
    if (orderId == null) {
      return;
    }
    this.service.submitOrderToVoucher(orderId).subscribe({
      next: updated => {
        this.notifications.showSuccess(`Order ${updated.orderNumber || ''} submitted to voucher`);
        this.loadOrders();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not submit order to voucher'));
        this.cdr.markForCheck();
      }
    });
  }

  async cancelOrder(order: ProcurementOrderHeader): Promise<void> {
    const orderId = order.id;
    if (orderId == null) {
      return;
    }
    const confirmed = await this.notifications.confirm(
      'Cancel purchase order?',
      `Cancel order ${order.orderNumber || ''}? This action cannot be undone.`,
      'Cancel order'
    );
    if (!confirmed) {
      return;
    }
    this.service.cancelOrder(orderId).subscribe({
      next: updated => {
        this.notifications.showSuccess(`Order ${updated.orderNumber || ''} cancelled`);
        this.loadOrders();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not cancel purchase order'));
        this.cdr.markForCheck();
      }
    });
  }

  openOrderModal(order: ProcurementOrderHeader, mode: Exclude<OrderModalMode, null>): void {
    if (order.id == null) {
      return;
    }
    this.selectedOrder = order;
    this.modalMode = mode;
    this.modalOpen = true;
    this.conditions = [];
    this.attachments = [];
    this.history = [];
    this.attachmentsError = '';
    this.conditionForm = { conditionText: '' };
    this.attachmentForm = { name: '', path: '' };
    this.loadModalData(order.id, mode);
    this.cdr.markForCheck();
  }

  closeOrderModal(): void {
    this.modalOpen = false;
    this.modalMode = null;
    this.selectedOrder = null;
    this.cdr.markForCheck();
  }

  addCondition(): void {
    const orderId = this.selectedOrder?.id;
    const conditionText = this.conditionForm.conditionText.trim();
    if (orderId == null) {
      return;
    }
    if (!conditionText) {
      this.notifications.showWarning('Condition text is required');
      return;
    }
    const payload: OrderConditionRequest = { conditionText };
    this.conditionSaving = true;
    this.service.addOrderCondition(orderId, payload).subscribe({
      next: created => {
        this.conditionSaving = false;
        this.conditions = [...this.conditions, created];
        this.conditionForm = { conditionText: '' };
        this.notifications.showSuccess('Order condition added');
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.conditionSaving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not add order condition'));
        this.cdr.markForCheck();
      }
    });
  }

  addAttachment(): void {
    const orderId = this.selectedOrder?.id;
    const name = this.attachmentForm.name.trim();
    const path = this.attachmentForm.path.trim();
    if (orderId == null) {
      return;
    }
    if (!name || !path) {
      this.notifications.showWarning('Attachment name and path are required');
      return;
    }
    const payload: OrderAttachmentRequest = { name, path };
    this.attachmentSaving = true;
    this.service.addOrderAttachment(orderId, payload).subscribe({
      next: created => {
        this.attachmentSaving = false;
        this.attachments = [...this.attachments, created];
        this.attachmentForm = { name: '', path: '' };
        this.notifications.showSuccess('Order attachment added');
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.attachmentSaving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not add order attachment'));
        this.cdr.markForCheck();
      }
    });
  }

  modalTitle(): string {
    switch (this.modalMode) {
      case 'conditions':
        return 'Order Conditions';
      case 'attachments':
        return 'Order Attachments';
      case 'history':
        return 'Order History';
      default:
        return 'Purchase Order';
    }
  }

  statusClass(status: string | null | undefined): string {
    return `status-pill ${(status || 'unknown').toLowerCase().replace(/_/g, '-')}`;
  }

  private loadModalData(orderId: number, mode: Exclude<OrderModalMode, null>): void {
    this.modalLoading = true;
    if (mode === 'conditions') {
      this.service.getOrderConditions(orderId).subscribe({
        next: conditions => {
          this.conditions = conditions ?? [];
          this.modalLoading = false;
          this.cdr.markForCheck();
        },
        error: (err: unknown) => {
          this.modalLoading = false;
          this.notifications.showError(this.errorMessage(err, 'Could not load order conditions'));
          this.cdr.markForCheck();
        }
      });
      return;
    }
    if (mode === 'attachments') {
      this.service.getOrderAttachments(orderId).subscribe({
        next: attachments => {
          this.attachments = attachments ?? [];
          this.attachmentsError = '';
          this.modalLoading = false;
          this.cdr.markForCheck();
        },
        error: (err: unknown) => {
          this.attachments = [];
          this.attachmentsError = `${this.errorMessage(err, 'Could not load attachments')}. You can still add a new attachment.`;
          this.modalLoading = false;
          this.cdr.markForCheck();
        }
      });
      return;
    }
    this.service.getOrderHistory(orderId).subscribe({
      next: history => {
        this.history = history ?? [];
        this.modalLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.modalLoading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load order history'));
        this.cdr.markForCheck();
      }
    });
  }

  private errorMessage(err: unknown, fallback: string): string {
    const error = err as { error?: { message?: string }; message?: string };
    return error?.error?.message || error?.message || fallback;
  }
}
