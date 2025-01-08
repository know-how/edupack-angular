import {NavItem} from "../../../core/layout/sidenav/nav-item/nav-item";

export const hrMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/human-resource/hr',
  },
  // {
  //   displayName: 'Nestsed List',
  //   iconName: 'ti-home',
  //   route: '/human-resource/hr',
  //   children: [
  //     {
  //       displayName:"Test",
  //       route:"Test",
  //     },
  //     {
  //       displayName:"Test",
  //       route:"Test",
  //     },
  //   ]
  // },
  {
    displayName: 'Grades',
    iconName: 'ti-google',
    route: '/human-resource/hr/grade-management',
  },
  {
    displayName: 'Designations',
    iconName: 'ti-crown',
    route: '/human-resource/hr/designation-management',
  },
  {
    displayName: 'Departments',
    iconName: 'ti-layout-tab-v',
    route: '/human-resource/hr/department-management',
  },
  {
    displayName: 'Sub Departments',
    iconName: 'ti-layout-sidebar-right',
    route: '/human-resource/hr/sub-department-management',
  },
  {
    displayName: 'Sections',
    iconName: 'ti-layout-grid3',
    route: '/human-resource/hr/section-management',
  },
  {
    displayName: 'Employee Database',
    iconName: 'ti-home',
    route: '/human-resource/hr/employee-management',
  },
  ]
