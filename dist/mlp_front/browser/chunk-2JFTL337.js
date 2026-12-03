// src/app/modules/hostel-management/hostel-management.menu.ts
var hostelManagementMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Dashboard",
    iconName: "ti-home",
    route: "/hostel-management",
    componentLoader: () => import("./chunk-4GH527OC.js").then((m) => m.HostelDashboardComponent)
  },
  {
    displayName: "Hostel Management",
    iconName: "ti-building",
    route: "/hostel-management/hostel-management",
    componentLoader: () => import("./chunk-3XP2TLI6.js").then((m) => m.AllHostelsComponent)
  },
  {
    displayName: "Hostel Request",
    iconName: "ti-clipboard",
    route: "/hostel-management/hostel-requests",
    componentLoader: () => import("./chunk-SS5DNBK7.js").then((m) => m.HostelRequestListComponent)
  },
  {
    displayName: "Hostel History",
    iconName: "ti-time",
    route: "/hostel-management/hostel-histories",
    componentLoader: () => import("./chunk-J26VATDQ.js").then((m) => m.HostelHistoryListComponent)
  },
  {
    navCap: "Settings"
  },
  {
    displayName: "Hostel Room Categories",
    iconName: "ti-home",
    route: "/hostel-management/categories",
    componentLoader: () => import("./chunk-CKPJK2RS.js").then((m) => m.HostelCategoryComponent)
  }
];

export {
  hostelManagementMenu
};
//# sourceMappingURL=chunk-2JFTL337.js.map
