import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { SecurityPolicy, SecurityService } from '../security.service';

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
          <button type="submit" class="nm-btn primary" [disabled]="saving"><span class="material-icons">save</span>{{ saving ? 'Updating…' : 'Update Password' }}</button>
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
    .form-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px; max-width: 760px; }
    .form-grid .nm-field:last-of-type { grid-column: span 1; }
    .nm-btn { display: inline-flex; align-items: center; gap: 6px; align-self: end; height: 38px; padding: 0 16px; border: none; border-radius: 8px; font-size: 12px; font-weight: 650; cursor: pointer; background: var(--grad-primary); color: #fff; }
    .nm-btn .material-icons { font-size: 16px; }
    @media (max-width: 640px) { .form-grid { grid-template-columns: 1fr; } }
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

  ngOnInit(): void {
    this.service.getPolicy().subscribe({
      next: policy => this.policy = policy,
      error: () => this.policy = null
    });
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
}
