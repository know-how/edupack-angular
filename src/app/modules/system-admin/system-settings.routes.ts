import { RouterModule, Routes } from '@angular/router';
import { NgModule } from "@angular/core";

// Import from the NEW module
import { ActiveUsersComponent } from './user-management/components/active-users/active-users.component';
import { ProvisionUsersComponent } from './user-management/components/provision-users/provision-users.component';
import { PermissionMatrixComponent } from './user-management/components/permission-matrix/permission-matrix.component';
import { UserSessionsComponent } from './user-management/components/user-sessions/user-sessions.component';
import { UserGroupsComponent } from './user-management/components/user-groups/user-groups.component';
import { adminGuard } from '../../core/auth/guards';

export const systemSettingRoutes: Routes = [
  { path: "", redirectTo: "directory/active", pathMatch: "full" },
  { path: "dashboard", redirectTo: "directory/active", pathMatch: "full" },
  {
    path: "ai",
    canActivate: [adminGuard],
    loadComponent: () => import('./ai-settings/ai-settings.component').then(m => m.AiSettingsComponent)
  },
  {
    path: "ai/providers",
    canActivate: [adminGuard],
    loadComponent: () => import('./ai-providers/ai-providers.component').then(m => m.AiProvidersComponent)
  },
  {
    path: "ai/models",
    canActivate: [adminGuard],
    loadComponent: () => import('./ai-models/ai-models.component').then(m => m.AiModelsComponent)
  },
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
      { path: "permission-matrix", component: PermissionMatrixComponent }
    ]
  },
  {
    path: "groups",
    children: [
      { path: "manage", component: UserGroupsComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(systemSettingRoutes)],
  exports: [RouterModule],
})
export class SystemSettingsRoutes { }
