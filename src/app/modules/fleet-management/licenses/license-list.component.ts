import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { FleetLicenseService, FleetVehicleService } from '../services/fleet.service';
import { CurrentVehicleLicense, Vehicle } from '../interfaces/fleet.interfaces';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';

@Component({
  selector: 'app-license-list',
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
    MatSlideToggleModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './license-list.component.html',
  styleUrl: './license-list.component.scss'
})
export class LicenseListComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly workflows = inject(WorkflowRegistryService);

  isModalOpen = false;
  isEditing = false;
  isLoading = false;
  isSaving = false;
  expiringOnly = false;
  readonly expiringDays = 30;

  licenses: CurrentVehicleLicense[] = [];
  vehicles: Vehicle[] = [];
  licenseForm: FormGroup;

  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchQuery = '';
  currentSort: string[] = ['id', 'asc'];
  private readonly searchSubject = new Subject<string>();

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'Add Licence', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'vehicle.registrationNumber', header: 'Vehicle' },
    { value: 'licenseType', header: 'Licence Type' },
    { value: 'validFrom', header: 'Valid From', dataType: 'date' },
    { value: 'validUntil', header: 'Valid Until', dataType: 'date' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'licenseType', label: 'Licence Type', type: 'text', colSpan: 'col-md-4' },
    { name: 'vehicle.registrationNumber', label: 'Vehicle', type: 'text', colSpan: 'col-md-4' }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row as CurrentVehicleLicense) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteLicense(row as CurrentVehicleLicense) }
  ];

  private readonly licenseService = inject(FleetLicenseService);
  private readonly vehicleService = inject(FleetVehicleService);
  private readonly fb = inject(FormBuilder);
  private readonly notification = inject(NotificationService);

  constructor() {
    this.licenseForm = this.fb.group({
      id: [null],
      vehicleId: [null, Validators.required],
      licenseType: ['', Validators.required],
      validFrom: [null],
      validUntil: [null]
    });
  }

  ngOnInit(): void {
    this.registerWorkflows();
    this.loadVehicles();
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
        id: 'fleet-license-add',
        label: 'Add Vehicle Licence',
        icon: 'description',
        description: 'Register a vehicle licence or permit',
        run: () => this.openCreateModal(),
      },
    ]);
  }

  loadVehicles(): void {
    this.vehicleService.findAll().subscribe({
      next: (vehicles) => {
        this.vehicles = vehicles ?? [];
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load vehicles', err);
        this.cdr.markForCheck();
      }
    });
  }

  loadData(): void {
    if (this.expiringOnly) {
      this.loadExpiring();
      return;
    }

    this.isLoading = true;
    this.licenseService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.licenses = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load licences', err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  private loadExpiring(): void {
    this.isLoading = true;
    this.licenseService.getExpiring(this.expiringDays).subscribe({
      next: (items) => {
        this.licenses = items ?? [];
        this.totalElements = this.licenses.length;
        this.pageSize = Math.max(this.licenses.length, 1);
        this.pageIndex = 0;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load expiring licences', err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  toggleExpiring(checked: boolean): void {
    this.expiringOnly = checked;
    this.pageIndex = 0;
    this.pageSize = 10;
    this.loadData();
  }

  loadLicenses(): void {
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
    this.licenseForm.reset({ vehicleId: null, licenseType: '', validFrom: null, validUntil: null });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  openEditModal(license: CurrentVehicleLicense): void {
    this.isEditing = true;
    this.licenseForm.patchValue({
      ...license,
      vehicleId: license.vehicle?.id ?? license.vehicleId,
      validFrom: this.toDate(license.validFrom),
      validUntil: this.toDate(license.validUntil)
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.isSaving = false;
    this.cdr.markForCheck();
  }

  saveLicense(): void {
    if (this.licenseForm.invalid) {
      this.licenseForm.markAllAsTouched();
      return;
    }

    const raw = this.licenseForm.getRawValue();
    const validFrom = this.toIsoDate(raw.validFrom);
    const validUntil = this.toIsoDate(raw.validUntil);
    if (validFrom && validUntil && validUntil < validFrom) {
      this.notification.showWarning('Valid until date cannot be before valid from');
      return;
    }

    const payload = { ...raw, validFrom, validUntil };
    this.isSaving = true;
    const request = this.isEditing
      ? this.licenseService.update(payload.id, payload)
      : this.licenseService.create(payload);

    request.subscribe({
      next: () => {
        this.notification.showSuccess(this.isEditing ? 'Licence updated' : 'Licence added');
        this.closeModal();
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to save licence', err);
        this.notification.showError('Failed to save licence');
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  async deleteLicense(license: CurrentVehicleLicense): Promise<void> {
    if (!license.id) return;
    const label = license.vehicle?.registrationNumber ?? 'this vehicle';
    const confirmed = await this.notification.confirm(
      'Delete Licence',
      `Delete the ${license.licenseType ?? 'selected'} licence for ${label}?`,
      'Delete'
    );
    if (!confirmed) return;

    this.licenseService.delete(license.id).subscribe({
      next: () => {
        this.notification.showSuccess('Licence deleted');
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to delete licence', err);
        this.notification.showError('Failed to delete licence');
        this.cdr.markForCheck();
      }
    });
  }

  private toIsoDate(value: unknown): string | null {
    if (!value) return null;
    const date = value instanceof Date ? value : this.toDate(value);
    if (!date) return null;
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }

  private toDate(value: unknown): Date | null {
    if (!value) return null;
    if (value instanceof Date) {
      return isNaN(value.getTime()) ? null : value;
    }
    const text = String(value);
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(text);
    if (match) {
      const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
      return isNaN(date.getTime()) ? null : date;
    }
    const date = new Date(text);
    return isNaN(date.getTime()) ? null : date;
  }
}
