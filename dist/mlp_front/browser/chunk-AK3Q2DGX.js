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
  billingMenu
} from "./chunk-ABXGO2NR.js";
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

// src/app/modules/billing/billing.component.ts
var _BillingComponent = class _BillingComponent {
};
_BillingComponent.\u0275fac = function BillingComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BillingComponent)();
};
_BillingComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BillingComponent, selectors: [["app-billing"]], standalone: false, decls: 1, vars: 0, template: function BillingComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet");
  }
}, dependencies: [RouterOutlet], encapsulation: 2 });
var BillingComponent = _BillingComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BillingComponent, [{
    type: Component,
    args: [{ selector: "app-billing", standalone: false, template: "<router-outlet></router-outlet>" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BillingComponent, { className: "BillingComponent", filePath: "app/modules/billing/billing.component.ts", lineNumber: 9 });
})();

// src/app/modules/billing/billing.routes.ts
var billingRoutes = [
  {
    path: "",
    component: BillingComponent,
    children: [
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-BC5DBWUW.js").then((m) => m.BillingDashboardComponent)
      },
      {
        path: "accounts",
        loadComponent: () => import("./chunk-2QVNEUCA.js").then((m) => m.StudentAccountsComponent)
      },
      {
        path: "invoices",
        loadComponent: () => import("./chunk-BWXLARCP.js").then((m) => m.InvoicesComponent)
      },
      {
        path: "credit-notes",
        loadComponent: () => import("./chunk-CQEG4CH2.js").then((m) => m.CreditNotesComponent)
      },
      {
        path: "debit-notes",
        loadComponent: () => import("./chunk-5SDNS5WF.js").then((m) => m.DebitNotesComponent)
      },
      {
        path: "allocations",
        loadComponent: () => import("./chunk-FIBHUBIJ.js").then((m) => m.PaymentAllocationsComponent)
      },
      {
        path: "runs",
        loadComponent: () => import("./chunk-DECV4D7Z.js").then((m) => m.BillingRunsComponent)
      }
    ]
  }
];
var _BillingRoutes = class _BillingRoutes {
};
_BillingRoutes.\u0275fac = function BillingRoutes_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BillingRoutes)();
};
_BillingRoutes.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _BillingRoutes });
_BillingRoutes.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(billingRoutes), RouterModule] });
var BillingRoutes = _BillingRoutes;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BillingRoutes, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(billingRoutes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/billing/billing.module.ts
var _BillingModule = class _BillingModule {
};
_BillingModule.\u0275fac = function BillingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BillingModule)();
};
_BillingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _BillingModule });
_BillingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
  { provide: NAV_ITEMS, useValue: billingMenu }
], imports: [
  BillingRoutes,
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
var BillingModule = _BillingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BillingModule, [{
    type: NgModule,
    args: [{
      declarations: [
        BillingComponent
      ],
      imports: [
        BillingRoutes,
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
        { provide: NAV_ITEMS, useValue: billingMenu }
      ]
    }]
  }], null, null);
})();
export {
  BillingModule
};
//# sourceMappingURL=chunk-AK3Q2DGX.js.map
