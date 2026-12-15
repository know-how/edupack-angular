import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { HostelService } from '../services/hostel.service';
import { HostelAnalytics, HostelHistory, HostelRequest } from '../interfaces/HostelModels';

@Component({
  selector: 'app-hostel-dashboard',
  standalone: true,
  imports: [CommonModule, DatePipe, DecimalPipe, MatCardModule, MatIconModule, MatButtonModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper hostel-dashboard">
      <app-breadcrumb [title]="'Hostel Dashboard'" [breadcrumb]="['Hostel Management', 'Dashboard']"></app-breadcrumb>

      <div class="metric-grid">
        @for (metric of metricCards; track metric.label) {
          <article class="metric-card" [style.--metric-accent]="metric.accent">
            <div class="metric-icon material-icons">{{ metric.icon }}</div>
            <div class="metric-body">
              <span class="metric-value">{{ metric.value }}</span>
              <span class="metric-label">{{ metric.label }}</span>
              <span class="metric-hint">{{ metric.hint }}</span>
            </div>
          </article>
        }
      </div>

      <div class="dashboard-columns">
        <mat-card class="panel">
          <div class="panel-head">
            <div>
              <h3>Recent hostel requests</h3>
              <p>Latest applications and their current stage</p>
            </div>
            <span class="panel-pill">{{ pendingRequests }} pending</span>
          </div>
          <div class="activity-list">
            @for (request of recentRequests; track request.id) {
              <div class="activity-row">
                <div class="activity-avatar material-icons">assignment_ind</div>
                <div class="activity-main">
                  <strong>{{ studentName(request) }}</strong>
                  <span>{{ request.hostel?.name || 'Hostel' }} · {{ request.requestType || 'Application' }}</span>
                </div>
                <span class="status-chip" [class]="'status-' + (request.status || 'PENDING').toLowerCase()">
                  {{ request.status || 'PENDING' }}
                </span>
              </div>
            } @empty {
              <div class="empty-row">
                <span class="material-icons">inbox</span>
                <p>No hostel requests yet.</p>
              </div>
            }
          </div>
        </mat-card>

        <mat-card class="panel">
          <div class="panel-head">
            <div>
              <h3>Recent check-ins</h3>
              <p>Students recently allocated to rooms</p>
            </div>
            <span class="panel-pill">{{ analytics?.occupiedRooms || 0 }} occupied</span>
          </div>
          <div class="activity-list">
            @for (item of recentHistory; track item.id) {
              <div class="activity-row">
                <div class="activity-avatar material-icons">hotel</div>
                <div class="activity-main">
                  <strong>{{ studentName(item) }}</strong>
                  <span>Room {{ item.room?.roomNumber || '—' }} · {{ item.room?.hostel?.name || 'Hostel' }}</span>
                </div>
                <span class="activity-date">{{ item.checkInDate | date: 'dd MMM' }}</span>
              </div>
            } @empty {
              <div class="empty-row">
                <span class="material-icons">event_available</span>
                <p>No check-ins recorded yet.</p>
              </div>
            }
          </div>
        </mat-card>
      </div>

      <mat-card class="panel occupancy-panel">
        <div class="panel-head">
          <div>
            <h3>Occupancy overview</h3>
            <p>{{ analytics?.availableRooms || 0 }} rooms are currently available</p>
          </div>
          <strong class="occupancy-percent">{{ occupancyPercent | number: '1.0-0' }}%</strong>
        </div>
        <div class="occupancy-track">
          <span [style.width.%]="occupancyPercent"></span>
        </div>
        <div class="occupancy-legend">
          <span><i class="dot occupied"></i> Occupied {{ analytics?.occupiedRooms || 0 }}</span>
          <span><i class="dot available"></i> Available {{ analytics?.availableRooms || 0 }}</span>
          <span><i class="dot total"></i> Total rooms {{ analytics?.totalRooms || 0 }}</span>
        </div>
      </mat-card>
    </main>
  `,
  styles: [`
    .hostel-dashboard { display: flex; flex-direction: column; gap: 14px; }
    .metric-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
    .metric-card {
      display: flex; align-items: center; gap: 14px; padding: 16px;
      border-radius: var(--glass-radius, 12px);
      border: 1px solid color-mix(in srgb, var(--glass-tint, var(--surface)) calc(var(--glass-border, .7) * 100%), transparent);
      background: linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.012)), var(--glass-surface-bg, var(--surface));
      box-shadow: var(--elev-1);
    }
    .metric-icon {
      display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px;
      color: #fff; background: var(--metric-accent);
      box-shadow: 0 8px 18px -8px var(--metric-accent);
    }
    .metric-body { display: flex; flex-direction: column; min-width: 0; }
    .metric-value { font-size: 24px; font-weight: 750; color: var(--text-primary); line-height: 1.1; }
    .metric-label { font-size: 12px; font-weight: 650; color: var(--text-primary); }
    .metric-hint { font-size: 10.5px; color: var(--text-tertiary); }
    .dashboard-columns { display: grid; grid-template-columns: 1.25fr 1fr; gap: 12px; }
    .panel {
      padding: 18px; border-radius: var(--glass-radius, 12px) !important;
      border: 1px solid color-mix(in srgb, var(--glass-tint, var(--surface)) calc(var(--glass-border, .7) * 100%), transparent) !important;
      background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.01)), var(--glass-surface-bg, var(--surface)) !important;
    }
    .panel-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
    .panel-head h3 { margin: 0; font-size: 15px; font-weight: 700; color: var(--text-primary); }
    .panel-head p { margin: 3px 0 0; font-size: 11.5px; color: var(--text-secondary); }
    .panel-pill { padding: 4px 10px; border-radius: 999px; background: rgba(59,156,255,.14); color: var(--accent-primary); font-size: 10.5px; font-weight: 700; white-space: nowrap; }
    .activity-list { display: flex; flex-direction: column; gap: 3px; }
    .activity-row { display: flex; align-items: center; gap: 10px; padding: 9px 6px; border-radius: 9px; }
    .activity-row:hover { background: var(--bg-hover); }
    .activity-avatar { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 9px; background: rgba(120,190,255,.12); color: var(--accent-primary); font-size: 18px; }
    .activity-main { display: flex; flex-direction: column; flex: 1; min-width: 0; }
    .activity-main strong { font-size: 12.5px; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .activity-main span { font-size: 10.5px; color: var(--text-tertiary); }
    .activity-date { font-size: 10.5px; color: var(--text-tertiary); }
    .status-chip { padding: 3px 9px; border-radius: 999px; font-size: 9.5px; font-weight: 750; letter-spacing: .03em; }
    .status-pending { background: rgba(59,156,255,.14); color: #7dc0ff; }
    .status-approved { background: rgba(34,197,94,.14); color: #4ade80; }
    .status-rejected { background: rgba(239,68,68,.14); color: #f87171; }
    .status-allocated { background: rgba(168,85,247,.16); color: #c084fc; }
    .status-cancelled { background: rgba(148,163,184,.16); color: #cbd5e1; }
    .empty-row { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 26px; color: var(--text-tertiary); }
    .empty-row p { margin: 0; font-size: 12px; }
    .occupancy-percent { font-size: 26px; color: var(--accent-primary); }
    .occupancy-track { height: 10px; border-radius: 999px; overflow: hidden; background: rgba(255,255,255,.07); }
    .occupancy-track span { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--accent-primary), #7c3aed); transition: width .3s ease; }
    .occupancy-legend { display: flex; gap: 16px; flex-wrap: wrap; margin-top: 10px; font-size: 11px; color: var(--text-secondary); }
    .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 5px; }
    .dot.occupied { background: var(--accent-primary); }
    .dot.available { background: #22c55e; }
    .dot.total { background: var(--text-tertiary); }
    @media (max-width: 1100px) { .metric-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .dashboard-columns { grid-template-columns: 1fr; } }
    @media (max-width: 600px) { .metric-grid { grid-template-columns: 1fr; } }
  `]
})
export class HostelDashboardComponent implements OnInit {
  private readonly service = inject(HostelService);

  analytics: HostelAnalytics | null = null;
  recentRequests: HostelRequest[] = [];
  recentHistory: HostelHistory[] = [];
  metricCards: { label: string; value: number; hint: string; icon: string; accent: string }[] = [];

  get pendingRequests(): number {
    return this.requests.filter(request => (request.status || 'PENDING') === 'PENDING').length;
  }

  private requests: HostelRequest[] = [];

  get occupancyPercent(): number {
    const total = this.analytics?.totalRooms || 0;
    if (!total) return 0;
    return ((this.analytics?.occupiedRooms || 0) / total) * 100;
  }

  ngOnInit(): void {
    forkJoin({
      analytics: this.service.getDashboardMetrics().pipe(catchError(() => of(null))),
      requests: this.service.getRequests().pipe(catchError(() => of([]))),
      history: this.service.getHistory().pipe(catchError(() => of([]))),
    }).subscribe(({ analytics, requests, history }) => {
      this.analytics = analytics;
      this.requests = requests || [];
      this.recentRequests = this.requests.slice(0, 6);
      this.recentHistory = (history || []).slice(0, 6);
      this.metricCards = [
        { label: 'Hostels', value: analytics?.totalHostels || 0, hint: 'Buildings registered', icon: 'apartment', accent: 'linear-gradient(135deg,#3b82f6,#1d4ed8)' },
        { label: 'Rooms', value: analytics?.totalRooms || 0, hint: `${analytics?.availableRooms || 0} available`, icon: 'meeting_room', accent: 'linear-gradient(135deg,#06b6d4,#0284c7)' },
        { label: 'Pending requests', value: analytics?.pendingRequests || 0, hint: `${analytics?.totalRequests || 0} total requests`, icon: 'pending_actions', accent: 'linear-gradient(135deg,#f59e0b,#d97706)' },
        { label: 'Allocations', value: analytics?.totalAllocations || 0, hint: 'Check-in records', icon: 'key', accent: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' },
      ];
    });
  }

  studentName(item: HostelRequest | HostelHistory): string {
    const student = item.student;
    if (!student) return 'Unknown student';
    return `${student.firstname || ''} ${student.lastname || ''}`.trim() || student.studentNumber || 'Student';
  }
}
