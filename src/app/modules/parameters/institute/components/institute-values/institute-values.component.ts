import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataGridComponent } from '../../../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../../../utilities/components/window-modal/window-modal.component';
import { InstituteValueService } from '../../services/institute-value.service';
import { InstituteValue } from '../../interfaces/institute-value.interface';
import { TableColumnHeader } from '../../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../../utilities/interfaces/TableActionInterface';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ConfirmationDialogComponent } from '../../../../../utilities';
import { ToastrService } from 'ngx-toastr';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CreateButtonInterface } from '../../../../../utilities/interfaces/CreateButtonInterface';
import { BreadcrumbComponent } from '../../../../../core/layout/breadcrumb/breadcrumb.component';

@Component({
    selector: 'app-institute-values',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        DataGridComponent,
        WindowModalComponent,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        BreadcrumbComponent,
        MatDialogModule,
        TranslateModule,
        MatProgressSpinnerModule
    ],
    templateUrl: './institute-values.component.html'
})
export class InstituteValuesComponent implements OnInit {
    isModalOpen = false;
    values: InstituteValue[] = [];
    form: FormGroup;
    isEditing = false;
    isLoading = false;

    tableColumns: TableColumnHeader[] = [
        { value: 'title', header: 'Title' },
        { value: 'description', header: 'Description' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.openDeleteConfirmationDialog(row) }
    ];

    createButton: CreateButtonInterface[] = [
        { label: 'Add Value', icon: 'add', function: () => this.openCreateModal() }
    ];

    constructor(
        private service: InstituteValueService,
        private fb: FormBuilder,
        private dialog: MatDialog,
        private translate: TranslateService,
        private toastr: ToastrService
    ) {
        this.form = this.fb.group({
            id: [null],
            title: ['', Validators.required],
            description: ['', Validators.required],
            instituteId: [null]
        });
    }

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        this.isLoading = true;
        this.service.findAll().subscribe({
            next: (data: InstituteValue[]) => {
                this.values = data;
                this.isLoading = false;
            },
            error: (err: any) => {
                console.error('Failed to load institute values', err);
                this.isLoading = false;
            }
        });
    }

    openCreateModal() {
        this.isEditing = false;
        this.form.reset();
        this.isModalOpen = true;
    }

    openEditModal(item: InstituteValue) {
        this.isEditing = true;
        this.form.patchValue(item);
        this.isModalOpen = true;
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
                console.error('Failed to save value', err);
                this.toastr.error(err.error?.message || 'Failed to save');
                this.isLoading = false;
            }
        });
    }

    openDeleteConfirmationDialog(item: InstituteValue): void {
        const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
            width: '400px',
            data: {
                title: this.translate.instant("Are you sure?"),
                message: this.translate.instant(`Delete ${item.title}?`),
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

    delete(item: InstituteValue) {
        if (item.id) {
            this.service.delete(item.id).subscribe({
                next: () => this.loadData(),
                error: (err: any) => console.error('Failed to delete', err)
            });
        }
    }
}
