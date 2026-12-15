import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { NotificationService } from '../../../core/services/notification.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import {
  UnitOfMeasurement,
  UnitOfMeasurementRequest,
  UnitOfMeasurementService
} from '../services/unit-of-measurement.service';

interface UnitFormModel {
  id: number | null;
  code: string;
  name: string;
  symbol: string;
  description: string;
}

@Component({
  selector: 'app-unit-of-measurement-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BreadcrumbComponent,
    DataGridComponent,
    WindowModalComponent
  ],
  templateUrl: './unit-of-measurement-list.component.html',
  styleUrl: './unit-of-measurement-list.component.scss'
})
export class UnitOfMeasurementListComponent implements OnInit {
  private readonly service = inject(UnitOfMeasurementService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  units: UnitOfMeasurement[] = [];
  loading = false;

  columns: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Unit Name', value: 'name' },
    { header: 'Symbol', value: 'symbol' },
    { header: 'Description', value: 'description' }
  ];

  actions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEdit(row as UnitOfMeasurement) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.deleteUnit(row as UnitOfMeasurement) }
  ];

  createButton: CreateButtonInterface[] = [
    { label: 'Add Unit', icon: 'add', modalId: 'create', function: () => {} }
  ];

  modalOpen = false;
  saving = false;
  form: UnitFormModel = this.blank();

  ngOnInit(): void {
    this.loadUnits();
  }

  loadUnits(): void {
    this.loading = true;
    this.service.getAll().subscribe({
      next: units => {
        this.units = units ?? [];
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.units = [];
        this.loading = false;
        this.notifications.showError(this.errorMessage(err, 'Could not load units of measurement'));
        this.cdr.markForCheck();
      }
    });
  }

  openCreate(): void {
    this.form = this.blank();
    this.modalOpen = true;
    this.cdr.markForCheck();
  }

  openEdit(unit: UnitOfMeasurement): void {
    this.form = {
      id: unit.id ?? null,
      code: unit.code ?? '',
      name: unit.name ?? '',
      symbol: unit.symbol ?? '',
      description: unit.description ?? ''
    };
    this.modalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.modalOpen = false;
    this.cdr.markForCheck();
  }

  save(): void {
    const code = this.form.code.trim();
    const name = this.form.name.trim();
    if (!code) {
      this.notifications.showWarning('Unit code is required');
      return;
    }
    if (!name) {
      this.notifications.showWarning('Unit name is required');
      return;
    }
    const payload: UnitOfMeasurementRequest = {
      code,
      name,
      symbol: this.trimOrNull(this.form.symbol),
      description: this.trimOrNull(this.form.description)
    };
    this.saving = true;
    const request = this.form.id != null
      ? this.service.update(this.form.id, payload)
      : this.service.create(payload);
    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess(this.form.id != null ? 'Unit updated' : 'Unit created');
        this.loadUnits();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not save unit of measurement'));
        this.cdr.markForCheck();
      }
    });
  }

  async deleteUnit(unit: UnitOfMeasurement): Promise<void> {
    if (unit.id == null) {
      return;
    }
    const confirmed = await this.notifications.confirm(
      'Delete unit?',
      `Remove ${unit.name || unit.code || 'this unit'} from the shared parameters?`,
      'Delete'
    );
    if (!confirmed) {
      return;
    }
    this.service.delete(unit.id).subscribe({
      next: () => {
        this.notifications.showSuccess('Unit deleted');
        this.loadUnits();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not delete unit of measurement'));
        this.cdr.markForCheck();
      }
    });
  }

  private blank(): UnitFormModel {
    return { id: null, code: '', name: '', symbol: '', description: '' };
  }

  private trimOrNull(value: string | null | undefined): string | null {
    const trimmed = (value || '').trim();
    return trimmed ? trimmed : null;
  }

  private errorMessage(err: unknown, fallback: string): string {
    const error = err as { error?: { message?: string }; message?: string };
    return error?.error?.message || error?.message || fallback;
  }
}
