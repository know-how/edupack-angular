import { Component, OnInit, AfterViewInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Chart, registerables } from 'chart.js';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { CurriculumService, CurriculumMetricsDTO, DepartmentDistributionDTO, DayDensityDTO } from '../services/curriculum.service';
import { StatsCardComponent } from '../../../shared/ui/stats-card/stats-card.component';
import { DashboardCardComponent } from '../../../shared/ui/dashboard-card/dashboard-card.component';
import { EmptyStateComponent } from '../../../shared/ui/empty-state/empty-state.component';

@Component({
    selector: 'app-curriculum-dashboard',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent],
    templateUrl: './curriculum-dashboard.component.html',
    styleUrls: ['./curriculum-dashboard.component.scss']
})
export class CurriculumDashboardComponent implements OnInit, AfterViewInit {

    private service = inject(CurriculumService);
    private readonly cdr = inject(ChangeDetectorRef);

    metrics: CurriculumMetricsDTO = {
        activePrograms: 0,
        totalCourses: 0,
        staffUtilization: 0,
        roomsOccupied: 0
    };

    upcomingClasses: any[] = [];
    densityData: DayDensityDTO[] = [];
    private pieChart?: Chart;
    private densityChart?: Chart;

    constructor() {
        Chart.register(...registerables);
        Chart.defaults.color = 'rgba(214, 232, 255, 0.72)';
        Chart.defaults.borderColor = 'rgba(150, 205, 255, 0.1)';
    }

    ngOnInit(): void {
        this.loadMetrics();
        this.loadUpcomingClasses();
        this.loadChartsData();
    }

    ngAfterViewInit(): void {
        // Chart init handled in loadChartsData to ensure data is ready
    }

    loadMetrics() {
        this.service.getDashboardMetrics().subscribe(data => {
            this.metrics = data;
            // Async assignment inside the OnPush module-window — mark the CD path dirty.
            this.cdr.markForCheck();
        });
    }

    loadUpcomingClasses() {
        this.service.getUpcomingClasses().subscribe(data => {
            this.upcomingClasses = data;
            this.cdr.markForCheck();
        });
    }

    loadChartsData() {
        this.service.getDepartmentDistribution().subscribe(data => {
            this.initPieChart(data);
            this.cdr.markForCheck();
        });
        this.service.getDensityData().subscribe(data => {
            this.densityData = data;
            this.initHeatmapChart();
            this.cdr.markForCheck();
        });
    }

    initPieChart(data: DepartmentDistributionDTO[]) {
        const canvas = document.getElementById('deptPieChart') as HTMLCanvasElement;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (ctx) {
            this.pieChart?.destroy();
            this.pieChart = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: data.map(d => d.label),
                    datasets: [{
                        data: data.map(d => d.count),
                        backgroundColor: ['#3b9cff', '#10b981', '#f59e0b', '#8b5cf6'],
                        borderColor: 'rgba(7, 17, 36, 0.6)',
                        borderWidth: 2,
                        hoverOffset: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: { color: 'rgba(224, 238, 255, 0.78)', usePointStyle: true, boxWidth: 10 }
                        }
                    }
                }
            });
        }
    }

    initHeatmapChart() {
        const canvas = document.getElementById('densityChart') as HTMLCanvasElement;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (ctx) {
            this.densityChart?.destroy();
            this.densityChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: this.densityData.map(point => point.day),
                    datasets: [{
                        label: 'Total Classes',
                        data: this.densityData.map(point => point.count),
                        backgroundColor: '#6366f1',
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { color: 'rgba(214, 232, 255, 0.55)' },
                            grid: { color: 'rgba(150, 205, 255, 0.08)' }
                        },
                        x: {
                            ticks: { color: 'rgba(214, 232, 255, 0.55)' },
                            grid: { display: false }
                        }
                    }
                }
            });
        }
    }
}
