import {RouterModule, Routes} from "@angular/router";
import {HumanResourceComponent} from "../human-resource.component";
import {GroupManagementComponent} from "../../system-admin/group-management/group-management.component";
import {UserManagementComponent} from "../../system-admin/user-management/user-management.component";
import {NgModule} from "@angular/core";
import {HrComponent} from "./hr.component";
import {GradeComponent} from "./grade/grade.component";
import {DesignationComponent} from "./designation/designation.component";
import {DepartmentComponent} from "./department/department.component";
import {SubDepartmentComponent} from "./sub-department/sub-department.component";
import {SectionComponent} from "./section/section.component";
import {EmployeeDatabaseComponent} from "./employee-database/employee-database.component";

export const hrRoutes: Routes = [
  {path:"", component:HrComponent},
  {path:"grade-management", component:GradeComponent},
  {path:"designation-management", component:DesignationComponent},
  {path:"department-management", component:DepartmentComponent},
  {path:"sub-department-management", component:SubDepartmentComponent},
  {path:"section-management", component:SectionComponent},
  {path:"employee-management", component:EmployeeDatabaseComponent},
];

@NgModule({
  imports: [RouterModule.forChild(hrRoutes)],
  exports: [RouterModule],
})
export class HrRoutes { }
