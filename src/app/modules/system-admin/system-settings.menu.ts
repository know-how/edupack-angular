import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";


export const systemSettingsMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/system-settings/dashboard',
    componentLoader: () => import('./user-management/components/dashboard/user-management-dashboard.component').then(m => m.UserManagementDashboardComponent)
  },
  {
    displayName: 'System Modules',
    iconName: 'widgets',
    route: '/system-settings/modules',
    componentLoader: () => import('./module-management/module-management.component').then(m => m.ModuleManagementComponent)
  },
  {
    displayName: 'License & Renewal',
    iconName: 'verified_user',
    route: '/system-settings/license',
    componentLoader: () => import('./license/license-settings.component').then(m => m.LicenseSettingsComponent)
  },
  {
    displayName: 'AI Settings',
    iconName: 'psychology',
    route: '/system-settings/ai',
    componentLoader: () => import('./ai-settings/ai-settings.component').then(m => m.AiSettingsComponent)
  },
  {
    displayName: 'AI Providers',
    iconName: 'hub',
    route: '/system-settings/ai/providers',
    componentLoader: () => import('./ai-providers/ai-providers.component').then(m => m.AiProvidersComponent)
  },
  {
    displayName: 'AI Model Catalog',
    iconName: 'view_list',
    route: '/system-settings/ai/models',
    componentLoader: () => import('./ai-models/ai-models.component').then(m => m.AiModelsComponent)
  },
  {
    displayName: 'AI Assistant',
    iconName: 'smart_toy',
    route: '/system-settings/ai/assistant',
    componentLoader: () => import('./ai-assistant/ai-assistant.component').then(m => m.AiAssistantComponent)
  },
  {
    displayName: 'AI Routing & Health',
    iconName: 'alt_route',
    route: '/system-settings/ai/routing',
    componentLoader: () => import('./ai-routing/ai-routing.component').then(m => m.AiRoutingComponent)
  },
  {
    displayName: 'AI Runtime Settings',
    iconName: 'tune',
    route: '/system-settings/ai/runtime',
    componentLoader: () => import('./ai-runtime-settings/ai-runtime-settings.component').then(m => m.AiRuntimeSettingsComponent)
  },
  {
    displayName: 'AI Observability',
    iconName: 'monitoring',
    route: '/system-settings/ai/observability',
    componentLoader: () => import('./ai-observability/ai-observability.component').then(m => m.AiObservabilityComponent)
  },
  {
    navCap: 'User Directory',
  },
  {
    displayName: 'Active Users',
    iconName: 'manage_accounts',
    route: '/system-settings/directory/active',
    componentLoader: () => import('./user-management/components/active-users/active-users.component').then(m => m.ActiveUsersComponent)
  },
  {
    displayName: 'Provision Users',
    iconName: 'person_add_alt',
    route: '/system-settings/directory/provision',
    componentLoader: () => import('./user-management/components/provision-users/provision-users.component').then(m => m.ProvisionUsersComponent)
  },
  {
    displayName: 'Account Status',
    iconName: 'history_toggle_off',
    route: '/system-settings/directory/sessions',
    componentLoader: () => import('./user-management/components/user-sessions/user-sessions.component').then(m => m.UserSessionsComponent)
  },
  {
    displayName: 'Students',
    iconName: 'school',
    route: '/system-settings/directory/students',
    componentLoader: () => import('./user-management/components/student-directory/student-directory.component').then(m => m.StudentDirectoryComponent)
  },
  {
    displayName: 'Staff',
    iconName: 'badge',
    route: '/system-settings/directory/staff',
    componentLoader: () => import('../human-resource/hr/employee-database/employee-database.component').then(m => m.EmployeeDatabaseComponent)
  },
  {
    navCap: 'Access Control',
  },
  {
    displayName: 'Permission Matrix',
    iconName: 'grid_on',
    route: '/system-settings/access/permission-matrix',
    componentLoader: () => import('./user-management/components/permission-matrix/permission-matrix.component').then(m => m.PermissionMatrixComponent)
  },
  {
    displayName: 'Password Reset Management',
    iconName: 'password',
    route: '/system-settings/access/password-change-requests',
    componentLoader: () => import('../security/pages/password-change-requests.component').then(m => m.PasswordChangeRequestsComponent)
  },
  {
    navCap: 'Group Policies',
  },
  {
    displayName: 'User Groups',
    iconName: 'groups',
    route: '/system-settings/groups/manage',
    componentLoader: () => import('./user-management/components/user-groups/user-groups.component').then(m => m.UserGroupsComponent)
  },
];
