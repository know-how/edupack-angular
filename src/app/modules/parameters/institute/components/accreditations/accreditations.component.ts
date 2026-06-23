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
import { SearchableTableComponent } from '../../../../../utilities/components/searchable-table/searchable-table.component';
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
    imports: [CommonModule, FormsModule, ReactiveFormsModule, SearchableTableComponent, WindowModalComponent, MatFormFieldModule, MatInputModule, MatButtonModule, BreadcrumbComponent, MatDialogModule, TranslateModule, MatProgressSpinnerModule],
    templateUrl: './accreditations.component.html'
})
export class AccreditationsComponent implements OnInit {
    isModalOpen = false;
    accreditations: Accreditation[] = [];
    form: FormGroup;
    isEditing = false;
    isLoading = false;

    tableColumns: TableColumnHeader[] = [
        { value: 'name', header: 'Name' },
        { value: 'issuingBody', header: 'Issuing Body' },
        { value: 'dateIssued', header: 'Date Issued' },
        { value: 'expiryDate', header: 'Expiry Date' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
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
                this.accreditations = data;
                this.isLoading = false;
            },
            error: (err: any) => {
                console.error('Failed to load accreditations', err);
                this.isLoading = false;
            }
        });
    }

    openCreateModal() {
        this.isEditing = false;
        this.form.reset();
        this.isModalOpen = true;
    }

    openEditModal(item: Accreditation) {
        this.isEditing = true;
        this.form.patchValue(item);
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }

    save() {
        if (this.form.invalid || this.isLoading) return;
        this.isLoading = true;
        const item = this.form.value;
        const request = this.isEditing ? this.service.update(item.id, item) : this.service.create(item);

        request.subscribe({
            next: () => {
                this.toastr.success(this.translate.instant(this.isEditing ? 'Updated Successfully' : 'Created Successfully'));
                this.loadData();
                this.closeModal();
                this.isLoading = false;
            },
            error: (err: any) => {
                console.error('Failed to save accreditation', err);
                this.toastr.error(err.error?.message || 'Failed to save');
                this.isLoading = false;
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
