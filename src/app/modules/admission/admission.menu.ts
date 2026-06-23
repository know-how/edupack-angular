import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";
import { AdmissionDashboardComponent } from "./admission-dashboard/admission-dashboard.component";
import { ApplicationPipelineComponent } from "./operations/application-pipeline/application-pipeline.component";
import { StagesSetupComponent } from "./setup/stages-setup/stages-setup.component";
import { ProgramsSetupComponent } from "./setup/programs-setup/programs-setup.component";
import { AdmissionSemesterSetupComponent } from "./setup/admission-semester-setup/admission-semester-setup.component";
import { AdmissionAcademicYearSetupComponent } from "./setup/admission-academic-year-setup/admission-academic-year-setup.component";
import { AdmissionSelectionCriteriaSetupComponent } from "./setup/admission-selection-criteria-setup/admission-selection-criteria-setup.component";
import { QuotasSetupComponent } from "./setup/quotas-setup/quotas-setup.component";
import { ApplicantListComponent } from "./processing/applicant-list/applicant-list.component";
import { DocumentVerificationComponent } from "./processing/document-verification/document-verification.component";
import { InterviewManagementComponent } from "./processing/interview-management/interview-management.component";
import { SelectionCommitteeComponent } from "./decisions/selection-committee/selection-committee.component";
import { OfferManagementComponent } from "./processing/offer-management/offer-management.component";
import { AdmissionSessionSetupComponent } from "./setup/admission-session-setup/admission-session-setup.component";

export const admissionMenu: NavItem[] = [
  // =======================================================
  // ==             1. Operational Dashboard              ==
  // =======================================================
  {
    displayName: 'Admissions Funnel',
    iconName: 'ti-bar-chart', // analytics -> ti-bar-chart
    route: '/admissions/dashboard',
    component: AdmissionDashboardComponent,
    // description: 'Real-time view of Applicants per Stage (Applied -> Interview -> Offered).'
  },
  {
    displayName: 'Kanban Board',
    iconName: 'ti-view-list-alt', // view_kanban -> ti-view-list-alt
    route: '/admissions/pipeline',
    component: ApplicationPipelineComponent,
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
    component: ApplicantListComponent
    // description: 'Searchable registry of all AdmissionsApplication records.'
  },
  {
    displayName: 'Document Verification',
    iconName: 'ti-check-box', // fact_check -> ti-check-box
    route: '/admissions/applications/documents',
    component: DocumentVerificationComponent
    // description: 'Verify `ApplicantDocument` uploads (Transcripts/IDs).'
  },
  {
    displayName: 'Interviews & Assessments',
    iconName: 'ti-calendar', // event_available -> ti-calendar
    route: '/admissions/interviews',
    component: InterviewManagementComponent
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
    component: SelectionCommitteeComponent
    // description: 'Bulk approve candidates based on `AdmissionSelectionCritea`.'
  },
  {
    displayName: 'Offer Management',
    iconName: 'ti-email', // outgoing_mail -> ti-email
    route: '/admissions/offers',
    component: OfferManagementComponent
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
    component: AdmissionSessionSetupComponent
    // description: 'Configure `AdmissionSession` and link to Academic Years.'
  },
  {
    displayName: 'Programs',
    iconName: 'ti-package', // changed icon to distinguish
    route: '/admissions/setup/programs',
    component: ProgramsSetupComponent
    // description: 'Map `AdmissionProgram` to Curriculum.'
  },
  {
    displayName: 'Quotas',
    iconName: 'ti-pie-chart',
    route: '/admissions/setup/quotas',
    component: QuotasSetupComponent
    // description: 'Manage seats for Programs per Session.'
  },
  {
    displayName: 'Workflow Stages',
    iconName: 'ti-layers', // account_tree -> ti-layers
    route: '/admissions/setup/stages',
    component: StagesSetupComponent
    // description: 'Define `AdmissionStage` and assign `AdmissionStageApprover`.'
  },
  {
    displayName: 'Semesters',
    iconName: 'ti-calendar',
    route: '/admissions/setup/semesters',
    component: AdmissionSemesterSetupComponent
  },
  {
    displayName: 'Academic Years',
    iconName: 'ti-calendar',
    route: '/admissions/setup/academic-years',
    component: AdmissionAcademicYearSetupComponent
  },
  {
    displayName: 'Selection Criteria',
    iconName: 'ti-check-box',
    route: '/admissions/setup/selection-criteria',
    component: AdmissionSelectionCriteriaSetupComponent
  }
];
