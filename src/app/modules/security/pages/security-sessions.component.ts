import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { SecurityService, SecuritySession } from '../security.service';

@Component({
  selector: 'app-security-sessions',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper security-page">
      <app-breadcrumb [title]="'Active Sessions'" [breadcrumb]="['Security', 'Sessions']"></app-breadcrumb>

      <section class="panel">
        <header class="panel-head">
          <div><h2>Signed-in devices</h2><p>{{ filtered.length }} active session(s)</p></div>
          <input class="search" [(ngModel)]="query" placeholder="Search by user, IP or device…" />
        </header>

        <div class="table-wrap">
          <table>
            <thead><tr><th>User</th><th>IP address</th><th>Device</th><th>Signed in</th><th>Last seen</th><th>Expires</th><th></th></tr></thead>
            <tbody>
              @for (session of filtered; track session.id) {
                <tr>
                  <td><strong>{{ session.username }}</strong></td>
                  <td>{{ session.ipAddress || '—' }}</td>
                  <td class="device" [title]="session.userAgent">{{ session.userAgent || 'Unknown device' }}</td>
                  <td>{{ session.createdAt | date: 'dd MMM, HH:mm' }}</td>
                  <td>{{ session.lastSeenAt | date: 'dd MMM, HH:mm' }}</td>
                  <td>{{ session.expiresAt | date: 'dd MMM, HH:mm' }}</td>
                  <td class="actions">
                    <button type="button" class="btn danger" (click)="revoke(session)"><span class="material-icons">logout</span>Revoke</button>
                    <button type="button" class="btn ghost" (click)="revokeUser(session)"><span class="material-icons">person_off</span>All user sessions</button>
                  </td>
                </tr>
              } @empty {
                <tr><td colspan="7" class="empty">No active sessions found.</td></tr>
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
    .search { height: 34px; width: min(320px, 45vw); padding: 0 10px; border-radius: 8px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); color: var(--text-primary); font-size: 12px; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th { text-align: left; padding: 8px; color: var(--text-tertiary); font-size: 9.5px; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--border-color); white-space: nowrap; }
    td { padding: 9px 8px; border-bottom: 1px solid var(--border-color); color: var(--text-primary); }
    td strong { color: var(--text-primary); }
    .device { max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text-secondary); }
    .actions { display: flex; gap: 5px; white-space: nowrap; }
    .btn { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 8px; border-radius: 6px; border: 1px solid var(--border-color); background: transparent; color: var(--text-primary); font-size: 10.5px; font-weight: 600; cursor: pointer; }
    .btn .material-icons { font-size: 14px; }
    .btn.danger { color: #f87171; border-color: rgba(239,68,68,.3); }
    .btn.ghost:hover, .btn.danger:hover { background: var(--bg-hover); }
    .empty { text-align: center; color: var(--text-tertiary); padding: 24px; }
    @media (max-width: 800px) { .panel-head { flex-direction: column; align-items: stretch; } .search { width: 100%; } }
  `]
})
export class SecuritySessionsComponent implements OnInit {
  private readonly service = inject(SecurityService);
  private readonly toastr = inject(ToastrService);

  sessions: SecuritySession[] = [];
  query = '';

  get filtered(): SecuritySession[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.sessions;
    return this.sessions.filter(session =>
      (session.username || '').toLowerCase().includes(q) ||
      (session.ipAddress || '').toLowerCase().includes(q) ||
      (session.userAgent || '').toLowerCase().includes(q));
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.service.getSessions().subscribe({
      next: sessions => this.sessions = sessions || [],
      error: err => this.toastr.error(err.error?.message || 'Could not load sessions')
    });
  }

  revoke(session: SecuritySession): void {
    if (!confirm(`Revoke session for ${session.username}?`)) return;
    this.service.revokeSession(session.id).subscribe({
      next: () => { this.toastr.success('Session revoked'); this.load(); },
      error: err => this.toastr.error(err.error?.message || 'Could not revoke session')
    });
  }

  revokeUser(session: SecuritySession): void {
    if (!confirm(`Revoke every session for ${session.username}?`)) return;
    this.service.revokeUserSessions(session.userId).subscribe({
      next: () => { this.toastr.success('User sessions revoked'); this.load(); },
      error: err => this.toastr.error(err.error?.message || 'Could not revoke sessions')
    });
  }
}
