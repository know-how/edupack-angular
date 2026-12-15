import { Component, OnInit, AfterViewInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Chart, registerables } from 'chart.js';
import { AdmissionsService, DashboardMetricsDTO, ActivityLogDTO, TrendPointDTO } from '../services/admissions.service';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';
import { StatsCardComponent } from '../../../shared/ui/stats-card/stats-card.component';
import { EmptyStateComponent } from '../../../shared/ui/empty-state/empty-state.component';
import { DashboardCardComponent } from '../../../shared/ui/dashboard-card/dashboard-card.component';

@Component({
    selector: 'app-admission-dashboard',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule, BreadcrumbComponent, StatsCardComponent, EmptyStateComponent, DashboardCardComponent],
    templateUrl: './admission-dashboard.component.html',
    styleUrls: ['./admission-dashboard.component.scss']
})
export class AdmissionDashboardComponent implements OnInit, AfterViewInit {

    private service = inject(AdmissionsService);
    private readonly workflows = inject(WorkflowRegistryService);
    private readonly cdr = inject(ChangeDetectorRef);

    metrics: DashboardMetricsDTO = {
        totalApplicants: 0,
        underReview: 0,
        interviewsScheduled: 0,
        offersSent: 0
    };

    activities: ActivityLogDTO[] = [];
    trendData: TrendPointDTO[] = [];
    private trendChart?: Chart;
    private funnelChart?: Chart;

    constructor() {
        Chart.register(...registerables);
    }

    ngOnInit(): void {
        this.registerWorkflows();
        this.loadMetrics();
        this.loadActivity();
        this.loadFunnelData();
        this.loadTrendData();
    }

    /** Admissions owns its workflow shortcuts — they navigate to the module's real screens. */
    private registerWorkflows(): void {
        this.workflows.register('admissions', [
            {
                id: 'adm-dashboard',
                label: 'Admissions Funnel',
                icon: 'query_stats',
                run: () => this.workflows.openModule('/admissions', '/admissions/dashboard'),
            },
            {
                id: 'adm-applications',
                label: 'All Applications',
                icon: 'recent_actors',
                run: () => this.workflows.openModule('/admissions', '/admissions/applications/list'),
            },
            {
                id: 'adm-documents',
                label: 'Document Verification',
                icon: 'fact_check',
                run: () => this.workflows.openModule('/admissions', '/admissions/applications/documents'),
            },
            {
                id: 'adm-interviews',
                label: 'Interviews & Assessments',
                icon: 'event_available',
                run: () => this.workflows.openModule('/admissions', '/admissions/interviews'),
            },
            {
                id: 'adm-offers',
                label: 'Offer Management',
                icon: 'mark_email_read',
                run: () => this.workflows.openModule('/admissions', '/admissions/offers'),
            },
            {
                id: 'adm-sessions',
                label: 'Intake Sessions',
                icon: 'date_range',
                run: () => this.workflows.openModule('/admissions', '/admissions/setup/sessions'),
            },
            {
                id: 'adm-programs',
                label: 'Programs',
                icon: 'school',
                run: () => this.workflows.openModule('/admissions', '/admissions/setup/programs'),
            },
        ]);
    }

    ngAfterViewInit(): void {
        this.initTrendChart();
    }

    loadMetrics() {
        this.service.getDashboardMetrics().subscribe({
            next: (data) => {
                this.metrics = data;
                // Async assignment inside the OnPush module-window — mark the CD
                // path dirty so the stat cards re-render immediately.
                this.cdr.markForCheck();
            },
            error: () => console.warn('Could not load metrics')
        });
    }

    loadActivity() {
        this.service.getRecentActivity().subscribe({
            next: (data) => {
                this.activities = data;
                this.cdr.markForCheck();
            },
            error: () => console.warn('Could not load activity')
        });
    }

    loadFunnelData() {
        this.service.getFunnelData().subscribe({
            next: (data) => {
                this.initFunnelChart(data);
                this.cdr.markForCheck();
            },
            error: () => console.warn('Could not load funnel data')
        });
    }

    loadTrendData() {
        this.service.getTrendData().subscribe({
            next: (data) => {
                this.trendData = data;
                this.initTrendChart();
                this.cdr.markForCheck();
            },
            error: () => console.warn('Could not load application trend')
        });
    }

    initTrendChart() {
        const canvas = document.getElementById('applicationsTrendChart') as HTMLCanvasElement;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (ctx) {
            this.trendChart?.destroy();
            this.trendChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: this.trendData.map(point => point.label),
                    datasets: [{
                        label: 'New Applications',
                        data: this.trendData.map(point => point.count),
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
            this.funnelChart?.destroy();
            this.funnelChart = new Chart(ctx, {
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
