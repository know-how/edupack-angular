import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { SecurityAuditLog, SecurityOverview, SecurityService } from '../security.service';

@Component({
  selector: 'app-security-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, BreadcrumbComponent],
  template: `
    <main class="pageWrapper security-page">
      <app-breadcrumb [title]="'Security Dashboard'" [breadcrumb]="['Security', 'Overview']"></app-breadcrumb>

      <div class="metric-grid">
        @for (card of cards; track card.label) {
          <article class="metric-card" [style.--accent]="card.accent">
            <span class="material-icons metric-icon">{{ card.icon }}</span>
            <div>
              <strong>{{ card.value }}</strong>
              <span>{{ card.label }}</span>
              <small>{{ card.hint }}</small>
            </div>
          </article>
        }
      </div>

      <div class="split">
        <section class="panel">
          <header class="panel-head">
            <div><h2>Recent security events</h2><p>Authentication, session and policy activity</p></div>
            <a routerLink="/security/audit" class="panel-link">View all</a>
          </header>
          <div class="event-list">
            @for (event of events; track event.id) {
              <div class="event-row">
                <span class="event-icon material-icons">{{ iconFor(event.eventType) }}</span>
                <div class="event-main">
                  <strong>{{ event.username || 'System' }}</strong>
                  <span>{{ labelFor(event.eventType) }} · {{ event.details }}</span>
                </div>
                <div class="event-meta">
                  <span class="severity" [class]="'severity-' + (event.severity || 'INFO').toLowerCase()">{{ event.severity }}</span>
                  <small>{{ event.occurredAt | date: 'dd MMM HH:mm' }}</small>
                </div>
              </div>
            } @empty {
              <p class="empty">No security events recorded yet.</p>
            }
          </div>
        </section>

        <aside class="panel quick-panel">
          <header class="panel-head"><div><h2>Quick actions</h2><p>Harden the workspace</p></div></header>
          <a routerLink="/security/two-factor" class="quick-action"><span class="material-icons">verified_user</span><div><strong>Set up 2FA</strong><small>Add a second sign-in factor</small></div></a>
          <a routerLink="/security/sessions" class="quick-action"><span class="material-icons">devices</span><div><strong>Active sessions</strong><small>Review and revoke logins</small></div></a>
          <a routerLink="/security/policy" class="quick-action"><span class="material-icons">policy</span><div><strong>Security policy</strong><small>Passwords, lockout and sessions</small></div></a>
          @if (isAdmin) {
            <a routerLink="/security/users" class="quick-action"><span class="material-icons">manage_accounts</span><div><strong>User security</strong><small>Unlock accounts and reset 2FA</small></div></a>
          }
        </aside>
      </div>
    </main>
  `,
  styles: [`
    .security-page { display: flex; flex-direction: column; gap: 14px; }
    .metric-grid { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 12px; }
    .metric-card { display: flex; align-items: center; gap: 12px; padding: 15px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .metric-icon { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 11px; color: #fff; background: var(--accent); }
    .metric-card div { display: flex; flex-direction: column; min-width: 0; }
    .metric-card strong { font-size: 23px; color: var(--text-primary); line-height: 1.05; }
    .metric-card span { font-size: 12px; font-weight: 650; color: var(--text-primary); }
    .metric-card small { font-size: 10px; color: var(--text-tertiary); }
    .split { display: grid; grid-template-columns: 1.45fr .8fr; gap: 12px; }
    .panel { padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .panel-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
    .panel-head h2 { margin: 0; font-size: 15px; color: var(--text-primary); }
    .panel-head p { margin: 2px 0 0; font-size: 11px; color: var(--text-secondary); }
    .panel-link { font-size: 11px; font-weight: 700; color: var(--accent-primary); text-decoration: none; }
    .event-list { display: flex; flex-direction: column; }
    .event-row { display: flex; align-items: center; gap: 10px; padding: 9px 4px; border-bottom: 1px solid var(--border-color); }
    .event-row:last-child { border-bottom: none; }
    .event-icon { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 9px; background: rgba(59,156,255,.12); color: var(--accent-primary); font-size: 17px; }
    .event-main { display: flex; flex-direction: column; flex: 1; min-width: 0; }
    .event-main strong { font-size: 12px; color: var(--text-primary); }
    .event-main span { font-size: 10.5px; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .event-meta { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
    .event-meta small { font-size: 9.5px; color: var(--text-tertiary); }
    .severity { padding: 2px 7px; border-radius: 999px; font-size: 8.5px; font-weight: 800; }
    .severity-info { background: rgba(59,156,255,.14); color: #7dc0ff; }
    .severity-warn { background: rgba(245,158,11,.15); color: #fbbf24; }
    .severity-error { background: rgba(239,68,68,.15); color: #f87171; }
    .quick-panel { display: flex; flex-direction: column; gap: 6px; }
    .quick-action { display: flex; align-items: center; gap: 10px; padding: 10px; border-radius: 9px; border: 1px solid var(--border-color); text-decoration: none; color: inherit; }
    .quick-action:hover { background: var(--bg-hover); border-color: var(--border-glass); }
    .quick-action > .material-icons { color: var(--accent-primary); }
    .quick-action div { display: flex; flex-direction: column; }
    .quick-action strong { font-size: 12px; color: var(--text-primary); }
    .quick-action small { font-size: 10px; color: var(--text-tertiary); }
    .empty { color: var(--text-tertiary); font-size: 12px; padding: 12px 0; }
    @media (max-width: 1000px) { .metric-grid { grid-template-columns: repeat(2, minmax(0,1fr)); } .split { grid-template-columns: 1fr; } }
    @media (max-width: 580px) { .metric-grid { grid-template-columns: 1fr; } }
  `]
})
export class SecurityDashboardComponent implements OnInit {
  private readonly service = inject(SecurityService);

  overview: SecurityOverview | null = null;
  events: SecurityAuditLog[] = [];
  cards: { label: string; value: number; hint: string; icon: string; accent: string }[] = [];
  isAdmin = true;

  ngOnInit(): void {
    forkJoin({
      overview: this.service.getOverview().pipe(catchError(() => of(null))),
      events: this.service.getAuditLogs(8).pipe(catchError(() => of([]))),
    }).subscribe(({ overview, events }) => {
      this.overview = overview;
      this.events = events || [];
      this.cards = [
        { label: 'Active sessions', value: overview?.activeSessions || 0, hint: 'Signed-in devices', icon: 'devices', accent: 'linear-gradient(135deg,#3b82f6,#1d4ed8)' },
        { label: 'Users', value: overview?.users || 0, hint: `${overview?.twoFactorUsers || 0} with 2FA`, icon: 'group', accent: 'linear-gradient(135deg,#10b981,#047857)' },
        { label: 'Locked accounts', value: overview?.lockedUsers || 0, hint: 'Awaiting unlock', icon: 'lock', accent: 'linear-gradient(135deg,#f59e0b,#b45309)' },
        { label: 'Events (24h)', value: overview?.auditEvents24h || 0, hint: `${overview?.warnings24h || 0} warnings`, icon: 'receipt_long', accent: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' },
      ];
    });
  }

  labelFor(type: string): string {
    return (type || '').replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  }

  iconFor(type: string): string {
    if (type?.includes('LOGIN')) return 'login';
    if (type?.includes('2FA')) return 'verified_user';
    if (type?.includes('SESSION')) return 'devices';
    if (type?.includes('PASSWORD')) return 'password';
    if (type?.includes('POLICY')) return 'policy';
    return 'shield';
  }
}
