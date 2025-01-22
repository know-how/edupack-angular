import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import {RecruitmentComponent} from "./recruitment.component";
import {ApprovalStageComponent} from "./approval-stage/approval-stage.component";
import {JobCategoryComponent} from "./job-category/job-category.component";
import {SelectSchemeComponent} from "./select-scheme/select-scheme.component";
import {JobVacantComponent} from "./job-vacant/job-vacant.component";


export const recruitmentRoutes: Routes = [
  {path:"", component:RecruitmentComponent},
  {path:"all-applicants", component:ApprovalStageComponent},
  {path:"approved-applicants", component:ApprovalStageComponent},
  {path:"job-vacancies", component:JobVacantComponent},
  {path:"approval-stage-management", component:ApprovalStageComponent},
  {path:"job-category-management", component:JobCategoryComponent},
  {path:"selection-scheme-management", component:SelectSchemeComponent}
];

@NgModule({
  imports: [RouterModule.forChild(recruitmentRoutes)],
  exports: [RouterModule],
})
export class RecruitmentRoutes { }
