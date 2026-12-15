import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { forkJoin } from 'rxjs';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';
import { DashboardCardComponent } from '../../../shared/ui/dashboard-card/dashboard-card.component';
import { EmptyStateComponent } from '../../../shared/ui/empty-state/empty-state.component';
import { StatsCardComponent } from '../../../shared/ui/stats-card/stats-card.component';
import { LeaveApprovalStageService } from '../services/leave-approval/leave-approval-stage.service';
import { LeaveApplicationService } from '../services/leave-application/leave-application.service';
import { LeaveTypeService } from '../services/leave-type/leave-type.service';
import { LeaveApplicationInterface } from './interfaces/LeaveApplicationInterface';

@Component({
  selector: 'app-leave',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    BreadcrumbComponent,
    StatsCardComponent,
    DashboardCardComponent,
    EmptyStateComponent,
  ],
  templateUrl: './leave.component.html',
  styleUrl: './leave.component.scss',
})
export class LeaveComponent implements OnInit {
  private readonly workflows = inject(WorkflowRegistryService);
  private readonly leaveTypeService = inject(LeaveTypeService);
  private readonly approvalStageService = inject(LeaveApprovalStageService);
  private readonly leaveApplicationService = inject(LeaveApplicationService);

  leaveTypes = 0;
  approvalStages = 0;
  requests = 0;
  pending = 0;
  approved = 0;
  recentRequests: LeaveApplicationInterface[] = [];

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    forkJoin({
      types: this.leaveTypeService.findAll(),
      stages: this.approvalStageService.findAll(),
      requests: this.leaveApplicationService.findAll(),
    }).subscribe({
      next: result => {
        this.leaveTypes = (result.types || []).length;
        this.approvalStages = (result.stages || []).length;
        const requests = (result.requests || []) as LeaveApplicationInterface[];
        this.requests = requests.length;
        this.pending = requests.filter(request => request.status === 'PENDING').length;
        this.approved = requests.filter(request => request.status === 'APPROVED').length;
        this.recentRequests = [...requests]
          .sort((a, b) => String(b.createdDate ?? '').localeCompare(String(a.createdDate ?? '')))
          .slice(0, 6);
      },
      error: () => undefined,
    });
  }

  openModule(route: string): void {
    this.workflows.openModule('/human-resource', route);
  }

  employeeName(request: LeaveApplicationInterface): string {
    const employee = request.employee;
    return employee
      ? `${employee.firstname ?? ''} ${employee.lastname ?? ''}`.trim()
      : 'Unknown employee';
  }

  dateRange(request: LeaveApplicationInterface): string {
    const start = request.startDate ? String(request.startDate).substring(0, 10) : '-';
    const end = request.endDate ? String(request.endDate).substring(0, 10) : '-';
    return `${start} → ${end}`;
  }
}
