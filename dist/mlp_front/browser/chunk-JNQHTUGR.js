// src/app/modules/admission/admission.menu.ts
var admissionMenu = [
  // =======================================================
  // ==             1. Operational Dashboard              ==
  // =======================================================
  {
    displayName: "Admissions Funnel",
    iconName: "ti-bar-chart",
    // analytics -> ti-bar-chart
    route: "/admissions/dashboard",
    componentLoader: () => import("./chunk-M3NXERHP.js").then((m) => m.AdmissionDashboardComponent)
    // description: 'Real-time view of Applicants per Stage (Applied -> Interview -> Offered).'
  },
  {
    displayName: "Kanban Board",
    iconName: "ti-view-list-alt",
    // view_kanban -> ti-view-list-alt
    route: "/admissions/pipeline",
    componentLoader: () => import("./chunk-VJH4AGRR.js").then((m) => m.ApplicationPipelineComponent)
    // description: 'Move applications between Stages (e.g., from "Review" to "Interview").'
  },
  // =======================================================
  // ==             2. Application Management             ==
  // =======================================================
  {
    navCap: "Processing"
  },
  {
    displayName: "All Applications",
    iconName: "ti-user",
    // recent_actors -> ti-user
    route: "/admissions/applications/list",
    componentLoader: () => import("./chunk-FVRKAKJW.js").then((m) => m.ApplicantListComponent)
    // description: 'Searchable registry of all AdmissionsApplication records.'
  },
  {
    displayName: "Document Verification",
    iconName: "ti-check-box",
    // fact_check -> ti-check-box
    route: "/admissions/applications/documents",
    componentLoader: () => import("./chunk-INSSMPAZ.js").then((m) => m.DocumentVerificationComponent)
    // description: 'Verify `ApplicantDocument` uploads (Transcripts/IDs).'
  },
  {
    displayName: "Interviews & Assessments",
    iconName: "ti-calendar",
    // event_available -> ti-calendar
    route: "/admissions/interviews",
    componentLoader: () => import("./chunk-YR4VYF2C.js").then((m) => m.InterviewManagementComponent)
    // description: 'Manage `AdmissionInterview` schedules and input scores.'
  },
  // =======================================================
  // ==             3. Decisions & Offers                 ==
  // =======================================================
  {
    navCap: "Decisions"
  },
  {
    displayName: "Selection Committee",
    iconName: "ti-id-badge",
    // how_to_reg -> ti-id-badge
    route: "/admissions/selection",
    componentLoader: () => import("./chunk-LHXD4H72.js").then((m) => m.SelectionCommitteeComponent)
    // description: 'Bulk approve candidates based on `AdmissionSelectionCritea`.'
  },
  {
    displayName: "Offer Management",
    iconName: "ti-email",
    // outgoing_mail -> ti-email
    route: "/admissions/offers",
    componentLoader: () => import("./chunk-LMI5F43W.js").then((m) => m.OfferManagementComponent)
    // description: 'Track `AdmissionOffer` status, expiry, and deposits.'
  },
  // =======================================================
  // ==             4. Configuration (Setup)              ==
  // =======================================================
  {
    navCap: "Setup"
  },
  {
    displayName: "Intake Sessions",
    iconName: "ti-time",
    // date_range -> ti-time
    route: "/admissions/setup/sessions",
    componentLoader: () => import("./chunk-O4BETG3A.js").then((m) => m.AdmissionSessionSetupComponent)
    // description: 'Configure `AdmissionSession` and link to Academic Years.'
  },
  {
    displayName: "Programs",
    iconName: "ti-package",
    // changed icon to distinguish
    route: "/admissions/setup/programs",
    componentLoader: () => import("./chunk-IZ2LITKF.js").then((m) => m.ProgramsSetupComponent)
    // description: 'Map `AdmissionProgram` to Curriculum.'
  },
  {
    displayName: "Quotas",
    iconName: "ti-pie-chart",
    route: "/admissions/setup/quotas",
    componentLoader: () => import("./chunk-KBVFYXI3.js").then((m) => m.QuotasSetupComponent)
    // description: 'Manage seats for Programs per Session.'
  },
  {
    displayName: "Workflow Stages",
    iconName: "ti-layers",
    // account_tree -> ti-layers
    route: "/admissions/setup/stages",
    componentLoader: () => import("./chunk-IUZSVZLF.js").then((m) => m.StagesSetupComponent)
    // description: 'Define `AdmissionStage` and assign `AdmissionStageApprover`.'
  },
  {
    displayName: "Semesters",
    iconName: "ti-calendar",
    route: "/admissions/setup/semesters",
    componentLoader: () => import("./chunk-UEHIILIH.js").then((m) => m.AdmissionSemesterSetupComponent)
  },
  {
    displayName: "Academic Years",
    iconName: "ti-calendar",
    route: "/admissions/setup/academic-years",
    componentLoader: () => import("./chunk-TH3FKAYY.js").then((m) => m.AdmissionAcademicYearSetupComponent)
  },
  {
    displayName: "Selection Criteria",
    iconName: "ti-check-box",
    route: "/admissions/setup/selection-criteria",
    componentLoader: () => import("./chunk-ALO6NQG4.js").then((m) => m.AdmissionSelectionCriteriaSetupComponent)
  }
];

export {
  admissionMenu
};
//# sourceMappingURL=chunk-JNQHTUGR.js.map
