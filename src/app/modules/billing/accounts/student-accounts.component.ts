import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { FormCardComponent } from '../../../shared/ui/form-card/form-card.component';
import { FormSectionComponent } from '../../../shared/ui/form-section/form-section.component';
import { FormActionsComponent } from '../../../shared/ui/form-actions/form-actions.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { StudentAccountService } from '../services/billing.service';
import { StudentAccount } from '../interfaces/billing.interfaces';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
    selector: 'app-student-accounts',
    standalone: true,
    imports: [
        CommonModule, FormsModule, ReactiveFormsModule,
        DataGridComponent, FormCardComponent, FormSectionComponent, FormActionsComponent,
        BreadcrumbComponent, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule
    ],
    templateUrl: './student-accounts.component.html',
    styleUrl: './student-accounts.component.scss'
})
export class StudentAccountsComponent implements OnInit {
    private readonly cdr = inject(ChangeDetectorRef);

    isModalOpen = false;
    accounts: StudentAccount[] = [];
    accountForm: FormGroup;
    isLoading = false;

    totalElements = 0;
    pageSize = 10;
    pageIndex = 0;
    searchQuery = '';
    currentSort: string[] = ['id', 'asc'];
    private readonly searchSubject = new Subject<string>();

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Open Account', icon: 'add', modalId: 'create', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'accountNumber', header: 'Account No.' },
        { value: 'studentId', header: 'Student ID' },
        { value: 'currency', header: 'Currency' },
        { value: 'status', header: 'Status', dataType: 'status' },
        { value: 'creditLimit', header: 'Credit Limit' }
    ];

    filterFields: TableFilterField[] = [
        { name: 'accountNumber', label: 'Account No.', type: 'text', colSpan: 'col-md-4' },
        { name: 'status', label: 'Status', type: 'select', options: [
            { label: 'Active', value: 'ACTIVE' },
            { label: 'Frozen', value: 'FROZEN' },
            { label: 'Closed', value: 'CLOSED' }
        ], colSpan: 'col-md-3' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteAccount(row) }
    ];

    constructor(private service: StudentAccountService, private fb: FormBuilder) {
        this.accountForm = this.fb.group({
            id: [null],
            studentId: [null, Validators.required],
            campusId: [null],
            currency: ['USD'],
            creditLimit: [null]
        });
    }

    ngOnInit(): void {
        this.loadData();
        this.searchSubject.pipe(debounceTime(300), distinctUntilChanged()).subscribe(query => {
            this.searchQuery = query;
            this.pageIndex = 0;
            this.loadData();
        });
    }

    loadData(): void {
        this.isLoading = true;
        this.service.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
            next: (page) => {
                this.accounts = page.content;
                this.totalElements = page.totalElements;
                this.pageSize = page.size;
                this.pageIndex = page.number;
                this.isLoading = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to load student accounts', err);
                this.isLoading = false;
                this.cdr.markForCheck();
            }
        });
    }

    onPageChange(event: PageEvent): void {
        this.pageIndex = event.pageIndex;
        this.pageSize = event.pageSize;
        this.loadData();
    }

    onSortChange(event: Sort): void {
        this.currentSort = event.direction ? [event.active, event.direction] : ['id', 'asc'];
        this.pageIndex = 0;
        this.loadData();
    }

    onSearchInput(query: string): void {
        this.searchSubject.next(query);
    }

    openCreateModal(): void {
        this.accountForm.reset({ currency: 'USD' });
        this.isModalOpen = true;
        this.cdr.markForCheck();
    }

    openEditModal(account: StudentAccount): void {
        this.accountForm.patchValue(account);
        this.isModalOpen = true;
        this.cdr.markForCheck();
    }

    closeModal(): void {
        this.isModalOpen = false;
        this.cdr.markForCheck();
    }

    saveAccount(): void {
        if (this.accountForm.invalid) return;
        const value = this.accountForm.value;
        const request = value.id
            ? this.service.update(value.id, value)
            : this.service.create(value);
        request.subscribe({
            next: () => { this.loadData(); this.closeModal(); },
            error: (err: unknown) => console.error('Failed to save account', err)
        });
    }

    deleteAccount(account: StudentAccount): void {
        if (confirm(`Are you sure you want to delete account ${account.accountNumber}?`) && account.id) {
            this.service.delete(account.id).subscribe({
                next: () => this.loadData(),
                error: (err: unknown) => console.error('Failed to delete account', err)
            });
        }
    }
}
