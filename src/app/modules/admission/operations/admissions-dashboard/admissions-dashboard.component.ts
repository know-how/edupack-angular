import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { AdmissionsService, DashboardMetricsDTO, FunnelStageDTO, ActivityLogDTO } from '../../services/admissions.service';
import { StatsCardComponent } from '../../../../shared/ui/stats-card/stats-card.component';
import { DashboardCardComponent } from '../../../../shared/ui/dashboard-card/dashboard-card.component';
import { EmptyStateComponent } from '../../../../shared/ui/empty-state/empty-state.component';

@Component({
    selector: 'app-admissions-dashboard',
    templateUrl: './admissions-dashboard.component.html',
    styleUrls: ['./admissions-dashboard.component.scss'],
    standalone: true,
    imports: [CommonModule, MatCardModule, MatIconModule, MatProgressBarModule, MatButtonModule, StatsCardComponent, DashboardCardComponent, EmptyStateComponent]
})
export class AdmissionsDashboardComponent implements OnInit {

    private readonly cdr = inject(ChangeDetectorRef);

    metrics: any[] = [
        { label: 'Total Applicants', value: 0, icon: 'people_alt', color: 'text-blue-500' },
        { label: 'Under Review', value: 0, icon: 'find_in_page', color: 'text-yellow-500' },
        { label: 'Interviews', value: 0, icon: 'co_present', color: 'text-purple-500' },
        { label: 'Offers Sent', value: 0, icon: 'mark_email_read', color: 'text-green-500' }
    ];

    funnelData: FunnelStageDTO[] = [];
    recentActivity: ActivityLogDTO[] = [];

    constructor(private service: AdmissionsService) { }

    ngOnInit(): void {
        this.service.getDashboardMetrics().subscribe((data: DashboardMetricsDTO) => {
            this.metrics[0].value = data.totalApplicants;
            this.metrics[1].value = data.underReview;
            this.metrics[2].value = data.interviewsScheduled;
            this.metrics[3].value = data.offersSent;
            // Async assignment inside the OnPush module-window — mark the CD path dirty.
            this.cdr.markForCheck();
        });

        this.service.getFunnelData().subscribe((data: FunnelStageDTO[]) => {
            this.funnelData = data;
            this.cdr.markForCheck();
        });

        this.service.getRecentActivity().subscribe((data: ActivityLogDTO[]) => {
            this.recentActivity = data;
            this.cdr.markForCheck();
        });
    }

}
