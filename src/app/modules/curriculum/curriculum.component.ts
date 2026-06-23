import { Component, OnInit } from '@angular/core';
import { CurriculumAnalyticsService, CurriculumAnalytics } from './services/curriculum-analytics.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-curriculum',
    templateUrl: './curriculum.component.html',
    styleUrl: './curriculum.component.scss',
    standalone: false
})
export class CurriculumComponent implements OnInit {
    analytics: CurriculumAnalytics | null = null;
    isLoading = true;

    constructor(
        private analyticsService: CurriculumAnalyticsService,
        private router: Router
    ) { }

    ngOnInit() {
        this.loadAnalytics();
    }

    loadAnalytics() {
        this.isLoading = true;
        this.analyticsService.getAnalytics().subscribe({
            next: (data) => {
                this.analytics = data;
                this.isLoading = false;
            },
            error: (err) => {
                console.error('Failed to load analytics', err);
                // Fallback for demo if backend is not yet ready or reachable
                this.analytics = {
                    totalEnrolledStudents: 0,
                    activeCourses: 0,
                    totalClasses: 0,
                    totalInstructors: 0
                };
                this.isLoading = false;
            }
        });
    }

    openWindow(path: string) {
        // Navigate relative to current route
        this.router.navigate(['curriculum', path]);
    }
}
