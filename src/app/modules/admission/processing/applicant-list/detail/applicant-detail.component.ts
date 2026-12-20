import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AdmissionsService, ApplicantDTO, DocumentDTO } from '../../../services/admissions.service';
import { DocumentViewerComponent } from '../../../../../shared/ui/document-viewer/document-viewer.component';
import { ProfileDownloadService } from '../../../../../core/services/profile-download.service';

@Component({
    selector: 'app-applicant-detail',
    standalone: true,
    imports: [CommonModule, DocumentViewerComponent],
    templateUrl: './applicant-detail.component.html',
    styleUrls: ['./applicant-detail.component.scss']
})
export class ApplicantDetailComponent implements OnInit, OnChanges {

    private route = inject(ActivatedRoute);
    private service = inject(AdmissionsService);
    private cdr = inject(ChangeDetectorRef);
    private profileDownloads = inject(ProfileDownloadService);

    viewerOpen = false;
    viewerUrl = '';
    viewerTitle = '';
    viewerFileName = '';

    /** When rendered inside a module window the id is passed in directly. */
    @Input() applicantIdInput: number | null = null;
    @Output() back = new EventEmitter<void>();

    applicantId: number | null = null;
    applicant: ApplicantDTO | null = null;
    documents: DocumentDTO[] = [];
    qualifications: any[] = [];
    timeline: Array<{ title: string; subtitle?: string; date?: string; state: 'completed' | 'active' | 'pending' | 'rejected' }> = [];

    get initials(): string {
        const first = (this.applicant?.firstName || '').trim().charAt(0);
        const last = (this.applicant?.lastName || '').trim().charAt(0);
        return (first + last).toUpperCase() || '?';
    }

    ngOnInit(): void {
        if (this.applicantIdInput) {
            this.applicantId = this.applicantIdInput;
            this.loadApplicant();
            return;
        }
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.applicantId = +id;
            this.loadApplicant();
        }
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['applicantIdInput'] && this.applicantIdInput) {
            this.applicantId = this.applicantIdInput;
            this.loadApplicant();
        }
    }

    goBack(): void {
        this.back.emit();
    }

    openDocument(doc: DocumentDTO): void {
        if (!doc?.link) {
            alert('No document file is linked to this record.');
            return;
        }
        this.viewerUrl = doc.link;
        this.viewerTitle = doc.documentType || 'Uploaded Document';
        this.viewerFileName = this.fileNameFromLink(doc.link, doc.documentType || 'document');
        this.viewerOpen = true;
    }

    openQualification(qual: any): void {
        if (!qual?.file) {
            alert('No qualification document is linked to this record.');
            return;
        }
        this.viewerUrl = qual.file;
        this.viewerTitle = qual.certificate || 'Qualification Document';
        this.viewerFileName = this.fileNameFromLink(qual.file, qual.certificate || 'qualification');
        this.viewerOpen = true;
    }

    downloadProfile(): void {
        if (!this.applicant?.id) return;
        this.profileDownloads.downloadStudentProfile(this.applicant.id,
            `${this.applicant.firstName || ''} ${this.applicant.lastName || ''}`.trim());
    }

    private fileNameFromLink(link: string, fallback: string): string {
        const last = (link || '').split('?')[0].split('/').pop() || fallback;
        return last.includes('.') ? last : `${fallback.replace(/\s+/g, '-').toLowerCase()}.pdf`;
    }

    loadApplicant() {
        if (!this.applicantId) return;

        this.service.getApplicantById(this.applicantId).subscribe({
            next: (data: ApplicantDTO) => {
                this.applicant = data;
                this.loadDocuments();
                this.loadQualifications();
                this.timeline = this.buildTimeline(data);
                // Rendered inside the OnPush module-window host via ngComponentOutlet.
                this.cdr.markForCheck();
            },
            error: (err: any) => {
                console.error('Error loading applicant', err);
                this.cdr.markForCheck();
            }
        });
    }

    loadDocuments() {
        if (!this.applicantId) return;
        this.service.getApplicationDocuments(this.applicantId).subscribe(docs => {
            this.documents = docs;
            this.cdr.markForCheck();
        });
    }

    loadQualifications() {
        if (!this.applicantId) return;
        // Search API might be better if student id is available, but currently using studentId from applicant if we had it.
        // For now, let's assume applicantId is enough or we fetch by it if service supports.
        this.service.getStudentQualifications(this.applicantId).subscribe(quals => {
            this.qualifications = quals;
            this.cdr.markForCheck();
        });
    }

    statusText(status?: string | null): string {
        const value = (status || 'UNKNOWN').replace(/_/g, ' ').trim();
        return value || 'UNKNOWN';
    }

    statusTone(status?: string | null): string {
        switch ((status || '').toUpperCase()) {
            case 'MATRICULATED':
            case 'ACCEPTED':
            case 'APPROVED':
            case 'COMPLETED':
                return 'success';
            case 'OFFER_GENERATED':
            case 'INTERVIEW_SCHEDULED':
                return 'info';
            case 'UNDER_REVIEW':
            case 'PROCESSING':
            case 'PAYMENT_PENDING':
            case 'ONHOLD':
                return 'warn';
            case 'REJECTED':
            case 'DECLINED':
                return 'danger';
            case 'SUBMITTED':
            case 'NEW_APPLICANT':
                return 'muted';
            default:
                return 'violet';
        }
    }

    docTone(status?: string | null): string {
        switch ((status || '').toUpperCase()) {
            case 'VERIFIED':
            case 'APPROVED':
            case 'ACCEPTED':
                return 'success';
            case 'PENDING':
            case 'SUBMITTED':
                return 'warn';
            case 'REJECTED':
            case 'DECLINED':
                return 'danger';
            default:
                return 'muted';
        }
    }

    private buildTimeline(data: ApplicantDTO): Array<{ title: string; subtitle?: string; date?: string; state: 'completed' | 'active' | 'pending' | 'rejected' }> {
        const status = (data.status || '').toUpperCase();
        const stage = data.stage || 'Application Review';
        const items: Array<{ title: string; subtitle?: string; date?: string; state: 'completed' | 'active' | 'pending' | 'rejected' }> = [
            {
                title: 'Application Submitted',
                subtitle: 'Application received by Admissions',
                date: data.applicationDate || undefined,
                state: 'completed'
            }
        ];

        if (status === 'REJECTED') {
            items.push({ title: stage, subtitle: 'Application was reviewed at this stage', state: 'rejected' });
            items.push({ title: 'Application Rejected', subtitle: 'Applicant was not offered a place', state: 'rejected' });
            return items;
        }

        const offerIssued = status === 'OFFER_GENERATED' || status === 'MATRICULATED';
        items.push({
            title: stage,
            subtitle: offerIssued || status === 'MATRICULATED' ? 'Stage completed' : 'Current workflow stage',
            state: offerIssued || status === 'MATRICULATED' ? 'completed' : 'active'
        });

        if (status === 'OFFER_GENERATED') {
            items.push({ title: 'Offer Generated', subtitle: 'Offer letter issued; awaiting applicant acceptance', state: 'active' });
        } else if (status === 'MATRICULATED') {
            items.push({ title: 'Offer Accepted', subtitle: 'Applicant accepted the admission offer', state: 'completed' });
            items.push({ title: 'Matriculated', subtitle: 'Registered as an active student', state: 'completed' });
        } else {
            items.push({ title: 'Admission Decision', subtitle: 'Offer or decision pending', state: 'pending' });
        }
        return items;
    }
}
