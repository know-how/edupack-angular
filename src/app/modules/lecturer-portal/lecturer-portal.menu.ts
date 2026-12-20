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
  },
  { navCap: 'Teaching & Learning' },
  {
    displayName: 'Course Content',
    iconName: 'folder_copy',
    route: '/lecturers/content',
    componentLoader: () => import('./lecturer-content.component').then(m => m.LecturerContentComponent)
  },
  {
    displayName: 'Assignments, Quizzes & Tests',
    iconName: 'assignment',
    route: '/lecturers/assessments',
    componentLoader: () => import('./lecturer-lms-assignments.component').then(m => m.LecturerLmsAssignmentsComponent)
  },
  {
    displayName: 'Virtual Classrooms',
    iconName: 'video_call',
    route: '/lecturers/classrooms',
    componentLoader: () => import('./lecturer-classrooms.component').then(m => m.LecturerClassroomsComponent)
  },
  {
    displayName: 'Reports & History',
    iconName: 'insights',
    route: '/lecturers/reports',
    componentLoader: () => import('./lecturer-reports.component').then(m => m.LecturerReportsComponent)
  }
];
