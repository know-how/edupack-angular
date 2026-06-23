import { RouterModule, Routes } from '@angular/router';
import { NgModule } from "@angular/core";

// Import from the NEW module
import { ActiveUsersComponent } from './user-management/components/active-users/active-users.component';
import { ProvisionUsersComponent } from './user-management/components/provision-users/provision-users.component';
import { RoleMatrixComponent } from './user-management/components/role-matrix/role-matrix.component';
import { UserSessionsComponent } from './user-management/components/user-sessions/user-sessions.component';
import { UserGroupsComponent } from './user-management/components/user-groups/user-groups.component';
import { GroupMatrixComponent } from './user-management/components/group-matrix/group-matrix.component';

export const systemSettingRoutes: Routes = [
  { path: "", redirectTo: "directory/active", pathMatch: "full" },
  { path: "dashboard", redirectTo: "directory/active", pathMatch: "full" },
  {
    path: "directory",
    children: [
      { path: "active", component: ActiveUsersComponent },
      { path: "provision", component: ProvisionUsersComponent },
      { path: "sessions", component: UserSessionsComponent }
    ]
  },
  {
    path: "access",
    children: [
      { path: "roles", component: RoleMatrixComponent },
      // Permission Matrix was same as Role Matrix in new design or separate?
      // For now point to RoleMatrix as the main access control
      { path: "permission-matrix", component: RoleMatrixComponent }
    ]
  },
  {
    path: "groups",
    children: [
      { path: "manage", component: UserGroupsComponent },
      { path: "matrix", component: GroupMatrixComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(systemSettingRoutes)],
  exports: [RouterModule],
})
export class SystemSettingsRoutes { }
