// src/app/modules/fleet-management/fleet-management.menu.ts
var fleetManagementMenu = [
  {
    navCap: "Fleet"
  },
  {
    displayName: "Dashboard",
    iconName: "ti-dashboard",
    route: "/fleet/dashboard",
    componentLoader: () => import("./chunk-E6VEOJFB.js").then((m) => m.FleetDashboardComponent)
  },
  {
    displayName: "Vehicles",
    iconName: "ti-car",
    route: "/fleet/vehicles",
    componentLoader: () => import("./chunk-ILKZQME2.js").then((m) => m.VehicleListComponent)
  },
  {
    displayName: "Vehicle Requests",
    iconName: "ti-notepad",
    route: "/fleet/requests",
    componentLoader: () => import("./chunk-DYBYSI3M.js").then((m) => m.VehicleRequestListComponent)
  },
  {
    displayName: "Daily Logs",
    iconName: "ti-book",
    route: "/fleet/daily-logs",
    componentLoader: () => import("./chunk-YBJRVC3B.js").then((m) => m.DailyLogListComponent)
  },
  {
    displayName: "Maintenance Scheduler",
    iconName: "ti-wrench",
    route: "/fleet/maintenance",
    componentLoader: () => import("./chunk-U5C6ZVNH.js").then((m) => m.MaintenanceScheduleComponent)
  }
];

export {
  fleetManagementMenu
};
//# sourceMappingURL=chunk-ZNMCGNKF.js.map
