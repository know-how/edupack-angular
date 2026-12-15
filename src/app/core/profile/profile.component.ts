import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../environments/environment';
import { AuthService } from '../auth/auth.service';
import { WorkflowRegistryService } from '../workflows/workflow-registry.service';

interface UserGroup {
  id: number;
  name: string;
}

interface UserProfile {
  id: number;
  username: string;
  email: string;
  enabled: boolean;
  userGroups?: UserGroup[];
  sourceType?: string | null;
  lastModifiedDate?: string | null;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <main class="profile-page">
      <header class="profile-hero">
        <div class="avatar">{{ initials }}</div>
        <div class="identity">
          <span class="kicker">My account</span>
          <h1>{{ displayName }}</h1>
          <p>{{ profile?.email || 'No email address' }}</p>
          <div class="chips">
            <span class="chip" [class.on]="profile?.enabled">{{ profile?.enabled ? 'Active' : 'Disabled' }}</span>
            @for (group of profile?.userGroups || []; track group.id) {
              <span class="chip role">{{ group.name }}</span>
            }
          </div>
        </div>
        <span class="hero-icon material-icons">badge</span>
      </header>

      @if (loading) {
        <div class="loading">Loading your profile…</div>
      } @else {
        <div class="grid">
          <section class="card">
            <header><span class="material-icons">person</span><div><h2>Account details</h2><p>Your sign-in identity and contact email.</p></div></header>
            <form [formGroup]="profileForm" (ngSubmit)="saveProfile()">
              <div class="nm-form">
                <div class="nm-field">
                  <label class="nm-label">Username</label>
                  <input class="nm-input" [value]="profile?.username || ''" readonly />
                </div>
                <div class="nm-field">
                  <label class="nm-label">Email address</label>
                  <input type="email" class="nm-input" formControlName="email" placeholder="you@example.com" />
                  @if (profileForm.get('email')?.invalid && profileForm.get('email')?.touched) {
                    <span class="nm-error">Enter a valid email address.</span>
                  }
                </div>
                <div class="nm-field">
                  <label class="nm-label">Account source</label>
                  <input class="nm-input" [value]="profile?.sourceType || 'Internal account'" readonly />
                </div>
              </div>
              <div class="card-actions">
                <button type="submit" class="nm-btn primary" [disabled]="savingProfile">
                  <span class="material-icons">save</span>{{ savingProfile ? 'Saving…' : 'Save profile' }}
                </button>
              </div>
            </form>
          </section>

          <section class="card">
            <header><span class="material-icons">lock_reset</span><div><h2>Change password</h2><p>Updates follow the active password policy.</p></div></header>
            <form [formGroup]="passwordForm" (ngSubmit)="changePassword()">
              <div class="nm-form">
                <div class="nm-field">
                  <label class="nm-label">Current password</label>
                  <input type="password" class="nm-input" formControlName="currentPassword" autocomplete="current-password" />
                </div>
                <div class="nm-field">
                  <label class="nm-label">New password</label>
                  <input type="password" class="nm-input" formControlName="newPassword" autocomplete="new-password" />
                </div>
                <div class="nm-field">
                  <label class="nm-label">Confirm new password</label>
                  <input type="password" class="nm-input" formControlName="confirmPassword" autocomplete="new-password" />
                  @if (passwordForm.hasError('mismatch') && passwordForm.get('confirmPassword')?.touched) {
                    <span class="nm-error">Passwords do not match.</span>
                  }
                </div>
              </div>
              <div class="card-actions">
                <button type="submit" class="nm-btn primary" [disabled]="savingPassword">
                  <span class="material-icons">password</span>{{ savingPassword ? 'Updating…' : 'Update password' }}
                </button>
              </div>
            </form>
          </section>
        </div>

        <section class="card security-card">
          <header><span class="material-icons">shield</span><div><h2>Account security</h2><p>Review sign-in protection and active devices.</p></div></header>
          <div class="security-actions">
            <button type="button" class="security-action" (click)="openSecurity('/security/two-factor')">
              <span class="material-icons">verified_user</span>
              <div><strong>Two-factor authentication</strong><small>Add an authenticator app</small></div>
              <span class="material-icons arrow">chevron_right</span>
            </button>
            <button type="button" class="security-action" (click)="openSecurity('/security/sessions')">
              <span class="material-icons">devices</span>
              <div><strong>Active sessions</strong><small>See where you are signed in</small></div>
              <span class="material-icons arrow">chevron_right</span>
            </button>
            <button type="button" class="security-action" (click)="openSecurity('/security/password')">
              <span class="material-icons">policy</span>
              <div><strong>Password policy</strong><small>Read the current requirements</small></div>
              <span class="material-icons arrow">chevron_right</span>
            </button>
          </div>
        </section>
      }
    </main>
  `,
  styles: [`
    .profile-page { display: flex; flex-direction: column; gap: 14px; padding: 18px; color: var(--text-primary); }
    .profile-hero { display: flex; align-items: center; gap: 16px; padding: 18px; border-radius: 14px; border: 1px solid var(--border-glass); background: linear-gradient(135deg, rgba(59,156,255,.15), rgba(124,58,237,.1)), var(--glass-surface-bg, var(--surface)); }
    .avatar { display: grid; place-items: center; width: 68px; height: 68px; border-radius: 50%; background: var(--grad-primary); color: #fff; font-size: 23px; font-weight: 800; box-shadow: 0 10px 28px -10px var(--accent-primary); }
    .identity { flex: 1; min-width: 0; }
    .kicker { font-size: 9.5px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--accent-primary); }
    .identity h1 { margin: 2px 0; font-size: 23px; color: var(--text-primary); }
    .identity p { margin: 0 0 7px; font-size: 12px; color: var(--text-secondary); }
    .chips { display: flex; flex-wrap: wrap; gap: 5px; }
    .chip { padding: 2px 9px; border-radius: 999px; background: rgba(148,163,184,.15); color: var(--text-secondary); font-size: 9px; font-weight: 750; }
    .chip.on { background: rgba(34,197,94,.15); color: #4ade80; }
    .chip.role { background: rgba(59,156,255,.13); color: #7dc0ff; }
    .hero-icon { font-size: 42px; color: var(--accent-primary); opacity: .6; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .card { padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .card header { display: flex; gap: 9px; align-items: flex-start; margin-bottom: 12px; }
    .card header > .material-icons { color: var(--accent-primary); }
    .card h2 { margin: 0; font-size: 14px; color: var(--text-primary); }
    .card p { margin: 2px 0 0; font-size: 10.5px; color: var(--text-secondary); }
    .card-actions { display: flex; justify-content: flex-end; margin-top: 12px; }
    .nm-btn { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 14px; border: none; border-radius: 8px; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .nm-btn.primary { background: var(--grad-primary); color: #fff; }
    .nm-btn .material-icons { font-size: 16px; }
    .security-card { margin-top: 2px; }
    .security-actions { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 8px; }
    .security-action { display: flex; align-items: center; gap: 9px; padding: 11px; border-radius: 9px; border: 1px solid var(--border-color); background: transparent; color: inherit; text-align: left; cursor: pointer; }
    .security-action:hover { background: var(--bg-hover); border-color: var(--border-glass); }
    .security-action > .material-icons:first-child { color: var(--accent-primary); }
    .security-action div { display: flex; flex-direction: column; flex: 1; min-width: 0; }
    .security-action strong { font-size: 11.5px; color: var(--text-primary); }
    .security-action small { font-size: 9.5px; color: var(--text-tertiary); }
    .security-action .arrow { color: var(--text-tertiary); font-size: 17px; }
    .loading { padding: 24px; color: var(--text-secondary); }
    @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } .security-actions { grid-template-columns: 1fr; } }
  `]
})
export class ProfileComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly toastr = inject(ToastrService);
  private readonly workflows = inject(WorkflowRegistryService);

  profile: UserProfile | null = null;
  loading = true;
  savingProfile = false;
  savingPassword = false;

  profileForm: FormGroup;
  passwordForm: FormGroup;

  constructor() {
    this.profileForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsMatch });
  }

  get displayName(): string {
    const user = this.authService.user();
    return user?.fullname || user?.username || this.profile?.username || 'User';
  }

  get initials(): string {
    const name = this.displayName.trim();
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return (name.slice(0, 2) || 'U').toUpperCase();
  }

  ngOnInit(): void {
    this.http.get<UserProfile>(`${environment.apiUrl}/v1/user/my-profile`).subscribe({
      next: profile => {
        this.profile = profile;
        this.profileForm.patchValue({ email: profile.email || '' });
        this.loading = false;
      },
      error: err => {
        this.loading = false;
        this.toastr.error(err.error?.message || 'Could not load your profile');
      }
    });
  }

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    this.savingProfile = true;
    this.http.put<UserProfile>(`${environment.apiUrl}/v1/user/update-my-account/my-account`,
      { email: this.profileForm.value.email }).subscribe({
        next: profile => {
          this.profile = { ...(this.profile || {} as UserProfile), ...profile };
          this.savingProfile = false;
          this.toastr.success('Profile updated');
        },
        error: err => {
          this.savingProfile = false;
          this.toastr.error(err.error?.message || 'Could not update profile');
        }
      });
  }

  changePassword(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }
    this.savingPassword = true;
    const value = this.passwordForm.value;
    this.http.post(`${environment.apiUrl}/v1/security/change-password`, {
      currentPassword: value.currentPassword,
      newPassword: value.newPassword
    }).subscribe({
      next: () => {
        this.savingPassword = false;
        this.passwordForm.reset();
        this.toastr.success('Password updated');
      },
      error: err => {
        this.savingPassword = false;
        this.toastr.error(err.error?.message || 'Could not update password');
      }
    });
  }

  openSecurity(screen: string): void {
    this.workflows.openModule('/security', screen);
  }

  private passwordsMatch(group: FormGroup) {
    const password = group.get('newPassword')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password === confirm ? null : { mismatch: true };
  }
}
