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
  },
  {
    displayName: 'My Modules',
    iconName: 'library_books',
    route: '/students/modules',
    componentLoader: () => import('./lms/student-lms-modules.component').then(m => m.StudentLmsModulesComponent)
  },
  {
    displayName: 'Assignments & Tests',
    iconName: 'assignment',
    route: '/students/assignments',
    componentLoader: () => import('./lms/student-lms-assignments.component').then(m => m.StudentLmsAssignmentsComponent)
  },
  {
    displayName: 'Virtual Classes',
    iconName: 'video_call',
    route: '/students/classrooms',
    componentLoader: () => import('./lms/student-lms-classrooms.component').then(m => m.StudentLmsClassroomsComponent)
  }
];
