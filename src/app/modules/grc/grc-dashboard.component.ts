import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../core/services/notification.service';
import { StatsCardComponent } from '../../shared/ui/stats-card/stats-card.component';
import { DashboardCardComponent } from '../../shared/ui/dashboard-card/dashboard-card.component';
import { GrcService } from './grc.service';

@Component({
  selector: 'app-grc-dashboard',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb name="Governance, Risk & Compliance"></app-breadcrumb>

      <div class="stats-row">
        <app-stats-card label="Total Risks" [value]="dashboard.totalRisks || 0" icon="ti-shield" variant="blue"></app-stats-card>
        <app-stats-card label="Open Risks" [value]="dashboard.openRisks || 0" icon="ti-alert" variant="orange"></app-stats-card>
        <app-stats-card label="High Risks" [value]="dashboard.highRisks || 0" icon="ti-alarm-clock" variant="gold"></app-stats-card>
        <app-stats-card label="Compliance Items" [value]="dashboard.totalRequirements || 0" icon="ti-check-box" variant="green"></app-stats-card>
      </div>

      <div class="dashboard-grid">
        <app-dashboard-card title="Risk Register" subtitle="Risk profile by status">
          <div class="breakdown">
            @for (row of statusRows(dashboard.risksByStatus); track row.key) {
              <div class="breakdown-row">
                <span>{{ row.key }}</span>
                <strong>{{ row.value }}</strong>
              </div>
            } @empty {
              <p class="empty">No risks captured yet.</p>
            }
          </div>
        </app-dashboard-card>

        <app-dashboard-card title="Compliance" subtitle="Requirement progress">
          <div class="breakdown">
            @for (row of statusRows(dashboard.complianceByStatus); track row.key) {
              <div class="breakdown-row">
                <span>{{ row.key }}</span>
                <strong>{{ row.value }}</strong>
              </div>
            } @empty {
              <p class="empty">No compliance requirements captured yet.</p>
            }
            <div class="breakdown-row total">
              <span>Overdue items</span>
              <strong>{{ dashboard.overdueCompliance || 0 }}</strong>
            </div>
          </div>
        </app-dashboard-card>
      </div>
    </main>
  `,
  styles: [`
    .stats-row { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 14px; margin-bottom: 16px; }
    .dashboard-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .breakdown { display: flex; flex-direction: column; gap: 6px; }
    .breakdown-row { display: flex; justify-content: space-between; gap: 12px; padding: 9px 10px; border-radius: 8px; background: rgba(255,255,255,.035); font-size: 12.5px; }
    .breakdown-row.total { border: 1px solid rgba(239,68,68,.25); color: #f87171; }
    .empty { color: var(--text-secondary); font-size: 12px; margin: 0; }
    @media (max-width: 1000px) { .stats-row { grid-template-columns: repeat(2,minmax(0,1fr)); } .dashboard-grid { grid-template-columns: 1fr; } }
    @media (max-width: 600px) { .stats-row { grid-template-columns: 1fr; } }
  `]
})
export class GrcDashboardComponent implements OnInit {
  private readonly service = inject(GrcService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  dashboard: any = {};

  ngOnInit(): void {
    this.service.dashboard().subscribe({
      next: data => { this.dashboard = data || {}; this.cdr.markForCheck(); },
      error: (error: unknown) => {
        this.notifications.showError('Could not load GRC dashboard');
        this.cdr.markForCheck();
      }
    });
  }

  statusRows(source: Record<string, number> | null | undefined): { key: string; value: number }[] {
    return Object.entries(source || {}).map(([key, value]) => ({ key, value: Number(value || 0) }));
  }
}
