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

// Utilities
import { PaginationSearchAndSort } from '../../../../utilities/PaginationSearchAndSort';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../../utilities/interfaces/CreateButtonInterface';
import { TableDataItemInterface } from '../../../../utilities/interfaces/TableDataItemInterface';
import { SearchableTableComponent } from '../../../../utilities/components/searchable-table/searchable-table.component';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { WindowModalComponent } from '../../../../utilities/components/window-modal/window-modal.component';
import { TableFilterField } from '../../../../utilities/interfaces/TableFilterField';

// Services
import { AdmissionsService } from '../../services/admissions.service';
import { ProgramQuota } from '../../interfaces/admission-quota.interface';
import { AdmissionProgram } from '../../interfaces/admission-program.interface';
import { AdmissionSession } from '../../interfaces/admission-session.interface';

@Component({
    selector: 'app-quotas-setup',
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
        SearchableTableComponent,
        BreadcrumbComponent,
        WindowModalComponent
    ],
    templateUrl: './quotas-setup.component.html',
    styleUrl: './quotas-setup.component.scss'
})
export class QuotasSetupComponent extends PaginationSearchAndSort implements OnInit {
    private admissionService = inject(AdmissionsService);
    private fb = inject(FormBuilder);

    quotaForm!: FormGroup;
    admissionPrograms: AdmissionProgram[] = [];
    sessions: AdmissionSession[] = [];

    tableColumnHeaders: TableColumnHeader[] = [
        { header: 'Program', value: 'program.name' },
        { header: 'Session', value: 'session.name' },
        { header: 'Total Seats', value: 'totalSeats' },
        { header: 'Reserved', value: 'reservedSeats' },
        { header: 'Waiting Limit', value: 'waitlistLimit' }
    ];

    filterFields: TableFilterField[] = [
        { name: 'program.name', label: 'Program', type: 'text', colSpan: 'col-md-5' },
        { name: 'session.name', label: 'Session', type: 'text', colSpan: 'col-md-4' },
        { name: 'totalSeats', label: 'Total Seats', type: 'text', colSpan: 'col-md-3' }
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
                if (confirm('Are you sure you want to delete this quota?')) {
                    this.deleteQuota(data['id']);
                }
            },
        }
    ];

    createButton: CreateButtonInterface[] = [{
        label: "Add Quota",
        icon: "add_circle",
        modalId: "CREATE_QUOTA",
        function: () => {
            this.openModal();
        }
    }];

    handleBatchAction(event: { action: string, data: any[] }) {
        if (event.action === 'modify') {
            this.openModal(event.data[0]);
        } else if (event.action === 'delete') {
            if (confirm(`Are you sure you want to delete ${event.data.length} quotas?`)) {
                event.data.forEach(item => this.deleteQuota(item['id']));
            }
        }
    }

    constructor() {
        super();
        this.quotaForm = this.fb.group({
            id: [null],
            programId: [null, Validators.required],
            sessionId: [null, Validators.required],
            totalSeats: [0, [Validators.required, Validators.min(0)]],
            reservedSeats: [0, [Validators.required, Validators.min(0)]],
            waitlistLimit: [0, [Validators.required, Validators.min(0)]]
        });
    }

    ngOnInit(): void {
        this.loadData();
        this.loadDependencies();
    }

    override loadData() {
        this.admissionService.getQuotasSearch(this.pageIndex, this.pageSize, this.searchQuery).subscribe({
            next: (response) => {
                this.tableData = response.content.map((q: any) => ({
                    ...q,
                    id: q.id,
                    'program.name': q.program?.program?.name || 'N/A',
                    'session.name': q.session?.name || 'N/A'
                }));
                this.totalElements = response.totalElements;
            },
            error: (err) => {
                console.error('Failed to load quotas', err);
            }
        });
    }

    loadDependencies() {
        this.admissionService.getPrograms().subscribe(programs => this.admissionPrograms = programs);
        this.admissionService.getSessions().subscribe(sessions => this.sessions = sessions);
    }

    openModal(data?: TableDataItemInterface) {
        this.modalOpen = true;
        this.quotaForm.reset({
            totalSeats: 0,
            reservedSeats: 0,
            waitlistLimit: 0
        });

        if (data) {
            this.modalMode = 'edit';
            const quotaId = data['id'];
            // Ideally we should find the quota object from this.tableData or fetch it.
            // Since tableData has flattened keys, let's find the original object if possible or just use data properties if they match.
            // Assuming data contains all fields.
            this.quotaForm.patchValue({
                id: quotaId,
                programId: data['program']?.id, // NOTE: Check if tableData preserves full objects or just flat values.
                sessionId: data['session']?.id,
                totalSeats: data['totalSeats'],
                reservedSeats: data['reservedSeats'],
                waitlistLimit: data['waitlistLimit']
            });

            // Re-find from scratch to be safe if tableData is flattened
            const original = this.tableData.find(d => d['id'] === quotaId);
            if (original) {
                this.quotaForm.patchValue({
                    id: original['id'],
                    programId: original['program']?.id,
                    sessionId: original['session']?.id,
                    totalSeats: original['totalSeats'],
                    reservedSeats: original['reservedSeats'],
                    waitlistLimit: original['waitlistLimit']
                });
            }

        } else {
            this.modalMode = 'create';
        }
    }

    closeModal() {
        this.modalOpen = false;
    }

    saveQuota() {
        if (this.quotaForm.invalid) return;

        const formValue = this.quotaForm.value;
        // Payload needs to match what backend expects.
        // Based on programs-setup.component.ts: programId is sent.
        const payload = {
            ...formValue
        };

        if (formValue.id) {
            this.admissionService.updateQuota(formValue.id, payload).subscribe(() => {
                this.closeModal();
                this.loadData();
            });
        } else {
            this.admissionService.createQuota(payload).subscribe(() => {
                this.closeModal();
                this.loadData();
            });
        }
    }

    deleteQuota(id: number) {
        this.admissionService.deleteQuota(id).subscribe(() => this.loadData());
    }
}
