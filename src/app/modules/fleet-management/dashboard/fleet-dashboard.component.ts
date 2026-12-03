import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatsCardComponent } from '../../../shared/ui/stats-card/stats-card.component';
import { DashboardCardComponent } from '../../../shared/ui/dashboard-card/dashboard-card.component';
import { EmptyStateComponent } from '../../../shared/ui/empty-state/empty-state.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { FleetDashboardService, FleetRequestService } from '../services/fleet.service';
import { FleetDashboardStats, VehicleRequest } from '../interfaces/fleet.interfaces';

@Component({
  selector: 'app-fleet-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    StatsCardComponent,
    DashboardCardComponent,
    EmptyStateComponent,
    BreadcrumbComponent
  ],
  templateUrl: './fleet-dashboard.component.html',
  styleUrl: './fleet-dashboard.component.scss'
})
export class FleetDashboardComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);

  stats: FleetDashboardStats | null = null;
  recentRequests: VehicleRequest[] = [];
  loading = true;
  typeBreakdown: { type: string; count: number }[] = [];

  constructor(
    private dashboardService: FleetDashboardService,
    private requestService: FleetRequestService
  ) { }

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.typeBreakdown = Object.entries(stats.vehiclesByType ?? {})
          .map(([type, count]) => ({ type, count }))
          .sort((a, b) => b.count - a.count);
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load fleet dashboard', err);
        this.loading = false;
        this.cdr.markForCheck();
      }
    });

    this.requestService.findAll().subscribe({
      next: (requests) => {
        this.recentRequests = (requests ?? []).slice(0, 6);
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load recent requests', err);
        this.cdr.markForCheck();
      }
    });
  }

  formatNumber(value: number | undefined | null): string {
    return new Intl.NumberFormat().format(value ?? 0);
  }
}
