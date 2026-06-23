import { RouterModule, Routes } from "@angular/router";
import { ExamManagementComponent } from "./exam-management.component";
import { ExamListComponent } from "./exam-list/exam-list.component";
import { NgModule } from "@angular/core";

export const examManagementRoutes: Routes = [
  { path: "", component: ExamManagementComponent },
  { path: "dashboard", component: ExamManagementComponent },
  { path: "exams", component: ExamListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(examManagementRoutes)],
  exports: [RouterModule],
})
export class ExamManagementRoutes { }
