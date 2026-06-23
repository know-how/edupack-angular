import { NavItem } from "../../core/layout/sidenav/nav-item/nav-item";
import { GroupManagementComponent } from "./group-management/group-management.component";
import { ActiveUsersComponent } from "./user-management/components/active-users/active-users.component";
import { ProvisionUsersComponent } from "./user-management/components/provision-users/provision-users.component";
import { UserSessionsComponent } from "./user-management/components/user-sessions/user-sessions.component";
import { RoleMatrixComponent } from "./user-management/components/role-matrix/role-matrix.component";
import { PermissionMatrixComponent } from "./user-management/components/permission-matrix/permission-matrix.component";
import { UserGroupsComponent } from "./user-management/components/user-groups/user-groups.component";
import { GroupMatrixComponent } from "./user-management/components/group-matrix/group-matrix.component";
import { UserManagementDashboardComponent } from "./user-management/components/dashboard/user-management-dashboard.component";


export const systemSettingsMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/system-settings/dashboard',
    component: UserManagementDashboardComponent
  },
  {
    navCap: 'User Directory',
  },
  {
    displayName: 'Active Users',
    iconName: 'manage_accounts',
    route: '/system-settings/directory/active',
    component: ActiveUsersComponent
  },
  {
    displayName: 'Provision Users',
    iconName: 'person_add_alt',
    route: '/system-settings/directory/provision',
    component: ProvisionUsersComponent
  },
  {
    displayName: 'User Sessions',
    iconName: 'history_toggle_off',
    route: '/system-settings/directory/sessions',
    component: UserSessionsComponent
  },
  {
    navCap: 'Access Control',
  },
  {
    displayName: 'Roles Registry',
    iconName: 'badge',
    route: '/system-settings/access/roles',
    component: RoleMatrixComponent
  },
  {
    displayName: 'Permission Matrix',
    iconName: 'grid_on',
    route: '/system-settings/access/permission-matrix',
    component: PermissionMatrixComponent
  },
  {
    navCap: 'Group Policies',
  },
  {
    displayName: 'User Groups',
    iconName: 'groups',
    route: '/system-settings/groups/manage',
    component: UserGroupsComponent
  },
  {
    displayName: 'Group Matrix',
    iconName: 'hub',
    route: '/system-settings/groups/matrix',
    component: GroupMatrixComponent
  },
];

