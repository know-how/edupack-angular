import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DashboardCardComponent } from '../../../shared/ui/dashboard-card/dashboard-card.component';
import { StatsCardComponent } from '../../../shared/ui/stats-card/stats-card.component';
import { NotificationService } from '../../../core/services/notification.service';
import { ProcurementService } from '../services/procurement.service';

interface StatusCount {
  status: string;
  count: number;
}

@Component({
  selector: 'app-procurement-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BreadcrumbComponent,
    DashboardCardComponent,
    StatsCardComponent
  ],
  templateUrl: './procurement-dashboard.component.html',
  styleUrl: './procurement-dashboard.component.scss'
})
export class ProcurementDashboardComponent implements OnInit {
  private readonly service = inject(ProcurementService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = true;
  supplierCount = 0;
  budgetTotal = 0;
  budgetLabel = 'Available: 0.00';
  totalRequisitions = 0;
  totalOrders = 0;
  requisitionStatuses: StatusCount[] = [];
  orderStatuses: StatusCount[] = [];

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    this.service.getDashboard().subscribe({
      next: summary => {
        this.supplierCount = Number(summary.supplierCount ?? 0);
        this.budgetTotal = Number(summary.budgetTotal ?? 0);
        this.budgetLabel = `Available: ${this.budgetTotal.toFixed(2)}`;
        this.requisitionStatuses = this.toRows(summary.requisitionsByStatus);
        this.orderStatuses = this.toRows(summary.ordersByStatus);
        this.totalRequisitions = this.sum(this.requisitionStatuses);
        this.totalOrders = this.sum(this.orderStatuses);
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.loading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load the procurement dashboard'));
        this.cdr.markForCheck();
      }
    });
  }

  statusClass(status: string | null | undefined): string {
    return `status-pill ${(status || 'unknown').toLowerCase().replace(/_/g, '-')}`;
  }

  private toRows(source: Record<string, number> | null | undefined): StatusCount[] {
    if (!source) {
      return [];
    }
    return Object.entries(source).map(([status, count]) => ({
      status,
      count: Number(count ?? 0)
    }));
  }

  private sum(rows: StatusCount[]): number {
    return rows.reduce((total, row) => total + row.count, 0);
  }

  private errorMessage(err: unknown, fallback: string): string {
    const error = err as { error?: { message?: string }; message?: string };
    return error?.error?.message || error?.message || fallback;
  }
}
