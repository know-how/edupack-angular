import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PhoneNumberInputComponent } from '../../phone/phone-number-input.component';

@Component({
    selector: 'app-admission-info',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, PhoneNumberInputComponent],
    templateUrl: './admission-info.component.html',
    styleUrl: './admission-info.component.scss'
})
export class AdmissionInfoComponent implements OnInit {
    contactForm!: FormGroup;

    stats = [
        { label: 'Acceptance Rate', value: '89%' },
        { label: 'Average Financial Aid', value: '$28K' },
        { label: 'Student-Faculty Ratio', value: '15:1' }
    ];

    processSteps = [
        { title: 'Submit Application', icon: 'assignment', time: '2-3 days', description: 'Begin your journey by submitting your online application and required documentation.' },
        { title: 'Document Review', icon: 'description', time: '3-7 days', description: 'Our admissions committee carefully reviews your academic transcripts and personal statements.' },
        { title: 'Assessment Interview', icon: 'forum', time: '1-2 weeks', description: 'Participate in a meaningful conversation to share your aspirations and potential.' },
        { title: 'Final Decision', icon: 'check_circle', time: '2-3 weeks', description: 'Receive your formal admission decision and start preparing for your first semester.' }
    ];

    requirements = [
        { title: 'Academic Transcripts', description: 'Official high school or college records.' },
        { title: 'Standardized Tests', description: 'SAT, ACT, or equivalent scores.' },
        { title: 'Personal Statement', description: '500-800 word essay on your goals.' },
        { title: 'Recommendation Letters', description: 'Two letters from academic references.' },
        { title: 'Portfolio (if applicable)', description: 'For art, design, and creative programs.' },
        { title: 'Application Fee', description: '$75 processing fee (waived for qualified students).' }
    ];

    deadlines = [
        { date: 'Oct 15', title: 'Early Action', subtitle: 'Priority Deadline', description: 'Non-binding early application.' },
        { date: 'Jan 1', title: 'Regular Decision', subtitle: 'Final Deadline', description: 'Standard application for Fall.' },
        { date: 'Feb 15', title: 'Scholarship Apps', subtitle: 'Financial Aid', description: 'Deadline for merit scholarships.' },
        { date: 'May 1', title: 'Decision Day', subtitle: 'Enrollment', description: 'Confirm enrollment and deposit.' }
    ];

    constructor(private fb: FormBuilder) { }

    ngOnInit(): void {
        this.contactForm = this.fb.group({
            fullName: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            phone: ['', Validators.required],
            program: ['', Validators.required],
            message: ['']
        });
    }

    onSubmit(): void {
        if (this.contactForm.invalid) {
            this.contactForm.markAllAsTouched();
            return;
        }
        console.log('Form submitted:', this.contactForm.value);
        alert('Inquiry sent successfully!');
        this.resetForm();
    }

    resetForm(): void {
        this.contactForm.reset({
            fullName: '',
            email: '',
            phone: '',
            program: '',
            message: ''
        });
        this.contactForm.markAsPristine();
        this.contactForm.markAsUntouched();
    }
}
