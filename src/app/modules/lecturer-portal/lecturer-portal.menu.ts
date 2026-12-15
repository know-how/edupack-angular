import { NavItem } from '../../core/layout/sidenav/nav-item/nav-item';

export const lecturerPortalMenu: NavItem[] = [
  { navCap: 'Lecturer Portal' },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/lecturers',
    componentLoader: () => import('./lecturer-dashboard.component').then(m => m.LecturerDashboardComponent)
  },
  {
    displayName: 'Lecturer Profiles',
    iconName: 'badge',
    route: '/lecturers/profiles',
    componentLoader: () => import('./lecturer-profile-list.component').then(m => m.LecturerProfileListComponent)
  },
  {
    displayName: 'Course Assignments',
    iconName: 'menu_book',
    route: '/lecturers/assignments',
    componentLoader: () => import('./lecturer-assignment-list.component').then(m => m.LecturerAssignmentListComponent)
  }
];
