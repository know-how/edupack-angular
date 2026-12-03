import {
  MatList,
  MatListItem,
  MatListItemLine
} from "./chunk-VMZOQ6P4.js";
import {
  NAV_ITEMS
} from "./chunk-5FMMNIEX.js";
import {
  MatTab,
  MatTabGroup,
  MatTabLabel
} from "./chunk-RGTOVOM2.js";
import {
  MatDivider
} from "./chunk-45SO3N2N.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  fleetManagementMenu
} from "./chunk-ZNMCGNKF.js";
import "./chunk-346ISJSG.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule
} from "./chunk-E5DGDBPR.js";
import {
  MatSelect
} from "./chunk-44SH5TOH.js";
import {
  MatCheckbox
} from "./chunk-EWTSTZMV.js";
import "./chunk-VF365AI7.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-DNT53SXW.js";
import "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import {
  MatError,
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatIconButton
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon
} from "./chunk-O6HBRCDL.js";
import {
  ReactiveFormsModule
} from "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import {
  MatNativeDateModule
} from "./chunk-IIT4VSA5.js";
import "./chunk-DGLLQEAK.js";
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import "./chunk-QQQI3IT2.js";
import "./chunk-KTWYMEMV.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import {
  RouterModule,
  RouterOutlet
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  DatePipe,
  NgClass,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  NgModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/fleet-management/fleet-management.component.ts
var _FleetManagementComponent = class _FleetManagementComponent {
};
_FleetManagementComponent.\u0275fac = function FleetManagementComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FleetManagementComponent)();
};
_FleetManagementComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetManagementComponent, selectors: [["app-fleet-management"]], standalone: false, decls: 1, vars: 0, template: function FleetManagementComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet");
  }
}, dependencies: [RouterOutlet], encapsulation: 2 });
var FleetManagementComponent = _FleetManagementComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetManagementComponent, [{
    type: Component,
    args: [{ selector: "app-fleet-management", standalone: false, template: "<router-outlet></router-outlet>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetManagementComponent, { className: "FleetManagementComponent", filePath: "app/modules/fleet-management/fleet-management.component.ts", lineNumber: 9 });
})();

// src/app/modules/fleet-management/fleet-management-routing.module.ts
var routes = [
  {
    path: "",
    component: FleetManagementComponent,
    children: [
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-E6VEOJFB.js").then((m) => m.FleetDashboardComponent)
      },
      {
        path: "vehicles",
        loadComponent: () => import("./chunk-ILKZQME2.js").then((m) => m.VehicleListComponent)
      },
      {
        path: "requests",
        loadComponent: () => import("./chunk-DYBYSI3M.js").then((m) => m.VehicleRequestListComponent)
      },
      {
        path: "daily-logs",
        loadComponent: () => import("./chunk-YBJRVC3B.js").then((m) => m.DailyLogListComponent)
      },
      {
        path: "maintenance",
        loadComponent: () => import("./chunk-U5C6ZVNH.js").then((m) => m.MaintenanceScheduleComponent)
      }
    ]
  }
];
var _FleetManagementRoutingModule = class _FleetManagementRoutingModule {
};
_FleetManagementRoutingModule.\u0275fac = function FleetManagementRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FleetManagementRoutingModule)();
};
_FleetManagementRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FleetManagementRoutingModule });
_FleetManagementRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var FleetManagementRoutingModule = _FleetManagementRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetManagementRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/fleet-management/fleet-management.module.ts
var _FleetManagementModule = class _FleetManagementModule {
};
_FleetManagementModule.\u0275fac = function FleetManagementModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FleetManagementModule)();
};
_FleetManagementModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FleetManagementModule });
_FleetManagementModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
  { provide: NAV_ITEMS, useValue: fleetManagementMenu }
], imports: [
  FleetManagementRoutingModule,
  BreadcrumbComponent,
  MatCard,
  MatCardHeader,
  MatFormField,
  ReactiveFormsModule,
  MatSelect,
  MatOption,
  MatButton,
  MatDatepicker,
  MatDatepickerModule,
  MatInputModule,
  MatNativeDateModule,
  MatCheckbox,
  MatIcon,
  MatIconButton,
  MatTabGroup,
  MatTab,
  MatList,
  MatListItem,
  MatDivider
] });
var FleetManagementModule = _FleetManagementModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetManagementModule, [{
    type: NgModule,
    args: [{
      declarations: [
        FleetManagementComponent
      ],
      imports: [
        FleetManagementRoutingModule,
        BreadcrumbComponent,
        MatCard,
        MatCardContent,
        MatCardFooter,
        MatCardHeader,
        MatCardTitle,
        MatFormField,
        MatInput,
        MatLabel,
        NgIf,
        ReactiveFormsModule,
        MatSelect,
        MatOption,
        NgForOf,
        MatButton,
        MatError,
        MatDatepickerInput,
        MatDatepicker,
        MatDatepickerModule,
        MatInputModule,
        MatNativeDateModule,
        MatCheckbox,
        MatIcon,
        MatIconButton,
        MatTabGroup,
        MatTab,
        MatTabLabel,
        MatList,
        MatListItem,
        NgClass,
        DatePipe,
        MatListItemLine,
        MatDivider
      ],
      providers: [
        { provide: NAV_ITEMS, useValue: fleetManagementMenu }
      ]
    }]
  }], null, null);
})();
export {
  FleetManagementModule
};
//# sourceMappingURL=chunk-DJIA376A.js.map
