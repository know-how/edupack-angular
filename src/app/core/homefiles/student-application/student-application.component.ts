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
    private readonly draftKey = 'edupack.student-application.draft';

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
        this.restoreDraft();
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
        if (this.applicationForm.invalid) {
            this.applicationForm.markAllAsTouched();
            return;
        }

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
                this.clearDraft();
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

    saveDraft() {
        try {
            localStorage.setItem(this.draftKey, JSON.stringify({
                savedAt: new Date().toISOString(),
                values: this.applicationForm.getRawValue()
            }));
            alert('Draft saved locally. You can continue later on this device.');
        } catch {
            alert('Could not save the draft in this browser.');
        }
    }

    cancel() {
        if (this.applicationForm.dirty && !confirm('Discard your application changes?')) {
            return;
        }
        this.clearDraft();
        this.router.navigate(['/landing-page']);
    }

    private restoreDraft() {
        try {
            const raw = localStorage.getItem(this.draftKey);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (parsed?.values) {
                this.applicationForm.patchValue(parsed.values);
            }
        } catch {
            localStorage.removeItem(this.draftKey);
        }
    }

    private clearDraft() {
        try {
            localStorage.removeItem(this.draftKey);
        } catch {
            // Storage unavailable — nothing to clear.
        }
    }
}
