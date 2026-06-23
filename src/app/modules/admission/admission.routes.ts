import { RouterModule, Routes } from '@angular/router';
import { AdmissionComponent } from './admission.component';
import { NgModule } from "@angular/core";

export const admissionRoutes: Routes = [
  {
    path: "",
    component: AdmissionComponent,
    children: [
      {
        path: "dashboard",
        loadComponent: () => import('./admission-dashboard/admission-dashboard.component').then(m => m.AdmissionDashboardComponent)
      },
      {
        path: "pipeline",
        loadComponent: () => import('./operations/application-pipeline/application-pipeline.component').then(m => m.ApplicationPipelineComponent)
      },
      {
        path: "applications/list",
        loadComponent: () => import('./processing/applicant-list/applicant-list.component').then(m => m.ApplicantListComponent)
      },
      {
        path: "applications/documents",
        loadComponent: () => import('./processing/document-verification/document-verification.component').then(m => m.DocumentVerificationComponent)
      },
      {
        path: "interviews",
        loadComponent: () => import('./processing/interview-management/interview-management.component').then(m => m.InterviewManagementComponent)
      },
      {
        path: "selection",
        loadComponent: () => import('./decisions/selection-committee/selection-committee.component').then(m => m.SelectionCommitteeComponent)
      },
      {
        path: "offers",
        loadComponent: () => import('./processing/offer-management/offer-management.component').then(m => m.OfferManagementComponent)
      },
      {
        path: "setup/sessions",
        loadComponent: () => import('./setup/admission-session-setup/admission-session-setup.component').then(m => m.AdmissionSessionSetupComponent)
      },
      {
        path: "setup/programs",
        loadComponent: () => import('./setup/programs-setup/programs-setup.component').then(m => m.ProgramsSetupComponent)
      },
      {
        path: "setup/quotas",
        loadComponent: () => import('./setup/quotas-setup/quotas-setup.component').then(m => m.QuotasSetupComponent)
      },
      {
        path: "setup/stages",
        loadComponent: () => import('./setup/stages-setup/stages-setup.component').then(m => m.StagesSetupComponent)
      },
      {
        path: "setup/semesters",
        loadComponent: () => import('./setup/admission-semester-setup/admission-semester-setup.component').then(m => m.AdmissionSemesterSetupComponent)
      },
      {
        path: "setup/academic-years",
        loadComponent: () => import('./setup/admission-academic-year-setup/admission-academic-year-setup.component').then(m => m.AdmissionAcademicYearSetupComponent)
      },
      {
        path: "setup/selection-criteria",
        loadComponent: () => import('./setup/admission-selection-criteria-setup/admission-selection-criteria-setup.component').then(m => m.AdmissionSelectionCriteriaSetupComponent)
      },
      {
        path: 'applications/:id',
        loadComponent: () => import('./processing/applicant-list/detail/applicant-detail.component').then(m => m.ApplicantDetailComponent)
      },
      { path: '**', redirectTo: 'dashboard' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(admissionRoutes)],
  exports: [RouterModule],
})
export class AdmissionRoutes { }
