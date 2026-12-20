import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { AuditSummary, SecurityAuditLog, SecurityService, SystemHealthOverview } from '../security.service';

@Component({
  selector: 'app-security-audit',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper security-page">
      <app-breadcrumb [title]="'Audit & System Health'" [breadcrumb]="['Security', 'Audit']"></app-breadcrumb>

      <section class="kpi-grid">
        <div class="kpi"><span class="material-icons">history</span><div><small>Events (24h)</small><strong>{{ summary?.events24h ?? 0 }}</strong><span>Total tracked: {{ summary?.totalEvents ?? 0 }}</span></div></div>
        <div class="kpi warn"><span class="material-icons">warning</span><div><small>Warnings (24h)</small><strong>{{ summary?.warnings24h ?? 0 }}</strong><span>{{ summary?.failedActions24h ?? 0 }} failed actions</span></div></div>
        <div class="kpi danger"><span class="material-icons">error</span><div><small>Errors (24h)</small><strong>{{ summary?.errors24h ?? 0 }}</strong><span>System failures</span></div></div>
        <div class="kpi" [class.ok]="health?.status === 'UP'" [class.danger]="health?.status !== 'UP'"><span class="material-icons">monitor_heart</span><div><small>System Health</small><strong>{{ health?.status || 'CHECKING' }}</strong><span>Last check {{ health?.lastCheckedAt ? (health?.lastCheckedAt | date: 'HH:mm:ss') : '—' }}</span></div></div>
        <div class="kpi ok"><span class="material-icons">uptime</span><div><small>Uptime (30d)</small><strong>{{ health?.uptimePercent30d ?? 100 }}%</strong><span>{{ duration(health?.totalDowntimeSeconds30d || 0) }} downtime</span></div></div>
        <div class="kpi warn"><span class="material-icons">power_off</span><div><small>Downtime incidents (30d)</small><strong>{{ health?.incidentCount30d ?? 0 }}</strong><span>{{ duration(health?.totalDowntimeSeconds30d || 0) }} total</span></div></div>
      </section>

      <section class="panel">
        <header class="panel-head">
          <div><h2>Activity audit trail</h2><p>{{ filtered.length }} event(s) — who did what, module, route, outcome and duration</p></div>
          <div class="filters">
            <input class="search" [(ngModel)]="query" placeholder="Search user, module, action, path..." />
            <select class="nm-select" [(ngModel)]="severity"><option value="">All severities</option><option value="INFO">Info</option><option value="WARN">Warning</option><option value="ERROR">Error</option></select>
            <select class="nm-select" [(ngModel)]="outcome"><option value="">All outcomes</option><option value="SUCCESS">Success</option><option value="REJECTED">Rejected</option><option value="FAILED">Failed</option></select>
            <button type="button" class="btn" (click)="loadAll()"><span class="material-icons">refresh</span> Refresh</button>
          </div>
        </header>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Time</th><th>Severity</th><th>User</th><th>Module</th><th>Action</th><th>Method / Route</th><th>Outcome</th><th>Duration</th><th>Details</th><th>IP</th></tr></thead>
            <tbody>
              @for (event of filtered; track event.id) {
                <tr>
                  <td class="nowrap">{{ event.occurredAt | date: 'dd MMM yyyy, HH:mm:ss' }}</td>
                  <td><span class="severity" [class]="'severity-' + (event.severity || 'info').toLowerCase()">{{ event.severity }}</span></td>
                  <td><strong>{{ event.username || 'System' }}</strong></td>
                  <td>{{ event.module || '—' }}</td>
                  <td>{{ event.action || label(event.eventType) }}</td>
                  <td class="route"><span class="method">{{ event.httpMethod || '' }}</span> {{ event.requestPath || '—' }}</td>
                  <td><span class="outcome" [class]="'outcome-' + (event.outcome || 'success').toLowerCase()">{{ event.outcome || '—' }}</span></td>
                  <td class="nowrap">{{ event.durationMs != null ? event.durationMs + ' ms' : '—' }}</td>
                  <td class="details">{{ event.details }}</td>
                  <td>{{ event.ipAddress || '—' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="10" class="empty">No audit events match your filters.</td></tr>
              }
            </tbody>
          </table>
        </div>
      </section>

      <div class="two-col">
        <section class="panel">
          <header class="panel-head"><div><h2>System health checks</h2><p>Service and database availability samples</p></div></header>
          <div class="table-wrap small-wrap">
            <table>
              <thead><tr><th>Time</th><th>Status</th><th>Response</th><th>Source</th><th>Details</th></tr></thead>
              <tbody>
                @for (check of checks; track check.id) {
                  <tr>
                    <td class="nowrap">{{ check.checkedAt | date: 'dd MMM HH:mm:ss' }}</td>
                    <td><span class="outcome" [class]="check.status === 'UP' ? 'outcome-success' : 'outcome-failed'">{{ check.status }}</span></td>
                    <td>{{ check.responseTimeMs ?? 0 }} ms</td>
                    <td>{{ check.source || 'SCHEDULER' }}</td>
                    <td>{{ check.details || '—' }}</td>
                  </tr>
                } @empty { <tr><td colspan="5" class="empty">No health checks recorded yet.</td></tr> }
              </tbody>
            </table>
          </div>
        </section>

        <section class="panel">
          <header class="panel-head"><div><h2>Downtime incidents</h2><p>When the system was down and how long</p></div></header>
          <div class="table-wrap small-wrap">
            <table>
              <thead><tr><th>Started</th><th>Ended</th><th>Duration</th><th>Reason</th><th>Status</th></tr></thead>
              <tbody>
                @for (incident of downtime; track incident.id) {
                  <tr>
                    <td class="nowrap">{{ incident.startedAt | date: 'dd MMM yyyy HH:mm' }}</td>
                    <td class="nowrap">{{ incident.endedAt ? (incident.endedAt | date: 'dd MMM yyyy HH:mm') : 'Ongoing' }}</td>
                    <td><strong>{{ duration(incident.durationSeconds) }}</strong></td>
                    <td>{{ incident.reason || '—' }}</td>
                    <td><span class="outcome" [class]="incident.resolved ? 'outcome-success' : 'outcome-failed'">{{ incident.resolved ? 'Resolved' : 'Ongoing' }}</span></td>
                  </tr>
                } @empty { <tr><td colspan="5" class="empty">No downtime incidents recorded.</td></tr> }
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section class="panel">
        <header class="panel-head"><div><h2>Internal audit actions</h2><p>Annotated business actions recorded by the internal audit module</p></div></header>
        <div class="table-wrap small-wrap">
          <table>
            <thead><tr><th>Time</th><th>Module</th><th>Action</th><th>Employee / User</th><th>URL</th></tr></thead>
            <tbody>
              @for (log of internalLogs; track log.id) {
                <tr>
                  <td class="nowrap">{{ (log.createdDate || log.lastModifiedDate) | date: 'dd MMM yyyy HH:mm' }}</td>
                  <td>{{ log.module || '—' }}</td>
                  <td>{{ log.action || '—' }}</td>
                  <td>{{ log.employeeName || 'System' }}</td>
                  <td class="route">{{ log.url || '—' }}</td>
                </tr>
              } @empty { <tr><td colspan="5" class="empty">No internal audit actions recorded yet.</td></tr> }
            </tbody>
          </table>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .security-page { display: flex; flex-direction: column; gap: 14px; }
    .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; }
    .kpi { display: flex; gap: 9px; align-items: center; padding: 12px; border-radius: 11px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .kpi > .material-icons { font-size: 25px; color: #7dc0ff; }
    .kpi.warn > .material-icons { color: #fbbf24; } .kpi.danger > .material-icons { color: #f87171; } .kpi.ok > .material-icons { color: #86efac; }
    .kpi div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
    .kpi small { font-size: 9.5px; text-transform: uppercase; letter-spacing: .05em; color: var(--text-tertiary); }
    .kpi strong { font-size: 19px; color: var(--text-primary); }
    .kpi span { font-size: 10px; color: var(--text-secondary); }
    .panel { padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .panel-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; flex-wrap: wrap; }
    .panel-head h2 { margin: 0; font-size: 15px; color: var(--text-primary); }
    .panel-head p { margin: 2px 0 0; font-size: 11px; color: var(--text-secondary); }
    .filters { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
    .search { height: 34px; width: min(270px, 30vw); padding: 0 10px; border-radius: 8px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); color: var(--text-primary); font-size: 11.5px; }
    .filters .nm-select { width: 145px; height: 34px; }
    .btn { display: inline-flex; align-items: center; gap: 4px; height: 34px; padding: 0 11px; border-radius: 8px; border: 1px solid var(--border-glass); background: rgba(148,163,184,.08); color: var(--text-primary); font-size: 11.5px; cursor: pointer; }
    .btn .material-icons { font-size: 16px; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; }
    th { text-align: left; padding: 8px; color: var(--text-tertiary); font-size: 9px; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--border-color); white-space: nowrap; }
    td { padding: 8px; border-bottom: 1px solid var(--border-color); color: var(--text-primary); vertical-align: top; }
    .nowrap { white-space: nowrap; }
    .details { max-width: 280px; color: var(--text-secondary); overflow-wrap: anywhere; }
    .route { max-width: 260px; overflow-wrap: anywhere; color: var(--text-secondary); }
    .method { font-family: Consolas, monospace; font-size: 9px; font-weight: 800; color: #93c5fd; margin-right: 3px; }
    .severity, .outcome { padding: 2px 7px; border-radius: 999px; font-size: 8px; font-weight: 800; text-transform: uppercase; background: rgba(148,163,184,.12); white-space: nowrap; }
    .severity-info, .outcome-success { background: rgba(34,197,94,.14); color: #86efac; }
    .severity-warn, .outcome-rejected { background: rgba(245,158,11,.15); color: #fbbf24; }
    .severity-error, .outcome-failed { background: rgba(239,68,68,.15); color: #f87171; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; align-items: start; }
    .empty { text-align: center; color: var(--text-tertiary); padding: 22px; }
    @media (max-width: 1000px) { .two-col { grid-template-columns: 1fr; } .filters { width: 100%; } .search, .filters .nm-select { width: 100%; } }
  `]
})
export class SecurityAuditComponent implements OnInit {
  private readonly service = inject(SecurityService);
  private readonly toastr = inject(ToastrService);

  logs: SecurityAuditLog[] = [];
  summary: AuditSummary | null = null;
  health: SystemHealthOverview | null = null;
  checks: any[] = [];
  downtime: any[] = [];
  internalLogs: any[] = [];
  query = '';
  severity = '';
  outcome = '';

  get filtered(): SecurityAuditLog[] {
    const q = this.query.trim().toLowerCase();
    const moduleFilter = q;
    return this.logs.filter(log => {
      const matchesSeverity = !this.severity || (log.severity || '').toUpperCase() === this.severity;
      const matchesOutcome = !this.outcome || (log.outcome || '').toUpperCase() === this.outcome;
      const haystack = [log.username, log.eventType, log.module, log.action, log.requestPath, log.details, log.ipAddress, log.outcome]
        .filter(Boolean).join(' ').toLowerCase();
      const matchesQuery = !moduleFilter || haystack.includes(moduleFilter);
      return matchesSeverity && matchesOutcome && matchesQuery;
    });
  }

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    forkJoin({
      logs: this.service.searchAuditLogs({ limit: 1000 }).pipe(catchError(() => of([]))),
      summary: this.service.getAuditSummary().pipe(catchError(() => of(null))),
      health: this.service.getAuditHealth().pipe(catchError(() => of(null))),
      checks: this.service.getAuditHealthChecks().pipe(catchError(() => of([]))),
      downtime: this.service.getAuditDowntime().pipe(catchError(() => of([]))),
      internal: this.service.getInternalAuditLogs().pipe(catchError(() => of([])))
    }).subscribe({
      next: res => {
        this.logs = (res.logs as SecurityAuditLog[]) || [];
        this.summary = res.summary as AuditSummary | null;
        this.health = res.health as SystemHealthOverview | null;
        this.checks = (res.checks as any[]) || [];
        this.downtime = (res.downtime as any[]) || [];
        this.internalLogs = (res.internal as any[]) || [];
        if (!this.summary && !this.logs.length) {
          this.toastr.error('Could not load audit log data');
        }
      },
      error: err => this.toastr.error(err?.error?.message || 'Could not load audit data')
    });
  }

  duration(seconds: number): string {
    if (!seconds || seconds <= 0) return '0s';
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
    return `${Math.floor(seconds / 86400)}d ${Math.floor((seconds % 86400) / 3600)}h`;
  }

  label(value: string): string {
    return (value || '').replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  }
}
