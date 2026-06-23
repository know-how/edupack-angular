import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ExamManagementExamService } from '../services/exam-management-exam.service';

interface ExamAnalytics {
    totalExams: number;
    scheduledExams: number;
    ongoingExams: number;
    completedExams: number;
}

@Component({
    selector: 'app-exam-management',
    templateUrl: './exam-management.component.html',
    styleUrl: './exam-management.component.scss',
    standalone: false
})
export class ExamManagementComponent implements OnInit {
    private router = inject(Router);
    private examService = inject(ExamManagementExamService);

    analytics: ExamAnalytics | null = null;
    isLoading = true;

    ngOnInit() {
        this.loadAnalytics();
    }

    loadAnalytics() {
        this.isLoading = true;
        this.examService.findAll().subscribe({
            next: (exams: any) => {
                this.analytics = {
                    totalExams: exams.length,
                    scheduledExams: exams.filter((e: any) => e.status === 'SCHEDULED').length,
                    ongoingExams: exams.filter((e: any) => e.status === 'ONGOING').length,
                    completedExams: exams.filter((e: any) => e.status === 'COMPLETED').length
                };
                this.isLoading = false;
            },
            error: (err) => {
                console.error('Failed to load analytics', err);
                this.analytics = {
                    totalExams: 0,
                    scheduledExams: 0,
                    ongoingExams: 0,
                    completedExams: 0
                };
                this.isLoading = false;
            }
        });
    }

    openWindow(path: string) {
        this.router.navigate(['exam-management', path]);
    }
}
