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
import { FleetDriverService } from '../services/fleet.service';
import { VehicleDriver } from '../interfaces/fleet.interfaces';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';

@Component({
  selector: 'app-driver-list',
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
  templateUrl: './driver-list.component.html',
  styleUrl: './driver-list.component.scss'
})
export class DriverListComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly workflows = inject(WorkflowRegistryService);

  isModalOpen = false;
  isEditing = false;
  isLoading = false;
  isSaving = false;

  drivers: VehicleDriver[] = [];
  driverForm: FormGroup;

  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchQuery = '';
  currentSort: string[] = ['id', 'asc'];
  private readonly searchSubject = new Subject<string>();

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'Add Driver', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'name', header: 'Name' },
    { value: 'licenseClass', header: 'License Class' },
    { value: 'licenseNumber', header: 'License Number' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'name', label: 'Name', type: 'text', colSpan: 'col-md-4' },
    { name: 'licenseNumber', label: 'License Number', type: 'text', colSpan: 'col-md-4' }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row as VehicleDriver) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteDriver(row as VehicleDriver) }
  ];

  private readonly driverService = inject(FleetDriverService);
  private readonly fb = inject(FormBuilder);
  private readonly notification = inject(NotificationService);

  constructor() {
    this.driverForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      licenseClass: [''],
      licenseNumber: [''],
      licenseCopyUrl: ['']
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
        id: 'fleet-driver-add',
        label: 'Add Driver',
        icon: 'badge',
        description: 'Register a fleet driver',
        run: () => this.openCreateModal(),
      },
    ]);
  }

  loadData(): void {
    this.isLoading = true;
    this.driverService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.drivers = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load drivers', err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadDrivers(): void {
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
    this.driverForm.reset({ name: '', licenseClass: '', licenseNumber: '', licenseCopyUrl: '' });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  openEditModal(driver: VehicleDriver): void {
    this.isEditing = true;
    this.driverForm.patchValue(driver);
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.isSaving = false;
    this.cdr.markForCheck();
  }

  saveDriver(): void {
    if (this.driverForm.invalid) {
      this.driverForm.markAllAsTouched();
      return;
    }

    const payload = this.driverForm.getRawValue();
    this.isSaving = true;
    const request = this.isEditing
      ? this.driverService.update(payload.id, payload)
      : this.driverService.create(payload);

    request.subscribe({
      next: () => {
        this.notification.showSuccess(this.isEditing ? 'Driver updated' : 'Driver added');
        this.closeModal();
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to save driver', err);
        this.notification.showError('Failed to save driver');
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  async deleteDriver(driver: VehicleDriver): Promise<void> {
    if (!driver.id) return;
    const confirmed = await this.notification.confirm(
      'Delete Driver',
      `Remove ${driver.name} from the driver register?`,
      'Delete'
    );
    if (!confirmed) return;

    this.driverService.delete(driver.id).subscribe({
      next: () => {
        this.notification.showSuccess('Driver deleted');
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to delete driver', err);
        this.notification.showError('Failed to delete driver');
        this.cdr.markForCheck();
      }
    });
  }
}
