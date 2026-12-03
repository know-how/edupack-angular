// src/app/modules/system-admin/system-settings.menu.ts
var systemSettingsMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Dashboard",
    iconName: "dashboard",
    route: "/system-settings/dashboard",
    componentLoader: () => import("./chunk-5DTKUALA.js").then((m) => m.UserManagementDashboardComponent)
  },
  {
    displayName: "AI Settings",
    iconName: "psychology",
    route: "/system-settings/ai",
    componentLoader: () => import("./chunk-7ESPKVRX.js").then((m) => m.AiSettingsComponent)
  },
  {
    displayName: "AI Providers",
    iconName: "hub",
    route: "/system-settings/ai/providers",
    componentLoader: () => import("./chunk-SIOS4D25.js").then((m) => m.AiProvidersComponent)
  },
  {
    displayName: "AI Model Catalog",
    iconName: "view_list",
    route: "/system-settings/ai/models",
    componentLoader: () => import("./chunk-GD7DJ6SC.js").then((m) => m.AiModelsComponent)
  },
  {
    navCap: "User Directory"
  },
  {
    displayName: "Active Users",
    iconName: "manage_accounts",
    route: "/system-settings/directory/active",
    componentLoader: () => import("./chunk-C62OPC32.js").then((m) => m.ActiveUsersComponent)
  },
  {
    displayName: "Provision Users",
    iconName: "person_add_alt",
    route: "/system-settings/directory/provision",
    componentLoader: () => import("./chunk-MWMBQ65F.js").then((m) => m.ProvisionUsersComponent)
  },
  {
    displayName: "Account Status",
    iconName: "history_toggle_off",
    route: "/system-settings/directory/sessions",
    componentLoader: () => import("./chunk-CK76QBBB.js").then((m) => m.UserSessionsComponent)
  },
  {
    navCap: "Access Control"
  },
  {
    displayName: "Permission Matrix",
    iconName: "grid_on",
    route: "/system-settings/access/permission-matrix",
    componentLoader: () => import("./chunk-TWDAJCQF.js").then((m) => m.PermissionMatrixComponent)
  },
  {
    navCap: "Group Policies"
  },
  {
    displayName: "User Groups",
    iconName: "groups",
    route: "/system-settings/groups/manage",
    componentLoader: () => import("./chunk-GRQ76FZQ.js").then((m) => m.UserGroupsComponent)
  }
];

export {
  systemSettingsMenu
};
//# sourceMappingURL=chunk-KHYB7ABZ.js.map
