import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { NavigationEnd, Router } from '@angular/router';
import { Subject, filter, forkJoin, takeUntil } from 'rxjs';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';
import { DashboardCardComponent } from '../../../shared/ui/dashboard-card/dashboard-card.component';
import { EmptyStateComponent } from '../../../shared/ui/empty-state/empty-state.component';
import { StatsCardComponent } from '../../../shared/ui/stats-card/stats-card.component';
import { DepartmentService } from '../services/department/department.service';
import { DesignationService } from '../services/designation/designation.service';
import { EmployeeService } from '../services/employee/employee.service';
import { GradeService } from '../services/grade/grade.service';
import { EmployeeInterface } from './interfaces';

@Component({
  selector: 'app-hr',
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
  templateUrl: './hr.component.html',
  styleUrl: './hr.component.scss',
})
export class HrComponent implements OnInit, OnDestroy {
  private readonly workflows = inject(WorkflowRegistryService);
  private readonly employeeService = inject(EmployeeService);
  private readonly departmentService = inject(DepartmentService);
  private readonly gradeService = inject(GradeService);
  private readonly designationService = inject(DesignationService);
  private readonly destroy$ = new Subject<void>();

  employees = 0;
  departments = 0;
  grades = 0;
  designations = 0;
  activeEmployees = 0;
  recentEmployees: EmployeeInterface[] = [];
  loading = false;

  constructor(private readonly router: Router) {}

  ngOnInit(): void {
    this.registerWorkflows();
    this.loadData();

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe(() => this.loadData());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadData(): void {
    this.loading = true;
    forkJoin({
      employees: this.employeeService.findAll(),
      departments: this.departmentService.findAll(),
      grades: this.gradeService.findAll(),
      designations: this.designationService.findAll(),
    }).subscribe({
      next: result => {
        const employees = (result.employees || []) as EmployeeInterface[];
        this.employees = employees.length;
        this.activeEmployees = employees.filter(employee => employee.active !== false).length;
        this.recentEmployees = [...employees]
          .sort((a, b) => String(b.createdDate ?? '').localeCompare(String(a.createdDate ?? '')))
          .slice(0, 6);
        this.departments = (result.departments || []).length;
        this.grades = (result.grades || []).length;
        this.designations = (result.designations || []).length;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  openModule(route: string): void {
    this.workflows.openModule('/human-resource', route);
  }

  employeeName(employee: EmployeeInterface): string {
    return `${employee.firstname ?? ''} ${employee.lastname ?? ''}`.trim() || employee.ecnumber;
  }

  private registerWorkflows(): void {
    this.workflows.register('human-resource', [
      {
        id: 'hr-dashboard',
        label: 'HR Dashboard',
        icon: 'dashboard',
        run: () => this.workflows.openModule('/human-resource', '/human-resource/hr'),
      },
      {
        id: 'hr-employees',
        label: 'Employee Database',
        icon: 'groups',
        run: () => this.workflows.openModule('/human-resource', '/human-resource/hr/employee-management'),
      },
      {
        id: 'hr-grades',
        label: 'Grades',
        icon: 'grade',
        run: () => this.workflows.openModule('/human-resource', '/human-resource/hr/grade-management'),
      },
      {
        id: 'hr-org',
        label: 'Organisation Structure',
        icon: 'account_tree',
        run: () => this.workflows.openModule('/human-resource', '/human-resource/hr/organisation-structure'),
      },
      {
        id: 'hr-leave',
        label: 'Leave Requests',
        icon: 'event_available',
        run: () => this.workflows.openModule('/human-resource', '/human-resource/leave/leave-request'),
      },
      {
        id: 'hr-applicants',
        label: 'Recruitment Applicants',
        icon: 'person_search',
        run: () => this.workflows.openModule('/human-resource', '/human-resource/recruitment/all-applicants'),
      },
      {
        id: 'hr-vacancies',
        label: 'Vacancies',
        icon: 'work_outline',
        run: () => this.workflows.openModule('/human-resource', '/human-resource/recruitment/job-vacancies'),
      },
    ]);
  }
}
