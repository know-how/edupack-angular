import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { FileDetail, FileMovementService } from '../services/file-movement.service';

@Component({
  selector: 'app-file-list',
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
  templateUrl: './file-list.component.html',
  styleUrl: './file-list.component.scss'
})
export class FileListComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly searchSubject = new Subject<string>();

  files: FileDetail[] = [];
  fileForm: FormGroup;
  contentForm: FormGroup;
  selectedFile: FileDetail | null = null;

  isModalOpen = false;
  isContentModalOpen = false;
  isEditing = false;
  isLoading = false;
  isSaving = false;

  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchQuery = '';
  currentSort: string[] = ['id', 'asc'];

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'Add File', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'fileName', header: 'File Name' },
    { value: 'fileType', header: 'File Type' },
    { value: 'serialNo', header: 'Serial No' },
    { value: 'status', header: 'Status', dataType: 'status' },
    { value: 'issuedTo', header: 'Issued To' }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row as FileDetail) },
    { label: 'Add Content', icon: 'note_add', color: 'accent', function: (row: any) => this.openContentModal(row as FileDetail) }
  ];

  constructor(
    private fileMovementService: FileMovementService,
    private fb: FormBuilder,
    private notification: NotificationService
  ) {
    this.fileForm = this.fb.group({
      id: [null],
      fileName: ['', Validators.required],
      fileType: [''],
      serialNo: ['', Validators.required],
      description: ['']
    });
    this.contentForm = this.fb.group({
      content: ['', Validators.required],
      pages: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(query => {
      this.searchQuery = query;
      this.pageIndex = 0;
      this.loadData();
    });
  }

  loadData(): void {
    this.isLoading = true;
    this.fileMovementService.getFiles(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.files = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load files', err);
        this.notification.showError('Failed to load files');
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
      this.currentSort = ['id', 'asc'];
    }
    this.pageIndex = 0;
    this.loadData();
  }

  onSearchInput(query: string): void {
    this.searchSubject.next(query);
  }

  openCreateModal(): void {
    this.isEditing = false;
    this.fileForm.reset({
      id: null,
      fileName: '',
      fileType: '',
      serialNo: '',
      description: ''
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  openEditModal(file: FileDetail): void {
    this.isEditing = true;
    this.fileForm.reset({
      id: file.id ?? null,
      fileName: file.fileName,
      fileType: file.fileType ?? '',
      serialNo: file.serialNo,
      description: file.description ?? ''
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }

  saveFile(): void {
    if (this.fileForm.invalid) {
      this.fileForm.markAllAsTouched();
      return;
    }

    const value = this.fileForm.value;
    const payload = {
      fileName: value.fileName,
      fileType: value.fileType || undefined,
      serialNo: value.serialNo,
      description: value.description || undefined
    };
    const id = value.id as number | null;
    const request = this.isEditing && id != null
      ? this.fileMovementService.updateFile(id, payload)
      : this.fileMovementService.createFile(payload);

    this.isSaving = true;
    request.subscribe({
      next: () => {
        this.isSaving = false;
        this.notification.showSuccess(this.isEditing ? 'File updated' : 'File registered');
        this.closeModal();
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to save file', err);
        this.notification.showError('Failed to save file');
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  openContentModal(file: FileDetail): void {
    this.selectedFile = file;
    this.contentForm.reset({ content: '', pages: 0 });
    this.isContentModalOpen = true;
    this.cdr.markForCheck();
  }

  closeContentModal(): void {
    this.isContentModalOpen = false;
    this.selectedFile = null;
    this.cdr.markForCheck();
  }

  saveContent(): void {
    const fileId = this.selectedFile?.id;
    if (this.contentForm.invalid || fileId == null) {
      this.contentForm.markAllAsTouched();
      return;
    }

    const value = this.contentForm.value;
    const pages = Number(value.pages);
    this.isSaving = true;
    this.fileMovementService.addContent(fileId, {
      content: value.content,
      pages: Number.isFinite(pages) ? pages : 0
    }).subscribe({
      next: () => {
        this.isSaving = false;
        this.notification.showSuccess('Content added to file');
        this.closeContentModal();
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to add file content', err);
        this.notification.showError('Failed to add file content');
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }
}
