import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { QualificationService } from '../../../services/qualification/qualification.service';
import { NotificationService } from '../../../../../core/services/notification.service';

@Component({
    selector: 'app-add-qualification-modal',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatDatepickerModule,
        MatNativeDateModule
    ],
    template: `
    <h2 mat-dialog-title>Add Qualification</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="d-flex flex-column gap-2">
        <div class="row">
          <mat-form-field class="col-md-6">
            <mat-label>Institution</mat-label>
            <input matInput formControlName="institution">
          </mat-form-field>
          <mat-form-field class="col-md-6">
            <mat-label>Qualification Name</mat-label>
            <input matInput formControlName="qualificationName">
          </mat-form-field>
        </div>
        
        <div class="row">
          <mat-form-field class="col-md-6">
            <mat-label>Level</mat-label>
            <mat-select formControlName="level">
              <mat-option value="CERTIFICATE">Certificate</mat-option>
              <mat-option value="DIPLOMA">Diploma</mat-option>
              <mat-option value="DEGREE">Degree</mat-option>
              <mat-option value="MASTERS">Masters</mat-option>
              <mat-option value="PHD">PhD</mat-option>
              <mat-option value="OTHER">Other</mat-option>
            </mat-select>
          </mat-form-field>
           <mat-form-field class="col-md-6">
            <mat-label>Grade</mat-label>
            <input matInput formControlName="grade">
          </mat-form-field>
        </div>

        <div class="row">
            <mat-form-field class="col-md-6">
                <mat-label>Start Date</mat-label>
                <input matInput [matDatepicker]="startPicker" formControlName="startDate">
                <mat-datepicker-toggle matSuffix [for]="startPicker"></mat-datepicker-toggle>
                <mat-datepicker #startPicker></mat-datepicker>
            </mat-form-field>
            <mat-form-field class="col-md-6">
                <mat-label>End Date</mat-label>
                <input matInput [matDatepicker]="endPicker" formControlName="endDate">
                <mat-datepicker-toggle matSuffix [for]="endPicker"></mat-datepicker-toggle>
                <mat-datepicker #endPicker></mat-datepicker>
            </mat-form-field>
        </div>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" [disabled]="form.invalid" (click)="save()">Save</button>
    </mat-dialog-actions>
  `
})
export class AddQualificationModalComponent {
    private fb = inject(FormBuilder);
    private qualificationService = inject(QualificationService);
    private notificationService = inject(NotificationService);
    private dialogRef = inject(MatDialogRef<AddQualificationModalComponent>);

    form: FormGroup;
    employeeId: number;

    constructor(@Inject(MAT_DIALOG_DATA) public data: { employeeId: number }) {
        this.employeeId = data.employeeId;
        this.form = this.fb.group({
            institution: ['', Validators.required],
            qualificationName: ['', Validators.required],
            level: ['', Validators.required],
            grade: [''],
            startDate: ['', Validators.required],
            endDate: ['', Validators.required]
        });
    }

    save() {
        if (this.form.invalid) return;

        const payload = {
            ...this.form.value,
            employeeId: this.employeeId
        };

        this.qualificationService.create(payload).subscribe({
            next: (res) => {
                this.notificationService.showSuccess('Qualification added successfully');
                this.dialogRef.close(res);
            },
            error: (err) => {
                console.error(err);
                this.notificationService.showError('Failed to add Qualification');
            }
        });
    }
}
