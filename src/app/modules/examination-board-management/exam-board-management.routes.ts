import {RouterModule, Routes} from "@angular/router";
import {ExaminationBoardManagementComponent} from "./examination-board-management.component";
import {NgModule} from "@angular/core";


export const examBoardManagementRoutes: Routes = [
  {path : "", component : ExaminationBoardManagementComponent},
];

@NgModule({
  imports: [RouterModule.forChild(examBoardManagementRoutes)],
  exports: [RouterModule],
})
export class ExamBoardManagementRoutes{}
