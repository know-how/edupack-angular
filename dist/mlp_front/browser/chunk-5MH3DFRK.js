// src/app/modules/human-resource/human-resource-module-list.ts
var hrModuleList = [
  // =======================================================
  // ==                Core HR Functions                  ==
  // =======================================================
  {
    displayName: "Info Systems",
    iconName: "badge",
    // Represents employee records and identification
    category: "HumanResource",
    // Corrected category
    route: "/human-resource/hr"
  },
  {
    displayName: "Leave",
    iconName: "event_busy",
    // A calendar day marked as unavailable
    category: "HumanResource",
    // Corrected category
    route: "/human-resource/leave"
  },
  {
    displayName: "Payroll",
    iconName: "receipt_long",
    // Perfect for payslips and financial records
    category: "HumanResource",
    // Corrected category
    route: "/human-resource/payroll"
  },
  {
    displayName: "Recruitment",
    iconName: "person_search",
    // More direct icon for finding candidates
    category: "HumanResource",
    // Corrected category
    route: "/human-resource/recruitment"
  },
  {
    displayName: "Time attendance",
    iconName: "punch_clock",
    // The most fitting icon for this function
    category: "HumanResource",
    // Corrected category
    route: "/human-resource/time-attendance"
    // Recommended route change
  },
  // =======================================================
  // ==           Employee Support & Growth               ==
  // =======================================================
  {
    displayName: "Asset Management",
    iconName: "important_devices",
    // Represents company assets like laptops/phones
    category: "HumanResource",
    // Corrected category
    route: "/human-resource/asset-management"
    // Recommended route change
  },
  {
    displayName: "Employee Engagement",
    iconName: "sentiment_satisfied",
    // Represents employee morale and satisfaction
    category: "HumanResource",
    // Corrected category
    route: "/human-resource/engagement-and-satisfaction"
    // Recommended route change
  },
  {
    displayName: "Healthy And Safety",
    iconName: "health_and_safety",
    // The official icon for this, perfect
    category: "HumanResource",
    // Corrected category
    route: "/human-resource/safety"
    // Recommended route change
  },
  {
    displayName: "Performance Management",
    iconName: "trending_up",
    // Represents growth and performance metrics
    category: "HumanResource",
    // Corrected category
    route: "/human-resource/performance"
    // Recommended route change
  },
  {
    displayName: "Training And Development",
    iconName: "model_training",
    // Directly represents learning and development
    category: "HumanResource",
    // Corrected category
    route: "/human-resource/training"
    // Recommended route change
  },
  // =======================================================
  // ==                Configuration                      ==
  // =======================================================
  {
    displayName: "Human Resource Settings",
    iconName: "tune",
    // A common and clear icon for settings/configuration
    category: "HumanResource",
    // Corrected category
    route: "/human-resource/settings"
    // Recommended route change
  }
];

// src/app/modules/human-resource/hr/hr.menu.ts
var hrMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Dashboard",
    iconName: "dashboard",
    // The standard icon for an overview/dashboard
    route: "/human-resource/hr",
    componentLoader: () => import("./chunk-4R6KROVR.js").then((m) => m.HrComponent)
  },
  {
    displayName: "Employee Database",
    iconName: "groups",
    // Represents a collection of people/employees
    route: "/human-resource/hr/employee-management",
    componentLoader: () => import("./chunk-25G6KLOZ.js").then((m) => m.EmployeeDatabaseComponent)
  },
  // --- NEW: Added a navCap to logically group organizational settings ---
  {
    navCap: "Organization Setup"
  },
  {
    displayName: "Grades",
    iconName: "grade",
    // A star, perfect for representing levels or grades
    route: "/human-resource/hr/grade-management",
    componentLoader: () => import("./chunk-E5E74FM2.js").then((m) => m.GradeComponent)
  },
  {
    displayName: "Designations",
    iconName: "badge",
    // Represents an official title or role
    route: "/human-resource/hr/designation-management",
    componentLoader: () => import("./chunk-CQ4TCVYY.js").then((m) => m.DesignationComponent)
  },
  {
    displayName: "Departments",
    iconName: "corporate_fare",
    // The standard icon for a building/department
    route: "/human-resource/hr/department-management",
    componentLoader: () => import("./chunk-4GJ37QSC.js").then((m) => m.DepartmentComponent)
  },
  {
    displayName: "Sub Departments",
    iconName: "account_tree",
    // Perfectly illustrates a parent-child hierarchy
    route: "/human-resource/hr/sub-department-management",
    componentLoader: () => import("./chunk-QRA34LR2.js").then((m) => m.SubDepartmentComponent)
  },
  {
    displayName: "Sections",
    iconName: "splitscreen",
    // Represents a division or section of a larger group
    route: "/human-resource/hr/section-management",
    componentLoader: () => import("./chunk-UAHUF32B.js").then((m) => m.SectionComponent)
  }
];

// src/app/modules/human-resource/leave/leave.menu.ts
var leaveMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Dashboard",
    iconName: "dashboard",
    // Standard icon for a module's main page
    route: "/human-resource/leave",
    componentLoader: () => import("./chunk-GPO2VURL.js").then((m) => m.LeaveComponent)
  },
  {
    displayName: "Leave Requests",
    iconName: "checklist_rtl",
    // Represents a list of requests needing action
    route: "/human-resource/leave/leave-request",
    // Corrected route for consistency
    componentLoader: () => import("./chunk-D5RRKKVX.js").then((m) => m.LeaveRequestComponent)
  },
  {
    displayName: "Leave Calendar",
    iconName: "event_busy",
    // Represents a list of requests needing action
    route: "/human-resource/leave/leave-calendar",
    // Corrected route for consistency
    componentLoader: () => import("./chunk-OSDC2VZM.js").then((m) => m.LeaveCalendarComponent)
  },
  // Changed "Settings Test" to a more professional "Configuration"
  {
    navCap: "Configuration"
  },
  {
    displayName: "Leave Types",
    // Pluralized for consistency
    iconName: "event_available",
    // Represents different types of available leave days
    route: "/human-resource/leave/leave-type",
    componentLoader: () => import("./chunk-W233CX63.js").then((m) => m.LeaveTypeComponent)
  },
  {
    displayName: "Attachment Types",
    // Shortened for clarity
    iconName: "attachment",
    // The universal icon for attachments
    route: "/human-resource/leave/leave-attachment-type",
    componentLoader: () => import("./chunk-7ALJHA2J.js").then((m) => m.LeaveAttachmentTypeComponent)
  },
  {
    displayName: "Approval Stages",
    // Pluralized for consistency
    iconName: "approval_delegation",
    // Perfectly represents a multi-stage approval process
    route: "/human-resource/leave/leave-approval-stages",
    componentLoader: () => import("./chunk-YCXEEUIE.js").then((m) => m.LeaveApprovalStageComponent)
  }
];

// src/app/modules/human-resource/payroll/payroll-management.menu.ts
var payrollManagementMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Dashboard",
    iconName: "dashboard",
    // More specific than 'home'
    route: "/human-resource/payroll"
  },
  {
    displayName: "Payroll Management",
    iconName: "receipt_long",
    // Represents payslips and payroll records
    route: "/human-resource/payroll/payroll-management"
  },
  {
    navCap: "Payroll Rules/Templates"
  },
  {
    displayName: "Payroll Components",
    iconName: "assignment",
    route: "/human-resource/payroll/payroll-component"
  },
  {
    displayName: "Payroll Pay Rates",
    iconName: "payments",
    // The standard icon for money and rates
    route: "/human-resource/payroll/payroll-pay-rate"
  },
  {
    displayName: "Payroll Items",
    iconName: "description",
    route: "/human-resource/payroll/payroll-pay-item"
  },
  {
    navCap: "Settings"
  },
  // {
  //   displayName: 'Contributions',
  //   iconName: 'add_card', // Represents adding funds (e.g., to a pension)
  //   route: '/human-resource/payroll/payroll-contribution-management',
  // children: [
  // {
  //   displayName:"Contribution Types",
  //   // Child items use 'ti-direction' from your global styles
  //   route:"/human-resource/payroll/payroll-contribution-types", // Corrected route
  // },
  // {
  //   displayName:"Contribution Management",
  //   // Child items use 'ti-direction' from your global styles
  //   route:"/human-resource/payroll/payroll-contribution-management",
  // },
  // ]
  // },
  // {
  //   displayName: 'Deductions',
  //   iconName: 'remove_circle_outline', // A clear "minus" symbol
  //   route: '/human-resource/payroll/payroll-deduction-management',
  // children: [
  //   {
  //     displayName:"Deductions Types",
  //     // Child items use 'ti-direction' from your global styles
  //     route:"/human-resource/payroll/payroll-deduction-types",
  //   },
  //   {
  //     displayName:"Deductions Management",
  //     // Child items use 'ti-direction' from your global styles
  //     route:"c", // Corrected route
  //   },
  // ]
  // },
  {
    displayName: "Payroll Pay Periods",
    iconName: "calendar_month",
    // A calendar, perfect for time periods
    route: "/human-resource/payroll/payroll-pay-periods"
  },
  {
    displayName: "Payroll Pay Grades",
    iconName: "grading",
    //
    route: "/human-resource/payroll/payroll-pay-grades"
  },
  {
    displayName: "Payroll Tax Brackets",
    iconName: "percent",
    // The universal symbol for taxes and percentages
    route: "/human-resource/payroll/payroll-pay-tax"
  },
  {
    displayName: "Payroll Time Off",
    iconName: "event_busy",
    // Represents approved time away from work
    route: "",
    children: [
      {
        displayName: "Time Off Types",
        // Child items use 'ti-direction' from your global styles
        route: "/human-resource/payroll/payroll-time-off-types"
        // Corrected route
      },
      {
        displayName: "Time Off Management",
        // Child items use 'ti-direction' from your global styles
        route: "/human-resource/payroll/payroll-time-off-management"
      }
    ]
  }
];

// src/app/modules/human-resource/recruitment/recruitment.menu.ts
var recruitmentMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Dashboard",
    iconName: "ti-home",
    route: "/human-resource/recruitment",
    componentLoader: () => import("./chunk-PWZENML7.js").then((m) => m.RecruitmentComponent)
  },
  {
    displayName: "All Applicants",
    iconName: "ti-agenda",
    route: "/human-resource/recruitment/all-applicants",
    componentLoader: () => import("./chunk-RMHSC5O3.js").then((m) => m.AllApplicantsComponent)
  },
  {
    displayName: "Approved Applicant",
    iconName: "ti-agenda",
    route: "/human-resource/recruitment/approved-applicants",
    component: ""
  },
  {
    displayName: "Vacancies",
    iconName: "ti-agenda",
    route: "/human-resource/recruitment/job-vacancies",
    componentLoader: () => import("./chunk-FVDH652T.js").then((m) => m.JobVacantComponent)
  },
  // {
  //   displayName: 'Applicants',
  //   iconName: 'ti-home',
  //   route: '',
  //   children: [
  //     {
  //       displayName:"All applicant",
  //       route:"/human-resource/recruitment/all-applicant",
  //     },
  //     {
  //       displayName:"Approved Applicant",
  //       route:"/human-resource/recruitment/approved-applicant",
  //     },
  //   ]
  // },
  {
    navCap: "Settings"
  },
  {
    displayName: "Approval Stages",
    iconName: "ti-crown",
    route: "/human-resource/recruitment/approval-stage-management",
    componentLoader: () => import("./chunk-46H2NVEE.js").then((m) => m.ApprovalStageComponent)
  },
  {
    displayName: "Job Categories",
    iconName: "ti-layout-tab-v",
    route: "/human-resource/recruitment/job-category-management",
    componentLoader: () => import("./chunk-3D5VQ3JI.js").then((m) => m.JobCategoryComponent)
  },
  {
    displayName: "Selection Scheme",
    iconName: "ti-layout-sidebar-right",
    route: "/human-resource/recruitment/sub-department-management",
    componentLoader: () => import("./chunk-3B273CO7.js").then((m) => m.SelectSchemeComponent)
  }
];

// src/app/modules/human-resource/engagement-and-satisfaction/engagement-and-satisfaction.menu.ts
var engagementAndSatisfactionMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Dashboard",
    iconName: "dashboard",
    // Standard icon for a module's main page
    route: "/human-resource/engagement-and-satisfaction",
    componentLoader: () => import("./chunk-POZZNB6T.js").then((m) => m.SurveyManagementComponent)
  },
  {
    navCap: "Configuration"
  },
  {
    displayName: "Survey Sections",
    // Pluralized for consistency
    iconName: "ballot",
    // Represents a ballot or form
    route: "/human-resource/engagement-and-satisfaction/survey-sections-management",
    componentLoader: () => import("./chunk-TTS7THKQ.js").then((m) => m.SurveySectionManagementComponent)
  },
  {
    displayName: "Survey Answer Categories",
    // Pluralized for consistency
    iconName: "category",
    // Represents organization or categorization
    route: "/human-resource/engagement-and-satisfaction/survey-answer-categories",
    componentLoader: () => import("./chunk-6W36FICN.js").then((m) => m.SurveyAnswerCategoryComponent)
  },
  {
    displayName: "Survey Question Bank",
    // Pluralized for consistency
    iconName: "question_answer",
    // Represents a question or a conversation
    route: "/human-resource/engagement-and-satisfaction/survey-question-bank",
    componentLoader: () => import("./chunk-FQ6IYV5J.js").then((m) => m.SurveyQuestionBankComponent)
  },
  {
    navCap: "Reports And Analytics"
  }
];

export {
  hrModuleList,
  hrMenu,
  leaveMenu,
  payrollManagementMenu,
  recruitmentMenu,
  engagementAndSatisfactionMenu
};
//# sourceMappingURL=chunk-5MH3DFRK.js.map
