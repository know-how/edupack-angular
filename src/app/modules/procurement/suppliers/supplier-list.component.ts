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
  ProcurementService,
  ProcurementSupplier,
  ProcurementSupplierDocument,
  SupplierDocumentRequest,
  SupplierRequest
} from '../services/procurement.service';

interface SupplierFormModel {
  name: string;
  phoneNumber: string;
  email: string;
  address: string;
  status: string;
}

interface SupplierDocumentFormModel {
  documentType: string;
  documentUrl: string;
  validUntil: string;
}

@Component({
  selector: 'app-supplier-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BreadcrumbComponent,
    DataGridComponent,
    WindowModalComponent
  ],
  templateUrl: './supplier-list.component.html',
  styleUrl: './supplier-list.component.scss'
})
export class SupplierListComponent implements OnInit {
  private readonly service = inject(ProcurementService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: ProcurementSupplier[] = [];
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  currentSort: string[] = ['id', 'asc'];
  loading = false;

  readonly statuses = ['ACTIVE', 'INACTIVE', 'SUSPENDED'];

  columns: TableColumnHeader[] = [
    { header: 'Supplier', value: 'name' },
    { header: 'Phone', value: 'phoneNumber' },
    { header: 'Email', value: 'email' },
    { header: 'Status', value: 'status', dataType: 'status' }
  ];

  actions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEdit(row as ProcurementSupplier) },
    { label: 'Documents', icon: 'description', color: 'accent', function: row => this.openDocuments(row as ProcurementSupplier) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.deleteSupplier(row as ProcurementSupplier) }
  ];

  createButton: CreateButtonInterface[] = [
    { label: 'Add Supplier', icon: 'add', modalId: 'create', function: () => {} }
  ];

  modalOpen = false;
  editingId: number | null = null;
  saving = false;
  supplierForm: SupplierFormModel = this.blankSupplier();

  documentsOpen = false;
  documentSupplier: ProcurementSupplier | null = null;
  documents: ProcurementSupplierDocument[] = [];
  documentsLoading = false;
  documentSaving = false;
  documentForm: SupplierDocumentFormModel = this.blankDocument();

  ngOnInit(): void {
    this.loadSuppliers();
  }

  loadSuppliers(): void {
    this.loading = true;
    this.service.getSuppliers(this.pageIndex, this.pageSize, this.currentSort).subscribe({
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
        this.notifications.showError(this.errorMessage(err, 'Could not load suppliers'));
        this.cdr.markForCheck();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadSuppliers();
  }

  onSortChange(event: Sort): void {
    this.currentSort = event.direction ? [event.active, event.direction] : ['id', 'asc'];
    this.pageIndex = 0;
    this.loadSuppliers();
  }

  openCreate(): void {
    this.editingId = null;
    this.supplierForm = this.blankSupplier();
    this.modalOpen = true;
    this.cdr.markForCheck();
  }

  openEdit(supplier: ProcurementSupplier): void {
    if (supplier.id == null) {
      return;
    }
    this.editingId = supplier.id;
    this.supplierForm = {
      name: supplier.name ?? '',
      phoneNumber: supplier.phoneNumber ?? '',
      email: supplier.email ?? '',
      address: supplier.address ?? '',
      status: supplier.status ?? 'ACTIVE'
    };
    this.modalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.modalOpen = false;
    this.cdr.markForCheck();
  }

  saveSupplier(): void {
    const name = this.supplierForm.name.trim();
    if (!name) {
      this.notifications.showWarning('Supplier name is required');
      return;
    }
    const payload: SupplierRequest = {
      name,
      phoneNumber: this.trimOrNull(this.supplierForm.phoneNumber),
      email: this.trimOrNull(this.supplierForm.email),
      address: this.trimOrNull(this.supplierForm.address),
      status: this.supplierForm.status || 'ACTIVE'
    };
    this.saving = true;
    const request = this.editingId != null
      ? this.service.updateSupplier(this.editingId, payload)
      : this.service.createSupplier(payload);
    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess(this.editingId != null ? 'Supplier updated' : 'Supplier created');
        this.loadSuppliers();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not save supplier'));
        this.cdr.markForCheck();
      }
    });
  }

  async deleteSupplier(supplier: ProcurementSupplier): Promise<void> {
    const supplierId = supplier.id;
    if (supplierId == null) {
      return;
    }
    const confirmed = await this.notifications.confirm(
      'Delete supplier?',
      `Soft-delete "${supplier.name || 'supplier'}"? The supplier will no longer appear in selection lists.`,
      'Delete'
    );
    if (!confirmed) {
      return;
    }
    this.service.deleteSupplier(supplierId).subscribe({
      next: () => {
        this.notifications.showSuccess('Supplier deleted');
        this.loadSuppliers();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not delete supplier'));
        this.cdr.markForCheck();
      }
    });
  }

  openDocuments(supplier: ProcurementSupplier): void {
    if (supplier.id == null) {
      return;
    }
    this.documentSupplier = supplier;
    this.documents = [];
    this.documentForm = this.blankDocument();
    this.documentsOpen = true;
    this.loadDocuments();
    this.cdr.markForCheck();
  }

  closeDocuments(): void {
    this.documentsOpen = false;
    this.documentSupplier = null;
    this.cdr.markForCheck();
  }

  loadDocuments(): void {
    const supplierId = this.documentSupplier?.id;
    if (supplierId == null) {
      return;
    }
    this.documentsLoading = true;
    this.service.getSupplierDocuments(supplierId).subscribe({
      next: documents => {
        this.documents = documents ?? [];
        this.documentsLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.documents = [];
        this.documentsLoading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load supplier documents'));
        this.cdr.markForCheck();
      }
    });
  }

  addDocument(): void {
    const supplierId = this.documentSupplier?.id;
    if (supplierId == null) {
      return;
    }
    const documentType = this.documentForm.documentType.trim();
    if (!documentType) {
      this.notifications.showWarning('Document type is required');
      return;
    }
    const payload: SupplierDocumentRequest = {
      documentType,
      documentUrl: this.trimOrNull(this.documentForm.documentUrl),
      validUntil: this.documentForm.validUntil || null
    };
    this.documentSaving = true;
    this.service.addSupplierDocument(supplierId, payload).subscribe({
      next: () => {
        this.documentSaving = false;
        this.documentForm = this.blankDocument();
        this.notifications.showSuccess('Supplier document added');
        this.loadDocuments();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.documentSaving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not add supplier document'));
        this.cdr.markForCheck();
      }
    });
  }

  private blankSupplier(): SupplierFormModel {
    return { name: '', phoneNumber: '', email: '', address: '', status: 'ACTIVE' };
  }

  private blankDocument(): SupplierDocumentFormModel {
    return { documentType: '', documentUrl: '', validUntil: '' };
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
