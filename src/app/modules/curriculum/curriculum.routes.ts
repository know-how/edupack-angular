import { RouterModule, Routes } from "@angular/router";
import { CurriculumProgramComponent } from "./curriculum-program/curriculum-program.component";
import { CurriculumComponent } from "./curriculum.component";
import { CurriculumCategoryComponent } from "./curriculum-category/curriculum-category.component";
import { NgModule } from "@angular/core";
import { CurriculumCourseComponent } from "./curriculum-course/curriculum-course.component";
import { CurriculumRubricComponent } from "./curriculum-rubric/curriculum-rubric.component";
import { CurriculumSectionComponent } from "./curriculum-section/curriculum-section.component";
import { CurriculumGradingCriteriaComponent } from "./curriculum-grading-criteria/curriculum-grading-criteria.component";
import { CurriculumOutcomeComponent } from "./curriculum-outcome/curriculum-outcome.component";

export const curriculumRoutes: Routes = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  },
  {
    path: "dashboard",
    loadComponent: () => import('./curriculum-dashboard/curriculum-dashboard.component').then(m => m.CurriculumDashboardComponent)
  },
  { path: "programs", component: CurriculumProgramComponent },
  {
    path: "programs/detail/:id",
    loadComponent: () => import('./curriculum-program/detail/curriculum-program-detail.component').then(m => m.CurriculumProgramDetailComponent)
  },
  { path: "categories", component: CurriculumCategoryComponent },
  { path: "courses", component: CurriculumCourseComponent },
  {
    path: "courses/detail/:id",
    loadComponent: () => import('./curriculum-course/detail/curriculum-course-detail.component').then(m => m.CurriculumCourseDetailComponent)
  },
  { path: "rubrics", component: CurriculumRubricComponent },
  { path: "sections", component: CurriculumSectionComponent },
  { path: "grading-criteria", component: CurriculumGradingCriteriaComponent },
  { path: "outcomes", component: CurriculumOutcomeComponent },
  {
    path: "class-management",
    loadComponent: () => import('./curriculum-class/curriculum-class.component').then(m => m.CurriculumClassComponent)
  },
  {
    path: "class-scheduling",
    loadComponent: () => import('./class-scheduling/class-scheduling.component').then(m => m.ClassSchedulingComponent)
  },
  {
    path: "timetable",
    loadComponent: () => import('./timetable-manager/timetable-manager.component').then(m => m.TimetableManagerComponent)
  }
]

@NgModule({
  imports: [RouterModule.forChild(curriculumRoutes)],
  exports: [RouterModule],
})
export class CurriculumRoutes { }
