import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { LicenseService, LicenseStatus } from '../../../core/services/license.service';
import { ModuleNavigationService } from '../../../core/services/module-navigation.service';
import { CountryService } from '../../parameters/services/country.service';

@Component({
  selector: 'app-license-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper license-page">
      <app-breadcrumb name="License & Renewal"></app-breadcrumb>

      <section class="license-hero" [class]="'tone-' + (status?.status || 'UNLICENSED').toLowerCase()">
        <div class="hero-icon material-icons">{{ status?.status === 'EXPIRED' ? 'error' : 'verified_user' }}</div>
        <div class="hero-copy">
          <span class="hero-kicker">License control</span>
          <h1>{{ status?.status || 'Loading' }}</h1>
          <p>{{ status?.message || 'Checking the installed license...' }}</p>
        </div>
        <div class="hero-expiry">
          <strong>{{ status?.expiresDate || 'No expiry' }}</strong>
          <span>{{ status?.daysRemaining ?? 0 }} day(s) remaining</span>
        </div>
      </section>

      <div class="license-grid">
        <section class="license-card">
          <header>
            <h2>Installed license</h2>
            <span class="chip" [class]="'chip-' + (status?.status || 'unlicensed').toLowerCase()">{{ status?.status || 'UNLICENSED' }}</span>
          </header>
          <dl class="license-facts">
            <div><dt>Key</dt><dd>{{ status?.licenseKey || 'Not activated' }}</dd></div>
            <div><dt>Type</dt><dd>{{ status?.licenseType || '-' }}</dd></div>
            <div><dt>Issued to</dt><dd>{{ status?.issuedTo || '-' }}</dd></div>
            <div><dt>Issued</dt><dd>{{ status?.issuedDate || '-' }}</dd></div>
            <div><dt>Expires</dt><dd>{{ status?.expiresDate || '-' }}</dd></div>
            <div><dt>Grace period</dt><dd>{{ status?.graceDays ?? 0 }} day(s)</dd></div>
            <div><dt>Maximum users</dt><dd>{{ status?.maxUsers ?? 'Unlimited' }}</dd></div>
            <div><dt>Last checked</dt><dd>{{ status?.lastCheckedDate | date: 'dd MMM yyyy HH:mm' }}</dd></div>
          </dl>
        </section>

        <section class="license-card">
          <header>
            <h2>Activate / renew license</h2>
            <p>Enter an offline renewal key and expiry supplied by Edupack.</p>
          </header>
          <form [formGroup]="form" (ngSubmit)="save()" class="license-form">
            <div class="nm-grid nm-grid-2">
              <div class="nm-field nm-span-2">
                <label class="nm-label">License key<span class="nm-required">*</span></label>
                <input class="nm-input" formControlName="licenseKey" placeholder="EDP-XXXX-XXXX-XXXX" />
              </div>
              <div class="nm-field">
                <label class="nm-label">License type</label>
                <select class="nm-select" formControlName="licenseType">
                  <option value="TRIAL">Trial</option>
                  <option value="STANDARD">Standard</option>
                  <option value="ENTERPRISE">Enterprise</option>
                  <option value="EDUCATION">Education</option>
                </select>
              </div>
              <div class="nm-field">
                <label class="nm-label">Issued to</label>
                <input class="nm-input" formControlName="issuedTo" placeholder="Institution name" />
              </div>
              <div class="nm-field">
                <label class="nm-label">Issued date</label>
                <input class="nm-input" type="date" formControlName="issuedDate" />
              </div>
              <div class="nm-field">
                <label class="nm-label">Expiry date<span class="nm-required">*</span></label>
                <input class="nm-input" type="date" formControlName="expiresDate" />
              </div>
              <div class="nm-field">
                <label class="nm-label">Grace days</label>
                <input class="nm-input" type="number" min="0" formControlName="graceDays" />
              </div>
              <div class="nm-field">
                <label class="nm-label">Maximum users</label>
                <input class="nm-input" type="number" min="1" formControlName="maxUsers" placeholder="Unlimited" />
              </div>
              <div class="nm-field nm-span-2">
                <label class="nm-label">Notes</label>
                <textarea class="nm-textarea" rows="2" formControlName="notes"></textarea>
              </div>
            </div>
            <div class="license-actions">
              <button type="button" class="btn ghost" (click)="backToDashboard()">Back to dashboard</button>
              <button type="submit" class="btn primary" [disabled]="saving || form.invalid">
                {{ saving ? 'Activating...' : 'Activate license' }}
              </button>
            </div>
          </form>
        </section>
      </div>

      <section class="license-card institute-card">
        <header>
          <div>
            <h2>Registered institutes &amp; subscription licenses</h2>
            <p>Track every registered institute, license expiry, verification and online license server status.</p>
          </div>
          <span class="chip chip-active">{{ instituteLicenses.length }} license(s)</span>
        </header>

        <form [formGroup]="instituteForm" (ngSubmit)="saveInstituteLicense()" class="license-form institute-form">
          <div class="institute-grid">
            <div class="nm-field"><label class="nm-label">Institute ID *</label><input class="nm-input" type="number" formControlName="instituteId" /></div>
            <div class="nm-field"><label class="nm-label">Institute Code</label><input class="nm-input" formControlName="instituteCode" placeholder="ZW-HQ" /></div>
            <div class="nm-field"><label class="nm-label">Institute Name</label><input class="nm-input" formControlName="instituteName" placeholder="Institute name" /></div>
            <div class="nm-field"><label class="nm-label">Country Code</label><input class="nm-input" formControlName="countryCode" maxlength="2" [placeholder]="defaultCountryCode" /></div>
            <div class="nm-field"><label class="nm-label">License Key *</label><input class="nm-input" formControlName="licenseKey" placeholder="EDUPACK-..." /></div>
            <div class="nm-field">
              <label class="nm-label">Type</label>
              <select class="nm-select" formControlName="licenseType">
                <option value="STANDARD">Standard</option>
                <option value="ENTERPRISE">Enterprise</option>
                <option value="TRIAL">Trial</option>
                <option value="EDUCATION">Education</option>
              </select>
            </div>
            <div class="nm-field"><label class="nm-label">Expiry Date *</label><input class="nm-input" type="date" formControlName="expiresDate" /></div>
            <div class="nm-field"><label class="nm-label">Max Users</label><input class="nm-input" type="number" formControlName="maxUsers" /></div>
            <div class="nm-field"><label class="nm-label">Max Campuses</label><input class="nm-input" type="number" formControlName="maxCampuses" /></div>
          </div>
          <div class="license-actions">
            <button type="button" class="btn ghost" (click)="loadInstituteLicenses()">Refresh</button>
            <button type="submit" class="btn primary" [disabled]="savingInstitute || instituteForm.invalid">
              {{ savingInstitute ? 'Saving...' : 'Register / Renew License' }}
            </button>
          </div>
        </form>

        <div class="table-wrap">
          <table class="license-table">
            <thead>
              <tr><th>Institute</th><th>Code</th><th>Country</th><th>License</th><th>Expires</th><th>Status</th><th>Last verified</th><th>Actions</th></tr>
            </thead>
            <tbody>
              @for (lic of instituteLicenses; track lic.id) {
                <tr>
                  <td><strong>{{ lic.instituteName || ('Institute #' + lic.instituteId) }}</strong><small>ID {{ lic.instituteId }}</small></td>
                  <td>{{ lic.instituteCode || '-' }}</td>
                  <td>{{ lic.countryCode || '-' }}</td>
                  <td>{{ lic.licenseType }}<small>{{ lic.licenseKey }}</small></td>
                  <td>{{ lic.expiresDate }}<small>{{ lic.daysRemaining }} day(s)</small></td>
                  <td><span class="chip" [class.chip-active]="lic.status === 'ACTIVE'" [class.chip-expiring_soon]="lic.status === 'EXPIRING_SOON'" [class.chip-expired]="lic.status === 'EXPIRED'" [class.chip-grace]="lic.status === 'GRACE'">{{ lic.status }}</span></td>
                  <td><small>{{ lic.lastVerifiedAt ? (lic.lastVerifiedAt | date: 'dd MMM yyyy HH:mm') : 'Never' }}</small><small class="source">{{ lic.lastVerificationSource || '' }}</small></td>
                  <td class="actions">
                    <button type="button" class="btn ghost small" (click)="verifyInstitute(lic)">Verify Online</button>
                    <button type="button" class="btn ghost small danger" (click)="removeInstituteLicense(lic)">Delete</button>
                  </td>
                </tr>
              }
              @if (!instituteLicenses.length) {
                <tr><td colspan="8" class="empty">No institute licenses registered yet.</td></tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .license-page { display: flex; flex-direction: column; gap: 14px; }
    .license-hero { display: flex; align-items: center; gap: 16px; padding: 18px; border-radius: 14px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .license-hero.tone-active { border-color: rgba(34,197,94,.3); }
    .license-hero.tone-expiring_soon, .license-hero.tone-grace { border-color: rgba(245,158,11,.4); }
    .license-hero.tone-expired, .license-hero.tone-unlicensed { border-color: rgba(239,68,68,.45); }
    .hero-icon { display: grid; place-items: center; width: 50px; height: 50px; border-radius: 13px; background: var(--grad-primary); color: #fff; font-size: 27px; }
    .hero-copy { flex: 1; min-width: 0; }
    .hero-kicker { font-size: 10px; font-weight: 800; letter-spacing: .09em; text-transform: uppercase; color: var(--accent-primary); }
    .hero-copy h1 { margin: 2px 0; font-size: 21px; }
    .hero-copy p { margin: 0; color: var(--text-secondary); font-size: 12px; }
    .hero-expiry { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; white-space: nowrap; }
    .hero-expiry strong { font-size: 15px; }
    .hero-expiry span { color: var(--text-secondary); font-size: 11px; }
    .license-grid { display: grid; grid-template-columns: .85fr 1.15fr; gap: 14px; align-items: start; }
    .license-card { padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .license-card header { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
    .license-card h2 { margin: 0; font-size: 15px; }
    .license-card header p { margin: 3px 0 0; color: var(--text-secondary); font-size: 11px; }
    .license-facts { display: flex; flex-direction: column; gap: 8px; margin: 0; }
    .license-facts div { display: flex; justify-content: space-between; gap: 14px; padding: 8px 9px; border-radius: 8px; background: rgba(255,255,255,.035); }
    .license-facts dt { color: var(--text-secondary); font-size: 11.5px; }
    .license-facts dd { margin: 0; font-size: 11.5px; font-weight: 650; text-align: right; overflow-wrap: anywhere; }
    .chip { padding: 4px 9px; border-radius: 999px; font-size: 10px; font-weight: 800; }
    .chip-active { background: rgba(34,197,94,.15); color: #4ade80; }
    .chip-expiring_soon, .chip-grace { background: rgba(245,158,11,.15); color: #fbbf24; }
    .chip-expired, .chip-unlicensed { background: rgba(239,68,68,.15); color: #f87171; }
    .license-form { display: flex; flex-direction: column; gap: 14px; }
    .license-actions { display: flex; justify-content: flex-end; align-items: center; gap: 10px; padding-top: 4px; border-top: 1px solid var(--border-color); }
    .btn { display: inline-flex; align-items: center; justify-content: center; height: 34px; padding: 0 13px; border-radius: 8px; font-size: 11.5px; font-weight: 650; cursor: pointer; border: 1px solid transparent; }
    .btn.small { height: 28px; padding: 0 9px; font-size: 10px; }
    .btn.primary { background: var(--grad-primary); color: #fff; }
    .btn.primary:disabled { opacity: .5; }
    .btn.ghost { background: rgba(148,163,184,.08); border-color: rgba(148,163,184,.28); color: #cbd5e1; }
    .btn.ghost.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .institute-card { margin-top: 2px; }
    .institute-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .table-wrap { overflow-x: auto; margin-top: 12px; }
    .license-table { width: 100%; border-collapse: collapse; font-size: 11px; }
    .license-table th { text-align: left; padding: 7px 6px; color: #94a3b8; font-size: 9px; text-transform: uppercase; letter-spacing: .05em; border-bottom: 1px solid rgba(148,163,184,.18); white-space: nowrap; }
    .license-table td { padding: 8px 6px; vertical-align: top; border-bottom: 1px solid rgba(148,163,184,.12); color: #cbd5e1; }
    .license-table td strong, .license-table td small { display: block; }
    .license-table td small { font-size: 9.5px; color: #94a3b8; }
    .license-table .source { color: #93c5fd; }
    .license-table .actions { white-space: nowrap; display: flex; gap: 4px; }
    .empty { text-align: center; padding: 16px; color: #94a3b8; }
    @media (max-width: 1000px) { .license-grid { grid-template-columns: 1fr; } .institute-grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 640px) { .institute-grid { grid-template-columns: 1fr; } }
  `]
})
export class LicenseSettingsComponent implements OnInit {
  private readonly licenseService = inject(LicenseService);
  private readonly notifications = inject(NotificationService);
  private readonly fb = inject(FormBuilder);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly navigation = inject(ModuleNavigationService);
  private readonly countryService = inject(CountryService);

  status: LicenseStatus | null = null;
  defaultCountryCode = 'ZW';
  saving = false;
  instituteLicenses: any[] = [];
  savingInstitute = false;

  instituteForm = this.fb.group({
    instituteId: [null as number | null, Validators.required],
    instituteCode: [''],
    instituteName: [''],
    countryCode: [this.defaultCountryCode],
    licenseKey: ['', Validators.required],
    licenseType: ['STANDARD'],
    expiresDate: [null as string | null, Validators.required],
    maxUsers: [null as number | null],
    maxCampuses: [null as number | null]
  });

  form = this.fb.group({
    licenseKey: ['', Validators.required],
    licenseType: ['STANDARD'],
    issuedTo: [''],
    issuedDate: [null as string | null],
    expiresDate: [null as string | null, Validators.required],
    graceDays: [14],
    maxUsers: [null as number | null],
    notes: ['']
  });

  ngOnInit(): void {
    this.loadDefaultCountry();
    this.load();
    this.loadInstituteLicenses();
  }

  private loadDefaultCountry(): void {
    this.countryService.defaultCountryCode('ZW').subscribe(code => {
      this.defaultCountryCode = code || 'ZW';
      this.instituteForm.patchValue({ countryCode: this.defaultCountryCode });
      this.cdr.markForCheck();
    });
  }

  load(): void {
    this.licenseService.getStatus().subscribe({
      next: status => {
        this.status = status;
        this.licenseTypeValue = status.licenseType;
        this.cdr.markForCheck();
      },
      error: () => this.notifications.showError('Could not load license status')
    });
  }

  private set licenseTypeValue(value: string) {
    if (value && value !== 'UNLICENSED') {
      this.form.patchValue({ licenseType: value });
    }
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving = true;
    const value = this.form.getRawValue();
    this.licenseService.activate({
      licenseKey: value.licenseKey || '',
      licenseType: value.licenseType || 'STANDARD',
      issuedTo: value.issuedTo || '',
      issuedDate: value.issuedDate || null,
      expiresDate: value.expiresDate || null,
      graceDays: Number(value.graceDays ?? 14),
      maxUsers: value.maxUsers == null ? null : Number(value.maxUsers),
      notes: value.notes || ''
    }).subscribe({
      next: status => {
        this.saving = false;
        this.status = status;
        this.notifications.showSuccess('License activated');
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(error, 'Could not activate license'));
        this.cdr.markForCheck();
      }
    });
  }

  loadInstituteLicenses(): void {
    this.licenseService.listInstituteLicenses().subscribe({
      next: rows => { this.instituteLicenses = rows || []; this.cdr.markForCheck(); },
      error: () => this.notifications.showError('Could not load institute licenses')
    });
  }

  saveInstituteLicense(): void {
    if (this.instituteForm.invalid) return;
    this.savingInstitute = true;
    const value = this.instituteForm.getRawValue();
    this.licenseService.createInstituteLicense({
      instituteId: Number(value.instituteId),
      instituteCode: value.instituteCode || null,
      instituteName: value.instituteName || null,
      countryCode: (value.countryCode || '').toUpperCase() || null,
      licenseKey: value.licenseKey,
      licenseType: value.licenseType || 'STANDARD',
      expiresDate: value.expiresDate,
      maxUsers: value.maxUsers == null ? null : Number(value.maxUsers),
      maxCampuses: value.maxCampuses == null ? null : Number(value.maxCampuses)
    }).subscribe({
      next: () => {
        this.savingInstitute = false;
        this.notifications.showSuccess('Institute license registered');
        this.instituteForm.reset({ countryCode: this.defaultCountryCode || 'ZW', licenseType: 'STANDARD' });
        this.loadInstituteLicenses();
      },
      error: (err: any) => {
        this.savingInstitute = false;
        this.notifications.showError(err?.error?.message || 'Could not register institute license');
      }
    });
  }

  verifyInstitute(lic: any): void {
    this.licenseService.verifyInstituteLicense(lic.id).subscribe({
      next: res => {
        this.notifications.showSuccess(res?.verificationMessage || 'License verified');
        this.loadInstituteLicenses();
        this.cdr.markForCheck();
      },
      error: (err: any) => this.notifications.showError(err?.error?.message || 'Verification failed')
    });
  }

  removeInstituteLicense(lic: any): void {
    if (!confirm('Delete license for ' + (lic.instituteName || lic.instituteCode || ('institute ' + lic.instituteId)) + '?')) return;
    this.licenseService.deleteInstituteLicense(lic.id).subscribe({
      next: () => { this.notifications.showSuccess('License deleted'); this.loadInstituteLicenses(); },
      error: (err: any) => this.notifications.showError(err?.error?.message || 'Could not delete license')
    });
  }

  backToDashboard(): void {
    this.navigation.openRoute('/system-settings/dashboard');
  }

  private errorMessage(error: unknown, fallback: string): string {
    const payload = error as { error?: { message?: string }; message?: string };
    return payload?.error?.message || payload?.message || fallback;
  }
}
