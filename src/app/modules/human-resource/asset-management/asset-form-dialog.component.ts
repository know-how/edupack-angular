import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { EmployeeInterface, EmployeeAssetInterface } from '../hr/interfaces';
import { EmployeeService } from '../services/employee/employee.service';
import { AssetService } from '../services/asset/asset.service';
import { FormDraftService } from '../../../utilities/services/form-draft.service';

export interface AssetFormDialogData {
  asset?: EmployeeAssetInterface;
}

@Component({
  selector: 'app-asset-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
  ],
  template: `
    <div class="asset-dialog">
      <div class="asset-dialog-title">
        <span class="material-icons dialog-icon">important_devices</span>
        <div class="dialog-titles">
          <span class="dialog-heading">{{ isEdit ? 'Edit Asset' : 'Add Asset' }}</span>
          <span class="dialog-sub">Human Resource · Asset Management</span>
        </div>
        <button type="button" class="dialog-close material-icons" (click)="close()">close</button>
      </div>

      <form [formGroup]="form" (ngSubmit)="save()">
        <mat-dialog-content>
          <div class="nm-form">
            <div class="nm-grid nm-grid-3">
              <div class="nm-field">
                <label class="nm-label">Asset Name<span class="nm-required">*</span></label>
                <input class="nm-input"
                       [class.nm-invalid]="form.get('name')?.invalid && form.get('name')?.touched"
                       formControlName="name" placeholder="e.g. Dell Latitude 5440" />
                @if (form.get('name')?.invalid && form.get('name')?.touched) {
                  <span class="nm-error">Asset name is required.</span>
                }
              </div>

              <div class="nm-field">
                <label class="nm-label">Asset Code<span class="nm-required">*</span></label>
                <input class="nm-input"
                       [class.nm-invalid]="form.get('code')?.invalid && form.get('code')?.touched"
                       formControlName="code" placeholder="e.g. HR-LAP-001" />
                @if (form.get('code')?.invalid && form.get('code')?.touched) {
                  <span class="nm-error">Asset code is required.</span>
                }
              </div>

              <div class="nm-field">
                <label class="nm-label">Category</label>
                <input class="nm-input" formControlName="category" placeholder="Laptop, Phone, Tools..." />
              </div>

              <div class="nm-field">
                <label class="nm-label">Serial Number</label>
                <input class="nm-input" formControlName="serialNumber" placeholder="Serial / IMEI / VIN" />
              </div>

              <div class="nm-field">
                <label class="nm-label">Status<span class="nm-required">*</span></label>
                <select class="nm-select" formControlName="status">
                  <option value="IN_USE">In Use</option>
                  <option value="IN_STOCK">In Stock</option>
                  <option value="UNDER_REPAIR">Under Repair</option>
                  <option value="RETIRED">Retired</option>
                </select>
              </div>

              <div class="nm-field">
                <label class="nm-label">Assigned Date</label>
                <input type="date" class="nm-input" formControlName="assignedDate" />
              </div>
            </div>

            <div class="nm-field">
              <label class="nm-label">Assigned Employee</label>
              <select class="nm-select" formControlName="employeeId">
                <option [ngValue]="null">Unassigned</option>
                @for (employee of employees; track employee.id) {
                  <option [ngValue]="employee.id">
                    {{ employee.firstname }} {{ employee.lastname }} ({{ employee.ecnumber }})
                  </option>
                }
              </select>
            </div>

            <div class="nm-field">
              <label class="nm-label">Notes</label>
              <textarea class="nm-textarea" rows="3" formControlName="notes"
                        placeholder="Condition, accessories, location..."></textarea>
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
            <span class="material-icons action-icon">{{ isEdit ? 'save' : 'add' }}</span>
            {{ saving ? 'Saving...' : (isEdit ? 'Save Changes' : 'Create Asset') }}
          </button>
        </mat-dialog-actions>
      </form>
    </div>
  `,
  styles: [`
    .asset-dialog {
      display: flex;
      flex-direction: column;
      min-width: min(980px, 95vw);
      color: var(--text-primary);
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.012)), var(--bg-glass);
    }

    .asset-dialog-title {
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
  `],
})
export class AssetFormDialogComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<AssetFormDialogComponent, boolean>);
  private readonly assetService = inject(AssetService);
  private readonly employeeService = inject(EmployeeService);
  private readonly toastr = inject(ToastrService);
  private readonly drafts = inject(FormDraftService);

  employees: EmployeeInterface[] = [];
  saving = false;
  form: FormGroup;

  constructor(@Inject(MAT_DIALOG_DATA) public data: AssetFormDialogData) {
    const asset = data.asset;
    this.form = this.fb.group({
      name: [asset?.name ?? '', Validators.required],
      code: [asset?.code ?? '', Validators.required],
      category: [asset?.category ?? ''],
      serialNumber: [asset?.serialNumber ?? ''],
      status: [asset?.status ?? 'IN_USE', Validators.required],
      assignedDate: [asset?.assignedDate ? String(asset.assignedDate).substring(0, 10) : ''],
      employeeId: [asset?.employee?.id ?? null],
      notes: [asset?.notes ?? ''],
    });
  }

  get isEdit(): boolean {
    return this.data.asset?.id != null;
  }

  get draftKey(): string {
    return this.isEdit ? `asset-edit-${this.data.asset?.id}` : 'asset-new';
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
      name: String(value.name ?? '').trim(),
      code: String(value.code ?? '').trim(),
      category: value.category || null,
      serialNumber: value.serialNumber || null,
      status: value.status,
      assignedDate: value.assignedDate || null,
      notes: value.notes || null,
      employeeId: value.employeeId != null ? Number(value.employeeId) : null,
    };

    this.saving = true;
    const assetId = this.data.asset?.id;
    const request = this.isEdit && assetId != null
      ? this.assetService.update(Number(assetId), payload)
      : this.assetService.create(payload);

    request.subscribe({
      next: () => {
        this.saving = false;
        this.drafts.clear(this.draftKey);
        this.toastr.success(`Asset successfully ${this.isEdit ? 'updated' : 'created'}`, undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.dialogRef.close(true);
      },
      error: (error: any) => {
        this.saving = false;
        this.toastr.error(error?.message || 'Failed to save asset', undefined, {
          progressBar: true,
          positionClass: 'toast-bottom-right',
        });
      },
    });
  }
}
