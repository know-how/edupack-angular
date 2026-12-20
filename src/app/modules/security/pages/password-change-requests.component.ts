import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { PasswordChangeRequest, SecurityService } from '../security.service';

@Component({
  selector: 'app-password-change-requests',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper pcr-page">
      <app-breadcrumb [title]="'Password Reset Management'" [breadcrumb]="['Access Control', 'Password Reset Management']"></app-breadcrumb>

      <section class="panel">
        <header class="panel-head">
          <div>
            <h2><span class="material-icons">password</span> Password reset management</h2>
            <p>Users request a change, confirm it, then IT verifies the user and generates a one-time password. The current password stays active until the user completes the reset.</p>
          </div>
          <button type="button" class="btn ghost" (click)="load()"><span class="material-icons">refresh</span> Refresh</button>
        </header>

        <div class="summary-row">
          <span class="pill">{{ requests.length }} total</span>
          <span class="pill warn">{{ count('PENDING_CONFIRMATION') + count('PENDING_IT') }} awaiting action</span>
          <span class="pill info">{{ count('OTP_ISSUED') }} OTP issued</span>
          <span class="pill ok">{{ count('COMPLETED') }} completed</span>
        </div>

        @if (generatedOtp) {
          <div class="otp-banner">
            <span class="material-icons">key</span>
            <div>
              <strong>One-time password for {{ generatedOtp.username }}</strong>
              <div class="otp-code">{{ generatedOtp.otpCode }}</div>
              <small>Share securely with the user after confirming their identity. Expires {{ generatedOtp.otpExpiresAt | date: 'dd MMM yyyy HH:mm' }}. {{ generatedOtp.requiresTwoFactor ? 'Two-factor authentication is enabled for this user.' : '' }}</small>
            </div>
            <button type="button" class="btn ghost" (click)="copyOtp()">Copy OTP</button>
          </div>
        }

        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>User</th><th>Reason</th><th>2FA</th><th>Status</th><th>Requested</th><th>Confirmed</th><th>OTP / IT</th><th>Actions</th></tr>
            </thead>
            <tbody>
              @for (req of requests; track req.id) {
                <tr>
                  <td><strong>{{ req.username }}</strong><small>{{ req.email || '' }}</small></td>
                  <td class="reason">{{ req.reason || '—' }}</td>
                  <td>{{ req.requiresTwoFactor ? 'Enabled' : 'Not enabled' }}</td>
                  <td><span class="status" [ngClass]="statusClass(req.status)">{{ req.status.replace('_', ' ') }}</span></td>
                  <td>{{ req.createdDate ? (req.createdDate | date: 'dd MMM yyyy HH:mm') : '—' }}</td>
                  <td>{{ req.confirmedAt ? (req.confirmedAt | date: 'dd MMM yyyy HH:mm') : '—' }}</td>
                  <td>
                    @if (req.status === 'OTP_ISSUED') {
                      <strong class="mono">{{ req.otpCode || 'Issued' }}</strong>
                      <small>Expires {{ req.otpExpiresAt | date: 'HH:mm' }} · by {{ req.approvedBy || 'IT' }}</small>
                    } @else if (req.status === 'COMPLETED') {
                      <small>Completed {{ req.completedAt | date: 'dd MMM HH:mm' }}</small>
                    } @else if (req.rejectionReason) {
                      <small>{{ req.rejectionReason }}</small>
                    } @else { <small>—</small> }
                  </td>
                  <td class="actions">
                    @if (req.status === 'PENDING_IT') {
                      <button type="button" class="btn primary" (click)="approve(req)"><span class="material-icons">key</span> Approve &amp; Generate OTP</button>
                      <button type="button" class="btn danger" (click)="reject(req)"><span class="material-icons">block</span> Reject</button>
                    }
                    @if (req.status === 'PENDING_CONFIRMATION') {
                      <span class="waiting">Waiting for user confirmation</span>
                      <button type="button" class="btn danger" (click)="reject(req)">Reject</button>
                    }
                    @if (req.status === 'OTP_ISSUED') {
                      <button type="button" class="btn ghost" (click)="showOtp(req)"><span class="material-icons">key</span> Show OTP</button>
                    }
                  </td>
                </tr>
              } @empty {
                <tr><td colspan="8" class="empty">No password change requests yet.</td></tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .pcr-page { display: flex; flex-direction: column; gap: 14px; }
    .panel { padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .panel-head { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; margin-bottom: 12px; }
    .panel-head h2 { margin: 0; font-size: 15px; display: flex; align-items: center; gap: 7px; }
    .panel-head h2 .material-icons { color: var(--accent-primary); font-size: 20px; }
    .panel-head p { margin: 4px 0 0; font-size: 11px; color: var(--text-secondary); max-width: 780px; line-height: 1.45; }
    .summary-row { display: flex; gap: 7px; flex-wrap: wrap; margin-bottom: 12px; }
    .pill { padding: 3px 9px; border-radius: 999px; font-size: 10px; font-weight: 700; background: rgba(148,163,184,.12); border: 1px solid rgba(148,163,184,.25); }
    .pill.warn { color: #fbbf24; border-color: rgba(245,158,11,.35); }
    .pill.info { color: #7dc0ff; border-color: rgba(59,156,255,.35); }
    .pill.ok { color: #86efac; border-color: rgba(34,197,94,.35); }
    .otp-banner { display: flex; align-items: center; gap: 12px; padding: 12px 14px; margin-bottom: 12px; border-radius: 10px; border: 1px solid rgba(34,197,94,.45); background: rgba(34,197,94,.09); }
    .otp-banner > .material-icons { font-size: 28px; color: #86efac; }
    .otp-banner div { flex: 1; display: flex; flex-direction: column; gap: 3px; }
    .otp-banner small { color: #94a3b8; font-size: 10.5px; }
    .otp-code { font-family: 'JetBrains Mono', Consolas, monospace; font-size: 22px; letter-spacing: .14em; color: #bbf7d0; font-weight: 800; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    th { text-align: left; padding: 8px; color: var(--text-tertiary); font-size: 9.5px; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--border-color); white-space: nowrap; }
    td { padding: 9px 8px; border-bottom: 1px solid var(--border-color); vertical-align: top; }
    td strong { display: block; }
    td small { color: var(--text-tertiary); font-size: 10px; display: block; margin-top: 2px; }
    .reason { max-width: 230px; color: var(--text-secondary); }
    .mono { font-family: 'JetBrains Mono', Consolas, monospace; letter-spacing: .08em; color: #bbf7d0; font-size: 14px; }
    .status { padding: 2px 8px; border-radius: 999px; font-size: 9px; font-weight: 750; background: rgba(148,163,184,.12); white-space: nowrap; }
    .status.pending { color: #fbbf24; background: rgba(245,158,11,.13); }
    .status.issued { color: #7dc0ff; background: rgba(59,156,255,.13); }
    .status.completed { color: #86efac; background: rgba(34,197,94,.13); }
    .status.rejected, .status.cancelled { color: #fca5a5; background: rgba(239,68,68,.13); }
    .actions { display: flex; gap: 5px; flex-wrap: wrap; align-items: center; }
    .btn { display: inline-flex; align-items: center; gap: 4px; height: 30px; padding: 0 9px; border-radius: 7px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.08); color: #cbd5e1; font-size: 10.5px; font-weight: 650; cursor: pointer; white-space: nowrap; }
    .btn .material-icons { font-size: 15px; }
    .btn.primary { background: linear-gradient(135deg,#7c3aed,#2563eb); color: #fff; border-color: transparent; }
    .btn.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .waiting { font-size: 10px; color: #fbbf24; }
    .empty { text-align: center; color: var(--text-tertiary); padding: 24px; }
  `]
})
export class PasswordChangeRequestsComponent implements OnInit {
  private readonly service = inject(SecurityService);
  private readonly toastr = inject(ToastrService);
  requests: PasswordChangeRequest[] = [];
  generatedOtp: PasswordChangeRequest | null = null;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.service.getPasswordChangeRequests().subscribe({
      next: rows => { this.requests = rows || []; },
      error: err => this.toastr.error(err?.error?.message || 'Could not load password change requests')
    });
  }

  count(status: string): number {
    return this.requests.filter(r => r.status === status).length;
  }

  statusClass(status: string): string {
    if (status === 'PENDING_CONFIRMATION' || status === 'PENDING_IT') return 'pending';
    if (status === 'OTP_ISSUED') return 'issued';
    if (status === 'COMPLETED') return 'completed';
    return 'rejected';
  }

  approve(req: PasswordChangeRequest): void {
    if (!confirm(`Confirm that ${req.username} requested a password change? This will generate a one-time password.`)) return;
    this.service.approvePasswordChangeRequest(req.id).subscribe({
      next: updated => {
        this.generatedOtp = updated;
        this.toastr.success(`One-time password generated for ${updated.username}`);
        this.load();
      },
      error: err => this.toastr.error(err?.error?.message || 'Could not approve request')
    });
  }

  reject(req: PasswordChangeRequest): void {
    const reason = prompt(`Reason for rejecting ${req.username}'s password change request?`, 'User identity could not be confirmed');
    if (reason === null) return;
    this.service.rejectPasswordChangeRequest(req.id, reason).subscribe({
      next: () => { this.toastr.success('Request rejected; current password remains active'); this.load(); },
      error: err => this.toastr.error(err?.error?.message || 'Could not reject request')
    });
  }

  showOtp(req: PasswordChangeRequest): void {
    this.generatedOtp = req;
  }

  copyOtp(): void {
    if (!this.generatedOtp?.otpCode) return;
    navigator.clipboard?.writeText(this.generatedOtp.otpCode);
    this.toastr.success('OTP copied');
  }
}
