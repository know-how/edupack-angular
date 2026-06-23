import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";
import { CurriculumComponent } from "./curriculum.component";
import { CurriculumProgramComponent } from "./curriculum-program/curriculum-program.component";
import { CurriculumCourseComponent } from "./curriculum-course/curriculum-course.component";
import { CurriculumSectionComponent } from "./curriculum-section/curriculum-section.component";
import { CurriculumGradingCriteriaComponent } from "./curriculum-grading-criteria/curriculum-grading-criteria.component";
import { CurriculumOutcomeComponent } from "./curriculum-outcome/curriculum-outcome.component";
import { CurriculumCategoryComponent } from "./curriculum-category/curriculum-category.component";
import { CurriculumRubricComponent } from "./curriculum-rubric/curriculum-rubric.component";
import { CurriculumClassComponent } from "./curriculum-class/curriculum-class.component";

export const curriculumMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    route: '/curriculum/dashboard',
    // component: CurriculumComponent // Use route instead of component for loading
  },
  {
    displayName: 'Program',
    iconName: 'ti-write',
    route: '/curriculum/programs',
    component: CurriculumProgramComponent
  },
  {
    displayName: 'Courses',
    iconName: 'ti-layers-alt',
    route: '/curriculum/courses',
    component: CurriculumCourseComponent
  },
  {
    displayName: 'Sections',
    iconName: 'ti-direction-alt',
    route: '/curriculum/sections',
    component: CurriculumSectionComponent
  },
  {
    displayName: 'Classes',
    iconName: 'ti-microsoft',
    route: '/curriculum/class-management',
    component: CurriculumClassComponent
  },
  {
    displayName: 'Grading Criteria',
    iconName: 'ti-panel',
    route: '/curriculum/grading-criteria',
    component: CurriculumGradingCriteriaComponent
  },
  {
    displayName: 'Curriculum Outcome',
    iconName: 'ti-menu-alt',
    route: '/curriculum/outcomes',
    component: CurriculumOutcomeComponent
  },
  {
    displayName: 'Timetable',
    iconName: 'ti-calendar',
    route: '/curriculum/timetable',
    // component: TimetableManagerComponent
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'Categories',
    iconName: 'ti-layout-list-post',
    route: '/curriculum/categories',
    component: CurriculumCategoryComponent
  },
  {
    displayName: 'Rubric',
    iconName: 'ti-layout-list-post',
    route: '/curriculum/rubrics',
    component: CurriculumRubricComponent
  },
]
