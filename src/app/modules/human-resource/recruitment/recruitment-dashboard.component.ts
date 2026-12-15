import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { forkJoin, of, catchError } from 'rxjs';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';
import { DashboardCardComponent } from '../../../shared/ui/dashboard-card/dashboard-card.component';
import { EmptyStateComponent } from '../../../shared/ui/empty-state/empty-state.component';
import { StatsCardComponent } from '../../../shared/ui/stats-card/stats-card.component';
import { JobCategoryService } from '../services/job-category/job-category.service';
import { JobVacantService } from '../services/job-vacant/job-vacant.service';
import { RecruitmentApprovalStageService } from '../services/recruitment-approval/recruitment-approval-stage.service';
import { VacancyApplicantService } from '../services/vacancy-applicant/vacancy-applicant.service';

@Component({
  selector: 'app-recruitment-dashboard',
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
    <main class="pageWrapper recruitment-dashboard">
      <app-breadcrumb [name]="'Recruitment Dashboard'"></app-breadcrumb>

      <div class="stats-row">
        <app-stats-card label="Applicants" [value]="applicants" icon="ti-user" variant="blue"
          trendText="In pipeline" trendIcon="ti-users" trendTone="positive"></app-stats-card>
        <app-stats-card label="Vacancies" [value]="vacancies" icon="ti-briefcase" variant="purple"
          trendText="Open roles" trendIcon="ti-layers" trendTone="neutral"></app-stats-card>
        <app-stats-card label="Job Categories" [value]="categories" icon="ti-tag" variant="orange"
          trendText="Defined categories" trendIcon="ti-check" trendTone="neutral"></app-stats-card>
        <app-stats-card label="Approval Stages" [value]="stages" icon="ti-flow" variant="green"
          trendText="Recruitment workflow" trendIcon="ti-check" trendTone="positive"></app-stats-card>
      </div>

      <div class="dashboard-grid">
        <app-dashboard-card title="Recruitment Pipeline" subtitle="Candidates and open roles">
          @if (applicants > 0 || vacancies > 0) {
            <div class="overview-list">
              <div class="overview-row"><span>Applicants in pipeline</span><strong>{{ applicants }}</strong></div>
              <div class="overview-row"><span>Open vacancies</span><strong>{{ vacancies }}</strong></div>
              <div class="overview-row"><span>Job categories</span><strong>{{ categories }}</strong></div>
              <div class="overview-row"><span>Approval stages</span><strong>{{ stages }}</strong></div>
            </div>
          } @else {
            <app-empty-state icon="ti-user-search" title="No recruitment activity yet"
              message="Create vacancies and capture applicants to start the pipeline.">
            </app-empty-state>
          }
        </app-dashboard-card>

        <app-dashboard-card title="Quick Actions" subtitle="Recruitment and settings">
          <div class="quick-actions">
            <button type="button" class="quick-action" (click)="openModule('/human-resource/recruitment/all-applicants')">
              <span class="material-icons">groups</span>
              <span><strong>All Applicants</strong><small>Review candidate applications</small></span>
            </button>
            <button type="button" class="quick-action" (click)="openModule('/human-resource/recruitment/job-vacancies')">
              <span class="material-icons">work</span>
              <span><strong>Vacancies</strong><small>Manage open job vacancies</small></span>
            </button>
            <button type="button" class="quick-action" (click)="openModule('/human-resource/recruitment/job-category-management')">
              <span class="material-icons">category</span>
              <span><strong>Job Categories</strong><small>Classify job openings</small></span>
            </button>
            <button type="button" class="quick-action" (click)="openModule('/human-resource/recruitment/approval-stage-management')">
              <span class="material-icons">approval</span>
              <span><strong>Approval Stages</strong><small>Configure recruitment approvals</small></span>
            </button>
          </div>
        </app-dashboard-card>
      </div>
    </main>
  `,
  styles: [`
    .recruitment-dashboard { display: flex; flex-direction: column; gap: 18px; }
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
export class RecruitmentDashboardComponent implements OnInit {
  private readonly workflows = inject(WorkflowRegistryService);
  private readonly applicantService = inject(VacancyApplicantService);
  private readonly vacancyService = inject(JobVacantService);
  private readonly categoryService = inject(JobCategoryService);
  private readonly stageService = inject(RecruitmentApprovalStageService);

  applicants = 0;
  vacancies = 0;
  categories = 0;
  stages = 0;

  ngOnInit(): void {
    forkJoin({
      applicants: this.applicantService.loadAllApplicants().pipe(catchError(() => of([]))),
      vacancies: this.vacancyService.findAll().pipe(catchError(() => of([]))),
      categories: this.categoryService.findAll().pipe(catchError(() => of([]))),
      stages: this.stageService.findAll().pipe(catchError(() => of([]))),
    }).subscribe({
      next: result => {
        this.applicants = (result.applicants || []).length;
        this.vacancies = (result.vacancies || []).length;
        this.categories = (result.categories || []).length;
        this.stages = (result.stages || []).length;
      },
      error: () => undefined,
    });
  }

  openModule(route: string): void {
    this.workflows.openModule('/human-resource', route);
  }
}
