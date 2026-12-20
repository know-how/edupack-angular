import { RouterModule, Routes } from '@angular/router';
import { NgModule } from "@angular/core";

// Import from the NEW module
import { ActiveUsersComponent } from './user-management/components/active-users/active-users.component';
import { ProvisionUsersComponent } from './user-management/components/provision-users/provision-users.component';
import { PermissionMatrixComponent } from './user-management/components/permission-matrix/permission-matrix.component';
import { UserSessionsComponent } from './user-management/components/user-sessions/user-sessions.component';
import { UserGroupsComponent } from './user-management/components/user-groups/user-groups.component';
import { StudentDirectoryComponent } from './user-management/components/student-directory/student-directory.component';
import { PasswordChangeRequestsComponent } from '../security/pages/password-change-requests.component';
import { adminGuard } from '../../core/auth/guards';

export const systemSettingRoutes: Routes = [
  { path: "", redirectTo: "dashboard", pathMatch: "full" },
  {
    path: "dashboard",
    canActivate: [adminGuard],
    loadComponent: () => import('./user-management/components/dashboard/user-management-dashboard.component')
      .then(m => m.UserManagementDashboardComponent)
  },
  {
    path: "modules",
    canActivate: [adminGuard],
    loadComponent: () => import('./module-management/module-management.component')
      .then(m => m.ModuleManagementComponent)
  },
  {
    path: "license",
    canActivate: [adminGuard],
    loadComponent: () => import('./license/license-settings.component')
      .then(m => m.LicenseSettingsComponent)
  },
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
    path: "ai/assistant",
    canActivate: [adminGuard],
    loadComponent: () => import('./ai-assistant/ai-assistant.component').then(m => m.AiAssistantComponent)
  },
  {
    path: "ai/routing",
    canActivate: [adminGuard],
    loadComponent: () => import('./ai-routing/ai-routing.component').then(m => m.AiRoutingComponent)
  },
  {
    path: "ai/runtime",
    canActivate: [adminGuard],
    loadComponent: () => import('./ai-runtime-settings/ai-runtime-settings.component').then(m => m.AiRuntimeSettingsComponent)
  },
  {
    path: "ai/observability",
    canActivate: [adminGuard],
    loadComponent: () => import('./ai-observability/ai-observability.component').then(m => m.AiObservabilityComponent)
  },
  {
    path: "directory",
    children: [
      { path: "active", component: ActiveUsersComponent },
      { path: "provision", component: ProvisionUsersComponent },
      { path: "students", component: StudentDirectoryComponent },
      { path: "sessions", component: UserSessionsComponent }
    ]
  },
  {
    path: "access",
    children: [
      { path: "permission-matrix", component: PermissionMatrixComponent },
      { path: "password-change-requests", component: PasswordChangeRequestsComponent }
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
