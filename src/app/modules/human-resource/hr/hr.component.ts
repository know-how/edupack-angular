import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import {NavigationEnd, Router} from "@angular/router";
import {filter, Subscription} from "rxjs";
import {WorkflowRegistryService} from "../../../core/workflows/workflow-registry.service";

@Component({
    selector: 'app-hr',
    imports: [],
    templateUrl: './hr.component.html',
    styleUrl: './hr.component.scss'
})
export class HrComponent implements OnInit, OnDestroy{
  private routerSubscription: Subscription | undefined;
  private readonly workflows = inject(WorkflowRegistryService);
  constructor(private router: Router) {
  }

  ngOnInit(): void {
    this.registerWorkflows();
    this.routerSubscription = this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.loadData(); // Load data on navigation
    });
  }

  /** HR owns its workflow shortcuts — they navigate to the module's real screens. */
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
        id: 'hr-departments',
        label: 'Departments',
        icon: 'corporate_fare',
        run: () => this.workflows.openModule('/human-resource', '/human-resource/hr/department-management'),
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

  ngOnDestroy(): void {
    if(this.routerSubscription){
      this.routerSubscription.unsubscribe();
    }
  }

  loadData(): void {
    console.log('Component is loading Data');
  }

}
