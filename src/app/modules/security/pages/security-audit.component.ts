import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { SecurityAuditLog, SecurityService } from '../security.service';

@Component({
  selector: 'app-security-audit',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper security-page">
      <app-breadcrumb [title]="'Security Audit Logs'" [breadcrumb]="['Security', 'Audit']"></app-breadcrumb>

      <section class="panel">
        <header class="panel-head">
          <div><h2>Security events</h2><p>{{ filtered.length }} event(s)</p></div>
          <div class="filters">
            <input class="search" [(ngModel)]="query" placeholder="Search user, event or details…" />
            <select class="nm-select severity-filter" [(ngModel)]="severity">
              <option value="">All severities</option>
              <option value="INFO">Info</option>
              <option value="WARN">Warning</option>
              <option value="ERROR">Error</option>
            </select>
          </div>
        </header>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Time</th><th>Severity</th><th>User</th><th>Event</th><th>Details</th><th>IP</th></tr></thead>
            <tbody>
              @for (event of filtered; track event.id) {
                <tr>
                  <td class="nowrap">{{ event.occurredAt | date: 'dd MMM yyyy, HH:mm:ss' }}</td>
                  <td><span class="severity" [class]="'severity-' + (event.severity || 'info').toLowerCase()">{{ event.severity }}</span></td>
                  <td><strong>{{ event.username || 'System' }}</strong></td>
                  <td>{{ label(event.eventType) }}</td>
                  <td class="details">{{ event.details }}</td>
                  <td>{{ event.ipAddress || '—' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="6" class="empty">No audit events match your filters.</td></tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .security-page { display: flex; flex-direction: column; gap: 14px; }
    .panel { padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .panel-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
    .panel-head h2 { margin: 0; font-size: 15px; color: var(--text-primary); }
    .panel-head p { margin: 2px 0 0; font-size: 11px; color: var(--text-secondary); }
    .filters { display: flex; gap: 7px; align-items: center; }
    .search { height: 34px; width: min(300px, 40vw); padding: 0 10px; border-radius: 8px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); color: var(--text-primary); font-size: 12px; }
    .severity-filter { width: 150px; height: 34px; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    th { text-align: left; padding: 8px; color: var(--text-tertiary); font-size: 9.5px; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--border-color); }
    td { padding: 8px; border-bottom: 1px solid var(--border-color); color: var(--text-primary); vertical-align: top; }
    .nowrap { white-space: nowrap; }
    .details { max-width: 360px; color: var(--text-secondary); }
    .severity { padding: 2px 7px; border-radius: 999px; font-size: 8.5px; font-weight: 800; }
    .severity-info { background: rgba(59,156,255,.14); color: #7dc0ff; }
    .severity-warn { background: rgba(245,158,11,.15); color: #fbbf24; }
    .severity-error { background: rgba(239,68,68,.15); color: #f87171; }
    .empty { text-align: center; color: var(--text-tertiary); padding: 24px; }
    @media (max-width: 820px) { .panel-head { flex-direction: column; align-items: stretch; } .filters { flex-direction: column; align-items: stretch; } .search, .severity-filter { width: 100%; } }
  `]
})
export class SecurityAuditComponent implements OnInit {
  private readonly service = inject(SecurityService);
  private readonly toastr = inject(ToastrService);

  logs: SecurityAuditLog[] = [];
  query = '';
  severity = '';

  get filtered(): SecurityAuditLog[] {
    const q = this.query.trim().toLowerCase();
    return this.logs.filter(log => {
      const matchesSeverity = !this.severity || (log.severity || '').toUpperCase() === this.severity;
      const matchesQuery = !q ||
        (log.username || '').toLowerCase().includes(q) ||
        (log.eventType || '').toLowerCase().includes(q) ||
        (log.details || '').toLowerCase().includes(q) ||
        (log.ipAddress || '').toLowerCase().includes(q);
      return matchesSeverity && matchesQuery;
    });
  }

  ngOnInit(): void {
    this.service.getAuditLogs(500).subscribe({
      next: logs => this.logs = logs || [],
      error: err => this.toastr.error(err.error?.message || 'Could not load audit logs')
    });
  }

  label(value: string): string {
    return (value || '').replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  }
}
