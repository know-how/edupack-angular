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
import { DrawerComponent } from '../../../shared/ui/drawer/drawer.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { ReceiptingService } from '../services/receipting.service';
import { Receipt, ReceiptAllocation } from '../interfaces/receipt.interfaces';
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
    selector: 'app-receipts',
    standalone: true,
    imports: [
        CommonModule, FormsModule, ReactiveFormsModule,
        DataGridComponent, FormCardComponent, FormSectionComponent, FormActionsComponent, DrawerComponent,
        BreadcrumbComponent, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule
    ],
    templateUrl: './receipts.component.html',
    styleUrl: './receipts.component.scss'
})
export class ReceiptsComponent implements OnInit {
    private readonly cdr = inject(ChangeDetectorRef);

    isModalOpen = false;
    drawerOpen = false;
    receipts: Receipt[] = [];
    allocations: ReceiptAllocation[] = [];
    selectedReceipt: Receipt | null = null;
    receiptForm: FormGroup;
    isLoading = false;

    totalElements = 0;
    pageSize = 10;
    pageIndex = 0;
    searchQuery = '';
    currentSort: string[] = ['id', 'asc'];
    private readonly searchSubject = new Subject<string>();

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Capture Receipt', icon: 'add', modalId: 'create', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'receiptNumber', header: 'Receipt No.' },
        { value: 'studentAccount.accountNumber', header: 'Account' },
        { value: 'studentAccount.student.name', header: 'Student' },
        { value: 'receiptDate', header: 'Date' },
        { value: 'paymentMethod', header: 'Method' },
        { value: 'totalAmount', header: 'Amount' },
        { value: 'journalEntry.entryNumber', header: 'Journal' },
        { value: 'status', header: 'Status', dataType: 'status' }
    ];

    filterFields: TableFilterField[] = [
        { name: 'receiptNumber', label: 'Receipt No.', type: 'text', colSpan: 'col-md-4' },
        { name: 'status', label: 'Status', type: 'select', options: [
            { label: 'Posted', value: 'POSTED' },
            { label: 'Cancelled', value: 'CANCELLED' }
        ], colSpan: 'col-md-3' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Details', icon: 'visibility', color: 'accent', function: (row: any) => this.openDetailsDrawer(row) },
        { label: 'Cancel', icon: 'close', color: 'warn', function: (row: any) => this.cancelReceipt(row) }
    ];

    constructor(
        private service: ReceiptingService,
        private notificationService: NotificationService,
        private fb: FormBuilder
    ) {
        this.receiptForm = this.fb.group({
            studentAccountId: [null, Validators.required],
            invoiceId: [null],
            payerName: [''],
            receiptDate: [new Date().toISOString().slice(0, 10)],
            currency: ['USD'],
            totalAmount: [null, Validators.required],
            paymentMethod: ['CASH', Validators.required],
            paymentReference: [''],
            bankDepositAccount: [''],
            remarks: ['']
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
                this.receipts = page.content;
                this.totalElements = page.totalElements;
                this.pageSize = page.size;
                this.pageIndex = page.number;
                this.isLoading = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to load receipts', err);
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

    openCaptureModal(): void {
        this.receiptForm.reset({
            currency: 'USD', paymentMethod: 'CASH', receiptDate: new Date().toISOString().slice(0, 10)
        });
        this.isModalOpen = true;
        this.cdr.markForCheck();
    }

    closeModal(): void {
        this.isModalOpen = false;
        this.cdr.markForCheck();
    }

    captureReceipt(): void {
        if (this.receiptForm.invalid) return;
        const value = this.receiptForm.value;
        this.service.capture({
            studentAccountId: value.studentAccountId,
            invoiceId: value.invoiceId || null,
            payerName: value.payerName || null,
            receiptDate: value.receiptDate,
            currency: value.currency,
            totalAmount: value.totalAmount,
            paymentMethod: value.paymentMethod,
            paymentReference: value.paymentReference || null,
            bankDepositAccount: value.bankDepositAccount || null,
            remarks: value.remarks || null
        }).subscribe({
            next: (receipt) => {
                this.notificationService.showSuccess(`Receipt ${receipt.receiptNumber} captured & journal posted`);
                this.loadData();
                this.closeModal();
            },
            error: (err: unknown) => {
                console.error('Failed to capture receipt', err);
                this.notificationService.showError('Could not capture receipt');
            }
        });
    }

    openDetailsDrawer(receipt: any): void {
        this.selectedReceipt = receipt as Receipt;
        this.drawerOpen = true;
        this.allocations = [];
        this.cdr.markForCheck();
        if (receipt?.id) {
            this.service.allocations(receipt.id).subscribe({
                next: (allocs) => {
                    this.allocations = allocs;
                    this.cdr.markForCheck();
                },
                error: () => { this.allocations = []; }
            });
        }
    }

    closeDetailsDrawer(): void {
        this.drawerOpen = false;
        this.selectedReceipt = null;
        this.allocations = [];
    }

    cancelReceipt(receipt: Receipt): void {
        if (receipt.status === 'POSTED') {
            this.notificationService.showWarning('Posted receipts cannot be cancelled');
            return;
        }
        if (confirm(`Cancel receipt ${receipt.receiptNumber}?`) && receipt.id) {
            this.service.cancel(receipt.id).subscribe({
                next: () => {
                    this.notificationService.showSuccess(`Receipt ${receipt.receiptNumber} cancelled`);
                    this.loadData();
                },
                error: (err: unknown) => {
                    console.error('Failed to cancel receipt', err);
                    this.notificationService.showError('Could not cancel receipt');
                }
            });
        }
    }
}
