import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { BreadcrumbComponent } from '../../../../../core/layout/breadcrumb/breadcrumb.component';
import { AdmissionsService, ApplicantDTO, DocumentDTO } from '../../../services/admissions.service';

@Component({
    selector: 'app-applicant-detail',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatTabsModule, MatButtonModule, MatIconModule, MatChipsModule, BreadcrumbComponent],
    templateUrl: './applicant-detail.component.html',
    styleUrls: ['./applicant-detail.component.scss']
})
export class ApplicantDetailComponent implements OnInit {

    private route = inject(ActivatedRoute);
    private service = inject(AdmissionsService);

    applicantId: number | null = null;
    applicant: ApplicantDTO | null = null;
    documents: DocumentDTO[] = [];
    qualifications: any[] = [];

    // Mock timeline for now
    timeline = [
        { title: 'Application Submitted', date: '2025-01-01', status: 'completed' },
        { title: 'Document Verification', date: '2025-01-02', status: 'completed' },
        { title: 'Interview Scheduled', date: '2025-01-05', status: 'completed' },
        { title: 'Offer Generation', date: '', status: 'pending' },
    ];

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.applicantId = +id;
            this.loadApplicant();
        }
    }

    loadApplicant() {
        if (!this.applicantId) return;

        this.service.getApplicantById(this.applicantId).subscribe({
            next: (data: ApplicantDTO) => {
                this.applicant = data;
                this.loadDocuments();
                this.loadQualifications();
                // Timeline would ideally come from StageHistory, keeping simple for now or fetch it
                this.timeline = [
                    { date: data.applicationDate, title: 'Application Submitted', status: 'completed' }
                ];
            },
            error: (err: any) => console.error('Error loading applicant', err)
        });
    }

    loadDocuments() {
        if (!this.applicantId) return;
        this.service.getApplicationDocuments(this.applicantId).subscribe(docs => {
            this.documents = docs;
        });
    }

    loadQualifications() {
        if (!this.applicantId) return;
        // Search API might be better if student id is available, but currently using studentId from applicant if we had it.
        // For now, let's assume applicantId is enough or we fetch by it if service supports.
        this.service.getStudentQualifications(this.applicantId).subscribe(quals => {
            this.qualifications = quals;
        });
    }

    getStatusColor(status: string): string {
        switch (status) {
            case 'SUBMITTED': return 'primary';
            case 'UNDER_REVIEW': return 'accent';
            case 'OFFER_GENERATED': return 'warn'; // green in CSS
            default: return 'basic';
        }
    }
}
