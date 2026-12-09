import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ConfirmationDialogComponent } from '../../../../../utilities';
import { ToastrService } from 'ngx-toastr';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataGridComponent } from '../../../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../../../utilities/components/window-modal/window-modal.component';
import { AccreditationService } from '../../services/accreditation.service';
import { Accreditation } from '../../interfaces/accreditation.interface';
import { TableColumnHeader } from '../../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../../../utilities/interfaces/CreateButtonInterface';
import { BreadcrumbComponent } from '../../../../../core/layout/breadcrumb/breadcrumb.component';

@Component({
    selector: 'app-accreditations',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, DataGridComponent, WindowModalComponent, MatFormFieldModule, MatInputModule, MatButtonModule, BreadcrumbComponent, MatDialogModule, TranslateModule, MatProgressSpinnerModule],
    templateUrl: './accreditations.component.html',
    styleUrl: './accreditations.component.scss'
})
export class AccreditationsComponent implements OnInit {
    private readonly dueWindowDays = 60;

    isModalOpen = false;
    accreditations: Accreditation[] = [];
    form: FormGroup;
    isEditing = false;
    isLoading = false;

    selectedDocument: File | null = null;
    selectedDocumentName = '';
    existingAttachmentUrl = '';
    existingAttachmentName = '';

    tableColumns: TableColumnHeader[] = [
        { value: 'name', header: 'Name' },
        { value: 'issuingBody', header: 'Issuing Body' },
        { value: 'dateIssued', header: 'Issued' },
        { value: 'expiryDate', header: 'Expires' },
        { value: 'renewalDate', header: 'Renewal' },
        { value: 'reviewDate', header: 'Review' },
        { value: 'complianceStatus', header: 'Status', dataType: 'status' },
        { value: 'attachmentName', header: 'Attachment' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
        { label: 'Attachment', icon: 'attachment', color: 'primary', function: (row: any) => this.openAttachment(row) },
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.openDeleteConfirmationDialog(row) }
    ];

    createButton: CreateButtonInterface[] = [{
        label: "Add Accreditation",
        icon: "add",
        modalId: "CREATE_ACCREDITATION",
        function: () => {
            this.openCreateModal();
        }
    }];

    complianceRowClass = (row: Accreditation): string => row.complianceClass || '';

    constructor(
        private service: AccreditationService,
        private fb: FormBuilder,
        private dialog: MatDialog,
        private translate: TranslateService,
        private toastr: ToastrService
    ) {
        this.form = this.fb.group({
            id: [null],
            name: ['', Validators.required],
            issuingBody: ['', Validators.required],
            dateIssued: [''],
            expiryDate: [''],
            renewalDate: [''],
            reviewDate: [''],
            instituteId: [null]
        });
    }

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        this.isLoading = true;
        this.service.findAll().subscribe({
            next: (data: Accreditation[]) => {
                this.accreditations = (data ?? []).map(item => this.decorate(item));
                this.isLoading = false;
            },
            error: (err: any) => {
                console.error('Failed to load accreditations', err);
                this.isLoading = false;
            }
        });
    }

    private decorate(item: Accreditation): Accreditation {
        const checks = [
            { date: item.expiryDate, pastLabel: 'Expired' },
            { date: item.renewalDate, pastLabel: 'Renewal Overdue' },
            { date: item.reviewDate, pastLabel: 'Review Overdue' }
        ];

        let complianceStatus = 'No Dates';
        let complianceClass = '';

        for (const check of checks) {
            const days = this.daysUntil(check.date);
            if (days === null) continue;

            if (days < 0) {
                complianceStatus = check.pastLabel;
                complianceClass = 'row-expired';
                break;
            }
            if (days <= this.dueWindowDays) {
                complianceStatus = 'Due Soon';
                complianceClass = complianceClass || 'row-expiring';
            } else if (complianceStatus === 'No Dates') {
                complianceStatus = 'Active';
            }
        }

        return { ...item, complianceStatus, complianceClass };
    }

    private daysUntil(date?: string | null): number | null {
        if (!date) return null;
        const parsed = new Date(`${date}T00:00:00`);
        if (isNaN(parsed.getTime())) return null;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return Math.round((parsed.getTime() - today.getTime()) / 86400000);
    }

    openCreateModal() {
        this.isEditing = false;
        this.form.reset({
            id: null,
            name: '',
            issuingBody: '',
            dateIssued: '',
            expiryDate: '',
            renewalDate: '',
            reviewDate: '',
            instituteId: null
        });
        this.selectedDocument = null;
        this.selectedDocumentName = '';
        this.existingAttachmentUrl = '';
        this.existingAttachmentName = '';
        this.isModalOpen = true;
    }

    openEditModal(item: Accreditation) {
        this.isEditing = true;
        this.form.patchValue(item);
        this.selectedDocument = null;
        this.selectedDocumentName = '';
        this.existingAttachmentUrl = item.attachmentUrl || '';
        this.existingAttachmentName = item.attachmentName || '';
        this.isModalOpen = true;
    }

    onDocumentSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0] ?? null;
        if (!file) {
            this.selectedDocument = null;
            this.selectedDocumentName = '';
            return;
        }

        const allowed = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'];
        const extension = file.name.split('.').pop()?.toLowerCase() || '';
        if (!allowed.includes(extension)) {
            this.toastr.error('Unsupported document type. Use PDF, Word or image files.');
            input.value = '';
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            this.toastr.error('The document must be 10 MB or smaller.');
            input.value = '';
            return;
        }

        this.selectedDocument = file;
        this.selectedDocumentName = file.name;
    }

    clearSelectedDocument(input?: HTMLInputElement) {
        this.selectedDocument = null;
        this.selectedDocumentName = '';
        if (input) input.value = '';
    }

    closeModal() {
        this.isModalOpen = false;
    }

    save() {
        if (this.form.invalid || this.isLoading) {
            this.form.markAllAsTouched();
            return;
        }
        this.isLoading = true;

        const raw = this.form.getRawValue();
        const payload: Accreditation = {
            id: raw.id,
            name: raw.name,
            issuingBody: raw.issuingBody,
            dateIssued: raw.dateIssued || null,
            expiryDate: raw.expiryDate || null,
            renewalDate: raw.renewalDate || null,
            reviewDate: raw.reviewDate || null,
            instituteId: raw.instituteId
        };

        const request = this.isEditing
            ? this.service.update(raw.id, payload)
            : this.service.create(payload);

        request.subscribe({
            next: (saved) => {
                if (this.selectedDocument && saved?.id) {
                    this.service.uploadDocument(saved.id, this.selectedDocument).subscribe({
                        next: () => this.finishSave(true),
                        error: (err: any) => {
                            console.error('Failed to upload accreditation document', err);
                            this.toastr.error(err.error?.message || 'Saved, but the attachment upload failed');
                            this.finishSave(true);
                        }
                    });
                } else {
                    this.finishSave(false);
                }
            },
            error: (err: any) => {
                console.error('Failed to save accreditation', err);
                this.toastr.error(err.error?.message || 'Failed to save');
                this.isLoading = false;
            }
        });
    }

    private finishSave(documentUploaded: boolean) {
        this.toastr.success(this.translate.instant(
            this.isEditing ? 'Updated Successfully' : 'Created Successfully'));
        if (documentUploaded) {
            this.toastr.success(this.translate.instant('Attachment uploaded'));
        }
        this.isLoading = false;
        this.selectedDocument = null;
        this.selectedDocumentName = '';
        this.loadData();
        this.closeModal();
    }

    openAttachment(item: Accreditation) {
        if (!item.attachmentUrl) {
            this.toastr.info(this.translate.instant('No attachment uploaded'));
            return;
        }
        this.openAttachmentUrl(item.attachmentUrl);
    }

    openAttachmentUrl(url: string) {
        this.service.downloadDocument(url).subscribe({
            next: (blob) => {
                const objectUrl = URL.createObjectURL(blob);
                window.open(objectUrl, '_blank', 'noopener');
                setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
            },
            error: (err: any) => {
                console.error('Failed to open accreditation attachment', err);
                this.toastr.error(this.translate.instant('Could not open the attachment'));
            }
        });
    }

    openDeleteConfirmationDialog(item: Accreditation): void {
        const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
            width: '400px',
            data: {
                title: this.translate.instant("Are you sure?"),
                message: this.translate.instant(`Delete ${item.name}?`),
                confirmButtonText: this.translate.instant("Delete"),
                cancelButtonText: this.translate.instant("Cancel")
            }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.delete(item);
            }
        });
    }

    delete(item: Accreditation) {
        if (item.id) {
            this.service.delete(item.id).subscribe({
                next: () => this.loadData(),
                error: (err: any) => console.error('Failed to delete', err)
            });
        }
    }
}
