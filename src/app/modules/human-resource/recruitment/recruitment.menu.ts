import {NavItem} from "../../../core/layout/sidenav/nav-item/nav-item";

export const recruitmentMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/human-resource/recruitment',
    componentLoader: () => import('./recruitment.component').then(m => m.RecruitmentComponent)
  },
  {
    displayName: 'All Applicants',
    iconName: 'ti-agenda',
    route: '/human-resource/recruitment/all-applicants',
    componentLoader: () => import('./all-applicants/all-applicants.component').then(m => m.AllApplicantsComponent)
  },
  {
    displayName:"Approved Applicant",
    iconName: 'ti-agenda',
    route:"/human-resource/recruitment/approved-applicants",
    component: ""
  },
  {
    displayName:"Vacancies",
    iconName: 'ti-agenda',
    route:"/human-resource/recruitment/job-vacancies",
    componentLoader: () => import('./job-vacant/job-vacant.component').then(m => m.JobVacantComponent)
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
    navCap: 'Settings',
  },
  {
    displayName: 'Approval Stages',
    iconName: 'ti-crown',
    route: '/human-resource/recruitment/approval-stage-management',
    componentLoader: () => import('./approval-stage/approval-stage.component').then(m => m.ApprovalStageComponent)
  },
  {
    displayName: 'Job Categories',
    iconName: 'ti-layout-tab-v',
    route: '/human-resource/recruitment/job-category-management',
    componentLoader: () => import('./job-category/job-category.component').then(m => m.JobCategoryComponent)
  },
  {
    displayName: 'Selection Scheme',
    iconName: 'ti-layout-sidebar-right',
    route: '/human-resource/recruitment/sub-department-management',
    componentLoader: () => import('./select-scheme/select-scheme.component').then(m => m.SelectSchemeComponent)
  },
  ]
