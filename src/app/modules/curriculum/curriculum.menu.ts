import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";

export const curriculumMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    route: '/curriculum/dashboard',
    componentLoader: () => import('./curriculum-dashboard/curriculum-dashboard.component').then(m => m.CurriculumDashboardComponent)
  },
  {
    displayName: 'Program',
    iconName: 'ti-write',
    route: '/curriculum/programs',
    componentLoader: () => import('./curriculum-program/curriculum-program.component').then(m => m.CurriculumProgramComponent)
  },
  {
    displayName: 'Courses',
    iconName: 'ti-layers-alt',
    route: '/curriculum/courses',
    componentLoader: () => import('./curriculum-course/curriculum-course.component').then(m => m.CurriculumCourseComponent)
  },
  {
    displayName: 'Sections',
    iconName: 'ti-direction-alt',
    route: '/curriculum/sections',
    componentLoader: () => import('./curriculum-section/curriculum-section.component').then(m => m.CurriculumSectionComponent)
  },
  {
    displayName: 'Classes',
    iconName: 'ti-microsoft',
    route: '/curriculum/class-management',
    componentLoader: () => import('./curriculum-class/curriculum-class.component').then(m => m.CurriculumClassComponent)
  },
  {
    displayName: 'Grading Criteria',
    iconName: 'ti-panel',
    route: '/curriculum/grading-criteria',
    componentLoader: () => import('./curriculum-grading-criteria/curriculum-grading-criteria.component').then(m => m.CurriculumGradingCriteriaComponent)
  },
  {
    displayName: 'Curriculum Outcome',
    iconName: 'ti-menu-alt',
    route: '/curriculum/outcomes',
    componentLoader: () => import('./curriculum-outcome/curriculum-outcome.component').then(m => m.CurriculumOutcomeComponent)
  },
  {
    displayName: 'Timetable',
    iconName: 'ti-calendar',
    route: '/curriculum/timetable',
    componentLoader: () => import('./timetable-manager/timetable-manager.component').then(m => m.TimetableManagerComponent)
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'Categories',
    iconName: 'ti-layout-list-post',
    route: '/curriculum/categories',
    componentLoader: () => import('./curriculum-category/curriculum-category.component').then(m => m.CurriculumCategoryComponent)
  },
  {
    displayName: 'Rubric',
    iconName: 'ti-layout-list-post',
    route: '/curriculum/rubrics',
    componentLoader: () => import('./curriculum-rubric/curriculum-rubric.component').then(m => m.CurriculumRubricComponent)
  },
]
