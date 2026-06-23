import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCardModule } from '@angular/material/card';
import { AdmissionStudentService } from '../service/admission-student.service';
import { NotificationService } from '../../../core/services/notification.service';
import { AdmissionStudentInterface } from '../interfaces/admission-student.interface';

@Component({
    selector: 'app-application-form',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatStepperModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatDatepickerModule,
        MatCardModule
    ],
    template: `
    <div class="row">
        <div class="col-12">
            <mat-card>
                <mat-card-header>
                    <mat-card-title>Student Application</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                    <mat-stepper #stepper>
                        <!-- Step 1: Personal Details -->
                        <mat-step [stepControl]="personalForm">
                            <form [formGroup]="personalForm">
                                <ng-template matStepLabel>Personal Details</ng-template>
                                <div class="row m-t-16">
                                    <div class="col-md-4">
                                        <mat-form-field appearance="outline" class="w-100">
                                            <mat-label>First Name</mat-label>
                                            <input matInput formControlName="firstname" required>
                                        </mat-form-field>
                                    </div>
                                    <div class="col-md-4">
                                        <mat-form-field appearance="outline" class="w-100">
                                            <mat-label>Middle Name</mat-label>
                                            <input matInput formControlName="middlename">
                                        </mat-form-field>
                                    </div>
                                    <div class="col-md-4">
                                        <mat-form-field appearance="outline" class="w-100">
                                            <mat-label>Last Name</mat-label>
                                            <input matInput formControlName="lastname" required>
                                        </mat-form-field>
                                    </div>
                                    <div class="col-md-6">
                                        <mat-form-field appearance="outline" class="w-100">
                                            <mat-label>Gender</mat-label>
                                            <mat-select formControlName="gender" required>
                                                <mat-option value="MALE">Male</mat-option>
                                                <mat-option value="FEMALE">Female</mat-option>
                                            </mat-select>
                                        </mat-form-field>
                                    </div>
                                    <div class="col-md-6">
                                        <mat-form-field appearance="outline" class="w-100">
                                            <mat-label>National ID</mat-label>
                                            <input matInput formControlName="nationalId" required>
                                        </mat-form-field>
                                    </div>
                                </div>
                                <div class="d-flex justify-content-end">
                                    <button mat-button matStepperNext>Next</button>
                                </div>
                            </form>
                        </mat-step>

                        <!-- Step 2: Contact Details -->
                        <mat-step [stepControl]="contactForm">
                            <form [formGroup]="contactForm">
                                <ng-template matStepLabel>Contact Details</ng-template>
                                <div class="row m-t-16">
                                    <div class="col-md-6">
                                        <mat-form-field appearance="outline" class="w-100">
                                            <mat-label>Email</mat-label>
                                            <input matInput formControlName="email" required type="email">
                                        </mat-form-field>
                                    </div>
                                    <div class="col-md-6">
                                        <mat-form-field appearance="outline" class="w-100">
                                            <mat-label>Phone</mat-label>
                                            <input matInput formControlName="contact" required>
                                        </mat-form-field>
                                    </div>
                                    <div class="col-md-12">
                                        <mat-form-field appearance="outline" class="w-100">
                                            <mat-label>Physical Address</mat-label>
                                            <textarea matInput formControlName="physicalAddress" required></textarea>
                                        </mat-form-field>
                                    </div>
                                </div>
                                <div class="d-flex justify-content-end gap-2">
                                    <button mat-button matStepperPrevious>Back</button>
                                    <button mat-button matStepperNext>Next</button>
                                </div>
                            </form>
                        </mat-step>

                        <!-- Step 3: Review & Submit -->
                        <mat-step>
                            <ng-template matStepLabel>Review</ng-template>
                            <div class="row m-t-16">
                                <div class="col-12">
                                    <p>Review your details before submitting.</p>
                                    <!-- Summary could go here -->
                                </div>
                            </div>
                            <div class="d-flex justify-content-end gap-2">
                                <button mat-button matStepperPrevious>Back</button>
                                <button mat-raised-button color="primary" (click)="submit()">Submit Application</button>
                            </div>
                        </mat-step>
                    </mat-stepper>
                </mat-card-content>
            </mat-card>
        </div>
    </div>
  `
})
export class ApplicationFormComponent {
    private fb = inject(FormBuilder);
    private service = inject(AdmissionStudentService);
    private notification = inject(NotificationService);

    personalForm = this.fb.group({
        firstname: ['', Validators.required],
        middlename: [''],
        lastname: ['', Validators.required],
        gender: ['', Validators.required],
        nationalId: ['', Validators.required],
        nationality: ['Zimbabwean', Validators.required]
    });

    contactForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        contact: ['', Validators.required],
        altcontact: [''],
        physicalAddress: ['', Validators.required]
    });

    submit() {
        if (this.personalForm.invalid || this.contactForm.invalid) {
            this.notification.showError("Please fill all required fields");
            return;
        }

        const payload: AdmissionStudentInterface = {
            ...this.personalForm.value,
            ...this.contactForm.value,
            applicationStatus: 'APPLIED',
            applicationDate: new Date().toISOString().split('T')[0] // YYYY-MM-DD
        } as AdmissionStudentInterface;

        this.service.create(payload).subscribe({
            next: () => {
                this.notification.showSuccess("Application Submitted Successfully");
                // Reset or Redirect
            },
            error: (err: any) => {
                console.error(err);
                this.notification.showError("Failed to submit application");
            }
        });
    }
}
