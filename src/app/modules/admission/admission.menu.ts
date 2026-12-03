import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const admissionMenu: NavItem[] = [
  // =======================================================
  // ==             1. Operational Dashboard              ==
  // =======================================================
  {
    displayName: 'Admissions Funnel',
    iconName: 'ti-bar-chart', // analytics -> ti-bar-chart
    route: '/admissions/dashboard',
    componentLoader: () => import('./admission-dashboard/admission-dashboard.component').then(m => m.AdmissionDashboardComponent),
    // description: 'Real-time view of Applicants per Stage (Applied -> Interview -> Offered).'
  },
  {
    displayName: 'Kanban Board',
    iconName: 'ti-view-list-alt', // view_kanban -> ti-view-list-alt
    route: '/admissions/pipeline',
    componentLoader: () => import('./operations/application-pipeline/application-pipeline.component').then(m => m.ApplicationPipelineComponent),
    // description: 'Move applications between Stages (e.g., from "Review" to "Interview").'
  },

  // =======================================================
  // ==             2. Application Management             ==
  // =======================================================
  {
    navCap: 'Processing',
  },
  {
    displayName: 'All Applications',
    iconName: 'ti-user', // recent_actors -> ti-user
    route: '/admissions/applications/list',
    componentLoader: () => import('./processing/applicant-list/applicant-list.component').then(m => m.ApplicantListComponent)
    // description: 'Searchable registry of all AdmissionsApplication records.'
  },
  {
    displayName: 'Document Verification',
    iconName: 'ti-check-box', // fact_check -> ti-check-box
    route: '/admissions/applications/documents',
    componentLoader: () => import('./processing/document-verification/document-verification.component').then(m => m.DocumentVerificationComponent)
    // description: 'Verify `ApplicantDocument` uploads (Transcripts/IDs).'
  },
  {
    displayName: 'Interviews & Assessments',
    iconName: 'ti-calendar', // event_available -> ti-calendar
    route: '/admissions/interviews',
    componentLoader: () => import('./processing/interview-management/interview-management.component').then(m => m.InterviewManagementComponent)
    // description: 'Manage `AdmissionInterview` schedules and input scores.'
  },

  // =======================================================
  // ==             3. Decisions & Offers                 ==
  // =======================================================
  {
    navCap: 'Decisions',
  },
  {
    displayName: 'Selection Committee',
    iconName: 'ti-id-badge', // how_to_reg -> ti-id-badge
    route: '/admissions/selection',
    componentLoader: () => import('./decisions/selection-committee/selection-committee.component').then(m => m.SelectionCommitteeComponent)
    // description: 'Bulk approve candidates based on `AdmissionSelectionCritea`.'
  },
  {
    displayName: 'Offer Management',
    iconName: 'ti-email', // outgoing_mail -> ti-email
    route: '/admissions/offers',
    componentLoader: () => import('./processing/offer-management/offer-management.component').then(m => m.OfferManagementComponent)
    // description: 'Track `AdmissionOffer` status, expiry, and deposits.'
  },

  // =======================================================
  // ==             4. Configuration (Setup)              ==
  // =======================================================
  {
    navCap: 'Setup',
  },
  {
    displayName: 'Intake Sessions',
    iconName: 'ti-time', // date_range -> ti-time
    route: '/admissions/setup/sessions',
    componentLoader: () => import('./setup/admission-session-setup/admission-session-setup.component').then(m => m.AdmissionSessionSetupComponent)
    // description: 'Configure `AdmissionSession` and link to Academic Years.'
  },
  {
    displayName: 'Programs',
    iconName: 'ti-package', // changed icon to distinguish
    route: '/admissions/setup/programs',
    componentLoader: () => import('./setup/programs-setup/programs-setup.component').then(m => m.ProgramsSetupComponent)
    // description: 'Map `AdmissionProgram` to Curriculum.'
  },
  {
    displayName: 'Quotas',
    iconName: 'ti-pie-chart',
    route: '/admissions/setup/quotas',
    componentLoader: () => import('./setup/quotas-setup/quotas-setup.component').then(m => m.QuotasSetupComponent)
    // description: 'Manage seats for Programs per Session.'
  },
  {
    displayName: 'Workflow Stages',
    iconName: 'ti-layers', // account_tree -> ti-layers
    route: '/admissions/setup/stages',
    componentLoader: () => import('./setup/stages-setup/stages-setup.component').then(m => m.StagesSetupComponent)
    // description: 'Define `AdmissionStage` and assign `AdmissionStageApprover`.'
  },
  {
    displayName: 'Semesters',
    iconName: 'ti-calendar',
    route: '/admissions/setup/semesters',
    componentLoader: () => import('./setup/admission-semester-setup/admission-semester-setup.component').then(m => m.AdmissionSemesterSetupComponent)
  },
  {
    displayName: 'Academic Years',
    iconName: 'ti-calendar',
    route: '/admissions/setup/academic-years',
    componentLoader: () => import('./setup/admission-academic-year-setup/admission-academic-year-setup.component').then(m => m.AdmissionAcademicYearSetupComponent)
  },
  {
    displayName: 'Selection Criteria',
    iconName: 'ti-check-box',
    route: '/admissions/setup/selection-criteria',
    componentLoader: () => import('./setup/admission-selection-criteria-setup/admission-selection-criteria-setup.component').then(m => m.AdmissionSelectionCriteriaSetupComponent)
  }
];
