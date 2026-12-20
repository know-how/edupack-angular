import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { PasswordChangeRequest, SecurityPolicy, SecurityService } from '../security.service';

@Component({
  selector: 'app-security-password',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper security-page">
      <app-breadcrumb [title]="'My Password'" [breadcrumb]="['Security', 'Password']"></app-breadcrumb>

      <section class="panel">
        <header><span class="material-icons">password</span><div><h2>Change password</h2><p>Your new password must satisfy the active security policy.</p></div></header>
        @if (policy) {
          <div class="rules">
            <span class="rule"><span class="material-icons">checklist</span>At least {{ policy.passwordMinLength }} characters</span>
            @if (policy.passwordRequireUppercase) { <span class="rule"><span class="material-icons">text_fields</span>One uppercase letter</span> }
            @if (policy.passwordRequireLowercase) { <span class="rule"><span class="material-icons">text_fields</span>One lowercase letter</span> }
            @if (policy.passwordRequireNumber) { <span class="rule"><span class="material-icons">pin</span>One number</span> }
            @if (policy.passwordRequireSpecial) { <span class="rule"><span class="material-icons">alternate_email</span>One special character</span> }
            <span class="rule"><span class="material-icons">history</span>Not used in the last {{ policy.passwordHistoryCount }} passwords</span>
          </div>
        }
        <form (ngSubmit)="save()" class="form-grid">
          <div class="nm-field"><label class="nm-label">Current password</label><input type="password" class="nm-input" [(ngModel)]="currentPassword" name="currentPassword" autocomplete="current-password" /></div>
          <div class="nm-field"><label class="nm-label">New password</label><input type="password" class="nm-input" [(ngModel)]="newPassword" name="newPassword" autocomplete="new-password" /></div>
          <div class="nm-field"><label class="nm-label">Confirm new password</label><input type="password" class="nm-input" [(ngModel)]="confirmPassword" name="confirmPassword" autocomplete="new-password" /></div>
          <button type="submit" class="nm-btn primary" [disabled]="saving"><span class="material-icons">save</span>{{ saving ? 'Updating...' : 'Update Password' }}</button>
        </form>
      </section>

      <section class="panel">
        <header><span class="material-icons">support_agent</span><div><h2>Request password change through IT</h2><p>Use this if you cannot change your password directly. Your current password continues to work until IT approves the request and you finish the OTP reset.</p></div></header>
        <div class="request-row">
          <input class="nm-input" [(ngModel)]="requestReason" name="requestReason" placeholder="Reason (optional), e.g. I forgot my password" />
          <button type="button" class="nm-btn primary" (click)="requestChange()" [disabled]="requestBusy"><span class="material-icons">send</span> Request Password Change</button>
        </div>
        @if (myRequests.length) {
          <div class="my-requests">
            @for (req of myRequests; track req.id) {
              <div class="request-card" [class.active]="req.status === 'PENDING_CONFIRMATION' || req.status === 'PENDING_IT' || req.status === 'OTP_ISSUED'">
                <div>
                  <strong>Request #{{ req.id }}</strong>
                  <span class="pill" [ngClass]="req.status.toLowerCase()">{{ req.status.replace('_', ' ') }}</span>
                  <small>Requested {{ req.createdDate ? (req.createdDate | date: 'dd MMM yyyy HH:mm') : 'now' }} · 2FA {{ req.requiresTwoFactor ? 'enabled' : 'not enabled' }}</small>
                </div>
                <div class="request-actions">
                  @if (req.status === 'PENDING_CONFIRMATION') {
                    <button type="button" class="nm-btn primary small" (click)="confirmRequest(req)">Confirm &amp; Send to IT</button>
                    <button type="button" class="nm-btn ghost small" (click)="cancelRequest(req)">Cancel</button>
                  }
                  @if (req.status === 'PENDING_IT') { <span class="hint">Waiting for IT to verify and generate a one-time password.</span> }
                  @if (req.status === 'OTP_ISSUED') { <span class="hint ok">IT has issued a one-time password. Enter it in the reset form below.</span> }
                  @if (req.status === 'REJECTED') { <span class="hint danger">Rejected: {{ req.rejectionReason }}. Current password unchanged.</span> }
                  @if (req.status === 'COMPLETED') { <span class="hint ok">Completed. Your password has been changed.</span> }
                </div>
              </div>
            }
          </div>
        }
      </section>

      <section class="panel">
        <header><span class="material-icons">key</span><div><h2>Reset password with one-time password</h2><p>Enter the username/email and the OTP generated by IT, then set your new password. If two-factor authentication is enabled you may also supply your authenticator code.</p></div></header>
        <form (ngSubmit)="completeOtpReset()" class="form-grid">
          <div class="nm-field"><label class="nm-label">Username or Email</label><input class="nm-input" [(ngModel)]="otpUsername" name="otpUsername" autocomplete="username" /></div>
          <div class="nm-field"><label class="nm-label">One-time password</label><input class="nm-input" [(ngModel)]="otpCode" name="otpCode" autocomplete="one-time-code" /></div>
          <div class="nm-field"><label class="nm-label">Two-factor code (optional)</label><input class="nm-input" [(ngModel)]="twoFactorCode" name="twoFactorCode" inputmode="numeric" /></div>
          <div class="nm-field"><label class="nm-label">New password</label><input type="password" class="nm-input" [(ngModel)]="resetNewPassword" name="resetNewPassword" autocomplete="new-password" /></div>
          <div class="nm-field"><label class="nm-label">Confirm new password</label><input type="password" class="nm-input" [(ngModel)]="resetConfirmPassword" name="resetConfirmPassword" autocomplete="new-password" /></div>
          <button type="submit" class="nm-btn primary" [disabled]="resetBusy"><span class="material-icons">lock_reset</span>{{ resetBusy ? 'Resetting...' : 'Reset Password' }}</button>
        </form>
      </section>
    </main>
  `,
  styles: [`
    .security-page { display: flex; flex-direction: column; gap: 14px; }
    .panel { padding: 18px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .panel header { display: flex; gap: 9px; align-items: flex-start; margin-bottom: 12px; }
    .panel header > .material-icons { color: var(--accent-primary); }
    .panel h2 { margin: 0; font-size: 15px; color: var(--text-primary); }
    .panel p { margin: 2px 0 0; font-size: 11px; color: var(--text-secondary); }
    .rules { display: flex; flex-wrap: wrap; gap: 6px 14px; padding: 10px; margin-bottom: 14px; border-radius: 9px; background: rgba(59,156,255,.06); border: 1px solid var(--border-color); }
    .rule { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; color: var(--text-secondary); }
    .rule .material-icons { font-size: 14px; color: var(--accent-primary); }
    .form-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px; max-width: 820px; }
    .nm-field { display: flex; flex-direction: column; gap: 4px; }
    .nm-label { font-size: 11px; color: var(--text-secondary); }
    .nm-input { height: 38px; padding: 0 11px; border-radius: 8px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); color: var(--text-primary); }
    .nm-btn { display: inline-flex; align-items: center; gap: 6px; align-self: end; height: 38px; padding: 0 16px; border: none; border-radius: 8px; font-size: 12px; font-weight: 650; cursor: pointer; background: var(--grad-primary); color: #fff; }
    .nm-btn.ghost { background: transparent; border: 1px solid var(--border-glass); color: var(--text-primary); }
    .nm-btn.small { height: 30px; padding: 0 10px; font-size: 10.5px; }
    .nm-btn .material-icons { font-size: 16px; }
    .request-row { display: flex; gap: 8px; align-items: center; }
    .request-row .nm-input { flex: 1; }
    .my-requests { display: flex; flex-direction: column; gap: 8px; margin-top: 12px; }
    .request-card { display: flex; justify-content: space-between; gap: 12px; align-items: center; padding: 10px 12px; border-radius: 9px; border: 1px solid var(--border-color); background: rgba(148,163,184,.05); font-size: 11.5px; flex-wrap: wrap; }
    .request-card.active { border-color: rgba(139,92,246,.4); background: rgba(139,92,246,.08); }
    .request-card div { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    .request-card small { color: var(--text-secondary); }
    .pill { padding: 2px 8px; border-radius: 999px; font-size: 9px; font-weight: 750; text-transform: uppercase; background: rgba(148,163,184,.14); }
    .pill.pending_confirmation, .pill.pending_it { color: #fbbf24; background: rgba(245,158,11,.15); }
    .pill.otp_issued { color: #7dc0ff; background: rgba(59,156,255,.15); }
    .pill.completed { color: #86efac; background: rgba(34,197,94,.15); }
    .pill.rejected, .pill.cancelled { color: #fca5a5; background: rgba(239,68,68,.15); }
    .hint { font-size: 10.5px; color: #fbbf24; }
    .hint.ok { color: #86efac; }
    .hint.danger { color: #fca5a5; }
    @media (max-width: 700px) { .form-grid { grid-template-columns: 1fr; } .request-row { flex-direction: column; align-items: stretch; } }
  `]
})
export class SecurityPasswordComponent implements OnInit {
  private readonly service = inject(SecurityService);
  private readonly toastr = inject(ToastrService);

  policy: SecurityPolicy | null = null;
  currentPassword = '';
  newPassword = '';
  confirmPassword = '';
  saving = false;

  requestReason = '';
  requestBusy = false;
  myRequests: PasswordChangeRequest[] = [];

  otpUsername = '';
  otpCode = '';
  twoFactorCode = '';
  resetNewPassword = '';
  resetConfirmPassword = '';
  resetBusy = false;

  ngOnInit(): void {
    this.service.getPolicy().subscribe({
      next: policy => this.policy = policy,
      error: () => this.policy = null
    });
    this.otpUsername = this.guessUsername();
    this.loadMyRequests();
  }

  private loadMyRequests(): void {
    this.service.getMyPasswordChangeRequests().subscribe({
      next: rows => this.myRequests = rows || [],
      error: () => this.myRequests = []
    });
  }

  private guessUsername(): string {
    try {
      const raw = localStorage.getItem('user') || localStorage.getItem('currentUser');
      if (raw) {
        const parsed = JSON.parse(raw);
        return parsed?.username || parsed?.email || '';
      }
    } catch { /* ignore */ }
    return '';
  }

  save(): void {
    if (this.newPassword !== this.confirmPassword) {
      this.toastr.error('New password and confirmation do not match');
      return;
    }
    this.saving = true;
    this.service.changePassword(this.currentPassword, this.newPassword).subscribe({
      next: () => {
        this.saving = false;
        this.currentPassword = this.newPassword = this.confirmPassword = '';
        this.toastr.success('Password updated');
      },
      error: err => {
        this.saving = false;
        this.toastr.error(err.error?.message || 'Could not update password');
      }
    });
  }

  requestChange(): void {
    this.requestBusy = true;
    this.service.requestPasswordChange(this.requestReason).subscribe({
      next: req => {
        this.requestBusy = false;
        this.requestReason = '';
        this.toastr.success(`Request #${req.id} created. Please confirm it below, then wait for IT.`);
        this.loadMyRequests();
      },
      error: err => {
        this.requestBusy = false;
        this.toastr.error(err.error?.message || 'Could not create password change request');
      }
    });
  }

  confirmRequest(req: PasswordChangeRequest): void {
    if (!confirm('Confirm that you requested a password change? IT will then verify and generate a one-time password.')) return;
    this.service.confirmPasswordChangeRequest(req.id).subscribe({
      next: () => { this.toastr.success('Request sent to IT for approval'); this.loadMyRequests(); },
      error: err => this.toastr.error(err.error?.message || 'Could not confirm request')
    });
  }

  cancelRequest(req: PasswordChangeRequest): void {
    if (!confirm('Cancel this password change request? Your current password will continue to be used.')) return;
    this.service.cancelPasswordChangeRequest(req.id).subscribe({
      next: () => { this.toastr.success('Request cancelled; current password unchanged'); this.loadMyRequests(); },
      error: err => this.toastr.error(err.error?.message || 'Could not cancel request')
    });
  }

  completeOtpReset(): void {
    if (!this.otpUsername.trim() || !this.otpCode.trim()) {
      this.toastr.error('Enter your username/email and the one-time password');
      return;
    }
    if (this.resetNewPassword !== this.resetConfirmPassword) {
      this.toastr.error('New password and confirmation do not match');
      return;
    }
    this.resetBusy = true;
    this.service.completePasswordChange({
      username: this.otpUsername.trim(),
      otp: this.otpCode.trim(),
      newPassword: this.resetNewPassword,
      twoFactorCode: this.twoFactorCode?.trim() || undefined
    }).subscribe({
      next: res => {
        this.resetBusy = false;
        this.otpCode = this.twoFactorCode = this.resetNewPassword = this.resetConfirmPassword = '';
        this.toastr.success(res?.message || 'Password changed. Please sign in again.');
        this.loadMyRequests();
      },
      error: err => {
        this.resetBusy = false;
        this.toastr.error(err.error?.message || 'Could not reset password with the supplied OTP');
      }
    });
  }
}
