import {NavItem} from "../../core/layout/sidenav/nav-item/nav-item";

export const admissionMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/admissions',
  },
  {
    displayName: 'Academic Years',
    iconName: 'ti-calendar',
    route: '/admissions/admission-academic-year',
  },
  {
    displayName: 'Semesters',
    iconName: 'ti-calendar',
    route: '/admissions/admission-semester',
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'Dashboard',
    iconName: 'ti-home',
    route: '/admission',
  },
]
