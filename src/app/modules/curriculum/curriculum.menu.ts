import {NavItem} from "../../core/layout/sidenav/nav-item/nav-item";

export const curriculumMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/curriculum',
  },
  {
    displayName: 'Program',
    iconName: 'ti-write',
    route: '/curriculum/curriculum-program',
  },
  {
    displayName: 'Courses',
    iconName: 'ti-layers-alt',
    route: '/curriculum/curriculum-course',
  },
  {
    displayName: 'Sections',
    iconName: 'ti-direction-alt',
    route: '/curriculum/curriculum-sections',
  },
  {
    displayName: 'Grading Criteria',
    iconName: 'ti-panel',
    route: '/curriculum/curriculum-grading-criteria',
  },
  {
    displayName: 'Curriculum Outcome',
    iconName: 'ti-menu-alt',
    route: '/curriculum/curriculum-outcome',
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'Categories',
    iconName: 'ti-layout-list-post',
    route: '/curriculum/curriculum-category',
  },
  {
    displayName: 'Rubic',
    iconName: 'ti-layout-list-post',
    route: '/curriculum/curriculum-rubic',
  },
]
