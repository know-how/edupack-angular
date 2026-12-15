import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { FleetManagerService } from '../services/fleet.service';
import { VehicleManagerDetail } from '../interfaces/fleet.interfaces';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';

@Component({
  selector: 'app-manager-list',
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
  templateUrl: './manager-list.component.html',
  styleUrl: './manager-list.component.scss'
})
export class ManagerListComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly workflows = inject(WorkflowRegistryService);

  isModalOpen = false;
  isEditing = false;
  isLoading = false;
  isSaving = false;

  managers: VehicleManagerDetail[] = [];
  managerForm: FormGroup;

  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchQuery = '';
  currentSort: string[] = ['id', 'asc'];
  private readonly searchSubject = new Subject<string>();

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'Add Manager', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'name', header: 'Name' },
    { value: 'email', header: 'Email' },
    { value: 'phoneNumber', header: 'Phone Number' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'name', label: 'Name', type: 'text', colSpan: 'col-md-4' },
    { name: 'email', label: 'Email', type: 'text', colSpan: 'col-md-4' }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row as VehicleManagerDetail) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteManager(row as VehicleManagerDetail) }
  ];

  private readonly managerService = inject(FleetManagerService);
  private readonly fb = inject(FormBuilder);
  private readonly notification = inject(NotificationService);

  constructor() {
    this.managerForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      email: ['', Validators.email],
      phoneNumber: ['']
    });
  }

  ngOnInit(): void {
    this.registerWorkflows();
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

  private registerWorkflows(): void {
    this.workflows.addActions('fleet', [
      {
        id: 'fleet-manager-add',
        label: 'Add Fleet Manager',
        icon: 'person_add',
        description: 'Add a fleet manager contact',
        run: () => this.openCreateModal(),
      },
    ]);
  }

  loadData(): void {
    this.isLoading = true;
    this.managerService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.managers = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load fleet managers', err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadManagers(): void {
    this.loadData();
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
    this.managerForm.reset({ name: '', email: '', phoneNumber: '' });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  openEditModal(manager: VehicleManagerDetail): void {
    this.isEditing = true;
    this.managerForm.patchValue(manager);
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.isSaving = false;
    this.cdr.markForCheck();
  }

  saveManager(): void {
    if (this.managerForm.invalid) {
      this.managerForm.markAllAsTouched();
      return;
    }

    const payload = this.managerForm.getRawValue();
    this.isSaving = true;
    const request = this.isEditing
      ? this.managerService.update(payload.id, payload)
      : this.managerService.create(payload);

    request.subscribe({
      next: () => {
        this.notification.showSuccess(this.isEditing ? 'Fleet manager updated' : 'Fleet manager added');
        this.closeModal();
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to save fleet manager', err);
        this.notification.showError('Failed to save fleet manager');
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  async deleteManager(manager: VehicleManagerDetail): Promise<void> {
    if (!manager.id) return;
    const confirmed = await this.notification.confirm(
      'Delete Fleet Manager',
      `Remove ${manager.name} from the fleet managers list?`,
      'Delete'
    );
    if (!confirmed) return;

    this.managerService.delete(manager.id).subscribe({
      next: () => {
        this.notification.showSuccess('Fleet manager deleted');
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to delete fleet manager', err);
        this.notification.showError('Failed to delete fleet manager');
        this.cdr.markForCheck();
      }
    });
  }
}
