import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const timeAttendanceMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Attendance Log',
    iconName: 'punch_clock',
    route: '/human-resource/time-attendance',
    componentLoader: () => import('./time-attendance-list/time-attendance-list.component').then(m => m.TimeAttendanceListComponent)
  },
];
