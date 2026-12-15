import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { FILE_REQUEST_STATUSES, FileMovementService, FileRequest } from '../services/file-movement.service';

@Component({
  selector: 'app-file-request-list',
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
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './file-request-list.component.html',
  styleUrl: './file-request-list.component.scss'
})
export class FileRequestListComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);

  requests: FileRequest[] = [];
  requestForm: FormGroup;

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
    { label: 'New Request', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'userId', header: 'User ID' },
    { value: 'fileName', header: 'File Name' },
    { value: 'fileType', header: 'File Type' },
    { value: 'serialNo', header: 'Serial No' },
    { value: 'status', header: 'Status', dataType: 'status' }
  ];

  filterFields: TableFilterField[] = [
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: FILE_REQUEST_STATUSES.map(status => ({ label: status, value: status })),
      colSpan: 'col-md-3'
    }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Issue', icon: 'assignment_turned_in', color: 'primary', function: (row: any) => this.issue(row as FileRequest) },
    { label: 'Return', icon: 'assignment_return', color: 'accent', function: (row: any) => this.returnFile(row as FileRequest) }
  ];

  constructor(
    private fileMovementService: FileMovementService,
    private fb: FormBuilder,
    private notification: NotificationService
  ) {
    this.requestForm = this.fb.group({
      userId: [null, [Validators.required, Validators.min(1)]],
      fileName: ['', Validators.required],
      fileType: [''],
      serialNo: [''],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.fileMovementService.getRequests(this.pageIndex, this.pageSize, this.statusFilter, this.currentSort).subscribe({
      next: (page) => {
        this.requests = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load file requests', err);
        this.notification.showError('Failed to load file requests');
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
    this.requestForm.reset({
      userId: null,
      fileName: '',
      fileType: '',
      serialNo: '',
      description: ''
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }

  saveRequest(): void {
    if (this.requestForm.invalid) {
      this.requestForm.markAllAsTouched();
      return;
    }

    const value = this.requestForm.value;
    this.isSaving = true;
    this.fileMovementService.createRequest({
      userId: Number(value.userId),
      fileName: value.fileName,
      fileType: value.fileType || undefined,
      serialNo: value.serialNo || undefined,
      description: value.description || undefined
    }).subscribe({
      next: () => {
        this.isSaving = false;
        this.notification.showSuccess('File request submitted');
        this.closeModal();
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to create file request', err);
        this.notification.showError('Failed to create file request');
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  async issue(request: FileRequest): Promise<void> {
    if (request.status !== 'PENDING') {
      this.notification.showWarning(`Only PENDING requests can be issued (current: ${request.status ?? 'UNKNOWN'})`);
      return;
    }
    const issuedBy = await this.notification.prompt('Issue File', 'Issued by', '', 'Staff name');
    if (issuedBy === null) {
      return;
    }
    const actor = issuedBy.trim();
    if (!actor) {
      this.notification.showWarning('Issued by is required');
      return;
    }

    this.fileMovementService.issueRequest(request.id!, actor).subscribe({
      next: () => {
        this.notification.showSuccess(`File issued for ${request.fileName}`);
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to issue file', err);
        this.notification.showError('Failed to issue file');
        this.cdr.markForCheck();
      }
    });
  }

  async returnFile(request: FileRequest): Promise<void> {
    if (request.status !== 'GRANTED') {
      this.notification.showWarning(`Only GRANTED requests can be returned (current: ${request.status ?? 'UNKNOWN'})`);
      return;
    }
    const confirmed = await this.notification.confirm('Return File', `Mark ${request.fileName} as returned?`, 'Return');
    if (!confirmed) {
      return;
    }

    this.fileMovementService.returnRequest(request.id!).subscribe({
      next: () => {
        this.notification.showSuccess(`File ${request.fileName} returned`);
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to return file', err);
        this.notification.showError('Failed to return file');
        this.cdr.markForCheck();
      }
    });
  }
}
