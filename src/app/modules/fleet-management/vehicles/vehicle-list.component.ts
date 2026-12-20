import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { FormCardComponent } from '../../../shared/ui/form-card/form-card.component';
import { FormSectionComponent } from '../../../shared/ui/form-section/form-section.component';
import { FormActionsComponent } from '../../../shared/ui/form-actions/form-actions.component';
import { DrawerComponent } from '../../../shared/ui/drawer/drawer.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FleetVehicleService } from '../services/fleet.service';
import { Vehicle, VEHICLE_TYPES, VEHICLE_FUELS, VEHICLE_STATUSES } from '../interfaces/fleet.interfaces';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';
import { NotificationService } from '../../../core/services/notification.service';
import { AssetManagementService } from '../../asset-management/services/asset-management.service';

@Component({
  selector: 'app-vehicle-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DataGridComponent,
    FormCardComponent,
    FormSectionComponent,
    FormActionsComponent,
    DrawerComponent,
    BreadcrumbComponent,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatCheckboxModule
  ],
  templateUrl: './vehicle-list.component.html',
  styleUrl: './vehicle-list.component.scss'
})
export class VehicleListComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly workflows = inject(WorkflowRegistryService);
  private readonly notifications = inject(NotificationService);
  private readonly assetApi = inject(AssetManagementService);

  campuses: any[] = [];
  costCenters: any[] = [];
  locations: any[] = [];
  budgets: any[] = [];
  accountNumbers: any[] = [];
  fundSources = ['INSTITUTIONAL', 'GRANT', 'FEDERAL_GRANT', 'DONOR_RESTRICTED', 'DONATED', 'LEASED'];

  isModalOpen = false;
  drawerOpen = false;
  selectedVehicle: Vehicle | null = null;

  vehicles: Vehicle[] = [];
  vehicleForm: FormGroup;
  isEditing = false;
  isLoading = false;

  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchQuery = '';
  currentSort: string[] = ['id', 'asc'];
  private readonly searchSubject = new Subject<string>();

  vehicleTypes = VEHICLE_TYPES;
  fuelTypes = VEHICLE_FUELS;
  vehicleStatuses = VEHICLE_STATUSES;

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'Add Vehicle', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'registrationNumber', header: 'Registration' },
    { value: 'make', header: 'Make' },
    { value: 'model', header: 'Model' },
    { value: 'vehicleType', header: 'Type' },
    { value: 'status', header: 'Status', dataType: 'status' },
    { value: 'assignedDriver', header: 'Assigned Driver' },
    { value: 'currentMileage', header: 'Mileage (km)' },
    { value: 'assetNumber', header: 'Asset No' },
    { value: 'campusName', header: 'Campus' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'registrationNumber', label: 'Registration', type: 'text', colSpan: 'col-md-4' },
    { name: 'make', label: 'Make', type: 'text', colSpan: 'col-md-3' },
    { name: 'status', label: 'Status', type: 'select', options: [...VEHICLE_STATUSES].map(s => ({ label: s, value: s })), colSpan: 'col-md-3' }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Details', icon: 'visibility', color: 'accent', function: (row: any) => this.openDetailsDrawer(row) },
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteVehicle(row) }
  ];

  constructor(
    private vehicleService: FleetVehicleService,
    private fb: FormBuilder
  ) {
    this.vehicleForm = this.fb.group({
      id: [null],
      registrationNumber: ['', Validators.required],
      make: ['', Validators.required],
      model: ['', Validators.required],
      modelYear: [null],
      color: [''],
      vehicleType: ['SEDAN', Validators.required],
      fuelType: ['PETROL', Validators.required],
      capacity: [4],
      currentMileage: [0],
      insuranceExpiry: [null],
      licenseExpiry: [null],
      status: ['AVAILABLE', Validators.required],
      assignedDriver: [''],
      notes: [''],
      assetId: [null],
      campusId: [null],
      locationId: [null],
      costCenterId: [null],
      departmentId: [null],
      fundSource: ['INSTITUTIONAL'],
      acquisitionCost: [null],
      acquisitionDate: [null],
      usefulLifeMonths: [60],
      residualValue: [0],
      depreciationMethod: ['STRAIGHT_LINE'],
      capitalize: [true],
      budgetId: [null],
      creditAccountNumber: [null],
      transferReason: [''],
      transferEffectiveDate: [null],
      fundingClearanceReference: ['']
    });
  }

  ngOnInit() {
    this.registerWorkflows();
    this.loadLookups();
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
        id: 'fleet-vehicle-add',
        label: 'Add Vehicle',
        icon: 'local_shipping',
        description: 'Register a new fleet vehicle',
        run: () => this.openCreateModal(),
      },
    ]);
  }

  loadLookups(): void {
    this.assetApi.getCampuses().subscribe({ next: rows => { this.campuses = rows ?? []; this.cdr.markForCheck(); }, error: () => undefined });
    this.assetApi.getCostCenters().subscribe({ next: rows => { this.costCenters = rows ?? []; this.cdr.markForCheck(); }, error: () => undefined });
    this.assetApi.listConfig('locations').subscribe({ next: rows => { this.locations = rows ?? []; this.cdr.markForCheck(); }, error: () => undefined });
    this.assetApi.getBudgets().subscribe({ next: rows => { this.budgets = rows ?? []; this.cdr.markForCheck(); }, error: () => undefined });
    this.assetApi.getAccountNumbers().subscribe({ next: rows => { this.accountNumbers = rows ?? []; this.cdr.markForCheck(); }, error: () => undefined });
  }

  locationsForCampus(campusId: any): any[] {
    if (!campusId) { return this.locations; }
    return this.locations.filter(l => !l.campus || l.campus.id === campusId);
  }

  campusName(campusId: any): string {
    return this.campuses.find(c => c.id === campusId)?.name ?? '';
  }

  loadData() {
    this.isLoading = true;
    this.vehicleService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.vehicles = (page.content ?? []).map((v: Vehicle) => ({ ...v, campusName: this.campusName(v.campusId) }));
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load vehicles', err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadVehicles() {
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

  openCreateModal() {
    this.isEditing = false;
    this.vehicleForm.reset({
      vehicleType: 'SEDAN',
      fuelType: 'PETROL',
      capacity: 4,
      currentMileage: 0,
      status: 'AVAILABLE',
      fundSource: 'INSTITUTIONAL',
      usefulLifeMonths: 60,
      residualValue: 0,
      depreciationMethod: 'STRAIGHT_LINE',
      capitalize: true
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  openEditModal(vehicle: Vehicle) {
    this.isEditing = true;
    this.vehicleForm.patchValue({
      ...vehicle,
      insuranceExpiry: this.toDate(vehicle.insuranceExpiry),
      licenseExpiry: this.toDate(vehicle.licenseExpiry),
      acquisitionDate: this.toDate((vehicle as any).acquisitionDate)
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }

  openDetailsDrawer(vehicle: any) {
    this.selectedVehicle = vehicle as Vehicle;
    this.drawerOpen = true;
    this.cdr.markForCheck();
  }

  closeDetailsDrawer() {
    this.drawerOpen = false;
    this.selectedVehicle = null;
  }

  saveVehicle() {
    if (this.vehicleForm.invalid) return;

    const submittedCampus = this.vehicleForm.value.campusId;
    const submittedLocation = this.vehicleForm.value.locationId;
    const submittedCostCenter = this.vehicleForm.value.costCenterId;
    const vehicle: any = {
      ...this.vehicleForm.value,
      insuranceExpiry: this.toIsoDate(this.vehicleForm.value.insuranceExpiry),
      licenseExpiry: this.toIsoDate(this.vehicleForm.value.licenseExpiry),
      acquisitionDate: this.toIsoDate(this.vehicleForm.value.acquisitionDate)
    };
    if (!vehicle.capitalize || !(Number(vehicle.acquisitionCost || 0) > 0)) {
      vehicle.capitalize = false;
    }
    const request = this.isEditing
      ? this.vehicleService.update(vehicle.id, vehicle)
      : this.vehicleService.create(vehicle);

    request.subscribe({
      next: (saved: any) => {
        if (this.isEditing && (Number(saved?.campusId ?? null) !== Number(submittedCampus ?? null)
            || Number(saved?.locationId ?? null) !== Number(submittedLocation ?? null)
            || Number(saved?.costCenterId ?? null) !== Number(submittedCostCenter ?? null))
            && saved?.campusId != null) {
          this.notifications.showSuccess('Ownership change submitted as an asset transfer request — approve and execute it in Asset Management → Transfers');
        } else {
          this.notifications.showSuccess(this.isEditing ? 'Vehicle updated' : 'Vehicle saved and linked to the fixed-asset register');
        }
        this.closeModal();
        this.loadData();
      },
      error: (err: any) => {
        console.error('Failed to save vehicle', err);
        this.notifications.showError(err?.error?.message || 'Could not save the vehicle.');
        this.cdr.markForCheck();
      }
    });
  }

  deleteVehicle(vehicle: Vehicle) {
    if (!confirm(`Delete vehicle ${vehicle.registrationNumber}?`)) return;
    this.vehicleService.delete(vehicle.id!).subscribe({
      next: () => this.loadData(),
      error: (err: unknown) => {
        console.error('Failed to delete vehicle', err);
        this.cdr.markForCheck();
      }
    });
  }

  private toIsoDate(value: unknown): string | null {
    if (!value) return null;
    const date = value instanceof Date ? value : new Date(String(value));
    return isNaN(date.getTime()) ? null : date.toISOString().substring(0, 10);
  }

  private toDate(value: unknown): Date | null {
    if (!value) return null;
    const date = value instanceof Date ? value : new Date(String(value));
    return isNaN(date.getTime()) ? null : date;
  }
}
