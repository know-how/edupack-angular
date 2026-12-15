import { Component } from '@angular/core';
import { RecruitmentModule } from './recruitment.module';

@Component({
  selector: 'app-recruitment-dashboard-page',
  standalone: true,
  imports: [RecruitmentModule],
  template: '<app-recruitment></app-recruitment>',
})
export class RecruitmentDashboardPageComponent {}

@Component({
  selector: 'app-recruitment-applicants-page',
  standalone: true,
  imports: [RecruitmentModule],
  template: '<app-all-applicants></app-all-applicants>',
})
export class RecruitmentApplicantsPageComponent {}

@Component({
  selector: 'app-recruitment-approved-page',
  standalone: true,
  imports: [RecruitmentModule],
  template: '<app-approval-stage></app-approval-stage>',
})
export class RecruitmentApprovedPageComponent {}

@Component({
  selector: 'app-recruitment-vacancies-page',
  standalone: true,
  imports: [RecruitmentModule],
  template: '<app-job-vacant></app-job-vacant>',
})
export class RecruitmentVacanciesPageComponent {}

@Component({
  selector: 'app-recruitment-approval-stages-page',
  standalone: true,
  imports: [RecruitmentModule],
  template: '<app-approval-stage></app-approval-stage>',
})
export class RecruitmentApprovalStagesPageComponent {}

@Component({
  selector: 'app-recruitment-categories-page',
  standalone: true,
  imports: [RecruitmentModule],
  template: '<app-job-category></app-job-category>',
})
export class RecruitmentCategoriesPageComponent {}

@Component({
  selector: 'app-recruitment-scheme-page',
  standalone: true,
  imports: [RecruitmentModule],
  template: '<app-select-scheme></app-select-scheme>',
})
export class RecruitmentSchemePageComponent {}
