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
import { BillingRunService } from '../services/billing.service';
import { BillingRun } from '../interfaces/billing.interfaces';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { NotificationService } from '../../../core/services/notification.service';
import { FinanceReferenceService, FiscalYearOption } from '../../finance-shared/finance-reference.service';

@Component({
    selector: 'app-billing-runs',
    standalone: true,
    imports: [
        CommonModule, FormsModule, ReactiveFormsModule,
        DataGridComponent, FormCardComponent, FormSectionComponent, FormActionsComponent,
        BreadcrumbComponent, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule, MatIconModule
    ],
    templateUrl: './billing-runs.component.html',
    styleUrl: './billing-runs.component.scss'
})
export class BillingRunsComponent implements OnInit {
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly reference = inject(FinanceReferenceService);

    fiscalYears: FiscalYearOption[] = [];

    isModalOpen = false;
    runs: BillingRun[] = [];
    runForm: FormGroup;
    isLoading = false;

    totalElements = 0;
    pageSize = 10;
    pageIndex = 0;
    searchQuery = '';
    currentSort: string[] = ['id', 'asc'];
    private readonly searchSubject = new Subject<string>();

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Create Run', icon: 'add', modalId: 'create', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'runNumber', header: 'Run No.' },
        { value: 'runName', header: 'Name' },
        { value: 'runType', header: 'Type' },
        { value: 'runDate', header: 'Date' },
        { value: 'status', header: 'Status', dataType: 'status' },
        { value: 'summaryJson.generated', header: 'Invoices' }
    ];

    filterFields: TableFilterField[] = [
        { name: 'runNumber', label: 'Run No.', type: 'text', colSpan: 'col-md-4' },
        { name: 'status', label: 'Status', type: 'select', options: [
            { label: 'Draft', value: 'DRAFT' },
            { label: 'Completed', value: 'COMPLETED' },
            { label: 'Partial', value: 'PARTIAL' },
            { label: 'Failed', value: 'FAILED' }
        ], colSpan: 'col-md-3' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Execute', icon: 'play_arrow', color: 'primary', function: (row: any) => this.executeRun(row) },
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteRun(row) }
    ];

    constructor(
        private service: BillingRunService,
        private notificationService: NotificationService,
        private fb: FormBuilder
    ) {
        this.runForm = this.fb.group({
            runName: ['', Validators.required],
            runType: ['TUITION', Validators.required],
            fiscalYearId: [null, Validators.required],
            runDate: [new Date().toISOString().slice(0, 10)],
            academicYearId: [null],
            programId: [null]
        });
    }

    ngOnInit(): void {
        this.loadData();
        this.loadFiscalYears();
        this.searchSubject.pipe(debounceTime(300), distinctUntilChanged()).subscribe(query => {
            this.searchQuery = query;
            this.pageIndex = 0;
            this.loadData();
        });
    }

    loadFiscalYears(): void {
        this.reference.getFiscalYears().subscribe({
            next: rows => { this.fiscalYears = rows ?? []; this.cdr.markForCheck(); },
            error: () => { this.fiscalYears = []; }
        });
    }

    loadData(): void {
        this.isLoading = true;
        this.service.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
            next: (page) => {
                this.runs = page.content;
                this.totalElements = page.totalElements;
                this.pageSize = page.size;
                this.pageIndex = page.number;
                this.isLoading = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to load billing runs', err);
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
        const openYear = this.fiscalYears.find(fy => (fy.status || '').toUpperCase() === 'OPEN')
            ?? this.fiscalYears[0];
        this.runForm.reset({
            runType: 'TUITION', runDate: new Date().toISOString().slice(0, 10),
            fiscalYearId: openYear?.id ?? null
        });
        this.isModalOpen = true;
        this.cdr.markForCheck();
    }

    closeModal(): void {
        this.isModalOpen = false;
        this.cdr.markForCheck();
    }

    saveRun(executeAfter = false): void {
        if (this.runForm.invalid) {
            this.runForm.markAllAsTouched();
            this.notificationService.showError('Please complete the required billing run fields');
            return;
        }
        this.isLoading = true;
        this.service.create(this.runForm.value).subscribe({
            next: (created) => {
                if (executeAfter && created?.id) {
                    this.service.execute(created.id).subscribe({
                        next: (updated) => {
                            this.isLoading = false;
                            this.notificationService.showSuccess(
                                `Run ${updated.runNumber} ${updated.status}: ${updated.summaryJson?.['generated'] ?? 0} invoices`);
                            this.loadData();
                            this.closeModal();
                        },
                        error: (err: unknown) => {
                            this.isLoading = false;
                            console.error('Failed to execute billing run', err);
                            this.notificationService.showError('Draft saved, but execution failed');
                            this.loadData();
                            this.closeModal();
                        }
                    });
                    return;
                }
                this.isLoading = false;
                this.notificationService.showSuccess('Billing run saved as DRAFT');
                this.loadData();
                this.closeModal();
            },
            error: (err: unknown) => {
                this.isLoading = false;
                console.error('Failed to create billing run', err);
                this.notificationService.showError('Could not create billing run');
            }
        });
    }

    executeRun(run: BillingRun): void {
        if (!run.id) return;
        if (confirm(`Execute billing run ${run.runNumber}? This generates and issues one invoice per active student account.`)) {
            this.service.execute(run.id).subscribe({
                next: (updated) => {
                    this.notificationService.showSuccess(
                        `Run ${updated.runNumber} ${updated.status}: ${updated.summaryJson?.['generated'] ?? 0} invoices`);
                    this.loadData();
                },
                error: (err: unknown) => {
                    console.error('Failed to execute billing run', err);
                    this.notificationService.showError('Could not execute billing run');
                }
            });
        }
    }

    deleteRun(run: BillingRun): void {
        if (confirm(`Are you sure you want to delete billing run ${run.runNumber}?`) && run.id) {
            this.service.delete(run.id).subscribe({
                next: () => this.loadData(),
                error: (err: unknown) => console.error('Failed to delete billing run', err)
            });
        }
    }
}

