import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { AdmissionStage } from '../../../interfaces/admission-stage.interface';

@Component({
  selector: 'app-stage-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule
  ],
  templateUrl: './stage-dialog.component.html',
  styleUrl: './stage-dialog.component.scss'
})
export class StageDialogComponent {
  stageForm: FormGroup;
  isEditMode: boolean;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<StageDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: AdmissionStage | null
  ) {
    this.isEditMode = !!data;
    this.stageForm = this.fb.group({
      id: [data?.id || null],
      name: [data?.name || '', Validators.required],
      description: [data?.description || ''],
      stageType: [data?.stageType || 'REVIEW', Validators.required],
      priority: [data?.priority || 1, [Validators.required, Validators.min(1)]],
      isFinal: [data?.isFinal || false]
    });
  }

  save(): void {
    if (this.stageForm.valid) {
      this.dialogRef.close(this.stageForm.value);
    }
  }

  close(): void {
    this.dialogRef.close();
  }
}
