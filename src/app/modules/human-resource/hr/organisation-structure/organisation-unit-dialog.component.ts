import { CommonModule } from '@angular/common';
import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { FormDraftService } from '../../../../utilities/services/form-draft.service';

export type OrgUnitType = 'department' | 'subdepartment' | 'section';
export type OrgUnitMode = 'create' | 'edit';

export interface OrgUnitDialogData {
  mode: OrgUnitMode;
  type: OrgUnitType;
  id?: number;
  name?: string;
  code?: string;
  description?: string;
  parentId?: number | null;
  departments: { id: number; name: string; code: string }[];
  subDepartments: { id: number; name: string; code: string }[];
}

export interface OrgUnitDialogResult {
  mode: OrgUnitMode;
  type: OrgUnitType;
  id?: number;
  payload: {
    name: string;
    code: string;
    description: string;
    department?: number;
    subDepartment?: number;
  };
}

@Component({
  selector: 'app-organisation-unit-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
  ],
  template: `
    <div class="org-dialog">
      <div class="org-dialog-title">
        <span class="dialog-icon material-icons">{{ icon }}</span>
        <div class="dialog-titles">
          <span class="dialog-heading">{{ title }}</span>
          <span class="dialog-sub">Organisation Structure</span>
        </div>
        <button type="button" class="dialog-close material-icons" (click)="close()">close</button>
      </div>

      <form [formGroup]="form" (ngSubmit)="save()" class="org-dialog-form">
        <mat-dialog-content>
          <div class="nm-form">
            @if (data.type !== 'department') {
              <div class="nm-field">
                <label class="nm-label">
                  {{ data.type === 'subdepartment' ? 'Department' : 'Sub Department' }}
                  <span class="nm-required">*</span>
                </label>
                <select class="nm-select"
                        [class.nm-invalid]="form.get('parentId')?.invalid && form.get('parentId')?.touched"
                        formControlName="parentId">
                  <option [ngValue]="null" disabled>Select parent unit</option>
                  @for (option of parentOptions; track option.id) {
                    <option [ngValue]="option.id">{{ option.name }} ({{ option.code }})</option>
                  }
                </select>
                @if (form.get('parentId')?.invalid && form.get('parentId')?.touched) {
                  <span class="nm-error">Please select a parent unit.</span>
                }
              </div>
            }

            <div class="nm-grid">
              <div class="nm-field">
                <label class="nm-label">Name<span class="nm-required">*</span></label>
                <input type="text" class="nm-input"
                       [class.nm-invalid]="form.get('name')?.invalid && form.get('name')?.touched"
                       placeholder="e.g. Finance" formControlName="name" />
                @if (form.get('name')?.invalid && form.get('name')?.touched) {
                  <span class="nm-error">Please enter a name.</span>
                }
              </div>

              <div class="nm-field">
                <label class="nm-label">Code<span class="nm-required">*</span></label>
                <input type="text" class="nm-input"
                       [class.nm-invalid]="form.get('code')?.invalid && form.get('code')?.touched"
                       placeholder="e.g. FIN" formControlName="code" />
                @if (form.get('code')?.invalid && form.get('code')?.touched) {
                  <span class="nm-error">Please enter a code.</span>
                }
              </div>
            </div>

            <div class="nm-field">
              <label class="nm-label">Description<span class="nm-required">*</span></label>
              <textarea class="nm-textarea"
                        [class.nm-invalid]="form.get('description')?.invalid && form.get('description')?.touched"
                        rows="3" placeholder="Describe this organisation unit"
                        formControlName="description"></textarea>
              @if (form.get('description')?.invalid && form.get('description')?.touched) {
                <span class="nm-error">Please enter a description.</span>
              }
            </div>
          </div>
        </mat-dialog-content>

        <mat-dialog-actions align="end">
          <button type="button" mat-button (click)="close()">
            <span class="material-icons action-icon">close</span>
            Cancel
          </button>
          <button type="button" mat-stroked-button color="primary" (click)="saveDraft()">
            <span class="material-icons action-icon">save</span>
            Save Draft
          </button>
          <button type="submit" mat-flat-button color="primary">
            <span class="material-icons action-icon">{{ data.mode === 'edit' ? 'save' : 'add' }}</span>
            {{ data.mode === 'edit' ? 'Save Changes' : 'Create' }}
          </button>
        </mat-dialog-actions>
      </form>
    </div>
  `,
  styles: [`
    .org-dialog {
      display: flex;
      flex-direction: column;
      min-width: min(520px, 86vw);
      color: var(--text-primary);
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.012)),
        var(--bg-glass);
    }

    .org-dialog-title {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 42px;
      padding: 0 0 0 14px;
      border-bottom: 1px solid var(--border-color);
      background: var(--window-header-bg, rgba(255, 255, 255, 0.03));
      user-select: none;
    }

    .dialog-icon {
      display: grid;
      place-items: center;
      width: 22px;
      height: 22px;
      border-radius: 6px;
      font-size: 16px;
      color: var(--accent-primary, #3b9cff);
      background: transparent;
      border: none;
      flex-shrink: 0;
    }

    .dialog-titles {
      display: flex;
      flex-direction: column;
      min-width: 0;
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
      transition: background 0.12s ease, color 0.12s ease;

      &:hover {
        background: #c42b1c;
        color: #fff;
      }
    }

    .org-dialog-form {
      display: flex;
      flex-direction: column;
      min-height: 0;
    }

    .form-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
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

    @media (max-width: 560px) {
      .form-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class OrganisationUnitDialogComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<OrganisationUnitDialogComponent, OrgUnitDialogResult | undefined>);
  private readonly drafts = inject(FormDraftService);

  form: FormGroup;

  constructor(@Inject(MAT_DIALOG_DATA) public data: OrgUnitDialogData) {
    this.form = this.formBuilder.group({
      name: [data.name ?? '', [Validators.required]],
      code: [data.code ?? '', [Validators.required]],
      description: [data.description ?? '', [Validators.required]],
      parentId: [data.parentId ?? null, data.type === 'department' ? [] : [Validators.required]],
    });

    const draft = this.drafts.load<Record<string, unknown>>(this.draftKey);
    if (draft) {
      this.form.patchValue(draft);
    }
  }

  get draftKey(): string {
    return `organisation-${this.data.type}-${this.data.mode}-${this.data.id ?? 'new'}`;
  }

  saveDraft(): void {
    this.drafts.save(this.draftKey, this.form.value);
  }

  get icon(): string {
    switch (this.data.type) {
      case 'department': return 'corporate_fare';
      case 'subdepartment': return 'account_tree';
      default: return 'splitscreen';
    }
  }

  get title(): string {
    const label = this.data.type === 'department'
      ? 'Department'
      : this.data.type === 'subdepartment'
        ? 'Sub Department'
        : 'Section';
    return `${this.data.mode === 'edit' ? 'Edit' : 'Add'} ${label}`;
  }

  get parentOptions(): { id: number; name: string; code: string }[] {
    return this.data.type === 'section' ? this.data.subDepartments : this.data.departments;
  }

  close(): void {
    this.dialogRef.close();
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.value;
    const payload: OrgUnitDialogResult['payload'] = {
      name: String(value.name ?? '').trim(),
      code: String(value.code ?? '').trim(),
      description: String(value.description ?? '').trim(),
    };

    if (this.data.type === 'subdepartment') {
      payload.department = Number(value.parentId);
    } else if (this.data.type === 'section') {
      payload.subDepartment = Number(value.parentId);
    }

    this.drafts.clear(this.draftKey);
    this.dialogRef.close({
      mode: this.data.mode,
      type: this.data.type,
      id: this.data.id,
      payload,
    });
  }
}
