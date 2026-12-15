import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { StatsCardComponent } from '../../../shared/ui/stats-card/stats-card.component';
import { DashboardCardComponent } from '../../../shared/ui/dashboard-card/dashboard-card.component';
import { NotificationService } from '../../../core/services/notification.service';
import {
    PropertyDashboardStats,
    PropertyManagementService
} from '../services/property-management.service';

@Component({
    selector: 'app-property-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        BreadcrumbComponent,
        StatsCardComponent,
        DashboardCardComponent
    ],
    templateUrl: './property-dashboard.component.html',
    styleUrl: './property-dashboard.component.scss'
})
export class PropertyDashboardComponent implements OnInit {
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly notifications = inject(NotificationService);

    stats: PropertyDashboardStats | null = null;
    loading = false;

    constructor(private readonly propertyService: PropertyManagementService) { }

    ngOnInit(): void {
        this.loadDashboard();
    }

    loadDashboard(): void {
        this.loading = true;
        this.propertyService.dashboard().subscribe({
            next: (stats) => {
                this.stats = stats;
                this.loading = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to load property dashboard', err);
                this.loading = false;
                this.notifications.showError('Could not load property dashboard');
                this.cdr.markForCheck();
            }
        });
    }

    formatNumber(value: number | null | undefined): string {
        return new Intl.NumberFormat().format(value ?? 0);
    }
}
