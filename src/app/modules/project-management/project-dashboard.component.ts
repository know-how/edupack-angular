import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../core/services/notification.service';
import { StatsCardComponent } from '../../shared/ui/stats-card/stats-card.component';
import { DashboardCardComponent } from '../../shared/ui/dashboard-card/dashboard-card.component';
import { ProjectWorkspaceService } from './project-workspace.service';

@Component({
  selector: 'app-project-dashboard',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb name="Project Management"></app-breadcrumb>
      <div class="stats-row">
        <app-stats-card label="Projects" [value]="dashboard.totalProjects || 0" icon="ti-layers" variant="blue"></app-stats-card>
        <app-stats-card label="Active Projects" [value]="dashboard.activeProjects || 0" icon="ti-rocket" variant="green"></app-stats-card>
        <app-stats-card label="Open Tasks" [value]="dashboard.openTasks || 0" icon="ti-check-box" variant="orange"></app-stats-card>
        <app-stats-card label="Budget" [value]="money(dashboard.totalBudget)" icon="ti-wallet" variant="purple"></app-stats-card>
      </div>
      <div class="dashboard-grid">
        <app-dashboard-card title="Delivery" subtitle="Tasks, milestones and risks">
          <div class="breakdown">
            <div class="breakdown-row"><span>Overdue tasks</span><strong>{{ dashboard.overdueTasks || 0 }}</strong></div>
            <div class="breakdown-row"><span>Milestones completed</span><strong>{{ dashboard.completedMilestones || 0 }} / {{ dashboard.totalMilestones || 0 }}</strong></div>
            <div class="breakdown-row"><span>High risks</span><strong>{{ dashboard.highRisks || 0 }}</strong></div>
          </div>
        </app-dashboard-card>
        <app-dashboard-card title="Budget" subtitle="Portfolio financial position">
          <div class="breakdown">
            <div class="breakdown-row"><span>Allocated</span><strong>{{ money(dashboard.totalBudget) }}</strong></div>
            <div class="breakdown-row"><span>Spent</span><strong>{{ money(dashboard.totalSpent) }}</strong></div>
            <div class="breakdown-row"><span>Remaining</span><strong>{{ money(dashboard.remainingBudget) }}</strong></div>
          </div>
        </app-dashboard-card>
      </div>
    </main>
  `,
  styles: [`
    .stats-row { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 14px; margin-bottom: 16px; }
    .dashboard-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .breakdown { display: flex; flex-direction: column; gap: 8px; }
    .breakdown-row { display: flex; justify-content: space-between; padding: 10px; border-radius: 8px; background: rgba(255,255,255,.035); font-size: 12.5px; }
    @media (max-width: 1000px) { .stats-row { grid-template-columns: repeat(2,minmax(0,1fr)); } .dashboard-grid { grid-template-columns: 1fr; } }
    @media (max-width: 600px) { .stats-row { grid-template-columns: 1fr; } }
  `]
})
export class ProjectDashboardComponent implements OnInit {
  private readonly service = inject(ProjectWorkspaceService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);
  dashboard: any = {};

  ngOnInit(): void {
    this.service.dashboard().subscribe({
      next: data => { this.dashboard = data || {}; this.cdr.markForCheck(); },
      error: () => this.notifications.showError('Could not load project dashboard')
    });
  }

  money(value: number | null | undefined): string {
    return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value || 0));
  }
}
