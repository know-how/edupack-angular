import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOption } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { TimeAttendanceService } from '../../services/time-attendance/time-attendance.service';
import { EmployeeService } from '../../services/employee/employee.service';
import { EmployeeInterface } from '../../hr/interfaces';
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
        MatSelectModule,
        MatOption,
        MatButtonModule
    ],
    template: `
    <h2 mat-dialog-title>Log Time</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="d-flex flex-column gap-2">
        <mat-form-field appearance="outline" class="w-100">
           <mat-label>Employee</mat-label>
           <mat-select formControlName="employeeId">
             @for (employee of employees; track employee.id) {
               <mat-option [value]="employee.id">
                 {{ employee.firstname }} {{ employee.lastname }} ({{ employee.ecnumber }})
               </mat-option>
             }
           </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-100">
           <mat-label>Hours Worked</mat-label>
           <input matInput formControlName="hoursWorked" type="number" min="0" step="0.25">
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
       <button mat-button type="button" (click)="cancel()">Cancel</button>
       <button mat-flat-button color="primary" [disabled]="form.invalid" (click)="save()">Save</button>
    </mat-dialog-actions>
  `
})
export class TimeAttendanceFormComponent implements OnInit {
    private fb = inject(FormBuilder);
    private service = inject(TimeAttendanceService);
    private employeeService = inject(EmployeeService);
    private notification = inject(NotificationService);
    private dialogRef = inject(MatDialogRef<TimeAttendanceFormComponent>);

    employees: EmployeeInterface[] = [];

    form = this.fb.group({
        employeeId: [null as number | null, Validators.required],
        hoursWorked: [null as number | null, [Validators.required, Validators.min(0)]]
    });

    ngOnInit(): void {
        this.employeeService.findAll().subscribe({
            next: employees => this.employees = (employees || []).filter(employee => employee.active !== false),
            error: () => this.employees = []
        });
    }

    cancel(): void {
        this.dialogRef.close(false);
    }

    save(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        const value = this.form.value;
        const payload = {
            employee: { id: Number(value.employeeId) },
            hoursWorked: Number(value.hoursWorked)
        };

        this.service.create(payload).subscribe({
            next: () => {
                this.notification.showSuccess('Time logged successfully');
                this.dialogRef.close(true);
            },
            error: (err) => {
                console.error(err);
                this.notification.showError('Failed to log time');
            }
        });
    }
}
