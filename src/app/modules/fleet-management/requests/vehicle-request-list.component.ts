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
import { FleetRequestService, FleetVehicleService } from '../services/fleet.service';
import { VehicleRequest, Vehicle } from '../interfaces/fleet.interfaces';
import { NotificationService } from '../../../core/services/notification.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';

@Component({
  selector: 'app-vehicle-request-list',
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
  templateUrl: './vehicle-request-list.component.html',
  styleUrl: './vehicle-request-list.component.scss'
})
export class VehicleRequestListComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly workflows = inject(WorkflowRegistryService);

  isModalOpen = false;
  isAssignOpen = false;
  drawerOpen = false;
  selectedRequest: VehicleRequest | null = null;
  assigningRequest: VehicleRequest | null = null;

  requests: VehicleRequest[] = [];
  vehicles: Vehicle[] = [];
  requestForm: FormGroup;
  assignForm: FormGroup;
  isEditing = false;
  isLoading = false;

  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchQuery = '';
  currentSort: string[] = ['id', 'asc'];
  private readonly searchSubject = new Subject<string>();

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'New Request', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'requestReference', header: 'Reference' },
    { value: 'requestedBy', header: 'Requested By' },
    { value: 'department', header: 'Department' },
    { value: 'purpose', header: 'Purpose' },
    { value: 'dateNeeded', header: 'Date Needed', dataType: 'date' },
    { value: 'vehicle.registrationNumber', header: 'Vehicle' },
    { value: 'status', header: 'Status', dataType: 'status' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'requestReference', label: 'Reference', type: 'text', colSpan: 'col-md-3' },
    { name: 'requestedBy', label: 'Requested By', type: 'text', colSpan: 'col-md-3' },
    { name: 'status', label: 'Status', type: 'select', options: ['REQUESTED', 'APPROVED', 'REJECTED', 'ASSIGNED', 'COMPLETED', 'CANCELLED'].map(s => ({ label: s, value: s })), colSpan: 'col-md-3' }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Details', icon: 'visibility', color: 'accent', function: (row: any) => this.openDetailsDrawer(row) },
    { label: 'Approve', icon: 'check_circle', color: 'primary', function: (row: any) => this.approve(row as VehicleRequest) },
    { label: 'Reject', icon: 'cancel', color: 'warn', function: (row: any) => this.reject(row as VehicleRequest) },
    { label: 'Assign Vehicle', icon: 'local_shipping', color: 'accent', function: (row: any) => this.openAssignModal(row as VehicleRequest) },
    { label: 'Complete Trip', icon: 'flag', color: 'primary', function: (row: any) => this.complete(row as VehicleRequest) },
    { label: 'Cancel', icon: 'close', color: 'warn', function: (row: any) => this.cancel(row as VehicleRequest) },
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteRequest(row) }
  ];

  constructor(
    private requestService: FleetRequestService,
    private vehicleService: FleetVehicleService,
    private fb: FormBuilder,
    private notification: NotificationService
  ) {
    this.requestForm = this.fb.group({
      id: [null],
      requestedBy: ['', Validators.required],
      department: [''],
      purpose: ['', Validators.required],
      destination: [''],
      passengerCount: [1],
      dateNeeded: [null, Validators.required],
      returnDate: [null]
    });
    this.assignForm = this.fb.group({
      vehicleId: [null, Validators.required],
      driverName: ['']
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
        id: 'fleet-request-add',
        label: 'New Vehicle Request',
        icon: 'airport_shuttle',
        description: 'Raise a vehicle requisition',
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
    this.requestService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.requests = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load requests', err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadRequests() {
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
    this.requestForm.reset({ passengerCount: 1 });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  openEditModal(request: VehicleRequest) {
    this.isEditing = true;
    this.requestForm.patchValue({
      ...request,
      dateNeeded: this.toDate(request.dateNeeded),
      returnDate: this.toDate(request.returnDate)
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }

  openAssignModal(request: VehicleRequest) {
    this.assigningRequest = request;
    this.assignForm.reset({ vehicleId: null, driverName: request.driverName ?? '' });
    this.isAssignOpen = true;
    this.cdr.markForCheck();
  }

  closeAssignModal() {
    this.isAssignOpen = false;
    this.assigningRequest = null;
    this.cdr.markForCheck();
  }

  openDetailsDrawer(request: any) {
    this.selectedRequest = request as VehicleRequest;
    this.drawerOpen = true;
    this.cdr.markForCheck();
  }

  closeDetailsDrawer() {
    this.drawerOpen = false;
    this.selectedRequest = null;
  }

  saveRequest() {
    if (this.requestForm.invalid) return;

    const payload = {
      ...this.requestForm.value,
      dateNeeded: this.toIsoDate(this.requestForm.value.dateNeeded),
      returnDate: this.toIsoDate(this.requestForm.value.returnDate)
    };
    const request = this.isEditing
      ? this.requestService.update(payload.id, payload)
      : this.requestService.create(payload);

    request.subscribe({
      next: () => {
        this.notification.showSuccess(this.isEditing ? 'Request updated' : 'Request submitted');
        this.closeModal();
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Failed to save request', err);
        this.notification.showError('Failed to save request');
        this.cdr.markForCheck();
      }
    });
  }

  approve(request: VehicleRequest) {
    if (request.status !== 'REQUESTED') {
      this.notification.showWarning(`Only REQUESTED requests can be approved (current: ${request.status})`);
      return;
    }
    const comment = window.prompt('Approval comment (optional):') ?? '';
    this.requestService.approve(request.id!, comment).subscribe({
      next: () => {
        this.notification.showSuccess(`Request ${request.requestReference} approved`);
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Approve failed', err);
        this.notification.showError('Approval failed');
        this.cdr.markForCheck();
      }
    });
  }

  reject(request: VehicleRequest) {
    if (request.status !== 'REQUESTED') {
      this.notification.showWarning(`Only REQUESTED requests can be rejected (current: ${request.status})`);
      return;
    }
    const comment = window.prompt('Rejection reason:') ?? '';
    this.requestService.reject(request.id!, comment).subscribe({
      next: () => {
        this.notification.showSuccess(`Request ${request.requestReference} rejected`);
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Reject failed', err);
        this.notification.showError('Rejection failed');
        this.cdr.markForCheck();
      }
    });
  }

  submitAssign() {
    if (this.assignForm.invalid || !this.assigningRequest) return;
    const { vehicleId, driverName } = this.assignForm.value;
    this.requestService.assign(this.assigningRequest.id!, { vehicleId, driverName }).subscribe({
      next: () => {
        this.notification.showSuccess(`Vehicle assigned to ${this.assigningRequest!.requestReference}`);
        this.closeAssignModal();
        this.loadData();
        this.loadVehicles();
      },
      error: (err: unknown) => {
        console.error('Assign failed', err);
        this.notification.showError('Assignment failed — check vehicle availability');
        this.cdr.markForCheck();
      }
    });
  }

  complete(request: VehicleRequest) {
    if (request.status !== 'ASSIGNED') {
      this.notification.showWarning(`Only ASSIGNED requests can be completed (current: ${request.status})`);
      return;
    }
    this.requestService.complete(request.id!).subscribe({
      next: () => {
        this.notification.showSuccess(`Trip for ${request.requestReference} completed`);
        this.loadData();
        this.loadVehicles();
      },
      error: (err: unknown) => {
        console.error('Complete failed', err);
        this.notification.showError('Could not complete the trip');
        this.cdr.markForCheck();
      }
    });
  }

  cancel(request: VehicleRequest) {
    if (request.status !== 'REQUESTED' && request.status !== 'APPROVED') {
      this.notification.showWarning(`Only REQUESTED or APPROVED requests can be cancelled (current: ${request.status})`);
      return;
    }
    if (!confirm(`Cancel request ${request.requestReference}?`)) return;
    this.requestService.cancel(request.id!).subscribe({
      next: () => {
        this.notification.showSuccess(`Request ${request.requestReference} cancelled`);
        this.loadData();
      },
      error: (err: unknown) => {
        console.error('Cancel failed', err);
        this.notification.showError('Could not cancel the request');
        this.cdr.markForCheck();
      }
    });
  }

  deleteRequest(request: VehicleRequest) {
    if (!confirm(`Delete request ${request.requestReference}?`)) return;
    this.requestService.delete(request.id!).subscribe({
      next: () => this.loadData(),
      error: (err: unknown) => {
        console.error('Delete failed', err);
        this.notification.showError('Could not delete the request');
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
