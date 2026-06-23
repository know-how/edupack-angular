import { Component, OnInit, AfterViewInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Chart, registerables } from 'chart.js';
import { AdmissionsService, DashboardMetricsDTO, ActivityLogDTO } from '../services/admissions.service';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';

@Component({
    selector: 'app-admission-dashboard',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule, BreadcrumbComponent],
    templateUrl: './admission-dashboard.component.html',
    styleUrls: ['./admission-dashboard.component.scss']
})
export class AdmissionDashboardComponent implements OnInit, AfterViewInit {

    private service = inject(AdmissionsService);

    metrics: DashboardMetricsDTO = {
        totalApplicants: 0,
        underReview: 0,
        interviewsScheduled: 0,
        offersSent: 0
    };

    activities: ActivityLogDTO[] = [];

    constructor() {
        Chart.register(...registerables);
    }

    ngOnInit(): void {
        this.loadMetrics();
        this.loadActivity();
        this.loadFunnelData();
    }

    ngAfterViewInit(): void {
        this.initTrendChart();
    }

    loadMetrics() {
        this.service.getDashboardMetrics().subscribe({
            next: (data) => this.metrics = data,
            error: () => console.warn('Could not load metrics')
        });
    }

    loadActivity() {
        this.service.getRecentActivity().subscribe({
            next: (data) => this.activities = data,
            error: () => console.warn('Could not load activity')
        });
    }

    loadFunnelData() {
        this.service.getFunnelData().subscribe({
            next: (data) => {
                this.initFunnelChart(data);
            },
            error: () => console.warn('Could not load funnel data')
        });
    }

    initTrendChart() {
        const canvas = document.getElementById('applicationsTrendChart') as HTMLCanvasElement;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (ctx) {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'New Applications',
                        data: [12, 19, 3, 5, 2, 3], // Mock data for trend
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
                        x: { grid: { display: false } }
                    }
                }
            });
        }
    }

    initFunnelChart(data: any[]) {
        const canvas = document.getElementById('programsDonutChart') as HTMLCanvasElement; // Reusing ID for now, should rename in HTML
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const labels = data.map(d => d.stage);
        const counts = data.map(d => d.count);

        if (ctx) {
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Applicants',
                        data: counts,
                        backgroundColor: [
                            '#3b82f6', // Applied
                            '#f59e0b', // Screened
                            '#8b5cf6', // Interviewed
                            '#22c55e'  // Offered
                        ],
                        borderRadius: 4,
                        barThickness: 20
                    }]
                },
                options: {
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            callbacks: {
                                label: (context) => ` ${context.raw} Applicants`
                            }
                        }
                    },
                    scales: {
                        x: { grid: { display: false }, beginAtZero: true },
                        y: { grid: { display: false } }
                    }
                }
            });
        }
    }

}
