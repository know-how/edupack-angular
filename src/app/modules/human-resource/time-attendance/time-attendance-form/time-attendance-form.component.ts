import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { TimeAttendanceService } from '../../services/time-attendance/time-attendance.service';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
    selector: 'app-time-attendance-form',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatButtonModule
    ],
    template: `
    <h2 mat-dialog-title>Log Time</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="d-flex flex-column gap-2">
        <mat-form-field>
           <mat-label>Employee ID</mat-label>
           <!-- Placeholder: Should be a dropdown logic -->
           <input matInput formControlName="employeeId" type="number">
        </mat-form-field>

        <mat-form-field>
           <mat-label>Date</mat-label>
           <input matInput [matDatepicker]="picker" formControlName="date">
           <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
           <mat-datepicker #picker></mat-datepicker>
        </mat-form-field>

        <div class="row">
             <mat-form-field class="col-6">
                <mat-label>Time In (HH:mm)</mat-label>
                <input matInput formControlName="timeIn" type="time">
            </mat-form-field>
             <mat-form-field class="col-6">
                <mat-label>Time Out (HH:mm)</mat-label>
                <input matInput formControlName="timeOut" type="time">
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
export class TimeAttendanceFormComponent {
    private fb = inject(FormBuilder);
    private service = inject(TimeAttendanceService);
    private notification = inject(NotificationService);
    private dialogRef = inject(MatDialogRef<TimeAttendanceFormComponent>);

    form = this.fb.group({
        employeeId: ['', Validators.required],
        date: [new Date(), Validators.required],
        timeIn: ['', Validators.required],
        timeOut: ['']
    });

    save() {
        if (this.form.invalid) return;
        this.service.create(this.form.value).subscribe({
            next: () => {
                this.notification.showSuccess("Time Logged Successfully");
                this.dialogRef.close(true);
            },
            error: (err) => {
                console.error(err);
                this.notification.showError("Failed to log time");
            }
        });
    }
}
