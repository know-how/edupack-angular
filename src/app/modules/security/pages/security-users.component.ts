import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { SecurityService, SecurityUser } from '../security.service';

@Component({
  selector: 'app-security-users',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper security-page">
      <app-breadcrumb [title]="'User Security'" [breadcrumb]="['Security', 'Users']"></app-breadcrumb>

      <section class="panel">
        <header class="panel-head">
          <div><h2>Account security status</h2><p>{{ filtered.length }} user(s)</p></div>
          <input class="search" [(ngModel)]="query" placeholder="Search username or email…" />
        </header>
        <div class="table-wrap">
          <table>
            <thead><tr><th>User</th><th>2FA</th><th>Status</th><th>Failed attempts</th><th>Last login</th><th>Password</th><th></th></tr></thead>
            <tbody>
              @for (user of filtered; track user.userId) {
                <tr>
                  <td><strong>{{ user.username }}</strong><small class="email">{{ user.email }}</small></td>
                  <td><span class="chip" [class.on]="user.twoFactorEnabled">{{ user.twoFactorEnabled ? 'Enabled' : 'Off' }}</span></td>
                  <td>
                    @if (isLocked(user)) {
                      <span class="chip danger">Locked</span>
                    } @else {
                      <span class="chip" [class.on]="user.enabled">{{ user.enabled ? 'Active' : 'Disabled' }}</span>
                    }
                  </td>
                  <td>{{ user.failedLoginAttempts }}</td>
                  <td>{{ user.lastLoginAt | date: 'dd MMM yyyy, HH:mm' }}</td>
                  <td>{{ user.mustChangePassword ? 'Change required' : (user.passwordChangedAt | date: 'dd MMM yyyy') }}</td>
                  <td class="actions">
                    <button type="button" class="btn" (click)="unlock(user)" [disabled]="!isLocked(user)"><span class="material-icons">lock_open</span>Unlock</button>
                    <button type="button" class="btn danger" (click)="reset2fa(user)" [disabled]="!user.twoFactorEnabled"><span class="material-icons">restart_alt</span>Reset 2FA</button>
                  </td>
                </tr>
              } @empty {
                <tr><td colspan="7" class="empty">No users found.</td></tr>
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
    .search { height: 34px; width: min(300px, 42vw); padding: 0 10px; border-radius: 8px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); color: var(--text-primary); font-size: 12px; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    th { text-align: left; padding: 8px; color: var(--text-tertiary); font-size: 9.5px; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--border-color); white-space: nowrap; }
    td { padding: 9px 8px; border-bottom: 1px solid var(--border-color); color: var(--text-primary); }
    td strong { display: block; }
    .email { display: block; font-size: 10px; color: var(--text-tertiary); }
    .chip { padding: 2px 8px; border-radius: 999px; background: rgba(148,163,184,.15); color: var(--text-secondary); font-size: 9px; font-weight: 750; white-space: nowrap; }
    .chip.on { background: rgba(34,197,94,.15); color: #4ade80; }
    .chip.danger { background: rgba(239,68,68,.15); color: #f87171; }
    .actions { display: flex; gap: 5px; white-space: nowrap; }
    .btn { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 8px; border-radius: 6px; border: 1px solid var(--border-color); background: transparent; color: var(--text-primary); font-size: 10.5px; font-weight: 600; cursor: pointer; }
    .btn .material-icons { font-size: 14px; }
    .btn.danger { color: #f87171; border-color: rgba(239,68,68,.3); }
    .btn:disabled { opacity: .35; cursor: not-allowed; }
    .btn:hover:not(:disabled) { background: var(--bg-hover); }
    .empty { text-align: center; color: var(--text-tertiary); padding: 24px; }
    @media (max-width: 800px) { .panel-head { flex-direction: column; align-items: stretch; } .search { width: 100%; } }
  `]
})
export class SecurityUsersComponent implements OnInit {
  private readonly service = inject(SecurityService);
  private readonly toastr = inject(ToastrService);

  users: SecurityUser[] = [];
  query = '';

  get filtered(): SecurityUser[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.users;
    return this.users.filter(user =>
      (user.username || '').toLowerCase().includes(q) ||
      (user.email || '').toLowerCase().includes(q));
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.service.getUsers().subscribe({
      next: users => this.users = users || [],
      error: err => this.toastr.error(err.error?.message || 'Could not load users')
    });
  }

  isLocked(user: SecurityUser): boolean {
    return !!user.lockedUntil && new Date(user.lockedUntil).getTime() > Date.now();
  }

  unlock(user: SecurityUser): void {
    if (!confirm(`Unlock ${user.username}?`)) return;
    this.service.unlockUser(user.userId).subscribe({
      next: () => { this.toastr.success('User unlocked'); this.load(); },
      error: err => this.toastr.error(err.error?.message || 'Could not unlock user')
    });
  }

  reset2fa(user: SecurityUser): void {
    if (!confirm(`Reset two-factor authentication for ${user.username}?`)) return;
    this.service.resetTwoFactor(user.userId).subscribe({
      next: () => { this.toastr.success('Two-factor authentication reset'); this.load(); },
      error: err => this.toastr.error(err.error?.message || 'Could not reset 2FA')
    });
  }
}
