
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdmissionsService, InterviewDTO } from '../../services/admissions.service';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { SearchableTableComponent } from '../../../../utilities/components/searchable-table/searchable-table.component';
import { WindowModalComponent } from '../../../../utilities/components/window-modal/window-modal.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
// Utilities
import { PaginationSearchAndSort } from '../../../../utilities/PaginationSearchAndSort';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../../utilities/interfaces/CreateButtonInterface';
import { TableDataItemInterface } from '../../../../utilities/interfaces/TableDataItemInterface';

@Component({
    selector: 'app-interview-management',
    templateUrl: './interview-management.component.html',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        BreadcrumbComponent,
        SearchableTableComponent,
        WindowModalComponent,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatOptionModule,
        MatDatepickerModule,
        MatNativeDateModule
    ]
})
export class InterviewManagementComponent extends PaginationSearchAndSort implements OnInit {

    private service = inject(AdmissionsService);
    private fb = inject(FormBuilder);

    interviewForm!: FormGroup;

    // For Score Modal
    scoreModalOpen = false;
    selectedInterview: InterviewDTO | null = null;
    scoreForm!: FormGroup;

    tableColumnHeaders: TableColumnHeader[] = [
        { header: 'Applicant', value: 'applicantName' },
        { header: 'Program', value: 'programName' },
        { header: 'Date', value: 'date' },
        { header: 'Interviewer', value: 'interviewer' },
        { header: 'Score', value: 'score' },
        { header: 'Status', value: 'status' }
    ];

    createButton: CreateButtonInterface[] = [{
        label: "Schedule Interview",
        icon: "add_circle",
        modalId: "SCHEDULE_INTERVIEW",
        function: () => {
            this.openScheduleModal();
        }
    }];

    tableActions: TableActionInterface[] = [
        {
            label: "Score",
            icon: "star",
            color: "accent",
            function: (data: TableDataItemInterface) => {
                this.openScoreModal(data as unknown as InterviewDTO);
            },
        }
    ];

    constructor() {
        super();
        this.interviewForm = this.fb.group({
            applicantId: ['', Validators.required],
            date: ['', Validators.required],
            interviewer: ['', Validators.required],
            location: ['Online']
        });

        this.scoreForm = this.fb.group({
            score: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
            comments: ['']
        });
    }

    ngOnInit(): void {
        this.loadData();
    }

    override loadData() {
        this.service.getInterviews().subscribe(data => {
            this.tableData = data.map(i => ({ ...i }));
            this.totalElements = data.length;
        });
    }

    // Schedule Modal
    openScheduleModal() {
        this.modalOpen = true;
        this.modalMode = 'create';
        this.interviewForm.reset();
    }

    saveSchedule() {
        if (this.interviewForm.invalid) return;
        this.service.scheduleInterview(this.interviewForm.value).subscribe(() => {
            this.closeModal();
            this.loadData();
        });
    }

    closeModal() {
        this.modalOpen = false;
        this.scoreModalOpen = false;
    }

    // Score Modal
    openScoreModal(interview: InterviewDTO) {
        this.selectedInterview = interview;
        this.scoreModalOpen = true;
        this.scoreForm.reset();
        if (interview.score) {
            this.scoreForm.patchValue({ score: interview.score });
        }
    }

    saveScore() {
        if (this.scoreForm.invalid || !this.selectedInterview) return;
        this.service.saveInterviewScore(
            this.selectedInterview.id,
            this.scoreForm.get('score')?.value,
            this.scoreForm.get('comments')?.value
        ).subscribe(() => {
            this.closeModal();
            this.loadData();
        });
    }
}
