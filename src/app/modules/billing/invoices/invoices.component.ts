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
import { InvoiceService } from '../services/billing.service';
import { Invoice, InvoiceLine, InvoicePreview, GenerateInvoicePayload } from '../interfaces/billing.interfaces';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { NotificationService } from '../../../core/services/notification.service';
import { CostCenterOption, FinanceReferenceService, FiscalYearOption } from '../../finance-shared/finance-reference.service';

interface DraftLine { lineType: string; description: string; quantity: number; unitAmount: number; costCenterId: number | null; }

@Component({
    selector: 'app-invoices',
    standalone: true,
    imports: [
        CommonModule, FormsModule, ReactiveFormsModule,
        DataGridComponent, FormCardComponent, FormSectionComponent, FormActionsComponent, DrawerComponent,
        BreadcrumbComponent, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSelectModule
    ],
    templateUrl: './invoices.component.html',
    styleUrl: './invoices.component.scss'
})
export class InvoicesComponent implements OnInit {
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly reference = inject(FinanceReferenceService);

    fiscalYears: FiscalYearOption[] = [];
    costCenters: CostCenterOption[] = [];

    isModalOpen = false;
    drawerOpen = false;
    invoices: Invoice[] = [];
    invoiceLines: InvoiceLine[] = [];
    selectedInvoice: Invoice | null = null;
    invoiceForm: FormGroup;
    lines: DraftLine[] = [];
    isLoading = false;

    generateModalOpen = false;
    generateForm: FormGroup;
    preview: InvoicePreview | null = null;
    previewLoading = false;
    generating = false;

    totalElements = 0;
    pageSize = 10;
    pageIndex = 0;
    searchQuery = '';
    currentSort: string[] = ['id', 'asc'];
    private readonly searchSubject = new Subject<string>();

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Create Invoice', icon: 'add', modalId: 'create', function: () => { } },
        { label: 'Generate From Structure', icon: 'receipt_long', modalId: 'generate', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'invoiceNumber', header: 'Invoice No.' },
        { value: 'studentAccount.accountNumber', header: 'Account' },
        { value: 'feeStructure.name', header: 'Fee Structure' },
        { value: 'invoiceDate', header: 'Date' },
        { value: 'dueDate', header: 'Due' },
        { value: 'totalAmount', header: 'Total' },
        { value: 'totalPaid', header: 'Paid' },
        { value: 'status', header: 'Status', dataType: 'status' }
    ];

    filterFields: TableFilterField[] = [
        { name: 'invoiceNumber', label: 'Invoice No.', type: 'text', colSpan: 'col-md-4' },
        { name: 'status', label: 'Status', type: 'select', options: [
            { label: 'Draft', value: 'DRAFT' },
            { label: 'Issued', value: 'ISSUED' },
            { label: 'Partially Paid', value: 'PARTIALLY_PAID' },
            { label: 'Paid', value: 'PAID' },
            { label: 'Credited', value: 'CREDITED' }
        ], colSpan: 'col-md-3' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Details', icon: 'visibility', color: 'accent', function: (row: any) => this.openDetailsDrawer(row) },
        { label: 'Issue & Post', icon: 'check', color: 'primary', function: (row: any) => this.issueInvoice(row) },
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteInvoice(row) }
    ];

    constructor(
        private service: InvoiceService,
        private notificationService: NotificationService,
        private fb: FormBuilder
    ) {
        this.generateForm = this.fb.group({
            studentAccountId: [null, Validators.required],
            fiscalYearId: [null, Validators.required],
            invoiceDate: [new Date().toISOString().slice(0, 10), Validators.required],
            dueDate: [''],
            issue: [false]
        });
        this.invoiceForm = this.fb.group({
            studentAccountId: [null, Validators.required],
            billingRunId: [null],
            fiscalYearId: [null, Validators.required],
            invoiceDate: [new Date().toISOString().slice(0, 10)],
            dueDate: [''],
            currency: ['USD'],
            taxTotal: [0],
            lineType: ['TUITION'],
            lineDescription: [''],
            quantity: [1],
            unitAmount: [null],
            lineCostCenterId: [null]
        });
    }

    ngOnInit(): void {
        this.loadData();
        this.loadLookups();
        this.searchSubject.pipe(debounceTime(300), distinctUntilChanged()).subscribe(query => {
            this.searchQuery = query;
            this.pageIndex = 0;
            this.loadData();
        });
    }

    loadLookups(): void {
        this.reference.getFiscalYears().subscribe({
            next: rows => { this.fiscalYears = rows ?? []; this.cdr.markForCheck(); },
            error: () => { this.fiscalYears = []; }
        });
        this.reference.getCostCenters().subscribe({
            next: rows => { this.costCenters = rows ?? []; this.cdr.markForCheck(); },
            error: () => { this.costCenters = []; }
        });
    }

    private defaultFiscalYearId(): number | null {
        const openYear = this.fiscalYears.find(fy => (fy.status || '').toUpperCase() === 'OPEN')
            ?? this.fiscalYears[0];
        return openYear?.id ?? null;
    }

    loadData(): void {
        this.isLoading = true;
        this.service.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
            next: (page) => {
                this.invoices = page.content;
                this.totalElements = page.totalElements;
                this.pageSize = page.size;
                this.pageIndex = page.number;
                this.isLoading = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to load invoices', err);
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

    openCreateModal(action?: string): void {
        if (action === 'generate') {
            this.openGenerateModal();
            return;
        }
        this.invoiceForm.reset({
            fiscalYearId: this.defaultFiscalYearId(),
            currency: 'USD', taxTotal: 0, quantity: 1, lineType: 'TUITION',
            lineCostCenterId: null,
            invoiceDate: new Date().toISOString().slice(0, 10)
        });
        this.lines = [];
        this.isModalOpen = true;
        this.cdr.markForCheck();
    }

    closeModal(): void {
        this.isModalOpen = false;
        this.cdr.markForCheck();
    }

    openGenerateModal(): void {
        const today = new Date();
        const due = new Date(today.getTime() + 30 * 86400000).toISOString().slice(0, 10);
        this.generateForm.reset({
            studentAccountId: null,
            fiscalYearId: this.defaultFiscalYearId(),
            invoiceDate: today.toISOString().slice(0, 10),
            dueDate: due,
            issue: false
        });
        this.preview = null;
        this.generateModalOpen = true;
        this.cdr.markForCheck();
    }

    closeGenerateModal(): void {
        this.generateModalOpen = false;
        this.preview = null;
        this.cdr.markForCheck();
    }

    loadPreview(): void {
        const f = this.generateForm.value;
        if (!f.studentAccountId || !f.fiscalYearId) return;
        this.previewLoading = true;
        this.service.previewFromStructure(Number(f.studentAccountId), Number(f.fiscalYearId), f.invoiceDate || undefined).subscribe({
            next: (preview) => {
                this.preview = preview;
                this.previewLoading = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to preview invoice', err);
                this.previewLoading = false;
                this.notificationService.showError('Could not preview fee structure invoice');
                this.cdr.markForCheck();
            }
        });
    }

    generateInvoice(): void {
        if (this.generateForm.invalid || this.generating) return;
        const f = this.generateForm.value;
        const payload: GenerateInvoicePayload = {
            fiscalYearId: Number(f.fiscalYearId),
            invoiceDate: f.invoiceDate,
            dueDate: f.dueDate || null,
            issue: !!f.issue
        };
        this.generating = true;
        this.service.generateFromStructure(Number(f.studentAccountId), payload).subscribe({
            next: (invoice) => {
                this.generating = false;
                this.notificationService.showSuccess(`Invoice ${invoice.invoiceNumber} ${invoice.status === 'ISSUED' ? 'generated & posted' : 'generated as DRAFT'}`);
                this.closeGenerateModal();
                this.loadData();
            },
            error: (err: unknown) => {
                console.error('Failed to generate invoice', err);
                this.generating = false;
                this.notificationService.showError('Could not generate invoice from fee structure');
                this.cdr.markForCheck();
            }
        });
    }

    addLine(): void {
        const f = this.invoiceForm.value;
        if (!f.lineDescription || f.unitAmount == null) return;
        this.lines.push({
            lineType: f.lineType,
            description: f.lineDescription,
            quantity: f.quantity || 1,
            unitAmount: f.unitAmount,
            costCenterId: f.lineCostCenterId ?? null
        });
        this.invoiceForm.patchValue({ lineDescription: '', unitAmount: null, quantity: 1, lineCostCenterId: null });
    }

    removeLine(index: number): void {
        this.lines.splice(index, 1);
    }

    saveInvoice(): void {
        if (this.invoiceForm.invalid || this.lines.length === 0) return;
        const f = this.invoiceForm.value;
        const payload = {
            studentAccountId: f.studentAccountId,
            billingRunId: f.billingRunId,
            fiscalYearId: f.fiscalYearId,
            invoiceDate: f.invoiceDate,
            dueDate: f.dueDate,
            currency: f.currency,
            taxTotal: f.taxTotal,
            lines: this.lines.map(l => ({
                lineType: l.lineType, description: l.description,
                quantity: l.quantity, unitAmount: l.unitAmount,
                costCenterId: l.costCenterId
            }))
        };
        this.service.create(payload).subscribe({
            next: () => {
                this.notificationService.showSuccess('Invoice created as DRAFT');
                this.loadData();
                this.closeModal();
            },
            error: (err: unknown) => {
                console.error('Failed to create invoice', err);
                this.notificationService.showError('Could not create invoice');
            }
        });
    }

    openDetailsDrawer(invoice: any): void {
        this.selectedInvoice = invoice as Invoice;
        this.drawerOpen = true;
        this.invoiceLines = [];
        this.cdr.markForCheck();
        if (invoice?.id) {
            this.service.lines(invoice.id).subscribe({
                next: (lines) => {
                    this.invoiceLines = lines;
                    this.cdr.markForCheck();
                },
                error: () => { this.invoiceLines = []; }
            });
        }
    }

    closeDetailsDrawer(): void {
        this.drawerOpen = false;
        this.selectedInvoice = null;
        this.invoiceLines = [];
    }

    issueInvoice(invoice: Invoice): void {
        if (!invoice.id) return;
        if (confirm(`Issue and post invoice ${invoice.invoiceNumber}? This posts its journal (DR AR, CR revenue).`)) {
            this.service.issue(invoice.id).subscribe({
                next: () => {
                    this.notificationService.showSuccess(`Invoice ${invoice.invoiceNumber} issued & posted`);
                    this.loadData();
                    this.closeDetailsDrawer();
                },
                error: (err: unknown) => {
                    console.error('Failed to issue invoice', err);
                    this.notificationService.showError('Could not issue invoice');
                }
            });
        }
    }

    deleteInvoice(invoice: Invoice): void {
        if (confirm(`Are you sure you want to delete invoice ${invoice.invoiceNumber}?`) && invoice.id) {
            this.service.delete(invoice.id).subscribe({
                next: () => this.loadData(),
                error: (err: unknown) => console.error('Failed to delete invoice', err)
            });
        }
    }
}

