import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';
import { FormCardComponent } from '../../../shared/ui/form-card/form-card.component';
import { FormSectionComponent } from '../../../shared/ui/form-section/form-section.component';
import { FormActionsComponent } from '../../../shared/ui/form-actions/form-actions.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { AdmissionStudentService } from '../service/admission-student.service';
import { NotificationService } from '../../../core/services/notification.service';
import { AdmissionStudentInterface } from '../interfaces/admission-student.interface';
import { PhoneNumberInputComponent } from '../../../core/phone/phone-number-input.component';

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
        MatIconModule,
        FormCardComponent,
        FormSectionComponent,
        FormActionsComponent,
        BreadcrumbComponent,
        PhoneNumberInputComponent
    ],
    template: `
    <main class="pageWrapper">
        <app-breadcrumb [name]="'Student Application'"></app-breadcrumb>

        <app-form-card title="Student Application" icon="ti-pencil-alt" accent="blue" padding="lg"
            description="Apply for admission — complete each section to submit your application">
            <mat-stepper #stepper>
                <!-- Step 1: Personal Details -->
                <mat-step [stepControl]="personalForm">
                    <form [formGroup]="personalForm">
                        <ng-template matStepLabel>Personal Details</ng-template>
                        <app-form-section title="Personal Details" icon="ti-id-badge"
                            description="Identity and demographic information">
                            <div class="row g-3">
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
                        </app-form-section>
                        <app-form-actions>
                            <button mat-flat-button color="primary" matStepperNext>
                                <mat-icon>arrow_forward</mat-icon> Next
                            </button>
                        </app-form-actions>
                    </form>
                </mat-step>

                <!-- Step 2: Contact Details -->
                <mat-step [stepControl]="contactForm">
                    <form [formGroup]="contactForm">
                        <ng-template matStepLabel>Contact Details</ng-template>
                        <app-form-section title="Contact Details" icon="ti-email"
                            description="How the institution can reach you">
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <mat-form-field appearance="outline" class="w-100">
                                        <mat-label>Email</mat-label>
                                        <input matInput formControlName="email" required type="email">
                                    </mat-form-field>
                                </div>
                                <div class="col-md-6">
                                    <app-phone-number-input formControlName="contact" [required]="true"
                                        label="Phone"></app-phone-number-input>
                                </div>
                                <div class="col-12">
                                    <mat-form-field appearance="outline" class="w-100">
                                        <mat-label>Physical Address</mat-label>
                                        <textarea matInput formControlName="physicalAddress" required></textarea>
                                    </mat-form-field>
                                </div>
                            </div>
                        </app-form-section>
                        <app-form-actions>
                            <button mat-button matStepperPrevious>Back</button>
                            <button mat-flat-button color="primary" matStepperNext>
                                <mat-icon>arrow_forward</mat-icon> Next
                            </button>
                        </app-form-actions>
                    </form>
                </mat-step>

                <!-- Step 3: Review & Submit -->
                <mat-step>
                    <ng-template matStepLabel>Review</ng-template>
                    <app-form-section title="Review & Submit" icon="ti-check-box"
                        description="Confirm your details before submitting">
                        <div class="row m-t-16">
                            <div class="col-12">
                                <p>Review your details before submitting.</p>
                                <!-- Summary could go here -->
                            </div>
                        </div>
                    </app-form-section>
                    <app-form-actions>
                        <button mat-button matStepperPrevious>Back</button>
                        <button mat-flat-button color="primary" (click)="submit()">
                            <mat-icon>send</mat-icon> Submit Application
                        </button>
                    </app-form-actions>
                </mat-step>
            </mat-stepper>
        </app-form-card>
    </main>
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
