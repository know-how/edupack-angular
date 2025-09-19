import {NavItem} from "../../../core/layout/sidenav/nav-item/nav-item";

export const recruitmentMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/human-resource/recruitment',
  },
  {
    displayName: 'All Applicants',
    iconName: 'ti-agenda',
    route: '/human-resource/recruitment/all-applicants',
  },
  {
    displayName:"Approved Applicant",
    iconName: 'ti-agenda',
    route:"/human-resource/recruitment/approved-applicants",
  },
  {
    displayName:"Vacancies",
    iconName: 'ti-agenda',
    route:"/human-resource/recruitment/job-vacancies",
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
  },
  {
    displayName: 'Job Categories',
    iconName: 'ti-layout-tab-v',
    route: '/human-resource/recruitment/job-category-management',
  },
  {
    displayName: 'Selection Scheme',
    iconName: 'ti-layout-sidebar-right',
    route: '/human-resource/recruitment/sub-department-management',
  },
  {
    navCap: 'Return HR Dashboard',
  },
  {
    displayName: 'Return',
    iconName: 'ti-back-left',
    route: '/human-resource',
  },
  ]
