import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HostelService } from '../services/hostel.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { SearchableTableComponent } from '../../../utilities/components/searchable-table/searchable-table.component';
import { PaginationSearchAndSort } from '../../../utilities/PaginationSearchAndSort';
import { TableActionInterface, TableDataItemInterface, CreateButtonInterface } from '../../../utilities';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../../../utilities/components/confirmation-dialog/confirmation-dialog.component';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { map } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'app-hostel-category',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        BreadcrumbComponent,
        SearchableTableComponent,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule
    ],
    templateUrl: './hostel-category.component.html',
    styleUrl: './hostel-category.component.scss'
})
export class HostelCategoryComponent extends PaginationSearchAndSort implements OnInit {
    private service = inject(HostelService);
    private toastr = inject(ToastrService);
    private dialog = inject(MatDialog);
    private fb = inject(FormBuilder);

    categoryForm: FormGroup;

    tableColumnHeaders: TableColumnHeader[] = [
        { header: 'ID', value: 'id' },
        { header: 'Category Name', value: 'category' },
        { header: 'Description', value: 'description' }
    ];

    tableActions: TableActionInterface[] = [
        {
            label: "Edit",
            icon: "edit_note",
            color: "accent",
            function: (data: TableDataItemInterface) => {
                this.openModal(data);
            },
        },
        {
            label: "Delete",
            icon: "delete",
            color: "warn",
            function: (data: TableDataItemInterface) => {
                this.openDeleteConfirmationDialog(data['id'], data['category']);
            },
        },
    ];

    createButton: CreateButtonInterface[] = [{
        label: "Add Category",
        icon: "add_circle",
        modalId: "CREATECATEGORY",
        function: () => {
            this.openModal();
        }
    }];

    constructor() {
        super();
        this.categoryForm = this.fb.group({
            id: [null],
            category: ['', [Validators.required]],
            description: ['', [Validators.required]]
        });
    }

    ngOnInit() {
        this.loadData();
    }

    override loadData() {
        this.service.getCategoryPage(
            this.pageIndex,
            this.pageSize,
            this.searchQuery,
            this.currentSort
        )
            .pipe(
                map((response) => {
                    if (response && response.content) {
                        this.totalElements = response.totalElements;
                        return response.content;
                    } else {
                        this.totalElements = 0;
                        return [];
                    }
                })
            )
            .subscribe((data) => {
                this.tableData = data;
            });
    }

    saveCategory() {
        if (this.categoryForm.invalid) {
            this.toastr.error("Please fill all required fields");
            return;
        }

        const data = this.categoryForm.value;
        const request = data.id ? this.service.updateCategory(data.id, data) : this.service.createCategory(data);

        request.subscribe({
            next: () => {
                this.toastr.success(`Category successfully ${data.id ? 'updated' : 'created'}`);
                this.closeModal();
                this.loadData();
            },
            error: (error: HttpErrorResponse) => {
                this.toastr.error(error.error?.message || "Operation failed");
            }
        });
    }

    openModal(data?: TableDataItemInterface) {
        this.modalOpen = true;
        this.categoryForm.reset();
        if (data) {
            this.modalMode = 'edit';
            this.categoryForm.patchValue(data);
        } else {
            this.modalMode = 'create';
        }
    }

    closeModal() {
        this.modalOpen = false;
    }

    openDeleteConfirmationDialog(id: number, name: string): void {
        const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
            width: '400px',
            data: {
                title: "Are you sure?",
                message: `Delete ${name}?`,
                confirmButtonText: "Delete",
                cancelButtonText: "Cancel"
            }
        });
        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.service.softDeleteCategory(id).subscribe(() => {
                    this.toastr.success("Category deleted");
                    this.loadData();
                });
            }
        });
    }

    handleBatchAction(event: { action: string, data: any[] }) {
        if (event.action === 'modify') {
            this.openModal(event.data[0]);
        } else if (event.action === 'delete') {
            if (confirm(`Are you sure you want to delete ${event.data.length} categories?`)) {
                event.data.forEach(item => this.service.softDeleteCategory(item.id).subscribe());
                setTimeout(() => this.loadData(), 500);
            }
        }
    }
}
