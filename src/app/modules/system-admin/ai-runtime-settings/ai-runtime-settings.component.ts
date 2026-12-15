import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { timeout } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { NotificationService } from '../../../core/services/notification.service';

interface EffectiveSetting {
  key: string;
  group: string;
  label: string;
  type: string;
  value: any;
  source: string;
  restartRequired: boolean;
  min: number | null;
  max: number | null;
  allowedValues: string[] | null;
}

interface SettingsView {
  settings: EffectiveSetting[];
  groups: string[];
  restartRecommended: string[];
}

interface ApplyResult {
  applied: string[];
  restartRecommended: string[];
}

interface AuditEntry {
  key: string;
  oldValue: string | null;
  newValue: string | null;
  changedBy: string | null;
  changedAt: string;
}

@Component({
  selector: 'app-ai-runtime-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-runtime-settings.component.html',
  styleUrl: './ai-runtime-settings.component.scss',
})
export class AiRuntimeSettingsComponent implements OnInit {
  private readonly base = `${environment.apiUrl}/api/admin/ai/settings`;
  private readonly notifications = inject(NotificationService);

  view: SettingsView = { settings: [], groups: [], restartRecommended: [] };
  original: Record<string, any> = {};
  audit: AuditEntry[] = [];

  loading = true;
  busy = false;
  errorMessage = '';
  successMessage = '';

  restoreOpen = false;
  restoreJson = '';

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';
    this.http.get<SettingsView>(this.base).pipe(timeout(15000)).subscribe({
      next: view => {
        this.view = view;
        this.original = {};
        for (const setting of view.settings) {
          this.original[setting.key] = setting.value;
        }
        this.loading = false;
        this.loadAudit();
      },
      error: err => {
        this.errorMessage = err?.error?.message || 'Could not load AI settings.';
        this.loading = false;
      },
    });
  }

  loadAudit(): void {
    this.http.get<AuditEntry[]>(`${this.base}/audit?limit=30`).pipe(timeout(15000)).subscribe({
      next: entries => this.audit = entries ?? [],
      error: () => this.audit = [],
    });
  }

  settingsFor(group: string): EffectiveSetting[] {
    return this.view.settings.filter(setting => setting.group === group);
  }

  changedValues(): Record<string, any> {
    const values: Record<string, any> = {};
    for (const setting of this.view.settings) {
      if (setting.value !== this.original[setting.key]) {
        values[setting.key] = setting.value;
      }
    }
    return values;
  }

  hasChanges(): boolean {
    return Object.keys(this.changedValues()).length > 0;
  }

  test(): void {
    const values = this.changedValues();
    if (Object.keys(values).length === 0) {
      this.notifications.showInfo('No changes to validate.');
      return;
    }
    this.http.post<{ valid: boolean; errors: string[] }>(`${this.base}/test`, { values })
      .pipe(timeout(15000)).subscribe({
        next: result => {
          if (result.valid) {
            this.notifications.showSuccess('All changes are valid.');
          } else {
            this.errorMessage = result.errors.join('; ');
          }
        },
        error: err => this.errorMessage = err?.error?.message || 'Validation failed.',
      });
  }

  save(): void {
    const values = this.changedValues();
    if (Object.keys(values).length === 0) {
      this.notifications.showInfo('No changes to save.');
      return;
    }
    this.busy = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.http.patch<ApplyResult>(this.base, { values }).pipe(timeout(20000)).subscribe({
      next: result => {
        this.busy = false;
        this.successMessage = result.applied.length
          ? `Applied ${result.applied.length} setting(s).`
          : 'No changes applied.';
        if (result.restartRecommended.length) {
          this.successMessage += ' Restart required for: ' + result.restartRecommended.join(', ');
        }
        this.load();
      },
      error: err => {
        this.busy = false;
        this.errorMessage = err?.error?.message || 'Could not save AI settings.';
      },
    });
  }

  async reset(): Promise<void> {
    const confirmed = await this.notifications.confirm(
      'Reset AI settings?',
      'All database overrides will be removed and defaults restored.',
      'Reset');
    if (!confirmed) {
      return;
    }
    this.busy = true;
    this.http.post<ApplyResult>(`${this.base}/reset`, {}).pipe(timeout(20000)).subscribe({
      next: result => {
        this.busy = false;
        this.successMessage = `Reset ${result.applied.length} setting(s) to defaults.`;
        this.load();
      },
      error: err => {
        this.busy = false;
        this.errorMessage = err?.error?.message || 'Could not reset AI settings.';
      },
    });
  }

  backup(): void {
    this.http.get<any>(`${this.base}/backup`).pipe(timeout(15000)).subscribe({
      next: payload => {
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `ai-settings-backup-${new Date().toISOString().slice(0, 10)}.json`;
        anchor.click();
        URL.revokeObjectURL(url);
      },
      error: err => this.errorMessage = err?.error?.message || 'Could not create a backup.',
    });
  }

  restore(): void {
    if (!this.restoreJson.trim()) {
      this.notifications.showWarning('Paste a backup JSON first.');
      return;
    }
    let payload: any;
    try {
      payload = JSON.parse(this.restoreJson);
    } catch {
      this.notifications.showError('The backup JSON is not valid.');
      return;
    }
    this.busy = true;
    this.errorMessage = '';
    this.http.post<ApplyResult>(`${this.base}/restore`, payload).pipe(timeout(20000)).subscribe({
      next: result => {
        this.busy = false;
        this.restoreOpen = false;
        this.restoreJson = '';
        this.successMessage = `Restored ${result.applied.length} setting(s).`;
        this.load();
      },
      error: err => {
        this.busy = false;
        this.errorMessage = err?.error?.message || 'Could not restore settings.';
      },
    });
  }

  sourceLabel(source: string): string {
    return source === 'DB' ? 'Database' : 'Default';
  }
}
