import {RouterModule, Routes} from "@angular/router";
import {SystemAdminComponent} from "../system-admin/system-admin.component";
import {GroupManagementComponent} from "../system-admin/group-management/group-management.component";
import {UserManagementComponent} from "../system-admin/user-management/user-management.component";
import {NgModule} from "@angular/core";
import {HumanResourceComponent} from "./human-resource.component";

export const humanResourceRoutes: Routes = [
  {path:"", component:HumanResourceComponent},
  {path:"system-settings-group-management", component:GroupManagementComponent},
  {path:"system-settings-user-management", component:UserManagementComponent},
  {
    path:"hr",
    loadChildren: () => import('./hr/hr.module').then(m => m.HrModule)
  },
  {
    path:"recruitment",
    loadChildren: () => import('./recruitment/recruitment.module').then(m => m.RecruitmentModule)
  },
  {
    path:"leave",
    loadChildren: () => import('./leave/leave.module').then(m => m.LeaveModule)
  },
];

@NgModule({
  imports: [RouterModule.forChild(humanResourceRoutes)],
  exports: [RouterModule],
})
export class HumanResourceRoutes { }
