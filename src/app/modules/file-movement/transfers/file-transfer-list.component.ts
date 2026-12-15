import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import {
  FILE_TRANSFER_STATUSES,
  FileDetail,
  FileMovementService,
  FileTransfer
} from '../services/file-movement.service';

@Component({
  selector: 'app-file-transfer-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DataGridComponent,
    WindowModalComponent,
    BreadcrumbComponent,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './file-transfer-list.component.html',
  styleUrl: './file-transfer-list.component.scss'
})
export class FileTransferListComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);

  transfers: FileTransfer[] = [];
  files: FileDetail[] = [];
  transferForm: FormGroup;

  isModalOpen = false;
  isLoading = false;
  isSaving = false;

  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchQuery = '';
  statusFilter = '';
  currentSort: string[] = ['id', 'desc'];

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'New Transfer', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'fileDetail.fileName', header: 'File' },
    { value: 'fromUser', header: 'From User' },
    { value: 'toUser', header: 'To User' },
    { value: 'transferDate', header: 'Transfer Date', dataType: 'date' },
    { value: 'status', header: 'Status', dataType: 'status' }
  ];

  filterFields: TableFilterField[] = [
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: FILE_TRANSFER_STATUSES.map(status => ({ label: status, value: status })),
      colSpan: 'col-md-3'
    }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Accept', icon: 'check_circle', color: 'primary', function: (row: any) => this.accept(row as FileTransfer) },
    { label: 'Decline', icon: 'cancel', color: 'warn', function: (row: any) => this.decline(row as FileTransfer) }
  ];

  constructor(
    private fileMovementService: FileMovementService,
    private fb: FormBuilder,
    private notification: NotificationService
  ) {
    this.transferForm = this.fb.group({
      fileDetailId: [null, Validators.required],
      fromUser: [null, [Validators.required, Validators.min(1)]],
      toUser: [null, [Validators.required, Validators.min(1)]],
      transferDate: [null, Validators.required],
      notes: ['']
    });
  }

  ngOnInit(): void {
    this.loadFiles();
    this.loadData();
  }

  loadFiles(): void {
    this.fileMovementService.getFiles(0, 500, '', ['fileName', 'asc']).subscribe({
      next: (page) => {
        this.files = page.content;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load files for transfers', err);
        this.notification.showError('Failed to load files');
        this.cdr.markForCheck();
      }
    });
  }

  loadData(): void {
    this.isLoading = true;
    this.fileMovementService.getTransfers(this.pageIndex, this.pageSize, this.statusFilter, this.currentSort).subscribe({
      next: (page) => {
        this.transfers = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load file transfers', err);
        this.notification.showError('Failed to load file transfers');
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }

  onSortChange(event: Sort): void {
    if (event.direction) {
      this.currentSort = [event.active, event.direction];
    } else {
      this.currentSort = ['id', 'desc'];
    }
    this.pageIndex = 0;
    this.loadData();
  }

  onSearchInput(query: string): void {
    this.searchQuery = query;
  }

  onFilterChange(filters: Record<string, unknown>): void {
    const status = filters['status'];
    this.statusFilter = status ? String(status) : '';
    this.pageIndex = 0;
    this.loadData();
  }

  openCreateModal(): void {
    this.transferForm.reset({
      fileDetailId: null,
      fromUser: null,
      toUser: null,
      transferDate: null,
      notes: ''
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }

  saveTransfer(): void {
    if (this.transferForm.invalid) {
      this.transferForm.markAllAsTouched();
      return;
    }

    const value = this.transferForm.value;
    const transferDate = this.toIsoDate(value.transferDate);
    if (!transferDate) {
      this.notification.showWarning('Transfer date is required');
      return;
    }

    this.isSaving = true;
    this.fileMovementService.createTransfer({
      fileDetailId: Number(value.fileDetailId),
      fromUser: Number(value.fromUser),
      toUser: Number(value.toUser),
      transferDate,
      notes: value.notes || undefined
    }).subscribe({
      next: () => {
        this.isSaving = false;
        this.notification.showSuccess('File transfer initiated');
        this.closeModal();
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to create file transfer', err);
        this.notification.showError('Failed to create file transfer');
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  async accept(transfer: FileTransfer): Promise<void> {
    if (transfer.status !== 'PENDING') {
      this.notification.showWarning(`Only PENDING transfers can be accepted (current: ${transfer.status ?? 'UNKNOWN'})`);
      return;
    }
    const acceptedBy = await this.notification.prompt('Accept Transfer', 'Accepted by', '', 'Staff name');
    if (acceptedBy === null) {
      return;
    }
    const actor = acceptedBy.trim();
    if (!actor) {
      this.notification.showWarning('Accepted by is required');
      return;
    }

    this.fileMovementService.acceptTransfer(transfer.id!, actor).subscribe({
      next: () => {
        this.notification.showSuccess('File transfer accepted');
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to accept file transfer', err);
        this.notification.showError('Failed to accept file transfer');
        this.cdr.markForCheck();
      }
    });
  }

  async decline(transfer: FileTransfer): Promise<void> {
    if (transfer.status !== 'PENDING') {
      this.notification.showWarning(`Only PENDING transfers can be declined (current: ${transfer.status ?? 'UNKNOWN'})`);
      return;
    }
    const declinedBy = await this.notification.prompt('Decline Transfer', 'Declined by', '', 'Staff name');
    if (declinedBy === null) {
      return;
    }
    const actor = declinedBy.trim();
    if (!actor) {
      this.notification.showWarning('Declined by is required');
      return;
    }

    this.fileMovementService.declineTransfer(transfer.id!, actor).subscribe({
      next: () => {
        this.notification.showSuccess('File transfer declined');
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to decline file transfer', err);
        this.notification.showError('Failed to decline file transfer');
        this.cdr.markForCheck();
      }
    });
  }

  private toIsoDate(value: unknown): string | null {
    if (!value) {
      return null;
    }
    const date = value instanceof Date ? value : new Date(String(value));
    if (isNaN(date.getTime())) {
      return null;
    }
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
