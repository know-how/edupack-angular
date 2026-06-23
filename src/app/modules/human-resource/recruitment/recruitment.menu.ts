import {NavItem} from "../../../core/layout/sidenav/nav-item/nav-item";
import {LeaveComponent} from "../leave/leave.component";
import {RecruitmentComponent} from "./recruitment.component";
import {AllApplicantsComponent} from "./all-applicants/all-applicants.component";
import {ApprovalStageComponent} from "./approval-stage/approval-stage.component";
import {JobCategoryComponent} from "./job-category/job-category.component";
import {SelectSchemeComponent} from "./select-scheme/select-scheme.component";
import {JobVacantComponent} from "./job-vacant/job-vacant.component";

export const recruitmentMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/human-resource/recruitment',
    component: RecruitmentComponent
  },
  {
    displayName: 'All Applicants',
    iconName: 'ti-agenda',
    route: '/human-resource/recruitment/all-applicants',
    component: AllApplicantsComponent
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
    component: JobVacantComponent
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
    component: ApprovalStageComponent
  },
  {
    displayName: 'Job Categories',
    iconName: 'ti-layout-tab-v',
    route: '/human-resource/recruitment/job-category-management',
    component: JobCategoryComponent
  },
  {
    displayName: 'Selection Scheme',
    iconName: 'ti-layout-sidebar-right',
    route: '/human-resource/recruitment/sub-department-management',
    component: SelectSchemeComponent
  },
  ]
