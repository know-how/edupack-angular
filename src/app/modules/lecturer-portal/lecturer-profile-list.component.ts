import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../core/services/notification.service';
import { DataGridComponent } from '../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../utilities/components/window-modal/window-modal.component';
import { TableColumnHeader } from '../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../utilities/interfaces/CreateButtonInterface';
import { WorkspaceOption, WorkspaceReferenceService } from '../workspace-shared/workspace-reference.service';
import { LecturerPortalService, LecturerProfile } from './lecturer-portal.service';

interface ProfileForm {
  id: number | null;
  employeeId: number | null;
  staffNumber: string;
  qualification: string;
  specialization: string;
  office: string;
  phone: string;
  maxWeeklyHours: number | null;
  status: string;
}

@Component({
  selector: 'app-lecturer-profile-list',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb name="Lecturer Profiles"></app-breadcrumb>
      <app-data-grid
        (openCreateModal)="openCreate()"
        [data]="rows"
        [columnHeaders]="columns"
        [actions]="actions"
        [createButton]="createButton"
        [totalElements]="rows.length"
        [loading]="loading"
        [pageSize]="100">
      </app-data-grid>
    </main>

    @if (modalOpen) {
      <app-window-modal
        [title]="form.id ? 'Edit Lecturer Profile' : 'Add Lecturer Profile'"
        icon="ti-id-badge"
        subtitle="Lecturer Portal > Profiles"
        width="700px"
        height="auto"
        (closeEvent)="closeModal()">
        <div class="modal-body">
          <div class="nm-grid nm-grid-2">
            <div class="nm-field nm-span-2">
              <label class="nm-label">Employee<span class="nm-required">*</span></label>
              <select class="nm-select" [(ngModel)]="form.employeeId">
                <option [ngValue]="null">Select employee</option>
                @for (employee of employees; track employee.id) {
                  <option [ngValue]="employee.id">{{ employee.label }}{{ employee.meta ? ' - ' + employee.meta : '' }}</option>
                }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Staff number</label>
              <input class="nm-input" [(ngModel)]="form.staffNumber" placeholder="e.g. LEC-001" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Status</label>
              <select class="nm-select" [(ngModel)]="form.status">
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="ON_LEAVE">On Leave</option>
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Qualification</label>
              <input class="nm-input" [(ngModel)]="form.qualification" placeholder="e.g. PhD Computer Science" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Specialization</label>
              <input class="nm-input" [(ngModel)]="form.specialization" placeholder="e.g. Software Engineering" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Office</label>
              <input class="nm-input" [(ngModel)]="form.office" placeholder="Room / building" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Phone</label>
              <input class="nm-input" [(ngModel)]="form.phone" placeholder="+263 ..." />
            </div>
            <div class="nm-field">
              <label class="nm-label">Maximum weekly hours</label>
              <input class="nm-input" type="number" min="1" [(ngModel)]="form.maxWeeklyHours" />
            </div>
          </div>
        </div>
        <div footer class="footer-actions">
          <button type="button" class="btn ghost" (click)="closeModal()">Cancel</button>
          <button type="button" class="btn primary" [disabled]="saving" (click)="save()">
            {{ saving ? 'Saving...' : form.id ? 'Update' : 'Save' }}
          </button>
        </div>
      </app-window-modal>
    }
  `
})
export class LecturerProfileListComponent implements OnInit {
  private readonly service = inject(LecturerPortalService);
  private readonly reference = inject(WorkspaceReferenceService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: any[] = [];
  employees: WorkspaceOption[] = [];
  loading = false;
  saving = false;
  modalOpen = false;
  form: ProfileForm = this.blank();

  readonly columns: TableColumnHeader[] = [
    { header: 'Staff No.', value: 'staffNumber' },
    { header: 'Employee', value: 'employeeName' },
    { header: 'Qualification', value: 'qualification' },
    { header: 'Specialization', value: 'specialization' },
    { header: 'Office', value: 'office' },
    { header: 'Phone', value: 'phone' },
    { header: 'Weekly Hours', value: 'maxWeeklyHours' },
    { header: 'Status', value: 'status', dataType: 'status' }
  ];

  readonly actions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEdit(row as unknown as LecturerProfile) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.remove(row as unknown as LecturerProfile) }
  ];

  readonly createButton: CreateButtonInterface[] = [
    { label: 'Add Lecturer', icon: 'add', modalId: 'create', function: () => {} }
  ];

  ngOnInit(): void {
    this.reference.employees().subscribe(rows => { this.employees = rows; this.load(); });
  }

  load(): void {
    this.loading = true;
    this.service.profiles().subscribe({
      next: profiles => {
        this.rows = profiles.map(profile => ({
          ...profile,
          employeeName: this.employeeLabel(profile.employeeId)
        }));
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.loading = false;
        this.rows = [];
        this.notifications.showError(this.errorMessage(error, 'Could not load lecturer profiles'));
        this.cdr.markForCheck();
      }
    });
  }

  openCreate(): void {
    this.form = this.blank();
    this.modalOpen = true;
  }

  openEdit(row: LecturerProfile): void {
    this.form = {
      id: row.id ?? null,
      employeeId: row.employeeId ?? null,
      staffNumber: row.staffNumber || '',
      qualification: row.qualification || '',
      specialization: row.specialization || '',
      office: row.office || '',
      phone: row.phone || '',
      maxWeeklyHours: row.maxWeeklyHours ?? 20,
      status: row.status || 'ACTIVE'
    };
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  save(): void {
    if (this.form.employeeId == null) {
      this.notifications.showWarning('Select an employee');
      return;
    }
    this.saving = true;
    const body: LecturerProfile = {
      employeeId: this.form.employeeId,
      staffNumber: this.form.staffNumber,
      qualification: this.form.qualification,
      specialization: this.form.specialization,
      office: this.form.office,
      phone: this.form.phone,
      maxWeeklyHours: Number(this.form.maxWeeklyHours ?? 0),
      status: this.form.status
    };
    const request = this.form.id
      ? this.service.updateProfile(this.form.id, body)
      : this.service.createProfile(body);
    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess('Lecturer profile saved');
        this.load();
      },
      error: (error: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(error, 'Could not save lecturer profile'));
        this.cdr.markForCheck();
      }
    });
  }

  async remove(row: LecturerProfile): Promise<void> {
    const confirmed = await this.notifications.confirm(
      'Delete lecturer profile?',
      `Delete the profile for ${this.employeeLabel(row.employeeId)}?`,
      'Delete'
    );
    if (!confirmed || row.id == null) return;
    this.service.deleteProfile(row.id).subscribe({
      next: () => { this.notifications.showSuccess('Lecturer profile deleted'); this.load(); },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not delete profile'))
    });
  }

  private employeeLabel(id: number | null | undefined): string {
    if (id == null) return '-';
    const employee = this.employees.find(item => Number(item.id) === Number(id));
    return employee ? `${employee.label}${employee.meta ? ' (' + employee.meta + ')' : ''}` : `#${id}`;
  }

  private blank(): ProfileForm {
    return {
      id: null,
      employeeId: null,
      staffNumber: '',
      qualification: '',
      specialization: '',
      office: '',
      phone: '',
      maxWeeklyHours: 20,
      status: 'ACTIVE'
    };
  }

  private errorMessage(error: unknown, fallback: string): string {
    const payload = error as { error?: { message?: string }; message?: string };
    return payload?.error?.message || payload?.message || fallback;
  }
}
