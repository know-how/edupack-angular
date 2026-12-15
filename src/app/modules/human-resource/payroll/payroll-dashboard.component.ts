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
import { EmployeeService } from '../services/employee/employee.service';
import { PayrollItemService } from '../services/payroll-item/payroll-item.service';
import { PayrollPayGradeService } from '../services/payroll-pay-grade/payroll-pay-grade.service';
import { PayrollPayPeriodService } from '../services/payroll-pay-period/payroll-pay-period.service';

@Component({
  selector: 'app-payroll-dashboard',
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
  template: `
    <main class="pageWrapper payroll-dashboard">
      <app-breadcrumb [name]="'Payroll Dashboard'"></app-breadcrumb>

      <div class="stats-row">
        <app-stats-card label="Pay Periods" [value]="payPeriods" icon="ti-calendar" variant="blue"
          trendText="Configured periods" trendIcon="ti-check" trendTone="neutral"></app-stats-card>
        <app-stats-card label="Payroll Items" [value]="payrollItems" icon="ti-list" variant="purple"
          trendText="Components &amp; deductions" trendIcon="ti-layers" trendTone="neutral"></app-stats-card>
        <app-stats-card label="Pay Grades" [value]="payGrades" icon="ti-medall" variant="orange"
          trendText="Salary grades" trendIcon="ti-star" trendTone="neutral"></app-stats-card>
        <app-stats-card label="Employees" [value]="employees" icon="ti-id-badge" variant="green"
          trendText="On payroll" trendIcon="ti-user" trendTone="positive"></app-stats-card>
      </div>

      <div class="dashboard-grid">
        <app-dashboard-card title="Payroll Overview" subtitle="Current payroll configuration">
          @if (payrollItems > 0 || payPeriods > 0) {
            <div class="overview-list">
              <div class="overview-row"><span>Pay periods</span><strong>{{ payPeriods }}</strong></div>
              <div class="overview-row"><span>Payroll items</span><strong>{{ payrollItems }}</strong></div>
              <div class="overview-row"><span>Pay grades</span><strong>{{ payGrades }}</strong></div>
              <div class="overview-row"><span>Employees</span><strong>{{ employees }}</strong></div>
            </div>
          } @else {
            <app-empty-state icon="ti-receipt"
              title="Payroll is not configured"
              message="Start by adding pay grades, periods and payroll items.">
            </app-empty-state>
          }
        </app-dashboard-card>

        <app-dashboard-card title="Quick Actions" subtitle="Jump into payroll management">
          <div class="quick-actions">
            <button type="button" class="quick-action" (click)="openModule('/human-resource/payroll/payroll-management')">
              <span class="material-icons">receipt_long</span>
              <span><strong>Payroll Management</strong><small>Run and review payroll</small></span>
            </button>
            <button type="button" class="quick-action" (click)="openModule('/human-resource/payroll/payroll-pay-periods')">
              <span class="material-icons">calendar_month</span>
              <span><strong>Pay Periods</strong><small>Configure payroll cycles</small></span>
            </button>
            <button type="button" class="quick-action" (click)="openModule('/human-resource/payroll/payroll-component')">
              <span class="material-icons">assignment</span>
              <span><strong>Payroll Components</strong><small>Earnings and deductions</small></span>
            </button>
            <button type="button" class="quick-action" (click)="openModule('/human-resource/payroll/payroll-pay-grades')">
              <span class="material-icons">grading</span>
              <span><strong>Pay Grades</strong><small>Salary grade structure</small></span>
            </button>
          </div>
        </app-dashboard-card>
      </div>
    </main>
  `,
  styles: [`
    .payroll-dashboard { display: flex; flex-direction: column; gap: 18px; }
    .stats-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
    .dashboard-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 14px; align-items: start; }
    .overview-list { display: flex; flex-direction: column; gap: 8px; }
    .overview-row { display: flex; justify-content: space-between; padding: 8px 10px; border-radius: 8px; background: rgba(255,255,255,.035); color: var(--text-secondary); font-size: 12.5px; }
    .overview-row strong { color: var(--text-primary); }
    .quick-actions { display: grid; gap: 6px; }
    .quick-action { display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 12px; border-radius: 9px; border: 1px solid transparent; background: transparent; color: var(--text-primary); text-align: left; cursor: pointer; transition: .15s ease; }
    .quick-action:hover { background: rgba(120,190,255,.08); border-color: rgba(150,205,255,.16); }
    .quick-action .material-icons { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 9px; font-size: 17px; color: var(--accent-primary); background: rgba(76,194,255,.12); }
    .quick-action span:last-child { display: flex; flex-direction: column; }
    .quick-action strong { font-size: 12.5px; font-weight: 600; }
    .quick-action small { font-size: 11px; color: var(--text-secondary); }
    @media (max-width: 1100px) { .stats-row { grid-template-columns: repeat(2, minmax(0,1fr)); } .dashboard-grid { grid-template-columns: 1fr; } }
    @media (max-width: 640px) { .stats-row { grid-template-columns: 1fr; } }
  `],
})
export class PayrollDashboardComponent implements OnInit {
  private readonly workflows = inject(WorkflowRegistryService);
  private readonly payPeriodService = inject(PayrollPayPeriodService);
  private readonly payrollItemService = inject(PayrollItemService);
  private readonly payGradeService = inject(PayrollPayGradeService);
  private readonly employeeService = inject(EmployeeService);

  payPeriods = 0;
  payrollItems = 0;
  payGrades = 0;
  employees = 0;

  ngOnInit(): void {
    forkJoin({
      periods: this.payPeriodService.findAll(),
      items: this.payrollItemService.findAll(),
      grades: this.payGradeService.findAll(),
      employees: this.employeeService.findAll(),
    }).subscribe({
      next: result => {
        this.payPeriods = (result.periods || []).length;
        this.payrollItems = (result.items || []).length;
        this.payGrades = (result.grades || []).length;
        this.employees = (result.employees || []).length;
      },
      error: () => undefined,
    });
  }

  openModule(route: string): void {
    this.workflows.openModule('/human-resource', route);
  }
}
