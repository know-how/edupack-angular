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
import { FleetLogService, FleetVehicleService } from '../services/fleet.service';
import { VehicleDailyLog, Vehicle } from '../interfaces/fleet.interfaces';
import { NotificationService } from '../../../core/services/notification.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';

@Component({
  selector: 'app-daily-log-list',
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
    MatProgressSpinnerModule
  ],
  templateUrl: './daily-log-list.component.html',
  styleUrl: './daily-log-list.component.scss'
})
export class DailyLogListComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly workflows = inject(WorkflowRegistryService);

  isModalOpen = false;
  drawerOpen = false;
  selectedLog: VehicleDailyLog | null = null;

  logs: VehicleDailyLog[] = [];
  vehicles: Vehicle[] = [];
  logForm: FormGroup;
  isEditing = false;
  isLoading = false;

  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchQuery = '';
  currentSort: string[] = ['id', 'asc'];
  private readonly searchSubject = new Subject<string>();

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'New Log', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'logDate', header: 'Date', dataType: 'date' },
    { value: 'vehicle.registrationNumber', header: 'Vehicle' },
    { value: 'driverName', header: 'Driver' },
    { value: 'startOdometer', header: 'Start (km)' },
    { value: 'endOdometer', header: 'End (km)' },
    { value: 'distanceTravelled', header: 'Distance (km)' },
    { value: 'fuelCost', header: 'Fuel Cost', dataType: 'currency' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'driverName', label: 'Driver', type: 'text', colSpan: 'col-md-4' },
    { name: 'tripPurpose', label: 'Purpose', type: 'text', colSpan: 'col-md-5' }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Details', icon: 'visibility', color: 'accent', function: (row: any) => this.openDetailsDrawer(row) },
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteLog(row) }
  ];

  constructor(
    private logService: FleetLogService,
    private vehicleService: FleetVehicleService,
    private fb: FormBuilder,
    private notification: NotificationService
  ) {
    this.logForm = this.fb.group({
      id: [null],
      logDate: [new Date(), Validators.required],
      vehicleId: [null, Validators.required],
      driverName: [''],
      startOdometer: [null],
      endOdometer: [null],
      fuelLitres: [null],
      fuelCost: [null],
      tripPurpose: [''],
      maintenanceNotes: [''],
      requestId: [null]
    });
  }

  ngOnInit() {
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
        id: 'fleet-log-add',
        label: 'New Daily Log',
        icon: 'edit_note',
        description: 'Record a trip, fuel or maintenance log',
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

  loadData() {
    this.isLoading = true;
    this.logService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.logs = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load logs', err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadLogs() {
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
    this.logForm.reset({ logDate: new Date() });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  openEditModal(log: VehicleDailyLog) {
    this.isEditing = true;
    this.logForm.patchValue({
      ...log,
      logDate: this.toDate(log.logDate),
      vehicleId: log.vehicle?.id ?? log.vehicleId
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }

  openDetailsDrawer(log: any) {
    this.selectedLog = log as VehicleDailyLog;
    this.drawerOpen = true;
    this.cdr.markForCheck();
  }

  closeDetailsDrawer() {
    this.drawerOpen = false;
    this.selectedLog = null;
  }

  saveLog() {
    if (this.logForm.invalid) return;

    const log = {
      ...this.logForm.value,
      logDate: this.toIsoDate(this.logForm.value.logDate)
    };
    const request = this.isEditing
      ? this.logService.update(log.id, log)
      : this.logService.create(log);

    request.subscribe({
      next: () => {
        this.notification.showSuccess(this.isEditing ? 'Log updated' : 'Log recorded');
        this.closeModal();
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to save log', err);
        this.notification.showError('Failed to save log — check odometer values');
        this.cdr.markForCheck();
      }
    });
  }

  deleteLog(log: VehicleDailyLog) {
    if (!confirm(`Delete log for ${log.vehicle?.registrationNumber ?? 'vehicle'}?`)) return;
    this.logService.delete(log.id!).subscribe({
      next: () => this.loadData(),
      error: (err: unknown) => {
        console.error('Failed to delete log', err);
        this.notification.showError('Could not delete the log');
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
