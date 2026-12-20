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
import { CreditNoteService } from '../services/billing.service';
import { CreditNote } from '../interfaces/billing.interfaces';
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
    selector: 'app-credit-notes',
    standalone: true,
    imports: [
        CommonModule, FormsModule, ReactiveFormsModule,
        DataGridComponent, FormCardComponent, FormSectionComponent, FormActionsComponent,
        BreadcrumbComponent, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule
    ],
    templateUrl: './credit-notes.component.html',
    styleUrl: './credit-notes.component.scss'
})
export class CreditNotesComponent implements OnInit {
    private readonly cdr = inject(ChangeDetectorRef);

    isModalOpen = false;
    notes: CreditNote[] = [];
    noteForm: FormGroup;
    isLoading = false;

    totalElements = 0;
    pageSize = 10;
    pageIndex = 0;
    searchQuery = '';
    currentSort: string[] = ['id', 'asc'];
    private readonly searchSubject = new Subject<string>();

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Create Credit Note', icon: 'add', modalId: 'create', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'creditNoteNumber', header: 'Note No.' },
        { value: 'studentAccount.accountNumber', header: 'Account' },
        { value: 'reason', header: 'Reason' },
        { value: 'noteDate', header: 'Date' },
        { value: 'totalAmount', header: 'Amount' },
        { value: 'status', header: 'Status', dataType: 'status' },
        { value: 'journalEntry.entryNumber', header: 'Journal' }
    ];

    filterFields: TableFilterField[] = [
        { name: 'creditNoteNumber', label: 'Note No.', type: 'text', colSpan: 'col-md-4' },
        { name: 'status', label: 'Status', type: 'select', options: [
            { label: 'Draft', value: 'DRAFT' },
            { label: 'Approved', value: 'APPROVED' },
            { label: 'Posted', value: 'POSTED' }
        ], colSpan: 'col-md-3' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Approve', icon: 'thumb_up', color: 'accent', function: (row: any) => this.approveNote(row) },
        { label: 'Post', icon: 'check', color: 'primary', function: (row: any) => this.postNote(row) },
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteNote(row) }
    ];

    constructor(
        private service: CreditNoteService,
        private notificationService: NotificationService,
        private fb: FormBuilder
    ) {
        this.noteForm = this.fb.group({
            studentAccountId: [null, Validators.required],
            invoiceId: [null],
            reason: ['CORRECTION', Validators.required],
            noteDate: [new Date().toISOString().slice(0, 10)],
            currency: ['USD'],
            totalAmount: [null, Validators.required]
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
                this.notes = page.content;
                this.totalElements = page.totalElements;
                this.pageSize = page.size;
                this.pageIndex = page.number;
                this.isLoading = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to load credit notes', err);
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
        this.noteForm.reset({
            reason: 'CORRECTION', currency: 'USD', noteDate: new Date().toISOString().slice(0, 10)
        });
        this.isModalOpen = true;
        this.cdr.markForCheck();
    }

    closeModal(): void {
        this.isModalOpen = false;
        this.cdr.markForCheck();
    }

    saveNote(): void {
        if (this.noteForm.invalid) return;
        this.service.create(this.noteForm.value).subscribe({
            next: () => {
                this.notificationService.showSuccess('Credit note created as DRAFT');
                this.loadData();
                this.closeModal();
            },
            error: (err: unknown) => {
                console.error('Failed to create credit note', err);
                this.notificationService.showError('Could not create credit note');
            }
        });
    }

    approveNote(note: CreditNote): void {
        if (!note.id) return;
        this.service.approve(note.id).subscribe({
            next: () => {
                this.notificationService.showSuccess(`Credit note ${note.creditNoteNumber} approved`);
                this.loadData();
            },
            error: (err: unknown) => {
                console.error('Failed to approve credit note', err);
                this.notificationService.showError('Could not approve credit note');
            }
        });
    }

    postNote(note: CreditNote): void {
        if (!note.id) return;
        if (confirm(`Post credit note ${note.creditNoteNumber}? This posts its journal (DR revenue, CR AR).`)) {
            this.service.post(note.id).subscribe({
                next: () => {
                    this.notificationService.showSuccess(`Credit note ${note.creditNoteNumber} posted`);
                    this.loadData();
                },
                error: (err: unknown) => {
                    console.error('Failed to post credit note', err);
                    this.notificationService.showError('Could not post credit note');
                }
            });
        }
    }

    deleteNote(note: CreditNote): void {
        if (confirm(`Are you sure you want to delete credit note ${note.creditNoteNumber}?`) && note.id) {
            this.service.delete(note.id).subscribe({
                next: () => this.loadData(),
                error: (err: unknown) => console.error('Failed to delete credit note', err)
            });
        }
    }
}
