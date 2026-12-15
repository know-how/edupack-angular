import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { NotificationService } from '../../../core/services/notification.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import {
  ProcurementBudgetAllocation,
  ProcurementBudgetLine,
  ProcurementService
} from '../services/procurement.service';

@Component({
  selector: 'app-procurement-budget',
  standalone: true,
  imports: [
    CommonModule,
    BreadcrumbComponent,
    DataGridComponent,
    WindowModalComponent
  ],
  templateUrl: './procurement-budget.component.html',
  styleUrl: './procurement-budget.component.scss'
})
export class ProcurementBudgetComponent implements OnInit {
  private readonly service = inject(ProcurementService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: ProcurementBudgetLine[] = [];
  loading = false;

  columns: TableColumnHeader[] = [
    { header: 'Budget Line', value: 'name' },
    { header: 'Fiscal Year', value: 'fiscalYearId' },
    { header: 'Cost Centre / Department', value: 'costCenterId' },
    { header: 'Account', value: 'accountNumber' },
    { header: 'Budget', value: 'budgetAmount' },
    { header: 'Consumed', value: 'consumedAmount' },
    { header: 'Available', value: 'availableAmount' },
    { header: 'Currency', value: 'currency' },
    { header: 'Status', value: 'status', dataType: 'status' }
  ];

  actions: TableActionInterface[] = [
    { label: 'Allocations', icon: 'account_tree', color: 'primary', function: row => this.openAllocations(row as ProcurementBudgetLine) }
  ];

  createButton: CreateButtonInterface[] = [];

  allocationsOpen = false;
  allocationsLoading = false;
  selectedBudget: ProcurementBudgetLine | null = null;
  allocations: ProcurementBudgetAllocation[] = [];

  ngOnInit(): void {
    this.loadBudgets();
  }

  loadBudgets(): void {
    this.loading = true;
    this.service.getBudgetBalances().subscribe({
      next: budgets => {
        this.rows = budgets ?? [];
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.rows = [];
        this.loading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load procurement budgets'));
        this.cdr.markForCheck();
      }
    });
  }

  totalBudget(): number {
    return this.rows.reduce((total, row) => total + Number(row.budgetAmount ?? 0), 0);
  }

  totalAvailable(): number {
    return this.rows.reduce((total, row) => total + Number(row.availableAmount ?? 0), 0);
  }

  openAllocations(budget: ProcurementBudgetLine): void {
    if (budget.id == null) {
      return;
    }
    this.selectedBudget = budget;
    this.allocations = [];
    this.allocationsOpen = true;
    this.allocationsLoading = true;
    this.service.getBudgetAllocations(budget.id).subscribe({
      next: allocations => {
        this.allocations = allocations ?? [];
        this.allocationsLoading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.allocations = [];
        this.allocationsLoading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load budget allocations'));
        this.cdr.markForCheck();
      }
    });
    this.cdr.markForCheck();
  }

  closeAllocations(): void {
    this.allocationsOpen = false;
    this.selectedBudget = null;
    this.cdr.markForCheck();
  }

  allocationTotal(): number {
    return this.allocations.reduce((total, row) => total + Number(row.amount ?? 0), 0);
  }

  private errorMessage(err: unknown, fallback: string): string {
    const error = err as { error?: { message?: string }; message?: string };
    return error?.error?.message || error?.message || fallback;
  }
}
