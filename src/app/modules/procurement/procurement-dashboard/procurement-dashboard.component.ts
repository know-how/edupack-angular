import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ProcurementService, ProcurementMetric } from '../services/procurement.service';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { StatsCardComponent, StatsCardVariant } from '../../../shared/ui/stats-card/stats-card.component';
import { DashboardCardComponent } from '../../../shared/ui/dashboard-card/dashboard-card.component';
import { EmptyStateComponent } from '../../../shared/ui/empty-state/empty-state.component';

@Component({
  selector: 'app-procurement-dashboard',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent],
  templateUrl: './procurement-dashboard.component.html',
  styleUrl: './procurement-dashboard.component.scss'
})
export class ProcurementDashboardComponent implements OnInit {

  private service = inject(ProcurementService);
  private readonly cdr = inject(ChangeDetectorRef);
  metrics: ProcurementMetric[] = [];

  ngOnInit() {
    this.service.getDashboardMetrics().subscribe(data => {
      this.metrics = data;
      // Async assignment inside the OnPush module-window — mark the CD path dirty.
      this.cdr.markForCheck();
    });
  }

  /** Map legacy metric colors (primary/accent/warn) to shared StatsCard variants. */
  variantFor(color: string): StatsCardVariant {
    switch (color) {
      case 'accent': return 'gold';
      case 'warn': return 'orange';
      default: return 'blue';
    }
  }
}
