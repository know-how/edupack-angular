import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../core/services/notification.service';
import { StatsCardComponent } from '../../shared/ui/stats-card/stats-card.component';
import { DashboardCardComponent } from '../../shared/ui/dashboard-card/dashboard-card.component';
import { LecturerPortalService } from './lecturer-portal.service';

@Component({
  selector: 'app-lecturer-dashboard',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb name="Lecturer Portal"></app-breadcrumb>
      <div class="stats-row">
        <app-stats-card label="Lecturers" [value]="dashboard.totalLecturers || 0" icon="ti-user" variant="blue"></app-stats-card>
        <app-stats-card label="Active Lecturers" [value]="dashboard.activeLecturers || 0" icon="ti-check" variant="green"></app-stats-card>
        <app-stats-card label="Course Assignments" [value]="dashboard.totalAssignments || 0" icon="ti-book" variant="purple"></app-stats-card>
        <app-stats-card label="Weekly Hours" [value]="dashboard.weeklyHours || 0" icon="ti-time" variant="orange"></app-stats-card>
      </div>
      <app-dashboard-card title="Teaching workload" subtitle="Live lecturer and assignment totals">
        <div class="workload">
          <div class="workload-row"><span>Active assignments</span><strong>{{ dashboard.activeAssignments || 0 }}</strong></div>
          <div class="workload-row"><span>Inactive assignments</span><strong>{{ inactiveAssignments }}</strong></div>
          <div class="workload-row"><span>Average weekly hours</span><strong>{{ averageHours }}</strong></div>
        </div>
      </app-dashboard-card>
    </main>
  `,
  styles: [`
    .stats-row { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 14px; margin-bottom: 16px; }
    .workload { display: flex; flex-direction: column; gap: 8px; }
    .workload-row { display: flex; justify-content: space-between; padding: 10px; border-radius: 8px; background: rgba(255,255,255,.035); font-size: 12.5px; }
    @media (max-width: 1000px) { .stats-row { grid-template-columns: repeat(2,minmax(0,1fr)); } }
    @media (max-width: 600px) { .stats-row { grid-template-columns: 1fr; } }
  `]
})
export class LecturerDashboardComponent implements OnInit {
  private readonly service = inject(LecturerPortalService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);
  dashboard: any = {};

  get inactiveAssignments(): number {
    return Math.max(Number(this.dashboard.totalAssignments || 0) - Number(this.dashboard.activeAssignments || 0), 0);
  }

  get averageHours(): number {
    const total = Number(this.dashboard.totalAssignments || 0);
    return total === 0 ? 0 : Math.round(Number(this.dashboard.weeklyHours || 0) / total);
  }

  ngOnInit(): void {
    this.service.dashboard().subscribe({
      next: data => { this.dashboard = data || {}; this.cdr.markForCheck(); },
      error: () => this.notifications.showError('Could not load lecturer dashboard')
    });
  }
}
