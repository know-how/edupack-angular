// src/app/modules/curriculum/curriculum.menu.ts
var curriculumMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Dashboard",
    route: "/curriculum/dashboard"
    // component: CurriculumComponent // Use route instead of component for loading
  },
  {
    displayName: "Program",
    iconName: "ti-write",
    route: "/curriculum/programs",
    componentLoader: () => import("./chunk-X4VRT55Z.js").then((m) => m.CurriculumProgramComponent)
  },
  {
    displayName: "Courses",
    iconName: "ti-layers-alt",
    route: "/curriculum/courses",
    componentLoader: () => import("./chunk-TZYPT6O3.js").then((m) => m.CurriculumCourseComponent)
  },
  {
    displayName: "Sections",
    iconName: "ti-direction-alt",
    route: "/curriculum/sections",
    componentLoader: () => import("./chunk-3ZDTWWGL.js").then((m) => m.CurriculumSectionComponent)
  },
  {
    displayName: "Classes",
    iconName: "ti-microsoft",
    route: "/curriculum/class-management",
    componentLoader: () => import("./chunk-RI44LXHX.js").then((m) => m.CurriculumClassComponent)
  },
  {
    displayName: "Grading Criteria",
    iconName: "ti-panel",
    route: "/curriculum/grading-criteria",
    componentLoader: () => import("./chunk-GS5DICRJ.js").then((m) => m.CurriculumGradingCriteriaComponent)
  },
  {
    displayName: "Curriculum Outcome",
    iconName: "ti-menu-alt",
    route: "/curriculum/outcomes",
    componentLoader: () => import("./chunk-JBCSFGVQ.js").then((m) => m.CurriculumOutcomeComponent)
  },
  {
    displayName: "Timetable",
    iconName: "ti-calendar",
    route: "/curriculum/timetable"
    // component: TimetableManagerComponent
  },
  {
    navCap: "Settings"
  },
  {
    displayName: "Categories",
    iconName: "ti-layout-list-post",
    route: "/curriculum/categories",
    componentLoader: () => import("./chunk-LWCAK76U.js").then((m) => m.CurriculumCategoryComponent)
  },
  {
    displayName: "Rubric",
    iconName: "ti-layout-list-post",
    route: "/curriculum/rubrics",
    componentLoader: () => import("./chunk-PZZRDEJA.js").then((m) => m.CurriculumRubricComponent)
  }
];

// src/app/modules/financials/financials.menu.ts
var financialsMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Dashboard",
    iconName: "home",
    route: "/financial-management",
    componentLoader: () => import("./chunk-XWEUMIWU.js").then((m) => m.FinancialsComponent)
  },
  {
    navCap: "Settings"
  },
  {
    displayName: "System Currencies",
    iconName: "currency_bitcoin",
    route: "/financial-management/system-currencies",
    componentLoader: () => import("./chunk-ON5GPBXI.js").then((m) => m.FinancialCurrencyComponent)
  }
];

// src/app/modules/procurement/procurement.menu.ts
var procurementMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Dashboard",
    iconName: "ti-dashboard",
    route: "/procurement/dashboard",
    componentLoader: () => import("./chunk-GYGJEZIO.js").then((m) => m.ProcurementDashboardComponent)
  },
  {
    displayName: "Requisitions",
    iconName: "ti-files",
    route: "/procurement/requisitions"
  },
  {
    displayName: "Purchase Orders",
    iconName: "ti-shopping-cart",
    route: "/procurement/purchase-orders"
  },
  {
    displayName: "Suppliers",
    iconName: "ti-truck",
    route: "/procurement/suppliers",
    disabled: true
  }
];

export {
  curriculumMenu,
  financialsMenu,
  procurementMenu
};
//# sourceMappingURL=chunk-COCKXPS2.js.map
