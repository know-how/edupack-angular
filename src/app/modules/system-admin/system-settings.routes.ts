import { RouterModule, Routes } from '@angular/router';
import {SystemAdminComponent} from "./system-admin.component";
import {GroupManagementComponent} from "./group-management/group-management.component";
import {UserManagementComponent} from "./user-management/user-management.component";
import {NgModule} from "@angular/core";

export const systemSettingRoutes: Routes = [
  {path:"", component:SystemAdminComponent},
  {path:"system-settings-group-management", component:GroupManagementComponent},
  {path:"system-settings-user-management", component:UserManagementComponent},
];

@NgModule({
  imports: [RouterModule.forChild(systemSettingRoutes)],
  exports: [RouterModule],
})
export class SystemSettingsRoutes { }
