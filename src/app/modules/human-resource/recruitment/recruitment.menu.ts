import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const recruitmentMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/human-resource/recruitment',
    componentLoader: () => import('./recruitment-dashboard.component').then(m => m.RecruitmentDashboardComponent)
  },
  {
    displayName: 'All Applicants',
    iconName: 'ti-agenda',
    route: '/human-resource/recruitment/all-applicants',
    componentLoader: () => import('./recruitment-pages').then(m => m.RecruitmentApplicantsPageComponent)
  },
  {
    displayName: 'Approved Applicant',
    iconName: 'ti-agenda',
    route: '/human-resource/recruitment/approved-applicants',
    componentLoader: () => import('./recruitment-pages').then(m => m.RecruitmentApprovedPageComponent)
  },
  {
    displayName: 'Vacancies',
    iconName: 'ti-agenda',
    route: '/human-resource/recruitment/job-vacancies',
    componentLoader: () => import('./recruitment-pages').then(m => m.RecruitmentVacanciesPageComponent)
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'Approval Stages',
    iconName: 'ti-crown',
    route: '/human-resource/recruitment/approval-stage-management',
    componentLoader: () => import('./recruitment-pages').then(m => m.RecruitmentApprovalStagesPageComponent)
  },
  {
    displayName: 'Job Categories',
    iconName: 'ti-layout-tab-v',
    route: '/human-resource/recruitment/job-category-management',
    componentLoader: () => import('./recruitment-pages').then(m => m.RecruitmentCategoriesPageComponent)
  },
  {
    displayName: 'Selection Scheme',
    iconName: 'ti-layout-sidebar-right',
    route: '/human-resource/recruitment/selection-scheme-management',
    componentLoader: () => import('./recruitment-pages').then(m => m.RecruitmentSchemePageComponent)
  },
];
