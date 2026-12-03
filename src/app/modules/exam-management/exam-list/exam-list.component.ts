import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TableActionInterface, TableDataItemInterface } from '../../../utilities';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { ExamManagementExamService } from '../services/exam-management-exam.service';
import { ExamManagementExamInterface } from '../interfaces';
import { PaginationSearchAndSort } from '../../../utilities/PaginationSearchAndSort';
import { ConfirmationDialogComponent } from '../../../utilities/components/confirmation-dialog/confirmation-dialog.component';

@Component({
    selector: 'app-exam-list',
    templateUrl: './exam-list.component.html',
    styleUrl: './exam-list.component.scss',
    standalone: false
})
export class ExamListComponent extends PaginationSearchAndSort implements OnInit {
    private readonly examService = inject(ExamManagementExamService);
    private readonly fb = inject(FormBuilder);
    private readonly toastr = inject(ToastrService);
    private readonly dialog = inject(MatDialog);

    examForm!: FormGroup;
    override modalOpen = false;
    override modalMode: 'create' | 'edit' = 'create';

    tableColumnHeaders: TableColumnHeader[] = [
        { header: 'Title', value: 'title' },
        { header: 'Course', value: 'course' },
        { header: 'Start Time', value: 'startTime' },
        { header: 'Duration (min)', value: 'durationMinutes' },
        { header: 'Total Marks', value: 'totalMarks' },
        { header: 'Type', value: 'examType' },
        { header: 'Status', value: 'status' },
    ];

    tableActions: TableActionInterface[] = [
        {
            label: 'Edit',
            icon: 'ti-pencil',
            color: 'primary',
            function: (data: any) => this.editExam(data)
        },
        {
            label: 'Delete',
            icon: 'ti-trash',
            color: 'warn',
            function: (data: any) => this.deleteExam(data)
        }
    ];

    createButton: CreateButtonInterface[] = [
        {
            label: 'Create Exam',
            icon: 'ti-plus',
            function: () => this.openModal()
        }
    ];

    ngOnInit(): void {
        this.initializeForm();
        this.loadExams();
    }

    initializeForm(): void {
        this.examForm = this.fb.group({
            id: [null],
            title: ['', Validators.required],
            description: [''],
            startTime: ['', Validators.required],
            endTime: ['', Validators.required],
            durationMinutes: ['', [Validators.required, Validators.min(1)]],
            totalMarks: ['', [Validators.required, Validators.min(1)]],
            courseId: ['', Validators.required],
            status: ['SCHEDULED', Validators.required],
            examType: ['FINAL', Validators.required],
            venue: [''],
            documentUrl: ['']
        });
    }

    loadExams(): void {
        this.examService.findAll().subscribe({
            next: (exams: any) => {
                this.tableData = exams.map((exam: ExamManagementExamInterface) => ({
                    id: exam.id,
                    title: exam.title,
                    course: exam.courseId, // TODO: Resolve course name
                    startTime: new Date(exam.startTime).toLocaleString(),
                    durationMinutes: exam.durationMinutes,
                    totalMarks: exam.totalMarks,
                    examType: exam.examType,
                    status: exam.status,
                    active: exam.active
                }));
            },
            error: (error) => {
                this.toastr.error('Failed to load exams', 'Error');
                console.error(error);
            }
        });
    }

    openModal(): void {
        this.modalMode = 'create';
        this.examForm.reset({ status: 'SCHEDULED', examType: 'FINAL' });
        this.modalOpen = true;
    }

    closeModal(): void {
        this.modalOpen = false;
        this.examForm.reset();
    }

    createExam(): void {
        if (this.examForm.invalid) {
            return;
        }

        const examData = this.examForm.value;

        if (this.modalMode === 'create') {
            this.examService.create(examData).subscribe({
                next: () => {
                    this.toastr.success('Exam created successfully', 'Success');
                    this.closeModal();
                    this.loadExams();
                },
                error: (error) => {
                    this.toastr.error('Failed to create exam', 'Error');
                    console.error(error);
                }
            });
        } else {
            this.examService.update(examData.id, examData).subscribe({
                next: () => {
                    this.toastr.success('Exam updated successfully', 'Success');
                    this.closeModal();
                    this.loadExams();
                },
                error: (error) => {
                    this.toastr.error('Failed to update exam', 'Error');
                    console.error(error);
                }
            });
        }
    }

    editExam(exam: ExamManagementExamInterface): void {
        this.modalMode = 'edit';
        this.examForm.patchValue(exam);
        this.modalOpen = true;
    }

    deleteExam(exam: ExamManagementExamInterface): void {
        const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
            data: {
                title: 'Delete Exam',
                message: `Are you sure you want to delete "${exam.title}"?`
            }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result && exam.id) {
                this.examService.softDelete(exam.id).subscribe({
                    next: () => {
                        this.toastr.success('Exam deleted successfully', 'Success');
                        this.loadExams();
                    },
                    error: (error) => {
                        this.toastr.error('Failed to delete exam', 'Error');
                        console.error(error);
                    }
                });
            }
        });
    }
}
