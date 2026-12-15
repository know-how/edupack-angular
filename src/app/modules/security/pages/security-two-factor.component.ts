import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { SecurityService, TwoFactorSetup, TwoFactorStatus } from '../security.service';

@Component({
  selector: 'app-security-two-factor',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper security-page">
      <app-breadcrumb [title]="'Two-Factor Authentication'" [breadcrumb]="['Security', '2FA']"></app-breadcrumb>

      <section class="panel hero-panel">
        <div class="hero-icon material-icons">verified_user</div>
        <div class="hero-copy">
          <span class="kicker">Account protection</span>
          <h2>{{ status?.enabled ? 'Two-factor authentication is on' : 'Add a second sign-in step' }}</h2>
          <p>Use an authenticator app such as Microsoft Authenticator, Google Authenticator or 1Password. A 6-digit code is required after your password.</p>
          <span class="status-chip" [class.on]="status?.enabled">{{ status?.enabled ? 'ENABLED' : 'NOT ENABLED' }}</span>
        </div>
      </section>

      @if (!status?.enabled) {
        <section class="panel">
          <header class="panel-head"><div><h2>Connect authenticator</h2><p>Scan the URI in your authenticator, then enter the 6-digit code.</p></div></header>

          @if (!setupData) {
            <button type="button" class="nm-btn primary" (click)="startSetup()"><span class="material-icons">qr_code_2</span>Generate secret</button>
          } @else {
            <div class="setup-grid">
              <div class="secret-box">
                <span>Manual setup key</span>
                <code>{{ setupData.secret }}</code>
                <button type="button" class="btn ghost" (click)="copySecret()"><span class="material-icons">content_copy</span>Copy</button>
              </div>
              <div class="uri-box">
                <span>Authenticator URI</span>
                <code>{{ setupData.otpauthUri }}</code>
              </div>
              <div class="verify-row">
                <input class="nm-input code-input" [(ngModel)]="code" maxlength="6" inputmode="numeric" placeholder="000000" />
                <button type="button" class="nm-btn primary" (click)="confirmSetup()" [disabled]="busy"><span class="material-icons">check_circle</span>Verify & enable</button>
              </div>
            </div>
          }
        </section>
      } @else {
        <section class="panel">
          <header class="panel-head"><div><h2>Disable two-factor</h2><p>Enter a current authenticator code to turn off 2FA.</p></div></header>
          <div class="verify-row">
            <input class="nm-input code-input" [(ngModel)]="code" maxlength="6" inputmode="numeric" placeholder="000000" />
            <button type="button" class="nm-btn danger" (click)="disable()" [disabled]="busy"><span class="material-icons">gpp_bad</span>Disable 2FA</button>
          </div>
        </section>
      }
    </main>
  `,
  styles: [`
    .security-page { display: flex; flex-direction: column; gap: 14px; }
    .panel { padding: 18px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .hero-panel { display: flex; align-items: center; gap: 16px; background: linear-gradient(135deg, rgba(16,185,129,.12), rgba(59,156,255,.08)), var(--glass-surface-bg, var(--surface)); }
    .hero-icon { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 14px; background: var(--grad-primary); color: #fff; font-size: 30px; }
    .kicker { font-size: 10px; font-weight: 800; letter-spacing: .09em; text-transform: uppercase; color: var(--accent-primary); }
    .hero-copy h2 { margin: 3px 0; font-size: 18px; color: var(--text-primary); }
    .hero-copy p { margin: 0; max-width: 760px; font-size: 11.5px; color: var(--text-secondary); }
    .status-chip { display: inline-block; margin-top: 7px; padding: 3px 10px; border-radius: 999px; font-size: 9.5px; font-weight: 800; background: rgba(148,163,184,.15); color: var(--text-secondary); }
    .status-chip.on { background: rgba(34,197,94,.15); color: #4ade80; }
    .panel-head h2 { margin: 0; font-size: 14px; color: var(--text-primary); }
    .panel-head p { margin: 2px 0 12px; font-size: 10.5px; color: var(--text-secondary); }
    .setup-grid { display: flex; flex-direction: column; gap: 10px; }
    .secret-box, .uri-box { padding: 11px; border-radius: 9px; border: 1px solid var(--border-color); background: rgba(255,255,255,.035); display: flex; flex-direction: column; gap: 5px; }
    .secret-box span, .uri-box span { font-size: 9.5px; text-transform: uppercase; letter-spacing: .07em; color: var(--text-tertiary); font-weight: 700; }
    code { font-family: 'Cascadia Code', Consolas, monospace; font-size: 12px; color: var(--text-primary); word-break: break-all; }
    .btn { display: inline-flex; align-items: center; gap: 5px; align-self: flex-start; height: 28px; padding: 0 9px; border-radius: 6px; border: 1px solid var(--border-color); background: transparent; color: var(--text-primary); font-size: 10.5px; font-weight: 650; cursor: pointer; }
    .btn .material-icons { font-size: 14px; }
    .verify-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    .code-input { width: 160px; letter-spacing: .3em; text-align: center; font-size: 16px; font-weight: 700; }
    .nm-btn { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 14px; border-radius: 8px; border: 1px solid transparent; font-size: 12px; font-weight: 650; cursor: pointer; }
    .nm-btn.primary { background: var(--grad-primary); color: #fff; }
    .nm-btn.danger { background: rgba(239,68,68,.14); color: #f87171; border-color: rgba(239,68,68,.35); }
    .nm-btn .material-icons { font-size: 16px; }
    .nm-btn:disabled { opacity: .55; cursor: not-allowed; }
  `]
})
export class SecurityTwoFactorComponent implements OnInit {
  private readonly service = inject(SecurityService);
  private readonly toastr = inject(ToastrService);

  status: TwoFactorStatus | null = null;
  setupData: TwoFactorSetup | null = null;
  code = '';
  busy = false;

  ngOnInit(): void {
    this.loadStatus();
  }

  loadStatus(): void {
    this.service.getTwoFactorStatus().subscribe({
      next: status => this.status = status,
      error: err => this.toastr.error(err.error?.message || 'Could not load 2FA status')
    });
  }

  startSetup(): void {
    this.busy = true;
    this.service.setupTwoFactor().subscribe({
      next: setup => { this.setupData = setup; this.busy = false; },
      error: err => { this.busy = false; this.toastr.error(err.error?.message || 'Could not start 2FA setup'); }
    });
  }

  confirmSetup(): void {
    if (!this.code || this.code.length !== 6) {
      this.toastr.error('Enter the 6-digit code from your authenticator app');
      return;
    }
    this.busy = true;
    this.service.confirmTwoFactor(this.code).subscribe({
      next: () => {
        this.busy = false;
        this.code = '';
        this.setupData = null;
        this.toastr.success('Two-factor authentication enabled');
        this.loadStatus();
      },
      error: err => { this.busy = false; this.toastr.error(err.error?.message || 'Could not verify code'); }
    });
  }

  disable(): void {
    if (!this.code || this.code.length !== 6) {
      this.toastr.error('Enter a current 6-digit code');
      return;
    }
    this.busy = true;
    this.service.disableTwoFactor(this.code).subscribe({
      next: () => {
        this.busy = false;
        this.code = '';
        this.toastr.success('Two-factor authentication disabled');
        this.loadStatus();
      },
      error: err => { this.busy = false; this.toastr.error(err.error?.message || 'Could not disable 2FA'); }
    });
  }

  copySecret(): void {
    if (!this.setupData?.secret) return;
    navigator.clipboard?.writeText(this.setupData.secret);
    this.toastr.success('Secret copied');
  }
}
