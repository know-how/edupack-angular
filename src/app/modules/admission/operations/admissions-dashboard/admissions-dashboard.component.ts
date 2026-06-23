import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AdmissionsService, DashboardMetricsDTO, FunnelStageDTO, ActivityLogDTO } from '../../services/admissions.service';

@Component({
    selector: 'app-admissions-dashboard',
    templateUrl: './admissions-dashboard.component.html',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatIconModule, MatProgressBarModule]
})
export class AdmissionsDashboardComponent implements OnInit {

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
        });

        this.service.getFunnelData().subscribe((data: FunnelStageDTO[]) => {
            this.funnelData = data;
        });

        this.service.getRecentActivity().subscribe((data: ActivityLogDTO[]) => {
            this.recentActivity = data;
        });
    }

}
