import {RouterModule, Routes} from "@angular/router";
import {ExamManagementComponent} from "./exam-management.component";
import {NgModule} from "@angular/core";

export const examManagementRoutes: Routes = [
  {path:"", component:ExamManagementComponent},
];

@NgModule({
  imports: [RouterModule.forChild(examManagementRoutes)],
  exports: [RouterModule],
})
export class ExamManagementRoutes{}
