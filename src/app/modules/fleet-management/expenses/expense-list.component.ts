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
import { MatCheckboxModule } from '@angular/material/checkbox';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { FleetExpenseService, FleetVehicleService } from '../services/fleet.service';
import { Vehicle, VehicleExpense, VehicleExpenseSummary } from '../interfaces/fleet.interfaces';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';

@Component({
  selector: 'app-expense-list',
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
    MatProgressSpinnerModule,
    MatCheckboxModule
  ],
  templateUrl: './expense-list.component.html',
  styleUrl: './expense-list.component.scss'
})
export class ExpenseListComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly workflows = inject(WorkflowRegistryService);

  isModalOpen = false;
  isEditing = false;
  isLoading = false;
  isSaving = false;

  expenses: VehicleExpense[] = [];
  vehicles: Vehicle[] = [];
  summary: VehicleExpenseSummary | null = null;
  expenseForm: FormGroup;

  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchQuery = '';
  currentSort: string[] = ['id', 'asc'];
  private readonly searchSubject = new Subject<string>();

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'Add Expense', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'expenseDate', header: 'Date', dataType: 'date' },
    { value: 'vehicle.registrationNumber', header: 'Vehicle' },
    { value: 'expenseType', header: 'Type' },
    { value: 'expenseCost', header: 'Cost', dataType: 'currency' },
    { value: 'notes', header: 'Notes' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'expenseType', label: 'Type', type: 'text', colSpan: 'col-md-4' },
    { name: 'description', label: 'Description', type: 'text', colSpan: 'col-md-5' }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row as VehicleExpense) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteExpense(row as VehicleExpense) }
  ];

  private readonly expenseService = inject(FleetExpenseService);
  private readonly vehicleService = inject(FleetVehicleService);
  private readonly fb = inject(FormBuilder);
  private readonly notification = inject(NotificationService);

  constructor() {
    this.expenseForm = this.fb.group({
      id: [null],
      expenseDate: [new Date(), Validators.required],
      vehicleId: [null, Validators.required],
      lastClosingMileage: [null],
      expenseType: ['', Validators.required],
      description: [''],
      expenseCost: [0, [Validators.required, Validators.min(0)]],
      notes: [''],
      capitalize: [false]
    });
  }

  ngOnInit(): void {
    this.registerWorkflows();
    this.loadVehicles();
    this.loadSummary();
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
        id: 'fleet-expense-add',
        label: 'Record Expense',
        icon: 'receipt_long',
        description: 'Log a vehicle operating expense',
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

  loadSummary(): void {
    this.expenseService.getSummary().subscribe({
      next: (summary) => {
        this.summary = summary;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load expense summary', err);
        this.cdr.markForCheck();
      }
    });
  }

  loadData(): void {
    this.isLoading = true;
    this.expenseService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.expenses = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load expenses', err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadExpenses(): void {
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
    this.expenseForm.reset({
      expenseDate: new Date(),
      vehicleId: null,
      expenseCost: 0,
      capitalize: false
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  openEditModal(expense: VehicleExpense): void {
    this.isEditing = true;
    this.expenseForm.patchValue({
      ...expense,
      expenseDate: this.toDate(expense.expenseDate),
      vehicleId: expense.vehicle?.id ?? expense.vehicleId,
      capitalize: !!expense.capitalized
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.isSaving = false;
    this.cdr.markForCheck();
  }

  saveExpense(): void {
    if (this.expenseForm.invalid) {
      this.expenseForm.markAllAsTouched();
      return;
    }

    const payload = {
      ...this.expenseForm.getRawValue(),
      expenseDate: this.toIsoDate(this.expenseForm.value.expenseDate)
    };
    this.isSaving = true;
    const request = this.isEditing
      ? this.expenseService.update(payload.id, payload)
      : this.expenseService.create(payload);

    request.subscribe({
      next: () => {
        this.notification.showSuccess(this.isEditing ? 'Expense updated' : 'Expense recorded');
        this.closeModal();
        this.loadData();
        this.loadSummary();
      },
      error: (err: unknown) => {
        console.error('Failed to save expense', err);
        this.notification.showError('Failed to save expense');
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  async deleteExpense(expense: VehicleExpense): Promise<void> {
    if (!expense.id) return;
    const label = expense.vehicle?.registrationNumber ?? 'vehicle';
    const confirmed = await this.notification.confirm(
      'Delete Expense',
      `Delete the ${expense.expenseType ?? 'selected'} expense for ${label}?`,
      'Delete'
    );
    if (!confirmed) return;

    this.expenseService.delete(expense.id).subscribe({
      next: () => {
        this.notification.showSuccess('Expense deleted');
        this.loadData();
        this.loadSummary();
      },
      error: (err: unknown) => {
        console.error('Failed to delete expense', err);
        this.notification.showError('Failed to delete expense');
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
