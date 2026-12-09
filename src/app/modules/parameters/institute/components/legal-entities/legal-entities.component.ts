import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ConfirmationDialogComponent } from '../../../../../utilities';
import { ToastrService } from 'ngx-toastr';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataGridComponent } from '../../../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../../../utilities/components/window-modal/window-modal.component';
import { LegalEntityService } from '../../services/legal-entity.service';
import { LegalEntity } from '../../interfaces/legal-entity.interface';
import { TableColumnHeader } from '../../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../../../utilities/interfaces/CreateButtonInterface';
import { BreadcrumbComponent } from '../../../../../core/layout/breadcrumb/breadcrumb.component';
import { environment } from '../../../../../../environments/environment';

@Component({
    selector: 'app-legal-entities',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, DataGridComponent, WindowModalComponent, MatFormFieldModule, MatInputModule, MatButtonModule, MatCheckboxModule, BreadcrumbComponent, MatDialogModule, TranslateModule, MatProgressSpinnerModule],
    templateUrl: './legal-entities.component.html',
    styleUrl: './legal-entities.component.scss'
})
export class LegalEntitiesComponent implements OnInit {
    private readonly expiringWindowDays = 60;

    apiUrl = environment.apiUrl;
    isModalOpen = false;
    legalEntities: LegalEntity[] = [];
    form: FormGroup;
    isEditing = false;
    isLoading = false;

    selectedDocument: File | null = null;
    selectedDocumentName = '';
    existingDocumentUrl = '';
    existingDocumentName = '';

    tableColumns: TableColumnHeader[] = [
        { value: 'name', header: 'Name' },
        { value: 'registrationNumber', header: 'Reg. Number' },
        { value: 'dateRegistered', header: 'Date Reg.' },
        { value: 'expirationDate', header: 'Expires On' },
        { value: 'expiryStatus', header: 'Status', dataType: 'status' },
        { value: 'documentName', header: 'Document' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
        { label: 'Document', icon: 'description', color: 'primary', function: (row: any) => this.openDocument(row) },
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.openDeleteConfirmationDialog(row) }
    ];

    createButton: CreateButtonInterface[] = [{
        label: "Add Entity",
        icon: "add",
        modalId: "CREATE_ENTITY",
        function: () => {
            this.openCreateModal();
        }
    }];

    expiryRowClass = (row: LegalEntity): string => row.expiryClass || '';

    constructor(
        private service: LegalEntityService,
        private fb: FormBuilder,
        private dialog: MatDialog,
        private translate: TranslateService,
        private toastr: ToastrService
    ) {
        this.form = this.fb.group({
            id: [null],
            name: ['', Validators.required],
            registrationNumber: ['', Validators.required],
            taxId: [''],
            dateRegistered: [''],
            hasExpiration: [false],
            expirationDate: [null],
            instituteId: [null]
        });
    }

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        this.isLoading = true;
        this.service.findAll().subscribe({
            next: (data: LegalEntity[]) => {
                this.legalEntities = (data ?? []).map(item => this.decorate(item));
                this.isLoading = false;
            },
            error: (err: any) => {
                console.error('Failed to load legal entities', err);
                this.isLoading = false;
            }
        });
    }

    private decorate(item: LegalEntity): LegalEntity {
        const days = this.daysUntil(item.expirationDate);
        let expiryStatus = 'No Expiry';
        let expiryClass = '';

        if (days !== null) {
            if (days < 0) {
                expiryStatus = 'Expired';
                expiryClass = 'row-expired';
            } else if (days <= this.expiringWindowDays) {
                expiryStatus = 'Expiring Soon';
                expiryClass = 'row-expiring';
            } else {
                expiryStatus = 'Active';
            }
        }

        return { ...item, expiryStatus, expiryClass };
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
            registrationNumber: '',
            taxId: '',
            dateRegistered: '',
            hasExpiration: false,
            expirationDate: null,
            instituteId: null
        });
        this.onExpirationToggle(false);
        this.selectedDocument = null;
        this.selectedDocumentName = '';
        this.existingDocumentUrl = '';
        this.existingDocumentName = '';
        this.isModalOpen = true;
    }

    openEditModal(item: LegalEntity) {
        this.isEditing = true;
        this.form.patchValue({
            ...item,
            hasExpiration: !!item.expirationDate,
            expirationDate: item.expirationDate || null
        });
        this.onExpirationToggle(!!item.expirationDate);
        this.selectedDocument = null;
        this.selectedDocumentName = '';
        this.existingDocumentUrl = item.documentUrl || '';
        this.existingDocumentName = item.documentName || '';
        this.isModalOpen = true;
    }

    onExpirationToggle(hasExpiration: boolean) {
        const control = this.form.get('expirationDate');
        if (!control) return;

        if (hasExpiration) {
            control.addValidators(Validators.required);
        } else {
            control.removeValidators(Validators.required);
            control.setValue(null);
        }
        control.updateValueAndValidity();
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
        const payload: LegalEntity = {
            id: raw.id,
            name: raw.name,
            registrationNumber: raw.registrationNumber,
            taxId: raw.taxId,
            dateRegistered: raw.dateRegistered || null,
            expirationDate: raw.hasExpiration ? raw.expirationDate : null,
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
                            console.error('Failed to upload legal document', err);
                            this.toastr.error(err.error?.message || 'Saved, but the document upload failed');
                            this.finishSave(true);
                        }
                    });
                } else {
                    this.finishSave(false);
                }
            },
            error: (err: any) => {
                console.error('Failed to save legal entity', err);
                this.toastr.error(err.error?.message || 'Failed to save');
                this.isLoading = false;
            }
        });
    }

    private finishSave(documentUploaded: boolean) {
        this.toastr.success(this.translate.instant(
            this.isEditing ? 'Updated Successfully' : 'Created Successfully'));
        if (documentUploaded) {
            this.toastr.success(this.translate.instant('Legal document attached'));
        }
        this.isLoading = false;
        this.selectedDocument = null;
        this.selectedDocumentName = '';
        this.loadData();
        this.closeModal();
    }

    openDocument(item: LegalEntity) {
        if (!item.documentUrl) {
            this.toastr.info(this.translate.instant('No legal document attached'));
            return;
        }
        this.openDocumentUrl(item.documentUrl);
    }

    openDocumentUrl(url: string) {
        this.service.downloadDocument(url).subscribe({
            next: (blob) => {
                const objectUrl = URL.createObjectURL(blob);
                window.open(objectUrl, '_blank', 'noopener');
                setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
            },
            error: (err: any) => {
                console.error('Failed to open legal document', err);
                this.toastr.error(this.translate.instant('Could not open the legal document'));
            }
        });
    }

    openDeleteConfirmationDialog(item: LegalEntity): void {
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

    delete(item: LegalEntity) {
        if (item.id) {
            this.service.delete(item.id).subscribe({
                next: () => this.loadData(),
                error: (err: any) => console.error('Failed to delete', err)
            });
        }
    }
}
