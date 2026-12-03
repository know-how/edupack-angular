import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { NextOfKinService } from '../../../services/next-of-kin/next-of-kin.service';
import { NotificationService } from '../../../../../core/services/notification.service';
import { PhoneNumberInputComponent } from '../../../../../core/phone/phone-number-input.component';

@Component({
    selector: 'app-add-next-of-kin-modal',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        PhoneNumberInputComponent
    ],
    template: `
    <h2 mat-dialog-title>Add Next of Kin</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="d-flex flex-column gap-2">
        <div class="row">
          <mat-form-field class="col-md-6">
            <mat-label>First Name</mat-label>
            <input matInput formControlName="firstname">
          </mat-form-field>
          <mat-form-field class="col-md-6">
            <mat-label>Last Name</mat-label>
            <input matInput formControlName="lastname">
          </mat-form-field>
        </div>
        
        <div class="row">
          <mat-form-field class="col-md-6">
            <mat-label>Relationship</mat-label>
            <mat-select formControlName="relationship">
              <mat-option value="SPOUSE">Spouse</mat-option>
              <mat-option value="PARENT">Parent</mat-option>
              <mat-option value="CHILD">Child</mat-option>
              <mat-option value="SIBLING">Sibling</mat-option>
              <mat-option value="OTHER">Other</mat-option>
            </mat-select>
          </mat-form-field>
           <mat-form-field class="col-md-6">
            <mat-label>Gender</mat-label>
             <mat-select formControlName="gender">
              <mat-option value="MALE">Male</mat-option>
              <mat-option value="FEMALE">Female</mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <div class="row">
             <div class="col-md-6">
                <app-phone-number-input formControlName="phoneNumber" [required]="true"
                    label="Phone Number"></app-phone-number-input>
            </div>
             <mat-form-field class="col-md-6">
                <mat-label>Email</mat-label>
                <input matInput formControlName="email">
            </mat-form-field>
        </div>

         <div class="row">
             <mat-form-field class="col-md-6">
                <mat-label>National ID</mat-label>
                <input matInput formControlName="nationalId">
            </mat-form-field>
             <mat-form-field class="col-md-6">
                <mat-label>Address</mat-label>
                <textarea matInput formControlName="address" rows="1"></textarea>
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
export class AddNextOfKinModalComponent {
    private fb = inject(FormBuilder);
    private nextOfKinService = inject(NextOfKinService);
    private notificationService = inject(NotificationService);
    private dialogRef = inject(MatDialogRef<AddNextOfKinModalComponent>);

    form: FormGroup;
    employeeId: number;

    constructor(@Inject(MAT_DIALOG_DATA) public data: { employeeId: number }) {
        this.employeeId = data.employeeId;
        this.form = this.fb.group({
            firstname: ['', Validators.required],
            lastname: ['', Validators.required],
            relationship: ['', Validators.required],
            gender: ['', Validators.required],
            phoneNumber: ['', Validators.required],
            email: ['', [Validators.email]],
            nationalId: [''],
            address: ['']
        });
    }

    save() {
        if (this.form.invalid) return;

        const payload = {
            ...this.form.value,
            employeeId: this.employeeId
        };

        this.nextOfKinService.create(payload).subscribe({
            next: (res) => {
                this.notificationService.showSuccess('Next of Kin added successfully');
                this.dialogRef.close(res);
            },
            error: (err) => {
                console.error(err);
                this.notificationService.showError('Failed to add Next of Kin');
            }
        });
    }
}
