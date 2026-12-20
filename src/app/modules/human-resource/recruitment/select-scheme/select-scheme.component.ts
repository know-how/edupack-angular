import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NotificationService } from '../../../../core/services/notification.service';
import { SelectionScheme, SelectionSchemeService } from './selection-scheme.service';

@Component({
  selector: 'app-select-scheme',
  templateUrl: './select-scheme.component.html',
  styleUrl: './select-scheme.component.scss',
  standalone: false
})
export class SelectSchemeComponent implements OnInit {
  private readonly api = inject(SelectionSchemeService);
  private readonly fb = inject(FormBuilder);
  private readonly notifications = inject(NotificationService);

  schemes: SelectionScheme[] = [];
  loading = false;
  saving = false;
  modalOpen = false;
  editingId: number | null = null;
  search = '';

  schemeForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    academicWeight: [30, [Validators.required, Validators.min(0), Validators.max(100)]],
    experienceWeight: [20, [Validators.required, Validators.min(0), Validators.max(100)]],
    interviewWeight: [50, [Validators.required, Validators.min(0), Validators.max(100)]],
    minimumScore: [50, [Validators.required, Validators.min(0), Validators.max(100)]],
    status: ['ACTIVE']
  });

  ngOnInit(): void {
    this.load();
  }

  get filteredSchemes(): SelectionScheme[] {
    const q = this.search.trim().toLowerCase();
    if (!q) {
      return this.schemes;
    }
    return this.schemes.filter(s =>
      (s.name || '').toLowerCase().includes(q) ||
      (s.description || '').toLowerCase().includes(q));
  }

  get activeCount(): number {
    return this.schemes.filter(s => s.active !== false && (s.status || 'ACTIVE') === 'ACTIVE').length;
  }

  get weightTotal(): number {
    return Number(this.schemeForm.value.academicWeight || 0)
      + Number(this.schemeForm.value.experienceWeight || 0)
      + Number(this.schemeForm.value.interviewWeight || 0);
  }

  load(): void {
    this.loading = true;
    this.api.list().subscribe({
      next: rows => {
        this.schemes = rows ?? [];
        this.loading = false;
      },
      error: err => {
        this.loading = false;
        this.notifications.showError(err?.error?.message || 'Could not load selection schemes.');
      }
    });
  }

  openCreate(): void {
    this.editingId = null;
    this.schemeForm.reset({
      name: '',
      description: '',
      academicWeight: 30,
      experienceWeight: 20,
      interviewWeight: 50,
      minimumScore: 50,
      status: 'ACTIVE'
    });
    this.modalOpen = true;
  }

  openEdit(row: SelectionScheme): void {
    this.editingId = row.id ?? null;
    this.schemeForm.reset({
      name: row.name || '',
      description: row.description || '',
      academicWeight: row.academicWeight ?? 30,
      experienceWeight: row.experienceWeight ?? 20,
      interviewWeight: row.interviewWeight ?? 50,
      minimumScore: row.minimumScore ?? 50,
      status: row.status || (row.active === false ? 'INACTIVE' : 'ACTIVE')
    });
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
    this.saving = false;
  }

  save(): void {
    if (this.schemeForm.invalid) {
      this.schemeForm.markAllAsTouched();
      return;
    }
    if (this.weightTotal !== 100) {
      this.notifications.showError(`Weights must add up to 100 (currently ${this.weightTotal}).`);
      return;
    }
    const payload: SelectionScheme = {
      name: (this.schemeForm.value.name || '').trim(),
      description: (this.schemeForm.value.description || '').trim() || null,
      academicWeight: Number(this.schemeForm.value.academicWeight || 0),
      experienceWeight: Number(this.schemeForm.value.experienceWeight || 0),
      interviewWeight: Number(this.schemeForm.value.interviewWeight || 0),
      minimumScore: Number(this.schemeForm.value.minimumScore || 0),
      status: this.schemeForm.value.status || 'ACTIVE'
    };
    this.saving = true;
    const request = this.editingId
      ? this.api.update(this.editingId, payload)
      : this.api.create(payload);
    request.subscribe({
      next: () => {
        this.saving = false;
        this.notifications.showSuccess(this.editingId ? 'Selection scheme updated' : 'Selection scheme created');
        this.closeModal();
        this.load();
      },
      error: err => {
        this.saving = false;
        this.notifications.showError(err?.error?.message || 'Could not save selection scheme.');
      }
    });
  }

  toggle(row: SelectionScheme): void {
    if (!row.id) return;
    const next = !(row.active !== false && (row.status || 'ACTIVE') === 'ACTIVE');
    this.api.setActive(row.id, next).subscribe({
      next: () => {
        this.notifications.showSuccess(next ? 'Selection scheme activated' : 'Selection scheme deactivated');
        this.load();
      },
      error: err => this.notifications.showError(err?.error?.message || 'Could not update status.')
    });
  }

  remove(row: SelectionScheme): void {
    if (!row.id) return;
    if (!confirm(`Delete selection scheme "${row.name}"?`)) return;
    this.api.remove(row.id).subscribe({
      next: () => {
        this.notifications.showSuccess('Selection scheme deleted');
        this.load();
      },
      error: err => this.notifications.showError(err?.error?.message || 'Could not delete selection scheme.')
    });
  }

  barWidth(value: number): string {
    const v = Math.max(0, Math.min(100, Number(value || 0)));
    return `${v}%`;
  }
}
