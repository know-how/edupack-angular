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
import { PaymentAllocationService } from '../services/billing.service';
import { PaymentAllocation } from '../interfaces/billing.interfaces';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
    selector: 'app-payment-allocations',
    standalone: true,
    imports: [
        CommonModule, FormsModule, ReactiveFormsModule,
        DataGridComponent, FormCardComponent, FormSectionComponent, FormActionsComponent,
        BreadcrumbComponent, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule
    ],
    templateUrl: './payment-allocations.component.html',
    styleUrl: './payment-allocations.component.scss'
})
export class PaymentAllocationsComponent implements OnInit {
    private readonly cdr = inject(ChangeDetectorRef);

    isModalOpen = false;
    allocations: PaymentAllocation[] = [];
    allocationForm: FormGroup;
    isLoading = false;

    totalElements = 0;
    pageSize = 10;
    pageIndex = 0;
    searchQuery = '';
    currentSort: string[] = ['id', 'asc'];
    private readonly searchSubject = new Subject<string>();

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Allocate Payment', icon: 'add', modalId: 'create', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'allocationNumber', header: 'Allocation No.' },
        { value: 'studentAccount.accountNumber', header: 'Account' },
        { value: 'paymentMethod', header: 'Method' },
        { value: 'paymentDate', header: 'Date' },
        { value: 'amount', header: 'Amount' },
        { value: 'journalEntry.entryNumber', header: 'Journal' }
    ];

    filterFields: TableFilterField[] = [
        { name: 'allocationNumber', label: 'Allocation No.', type: 'text', colSpan: 'col-md-4' },
        { name: 'paymentMethod', label: 'Method', type: 'select', options: [
            { label: 'Cash', value: 'CASH' },
            { label: 'Bank Transfer', value: 'BANK_TRANSFER' },
            { label: 'POS', value: 'POS' },
            { label: 'EcoCash', value: 'ECOCASH' }
        ], colSpan: 'col-md-3' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteAllocation(row) }
    ];

    constructor(
        private service: PaymentAllocationService,
        private notificationService: NotificationService,
        private fb: FormBuilder
    ) {
        this.allocationForm = this.fb.group({
            studentAccountId: [null, Validators.required],
            invoiceId: [null],
            paymentMethod: ['CASH', Validators.required],
            paymentDate: [new Date().toISOString().slice(0, 10)],
            currency: ['USD'],
            amount: [null, Validators.required],
            sourceDocumentType: [null],
            sourceDocumentId: [null],
            notes: ['']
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
                this.allocations = page.content;
                this.totalElements = page.totalElements;
                this.pageSize = page.size;
                this.pageIndex = page.number;
                this.isLoading = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to load payment allocations', err);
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
        this.allocationForm.reset({
            paymentMethod: 'CASH', currency: 'USD', paymentDate: new Date().toISOString().slice(0, 10)
        });
        this.isModalOpen = true;
        this.cdr.markForCheck();
    }

    closeModal(): void {
        this.isModalOpen = false;
        this.cdr.markForCheck();
    }

    allocatePayment(): void {
        if (this.allocationForm.invalid) return;
        const value = this.allocationForm.value;
        this.service.create({
            ...value,
            sourceDocumentType: value.sourceDocumentType || null,
            sourceDocumentId: value.sourceDocumentId || null
        }).subscribe({
            next: () => {
                this.notificationService.showSuccess('Payment allocated and journal posted');
                this.loadData();
                this.closeModal();
            },
            error: (err: unknown) => {
                console.error('Failed to allocate payment', err);
                this.notificationService.showError('Could not allocate payment');
            }
        });
    }

    deleteAllocation(allocation: PaymentAllocation): void {
        if (confirm(`Are you sure you want to delete allocation ${allocation.allocationNumber}?`) && allocation.id) {
            this.service.delete(allocation.id).subscribe({
                next: () => this.loadData(),
                error: (err: unknown) => console.error('Failed to delete allocation', err)
            });
        }
    }
}
