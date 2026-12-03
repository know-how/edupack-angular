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
  hostelManagementMenu
} from "./chunk-2JFTL337.js";
import "./chunk-346ISJSG.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule
} from "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import {
  MatSelect
} from "./chunk-44SH5TOH.js";
import {
  MatCheckbox
} from "./chunk-EWTSTZMV.js";
import "./chunk-AOFB76G5.js";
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
import "./chunk-3QIPOKS5.js";
import {
  ReactiveFormsModule
} from "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import "./chunk-GYIHY3GY.js";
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
  CommonModule,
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

// src/app/modules/hostel-management/hostel-management.component.ts
var _HostelManagementComponent = class _HostelManagementComponent {
};
_HostelManagementComponent.\u0275fac = function HostelManagementComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HostelManagementComponent)();
};
_HostelManagementComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HostelManagementComponent, selectors: [["app-hostel-management"]], standalone: false, decls: 1, vars: 0, template: function HostelManagementComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet");
  }
}, dependencies: [RouterOutlet], encapsulation: 2 });
var HostelManagementComponent = _HostelManagementComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HostelManagementComponent, [{
    type: Component,
    args: [{ selector: "app-hostel-management", standalone: false, template: "<router-outlet></router-outlet>" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HostelManagementComponent, { className: "HostelManagementComponent", filePath: "app/modules/hostel-management/hostel-management.component.ts", lineNumber: 9 });
})();

// src/app/modules/hostel-management/hostel-management.routes.ts
var hostelManagementRoutes = [
  {
    path: "",
    component: HostelManagementComponent,
    children: [
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-4GH527OC.js").then((m) => m.HostelDashboardComponent)
      },
      {
        path: "hostel-management",
        loadComponent: () => import("./chunk-3XP2TLI6.js").then((m) => m.AllHostelsComponent)
      },
      {
        path: "hostel-requests",
        loadComponent: () => import("./chunk-SS5DNBK7.js").then((m) => m.HostelRequestListComponent)
      },
      {
        path: "hostel-histories",
        loadComponent: () => import("./chunk-J26VATDQ.js").then((m) => m.HostelHistoryListComponent)
      },
      {
        path: "categories",
        loadComponent: () => import("./chunk-CKPJK2RS.js").then((m) => m.HostelCategoryComponent)
      }
    ]
  }
];
var _HostelManagementRoutes = class _HostelManagementRoutes {
};
_HostelManagementRoutes.\u0275fac = function HostelManagementRoutes_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HostelManagementRoutes)();
};
_HostelManagementRoutes.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HostelManagementRoutes });
_HostelManagementRoutes.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(hostelManagementRoutes), RouterModule] });
var HostelManagementRoutes = _HostelManagementRoutes;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HostelManagementRoutes, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(hostelManagementRoutes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/hostel-management/hostel-management.module.ts
var _HostelManagementModule = class _HostelManagementModule {
};
_HostelManagementModule.\u0275fac = function HostelManagementModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HostelManagementModule)();
};
_HostelManagementModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HostelManagementModule });
_HostelManagementModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
  { provide: NAV_ITEMS, useValue: hostelManagementMenu }
], imports: [
  HostelManagementRoutes,
  BreadcrumbComponent,
  MatCard,
  MatCardHeader,
  MatFormField,
  DataGridComponent,
  ReactiveFormsModule,
  MatSelect,
  MatOption,
  CommonModule,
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
var HostelManagementModule = _HostelManagementModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HostelManagementModule, [{
    type: NgModule,
    args: [{
      declarations: [
        HostelManagementComponent
      ],
      imports: [
        HostelManagementRoutes,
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
        DataGridComponent,
        ReactiveFormsModule,
        MatSelect,
        MatOption,
        CommonModule,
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
        { provide: NAV_ITEMS, useValue: hostelManagementMenu }
      ]
    }]
  }], null, null);
})();
export {
  HostelManagementModule
};
//# sourceMappingURL=chunk-XDC5O7X5.js.map
