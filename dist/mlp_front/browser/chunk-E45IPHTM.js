import {
  billingMenu
} from "./chunk-ABXGO2NR.js";
import {
  fleetManagementMenu
} from "./chunk-ZNMCGNKF.js";
import {
  fileManagementMenu
} from "./chunk-Y6JHMK7H.js";
import {
  engagementAndSatisfactionMenu,
  hrMenu,
  hrModuleList,
  leaveMenu,
  payrollManagementMenu,
  recruitmentMenu
} from "./chunk-5MH3DFRK.js";
import {
  parametersModuleList
} from "./chunk-AEMY43XF.js";
import {
  curriculumMenu,
  financialsMenu,
  procurementMenu
} from "./chunk-COCKXPS2.js";
import {
  hostelManagementMenu
} from "./chunk-2JFTL337.js";
import {
  systemSettingsMenu
} from "./chunk-KHYB7ABZ.js";
import {
  admissionMenu
} from "./chunk-JNQHTUGR.js";

// src/app/modules/exam-management/exam-management.menu.ts
var examManagementMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Dashboard",
    iconName: "ti-home",
    route: "/exam-management/dashboard"
  },
  {
    navCap: "Exam Management"
  },
  {
    displayName: "Exams",
    iconName: "ti-clipboard",
    route: "/exam-management/exams"
  },
  {
    displayName: "Questions",
    iconName: "ti-help",
    route: "/exam-management/questions"
  },
  {
    displayName: "Invigilation",
    iconName: "ti-eye",
    route: "/exam-management/invigilation"
  },
  {
    displayName: "Results",
    iconName: "ti-star",
    route: "/exam-management/results"
  },
  {
    navCap: "Board Management"
  },
  {
    displayName: "Mark Submissions",
    iconName: "ti-upload",
    route: "/exam-management/submissions"
  },
  {
    displayName: "Moderation",
    iconName: "ti-check",
    route: "/exam-management/moderation"
  },
  {
    displayName: "Board Meetings",
    iconName: "ti-users",
    route: "/exam-management/meetings"
  },
  {
    displayName: "Decisions",
    iconName: "ti-clipboard-check",
    route: "/exam-management/decisions"
  },
  {
    displayName: "Misconduct Cases",
    iconName: "ti-alert-triangle",
    route: "/exam-management/misconduct"
  },
  {
    displayName: "Appeals",
    iconName: "ti-message-circle",
    route: "/exam-management/appeals"
  }
];

// src/app/modules/parameters/holiday/holiday.menu.ts
var holidaysMenu = [
  {
    navCap: "Holidays"
  },
  {
    displayName: "Holiday Definitions",
    iconName: "event_note",
    route: "/parameters/holidays",
    componentLoader: () => import("./chunk-CLYB22CY.js").then((m) => m.HolidayComponent)
  }
];

// src/app/modules/parameters/campus/campus.menu.ts
var campusMenu = [
  {
    navCap: "Campus"
  },
  {
    displayName: "Campuses",
    iconName: "location_city",
    route: "/parameters/campus",
    componentLoader: () => import("./chunk-IJT5M77I.js").then((m) => m.CampusComponent)
  }
];

// src/app/modules/parameters/currency/currency.menu.ts
var currencyMenu = [
  {
    navCap: "Currency"
  },
  {
    displayName: "Currencies",
    iconName: "monetization_on",
    route: "/parameters/currency",
    componentLoader: () => import("./chunk-OFJ7K3TO.js").then((m) => m.CurrencyComponent)
  }
];

// src/app/modules/parameters/country/country.menu.ts
var countryMenu = [
  {
    navCap: "Country"
  },
  {
    displayName: "Countries",
    iconName: "public",
    route: "/parameters/country",
    componentLoader: () => import("./chunk-GW2LIN2A.js").then((m) => m.CountryComponent)
  }
];

// src/app/modules/parameters/payment-methods/payment-method.menu.ts
var paymentMethodMenu = [
  {
    navCap: "Payment Methods"
  },
  {
    displayName: "Payment Methods",
    iconName: "credit_card",
    route: "/parameters/payment-methods",
    componentLoader: () => import("./chunk-7EGY7KN2.js").then((m) => m.PaymentMethodsComponent)
  }
];

// src/app/modules/parameters/banks/banks.menu.ts
var banksMenu = [
  {
    navCap: "Banks"
  },
  {
    displayName: "Banks",
    iconName: "account_balance",
    route: "/parameters/banks",
    componentLoader: () => import("./chunk-PCVRMHJV.js").then((m) => m.BanksComponent)
  }
];

// src/app/modules/parameters/parameters.menu.ts
var parametersMenu = [
  {
    navCap: "Parameters"
  },
  {
    displayName: "Dashboard",
    iconName: "settings",
    route: "/parameters",
    componentLoader: () => import("./chunk-FIY6SRA4.js").then((m) => m.ParametersComponent)
  }
];

// src/app/modules/receipting/receipting.menu.ts
var receiptingMenu = [
  {
    navCap: "Receipting"
  },
  {
    displayName: "Receipts",
    iconName: "ti-receipt",
    route: "/receipts",
    componentLoader: () => import("./chunk-SIEFAUOO.js").then((m) => m.ReceiptsComponent)
  },
  {
    displayName: "Payment Processing",
    iconName: "ti-wallet",
    route: "/receipts/payment-processing",
    componentLoader: () => import("./chunk-HW2WNA2G.js").then((m) => m.PaymentProcessingComponent)
  }
];

// src/app/modules/human-resource/time-attendance/time-attendance.menu.ts
var timeAttendanceMenu = [];

// src/app/modules/parameters/institute/institute.menu.ts
var instituteMenu = [
  {
    navCap: "Home"
  },
  {
    displayName: "Institute Profile",
    iconName: "domain",
    // Represents the main entity/HQ
    route: "/parameters/institute/profile",
    componentLoader: () => import("./chunk-UASDADC6.js").then((m) => m.InstituteProfileComponent)
  },
  {
    displayName: "Legal Entities",
    iconName: "gavel",
    // Represents legal structure/compliance
    route: "/parameters/institute/legal-entities",
    componentLoader: () => import("./chunk-6HQRK7JI.js").then((m) => m.LegalEntitiesComponent)
  },
  {
    displayName: "Accreditations",
    iconName: "verified",
    // Represents certifications and approvals
    route: "/parameters/institute/accreditations",
    componentLoader: () => import("./chunk-I6JX2GMB.js").then((m) => m.AccreditationsComponent)
  },
  {
    displayName: "Values",
    iconName: "star",
    route: "/parameters/institute/values",
    componentLoader: () => import("./chunk-FMYPX7B2.js").then((m) => m.InstituteValuesComponent)
  }
];

// src/app/core/layout/desktop-layout/module-config.ts
var MODULE_CONFIGS = {
  "admissions": {
    menu: admissionMenu,
    moduleList: []
  },
  "billing": {
    menu: billingMenu,
    moduleList: []
  },
  "curriculum": {
    menu: curriculumMenu,
    moduleList: []
  },
  "exams": {
    menu: examManagementMenu,
    moduleList: []
  },
  "file-management": {
    menu: fileManagementMenu,
    moduleList: []
  },
  "financial-management": {
    menu: financialsMenu,
    moduleList: []
  },
  "fleet": {
    menu: fleetManagementMenu,
    moduleList: []
  },
  "hostel-management": {
    menu: hostelManagementMenu,
    moduleList: []
  },
  "human-resource": {
    menu: [],
    moduleList: hrModuleList,
    subModuleMenus: {
      "/human-resource/hr": hrMenu,
      "/human-resource/leave": leaveMenu,
      "/human-resource/payroll": payrollManagementMenu,
      "/human-resource/recruitment": recruitmentMenu,
      "/human-resource/engagement-and-satisfaction": engagementAndSatisfactionMenu,
      "/human-resource/time-attendance": timeAttendanceMenu
    }
  },
  "parameters": {
    menu: [],
    moduleList: parametersModuleList,
    subModuleMenus: {
      "/parameters/campus": campusMenu,
      "/parameters/currency": currencyMenu,
      "/parameters/country": countryMenu,
      "/parameters/payment-methods": paymentMethodMenu,
      "/parameters/banks": banksMenu,
      "/parameters/holidays": holidaysMenu,
      "/parameters/institute": instituteMenu,
      // Placeholder or add menu if exists
      "/parameters": parametersMenu
    }
  },
  "procurement": {
    menu: procurementMenu,
    moduleList: []
  },
  "receipts": {
    menu: receiptingMenu,
    moduleList: []
  },
  "system-settings": {
    menu: systemSettingsMenu,
    moduleList: []
  },
  "system-settings/ai": {
    menu: [
      {
        displayName: "AI Settings",
        iconName: "psychology",
        route: "/system-settings/ai",
        componentLoader: () => import("./chunk-7ESPKVRX.js").then((module) => module.AiSettingsComponent)
      },
      {
        displayName: "AI Providers",
        iconName: "hub",
        route: "/system-settings/ai/providers",
        componentLoader: () => import("./chunk-SIOS4D25.js").then((module) => module.AiProvidersComponent)
      },
      {
        displayName: "AI Model Catalog",
        iconName: "view_list",
        route: "/system-settings/ai/models",
        componentLoader: () => import("./chunk-GD7DJ6SC.js").then((module) => module.AiModelsComponent)
      }
    ],
    moduleList: []
  }
  // Add more modules here as you create their menu files
};
function getModuleConfig(moduleName) {
  return MODULE_CONFIGS[moduleName] || { menu: [], moduleList: [], subModuleMenus: {} };
}
function isModuleImplemented(route) {
  const key = route.replace(/^\//, "");
  const config = MODULE_CONFIGS[key];
  if (!config)
    return false;
  return Boolean(config.menu && config.menu.length > 0 || config.moduleList && config.moduleList.length > 0 || config.subModuleMenus && Object.keys(config.subModuleMenus).length > 0);
}
function filterImplementedModules(modules) {
  return modules.filter((mod) => isModuleImplemented(mod.route));
}
function getSubModuleMenu(parentModule, subModuleRoute) {
  const config = MODULE_CONFIGS[parentModule];
  console.log("\u{1F50D} Getting sub-module menu for:", parentModule, subModuleRoute);
  console.log("\u{1F4CB} Available sub-module menus:", Object.keys(config?.subModuleMenus || {}));
  const menu = config?.subModuleMenus?.[subModuleRoute] || [];
  console.log("\u{1F4CB} Returned menu:", menu);
  return menu;
}

export {
  MODULE_CONFIGS,
  getModuleConfig,
  isModuleImplemented,
  filterImplementedModules,
  getSubModuleMenu
};
//# sourceMappingURL=chunk-E45IPHTM.js.map
