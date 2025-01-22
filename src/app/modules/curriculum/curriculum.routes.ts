import {RouterModule, Routes} from "@angular/router";
import {CurriculumProgramComponent} from "./curriculum-program/curriculum-program.component";
import {CurriculumComponent} from "./curriculum.component";
import {CurriculumCategoryComponent} from "./curriculum-category/curriculum-category.component";
import {NgModule} from "@angular/core";
import {CurriculumCourseComponent} from "./curriculum-course/curriculum-course.component";
import {CurriculumRubicComponent} from "./curriculum-rubic/curriculum-rubic.component";
import {CurriculumSectionComponent} from "./curriculum-section/curriculum-section.component";
import {CurriculumGradingCriteriaComponent} from "./curriculum-grading-criteria/curriculum-grading-criteria.component";
import {CurriculumOutcomeComponent} from "./curriculum-outcome/curriculum-outcome.component";

export  const curriculumRoutes: Routes = [
  {path : "", component: CurriculumComponent},
  {path : "curriculum-program", component: CurriculumProgramComponent},
  {path : "curriculum-category", component: CurriculumCategoryComponent},
  {path : "curriculum-course", component: CurriculumCourseComponent},
  {path : "curriculum-rubic", component: CurriculumRubicComponent},
  {path : "curriculum-sections", component: CurriculumSectionComponent},
  {path : "curriculum-grading-criteria", component: CurriculumGradingCriteriaComponent},
  {path : "curriculum-outcome", component: CurriculumOutcomeComponent},
]

@NgModule({
  imports: [RouterModule.forChild(curriculumRoutes)],
  exports: [RouterModule],
})
export class CurriculumRoutes{}
