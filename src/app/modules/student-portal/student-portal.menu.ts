import { NavItem } from '../../core/layout/sidenav/nav-item/nav-item';

export const studentPortalMenu: NavItem[] = [
  { navCap: 'Student Portal' },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/students',
    componentLoader: () => import('./pages/dashboard/student-dashboard.component').then(m => m.StudentDashboardComponent)
  },
  {
    displayName: 'Course Enrolments',
    iconName: 'menu_book',
    route: '/students/enrollments',
    componentLoader: () => import('./pages/enrollments/student-enrollment-list.component').then(m => m.StudentEnrollmentListComponent)
  },
  {
    displayName: 'Hostel Accommodation',
    iconName: 'night_shelter',
    route: '/students/hostel',
    componentLoader: () => import('./pages/hostel/student-hostel.component').then(m => m.StudentHostelComponent)
  }
];
