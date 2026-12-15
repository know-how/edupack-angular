import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { EmployeeInterface } from '../../hr/interfaces';
import { EmployeeService } from '../../services/employee/employee.service';
import { LeaveTypeService } from '../../services/leave-type/leave-type.service';
import { LeaveApplicationService } from '../../services/leave-application/leave-application.service';
import { LeaveApplicationInterface } from '../interfaces/LeaveApplicationInterface';
import { LeaveTypeInterface } from '../interfaces/LeaveTypeInterface';
import { FormDraftService } from '../../../../utilities/services/form-draft.service';

export interface LeaveRequestDialogData {
  request?: LeaveApplicationInterface;
}

@Component({
  selector: 'app-leave-request-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
  ],
  template: `
    <div class="leave-dialog">
      <div class="leave-dialog-title">
        <span class="material-icons dialog-icon">event_available</span>
        <div class="dialog-titles">
          <span class="dialog-heading">{{ isEdit ? 'Edit Leave Request' : 'New Leave Request' }}</span>
          <span class="dialog-sub">Human Resource · Leave</span>
        </div>
        <button type="button" class="dialog-close material-icons" (click)="close()">close</button>
      </div>

      <form [formGroup]="form" (ngSubmit)="save()">
        <mat-dialog-content>
          <div class="nm-form">
            <div class="nm-grid nm-grid-3">
              <div class="nm-field">
                <label class="nm-label">Employee<span class="nm-required">*</span></label>
                <select class="nm-select"
                        [class.nm-invalid]="form.get('employeeId')?.invalid && form.get('employeeId')?.touched"
                        formControlName="employeeId">
                  <option [ngValue]="null" disabled>Select employee</option>
                  @for (employee of employees; track employee.id) {
                    <option [ngValue]="employee.id">{{ employee.firstname }} {{ employee.lastname }} ({{ employee.ecnumber }})</option>
                  }
                </select>
                @if (form.get('employeeId')?.invalid && form.get('employeeId')?.touched) {
                  <span class="nm-error">Please select an employee.</span>
                }
              </div>

              <div class="nm-field">
                <label class="nm-label">Leave Type<span class="nm-required">*</span></label>
                <select class="nm-select"
                        [class.nm-invalid]="form.get('leaveTypeId')?.invalid && form.get('leaveTypeId')?.touched"
                        formControlName="leaveTypeId">
                  <option [ngValue]="null" disabled>Select leave type</option>
                  @for (type of leaveTypes; track type.id) {
                    <option [ngValue]="type.id">{{ type.name }}</option>
                  }
                </select>
                @if (form.get('leaveTypeId')?.invalid && form.get('leaveTypeId')?.touched) {
                  <span class="nm-error">Please select a leave type.</span>
                }
              </div>

              <div class="nm-field">
                <label class="nm-label">Status<span class="nm-required">*</span></label>
                <select class="nm-select" formControlName="status">
                  <option value="PENDING">Pending</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </div>
            </div>

            <div class="nm-grid">
              <div class="nm-field">
                <label class="nm-label">Start Date<span class="nm-required">*</span></label>
                <input type="date" class="nm-input"
                       [class.nm-invalid]="form.get('startDate')?.invalid && form.get('startDate')?.touched"
                       formControlName="startDate" />
                @if (form.get('startDate')?.invalid && form.get('startDate')?.touched) {
                  <span class="nm-error">Please select a start date.</span>
                }
              </div>

              <div class="nm-field">
                <label class="nm-label">End Date<span class="nm-required">*</span></label>
                <input type="date" class="nm-input"
                       [class.nm-invalid]="form.get('endDate')?.invalid && form.get('endDate')?.touched"
                       formControlName="endDate" />
                @if (form.get('endDate')?.invalid && form.get('endDate')?.touched) {
                  <span class="nm-error">Please select an end date.</span>
                }
              </div>
            </div>

            <div class="nm-field">
              <label class="nm-label">Reason<span class="nm-required">*</span></label>
              <textarea class="nm-textarea"
                        [class.nm-invalid]="form.get('reason')?.invalid && form.get('reason')?.touched"
                        rows="3" formControlName="reason" placeholder="Reason for leave"></textarea>
              @if (form.get('reason')?.invalid && form.get('reason')?.touched) {
                <span class="nm-error">Please provide a reason.</span>
              }
            </div>
          </div>
        </mat-dialog-content>

        <mat-dialog-actions align="end">
          <button type="button" mat-button (click)="close()">
            <span class="material-icons action-icon">close</span>
            Cancel
          </button>
          <button type="button" mat-stroked-button color="primary" (click)="saveDraft()" [disabled]="saving">
            <span class="material-icons action-icon">save</span>
            Save Draft
          </button>
          <button type="submit" mat-flat-button color="primary" [disabled]="saving">
            <span class="material-icons action-icon">{{ isEdit ? 'save' : 'send' }}</span>
            {{ saving ? 'Saving...' : (isEdit ? 'Save Changes' : 'Submit Request') }}
          </button>
        </mat-dialog-actions>
      </form>
    </div>
  `,
  styles: [`
    .leave-dialog {
      display: flex;
      flex-direction: column;
      min-width: min(600px, 90vw);
      color: var(--text-primary);
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.012)), var(--bg-glass);
    }

    .leave-dialog-title {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 42px;
      padding: 0 0 0 14px;
      border-bottom: 1px solid var(--border-color);
      background: var(--window-header-bg, rgba(255, 255, 255, 0.03));
    }

    .dialog-icon {
      font-size: 16px;
      color: var(--accent-primary);
    }

    .dialog-titles {
      display: flex;
      flex-direction: column;
      line-height: 1.25;
    }

    .dialog-heading {
      font-size: 13px;
      font-weight: 600;
    }

    .dialog-sub {
      font-size: 11px;
      color: var(--text-secondary);
    }

    .dialog-close {
      margin-left: auto;
      width: 46px;
      height: 42px;
      border: none;
      border-radius: 0 11px 0 0;
      background: transparent;
      color: var(--text-secondary);
      cursor: pointer;
      font-size: 18px;

      &:hover {
        background: #c42b1c;
        color: #fff;
      }
    }

    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .w-100 {
      width: 100%;
    }

    mat-dialog-content {
      padding: 20px 22px !important;
    }

    mat-dialog-actions {
      padding: 12px 22px 16px !important;
      border-top: 1px solid var(--border-color);
    }

    .action-icon {
      font-size: 17px;
      margin-right: 4px;
    }

    @media (max-width: 600px) {
      .form-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class LeaveRequestFormDialogComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<LeaveRequestFormDialogComponent, boolean>);
  private readonly leaveApplicationService = inject(LeaveApplicationService);
  private readonly employeeService = inject(EmployeeService);
  private readonly leaveTypeService = inject(LeaveTypeService);
  private readonly toastr = inject(ToastrService);
  private readonly drafts = inject(FormDraftService);

  employees: EmployeeInterface[] = [];
  leaveTypes: LeaveTypeInterface[] = [];
  saving = false;
  form: FormGroup;

  constructor(@Inject(MAT_DIALOG_DATA) public data: LeaveRequestDialogData) {
    const request = data.request;
    this.form = this.fb.group({
      employeeId: [request?.employee?.id ?? null, Validators.required],
      leaveTypeId: [request?.leaveType?.id ?? null, Validators.required],
      startDate: [this.normalizeDate(request?.startDate), Validators.required],
      endDate: [this.normalizeDate(request?.endDate), Validators.required],
      status: [request?.status ?? 'PENDING', Validators.required],
      reason: [request?.reason ?? '', Validators.required],
    });
  }

  get isEdit(): boolean {
    return this.data.request?.id != null;
  }

  get draftKey(): string {
    return this.isEdit ? `leave-request-edit-${this.data.request?.id}` : 'leave-request-new';
  }

  ngOnInit(): void {
    const draft = this.drafts.load<Record<string, unknown>>(this.draftKey);
    if (draft) {
      this.form.patchValue(draft);
      this.toastr.info('Saved draft restored', undefined, {
        progressBar: true,
        positionClass: 'toast-bottom-right',
      });
    }

    this.employeeService.findAll().subscribe({
      next: employees => this.employees = (employees || []).filter(employee => employee.active !== false),
      error: () => this.employees = [],
    });
    this.leaveTypeService.findAll().subscribe({
      next: types => this.leaveTypes = (types || []).filter(type => type.active !== false),
      error: () => this.leaveTypes = [],
    });
  }

  private normalizeDate(value?: string | null): string {
    if (!value) return '';
    const raw = String(value);
    const parts = raw.substring(0, 10).split(/[\/\-]/);
    if (parts.length === 3) {
      if (parts[0].length === 2 && parts[2].length === 4) {
        return `${parts[2]}-${parts[1]}-${parts[0]}`;
      }
      return raw.substring(0, 10);
    }
    return raw.substring(0, 10);
  }

  close(): void {
    this.dialogRef.close(false);
  }

  saveDraft(): void {
    this.drafts.save(this.draftKey, this.form.value);
    this.toastr.success('Draft saved', undefined, {
      progressBar: true,
      positionClass: 'toast-bottom-right',
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.value;
    const payload: any = {
      employee: Number(value.employeeId),
      leaveType: Number(value.leaveTypeId),
      startDate: value.startDate,
      endDate: value.endDate,
      status: value.status,
      reason: value.reason,
    };

    this.saving = true;
    const id = this.data.request?.id;
    const request = this.isEdit && id != null
      ? this.leaveApplicationService.update(Number(id), payload)
      : this.leaveApplicationService.create(payload);

    request.subscribe({
      next: () => {
        this.saving = false;
        this.drafts.clear(this.draftKey);
        this.toastr.success(`Leave request successfully ${this.isEdit ? 'updated' : 'submitted'}`, undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.dialogRef.close(true);
      },
      error: (error: any) => {
        this.saving = false;
        this.toastr.error(error?.message || 'Failed to save leave request', undefined, {
          progressBar: true,
          positionClass: 'toast-bottom-right',
        });
      },
    });
  }
}
