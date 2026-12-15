import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { SecurityPolicy, SecurityService } from '../security.service';

@Component({
  selector: 'app-security-policy',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper security-page">
      <app-breadcrumb [title]="'Security Policies'" [breadcrumb]="['Security', 'Policies']"></app-breadcrumb>

      @if (loading) {
        <div class="loading">Loading security policy…</div>
      } @else {
        <form (ngSubmit)="save()" class="policy-grid">
          <section class="panel">
            <header><span class="material-icons">schedule</span><div><h2>Sessions</h2><p>Control login lifetime and concurrency.</p></div></header>
            <div class="nm-grid nm-grid-2">
              <div class="nm-field"><label class="nm-label">Session timeout (minutes)</label><input type="number" class="nm-input" [(ngModel)]="policy.sessionTimeoutMinutes" name="sessionTimeoutMinutes" /></div>
              <div class="nm-field"><label class="nm-label">Idle timeout (minutes)</label><input type="number" class="nm-input" [(ngModel)]="policy.idleTimeoutMinutes" name="idleTimeoutMinutes" /></div>
              <div class="nm-field"><label class="nm-label">Max sessions per user</label><input type="number" class="nm-input" [(ngModel)]="policy.maxSessionsPerUser" name="maxSessionsPerUser" /></div>
              <div class="nm-field"><label class="nm-label">Remember-me allowed</label><select class="nm-select" [(ngModel)]="policy.rememberMeEnabled" name="rememberMeEnabled"><option [ngValue]="true">Yes</option><option [ngValue]="false">No</option></select></div>
            </div>
          </section>

          <section class="panel">
            <header><span class="material-icons">lock_clock</span><div><h2>Lockout</h2><p>Slow down brute-force attacks.</p></div></header>
            <div class="nm-grid nm-grid-2">
              <div class="nm-field"><label class="nm-label">Max failed attempts</label><input type="number" class="nm-input" [(ngModel)]="policy.maxFailedLoginAttempts" name="maxFailedLoginAttempts" /></div>
              <div class="nm-field"><label class="nm-label">Lockout duration (minutes)</label><input type="number" class="nm-input" [(ngModel)]="policy.lockoutMinutes" name="lockoutMinutes" /></div>
            </div>
          </section>

          <section class="panel">
            <header><span class="material-icons">password</span><div><h2>Password policy</h2><p>Complexity, rotation and reuse rules.</p></div></header>
            <div class="nm-grid nm-grid-2">
              <div class="nm-field"><label class="nm-label">Minimum length</label><input type="number" class="nm-input" [(ngModel)]="policy.passwordMinLength" name="passwordMinLength" /></div>
              <div class="nm-field"><label class="nm-label">Expiry (days, 0 = never)</label><input type="number" class="nm-input" [(ngModel)]="policy.passwordExpiryDays" name="passwordExpiryDays" /></div>
              <div class="nm-field"><label class="nm-label">History to remember</label><input type="number" class="nm-input" [(ngModel)]="policy.passwordHistoryCount" name="passwordHistoryCount" /></div>
              <div class="nm-field"><label class="nm-label">Require uppercase</label><select class="nm-select" [(ngModel)]="policy.passwordRequireUppercase" name="passwordRequireUppercase"><option [ngValue]="true">Yes</option><option [ngValue]="false">No</option></select></div>
              <div class="nm-field"><label class="nm-label">Require lowercase</label><select class="nm-select" [(ngModel)]="policy.passwordRequireLowercase" name="passwordRequireLowercase"><option [ngValue]="true">Yes</option><option [ngValue]="false">No</option></select></div>
              <div class="nm-field"><label class="nm-label">Require number</label><select class="nm-select" [(ngModel)]="policy.passwordRequireNumber" name="passwordRequireNumber"><option [ngValue]="true">Yes</option><option [ngValue]="false">No</option></select></div>
              <div class="nm-field"><label class="nm-label">Require special character</label><select class="nm-select" [(ngModel)]="policy.passwordRequireSpecial" name="passwordRequireSpecial"><option [ngValue]="true">Yes</option><option [ngValue]="false">No</option></select></div>
            </div>
          </section>

          <section class="panel">
            <header><span class="material-icons">admin_panel_settings</span><div><h2>Two-factor & audit</h2><p>Authentication hardening and log retention.</p></div></header>
            <div class="nm-grid nm-grid-2">
              <div class="nm-field"><label class="nm-label">Force 2FA for all users</label><select class="nm-select" [(ngModel)]="policy.forceTwoFactor" name="forceTwoFactor"><option [ngValue]="true">Yes</option><option [ngValue]="false">No</option></select></div>
              <div class="nm-field"><label class="nm-label">Audit retention (days)</label><input type="number" class="nm-input" [(ngModel)]="policy.auditRetentionDays" name="auditRetentionDays" /></div>
            </div>
          </section>

          <div class="form-footer">
            <span class="hint">Changes apply to new logins and password changes immediately.</span>
            <button type="submit" class="nm-btn primary" [disabled]="saving"><span class="material-icons">save</span>{{ saving ? 'Saving…' : 'Save Policies' }}</button>
          </div>
        </form>
      }
    </main>
  `,
  styles: [`
    .security-page { display: flex; flex-direction: column; gap: 14px; }
    .policy-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px; }
    .panel { padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .panel header { display: flex; gap: 9px; align-items: flex-start; margin-bottom: 12px; }
    .panel header > .material-icons { color: var(--accent-primary); font-size: 20px; }
    .panel h2 { margin: 0; font-size: 14px; color: var(--text-primary); }
    .panel p { margin: 2px 0 0; font-size: 10.5px; color: var(--text-secondary); }
    .form-footer { grid-column: 1 / -1; display: flex; align-items: center; justify-content: flex-end; gap: 14px; padding: 12px 0; }
    .hint { font-size: 11px; color: var(--text-tertiary); }
    .nm-btn { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 16px; border-radius: 8px; border: 1px solid transparent; font-size: 12px; font-weight: 650; cursor: pointer; }
    .nm-btn.primary { background: var(--grad-primary); color: #fff; }
    .nm-btn .material-icons { font-size: 16px; }
    .loading { padding: 24px; color: var(--text-secondary); }
    @media (max-width: 980px) { .policy-grid { grid-template-columns: 1fr; } }
  `]
})
export class SecurityPolicyComponent implements OnInit {
  private readonly service = inject(SecurityService);
  private readonly toastr = inject(ToastrService);

  loading = true;
  saving = false;
  policy: SecurityPolicy = {
    sessionTimeoutMinutes: 30,
    idleTimeoutMinutes: 15,
    maxSessionsPerUser: 5,
    maxFailedLoginAttempts: 5,
    lockoutMinutes: 15,
    passwordMinLength: 8,
    passwordRequireUppercase: true,
    passwordRequireLowercase: true,
    passwordRequireNumber: true,
    passwordRequireSpecial: true,
    passwordExpiryDays: 90,
    passwordHistoryCount: 5,
    forceTwoFactor: false,
    rememberMeEnabled: true,
    auditRetentionDays: 365,
  };

  ngOnInit(): void {
    this.service.getPolicy().subscribe({
      next: policy => { this.policy = policy; this.loading = false; },
      error: err => { this.loading = false; this.toastr.error(err.error?.message || 'Could not load security policy'); }
    });
  }

  save(): void {
    this.saving = true;
    this.service.updatePolicy(this.policy).subscribe({
      next: saved => { this.policy = saved; this.saving = false; this.toastr.success('Security policy saved'); },
      error: err => { this.saving = false; this.toastr.error(err.error?.message || 'Could not save security policy'); }
    });
  }
}
