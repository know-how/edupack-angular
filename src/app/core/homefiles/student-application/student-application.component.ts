import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { PublicAdmissionsService, PublicProgramDTO, PublicApplicationDTO } from '../services/public-admissions.service';
import { Router, RouterModule } from '@angular/router';

@Component({
    selector: 'app-student-application',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        ReactiveFormsModule,
        MatStepperModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatCardModule
    ],
    templateUrl: './student-application.component.html',
    styleUrls: ['./student-application.component.scss']
})
export class StudentApplicationComponent implements OnInit {
    programs: PublicProgramDTO[] = [];
    applicationForm: FormGroup;
    isSubmitting = false;

    constructor(
        private fb: FormBuilder,
        private admissionService: PublicAdmissionsService,
        private router: Router
    ) {
        this.applicationForm = this.fb.group({
            programId: ['', Validators.required],
            firstName: ['', Validators.required],
            lastName: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            nationalId: ['', Validators.required],
            gender: ['', Validators.required]
        });
    }

    ngOnInit(): void {
        this.loadPrograms();
    }

    loadPrograms() {
        this.admissionService.getPrograms().subscribe({
            next: (data) => this.programs = data,
            error: (err) => console.error('Failed to load programs', err)
        });
    }

    getProgramDescription(id: number): string {
        const prog = this.programs.find(p => p.admissionProgramId === id);
        return prog ? prog.description : '';
    }

    onSubmit() {
        if (this.applicationForm.valid) {
            this.isSubmitting = true;
            const formValue = this.applicationForm.value;

            const dto: PublicApplicationDTO = {
                admissionProgramId: formValue.programId,
                firstName: formValue.firstName,
                lastName: formValue.lastName,
                email: formValue.email,
                nationalId: formValue.nationalId,
                gender: formValue.gender
            };

            this.admissionService.submitApplication(dto).subscribe({
                next: () => {
                    this.isSubmitting = false;
                    alert('Application Submitted Successfully!');
                    this.router.navigate(['/']); // Redirect to home or success page
                },
                error: (err) => {
                    this.isSubmitting = false;
                    console.error('Submission failed', err);
                    alert('Failed to submit application. Please try again.');
                }
            });
        }
    }
}
