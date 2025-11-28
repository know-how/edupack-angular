import {NgModule} from "@angular/core";
import {RouterModule, Routes} from "@angular/router";
import {EngagementAndSatisfactionComponent} from "./engagement-and-satisfaction.component";
import {SurveyManagementComponent} from "./survey-management/survey-management.component";
import {SurveyQuestionBankComponent} from "./survey-question-bank/survey-question-bank.component";
import {SurveyAnswerCategoryComponent} from "./survey-answer-category/survey-answer-category.component";
import {SurveySectionManagementComponent} from "./survey-section-management/survey-section-management.component";

export const engagementAndSatisfactionRoutes: Routes = [
  {path:"", component:EngagementAndSatisfactionComponent},
  {path:"survey-management", component:EngagementAndSatisfactionComponent},
  {path:"survey-sections-management", component:SurveySectionManagementComponent},
  {path:"survey-question-bank", component: SurveyQuestionBankComponent},
  {path:"survey-answer-categories", component:SurveyAnswerCategoryComponent},
];
@NgModule({
  imports: [RouterModule.forChild(engagementAndSatisfactionRoutes)],
  exports: [RouterModule],
})
export class EngagementAndSatisfactionRoutes{}
