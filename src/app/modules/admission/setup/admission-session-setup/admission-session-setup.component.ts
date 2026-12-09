import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

// Utilities
import { PaginationSearchAndSort } from '../../../../utilities/PaginationSearchAndSort';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../../utilities/interfaces/CreateButtonInterface';
import { TableDataItemInterface } from '../../../../utilities/interfaces/TableDataItemInterface';
import { DataGridComponent } from '../../../../shared/ui/data-grid/data-grid.component';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { WindowModalComponent } from '../../../../utilities/components/window-modal/window-modal.component';
import { TableFilterField } from '../../../../utilities/interfaces/TableFilterField';

// Services
import { AdmissionsService } from '../../services/admissions.service';
import { AdmissionSession, AdmissionAcademicYear } from '../../interfaces/admission-session.interface';

@Component({
    selector: 'app-admission-session-setup',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatCardModule,
        MatButtonModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatOptionModule,
        MatIconModule,
        MatDatepickerModule,
        MatNativeDateModule,
        DataGridComponent,
        BreadcrumbComponent,
        WindowModalComponent
    ],
    templateUrl: './admission-session-setup.component.html',
    styleUrl: './admission-session-setup.component.scss'
})
export class AdmissionSessionSetupComponent extends PaginationSearchAndSort implements OnInit {
    private admissionService = inject(AdmissionsService);
    private fb = inject(FormBuilder);

    sessionForm!: FormGroup;
    sessions: AdmissionSession[] = [];
    academicYears: AdmissionAcademicYear[] = [];

    tableColumnHeaders: TableColumnHeader[] = [
        { header: 'Session Name', value: 'name' },
        { header: 'Start Date', value: 'startDate' },
        { header: 'End Date', value: 'endDate' },
        { header: 'Status', value: 'status' }
    ];

    filterFields: TableFilterField[] = [
        { name: 'name', label: 'Session Name', type: 'text', colSpan: 'col-md-5' },
        { name: 'startDate', label: 'Start Date', type: 'date', colSpan: 'col-md-2' },
        { name: 'endDate', label: 'End Date', type: 'date', colSpan: 'col-md-2' },
        {
            name: 'status', label: 'Status', type: 'select', colSpan: 'col-md-3', options: [
                { label: 'Open', value: 'Open' },
                { label: 'Closed', value: 'Closed' },
                { label: 'Archived', value: 'Archived' }
            ]
        }
    ];

    tableActions: TableActionInterface[] = [
        {
            label: "Edit",
            icon: "edit",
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
                if (confirm('Are you sure you want to delete this session?')) {
                    this.deleteSession(data['id']);
                }
            },
        },
    ];

    createButton: CreateButtonInterface[] = [{
        label: "Add Session",
        icon: "add_circle",
        modalId: "CREATE_SESSION",
        function: () => {
            this.openModal();
        }
    }];

    handleBatchAction(event: { action: string, data: any[] }) {
        if (event.action === 'modify') {
            this.openModal(event.data[0]);
        } else if (event.action === 'delete') {
            if (confirm(`Are you sure you want to delete ${event.data.length} sessions?`)) {
                event.data.forEach(item => this.deleteSession(item['id']));
            }
        }
    }

    constructor() {
        super();
        this.sessionForm = this.fb.group({
            id: [null],
            name: ['', Validators.required],
            academicYearId: [null, Validators.required],
            startDate: ['', Validators.required],
            endDate: ['', Validators.required],
            applicationFeeAmount: [0],
            status: ['Open', Validators.required]
        });
    }

    ngOnInit(): void {
        this.loadData();
        // Fetch Academic Years for dropdown
        this.admissionService.getAcademicYears().subscribe(years => {
            this.academicYears = years;
        });
    }

    override loadData() {
        this.admissionService.getSessionsSearch(this.pageIndex, this.pageSize, this.searchQuery).subscribe({
            next: (response) => {
                this.tableData = response.content.map((s: any) => ({
                    ...s,
                    id: s.id
                }));
                this.totalElements = response.totalElements;
            },
            error: (err) => {
                console.error('Failed to load sessions', err);
            }
        });
    }

    openModal(data?: TableDataItemInterface) {
        this.modalOpen = true;
        this.sessionForm.reset();

        if (data) {
            this.modalMode = 'edit';
            const session = this.tableData.find(s => s['id'] === data['id']);
            if (session) {
                this.sessionForm.patchValue({
                    id: session['id'],
                    name: session['name'],
                    academicYearId: (session['academicYear'] as any)?.id,
                    startDate: this.parseDate(session['startDate']),
                    endDate: this.parseDate(session['endDate']),
                    applicationFeeAmount: session['applicationFeeAmount'],
                    status: session['status']
                });
            }
        } else {
            this.modalMode = 'create';
            this.sessionForm.patchValue({ status: 'Open', applicationFeeAmount: 0 });
        }
    }

    closeModal() {
        this.modalOpen = false;
    }

    saveSession() {
        if (this.sessionForm.invalid) return;

        const formValue = this.sessionForm.value;

        const payload = {
            ...formValue,
            startDate: this.formatDate(formValue.startDate),
            endDate: this.formatDate(formValue.endDate)
        };

        if (formValue.id) {
            this.admissionService.updateSession(formValue.id, payload).subscribe(() => {
                this.closeModal();
                this.loadData();
            });
        } else {
            this.admissionService.createSession(payload).subscribe(() => {
                this.closeModal();
                this.loadData();
            });
        }
    }

    deleteSession(id: number) {
        this.admissionService.deleteSession(id).subscribe(() => this.loadData());
    }

    private parseDate(value: any): Date | null {
        if (!value) return null;
        if (value instanceof Date) return value;
        const parts = String(value).split('/');
        if (parts.length === 3) {
            const [day, month, year] = parts.map(Number);
            return new Date(year, month - 1, day);
        }
        const parsed = new Date(value);
        return isNaN(parsed.getTime()) ? null : parsed;
    }

    private formatDate(date: any): string {
        if (!date) return '';
        const d = new Date(date);
        const day = (`0${d.getDate()}`).slice(-2);
        const month = (`0${d.getMonth() + 1}`).slice(-2);
        const year = d.getFullYear();
        return `${day}/${month}/${year}`;
    }
}
