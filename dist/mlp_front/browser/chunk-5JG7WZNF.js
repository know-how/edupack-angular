import {
  RouterModule,
  RouterOutlet
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule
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

// src/app/modules/procurement/procurement.component.ts
var _ProcurementComponent = class _ProcurementComponent {
};
_ProcurementComponent.\u0275fac = function ProcurementComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ProcurementComponent)();
};
_ProcurementComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProcurementComponent, selectors: [["app-procurement"]], decls: 1, vars: 0, template: function ProcurementComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet");
  }
}, dependencies: [RouterModule, RouterOutlet], encapsulation: 2 });
var ProcurementComponent = _ProcurementComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProcurementComponent, [{
    type: Component,
    args: [{ selector: "app-procurement", standalone: true, imports: [RouterModule], template: "<router-outlet></router-outlet>" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProcurementComponent, { className: "ProcurementComponent", filePath: "app/modules/procurement/procurement.component.ts", lineNumber: 10 });
})();

// src/app/modules/procurement/procurement-routing.module.ts
var routes = [
  {
    path: "",
    component: ProcurementComponent,
    children: [
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-GYGJEZIO.js").then((m) => m.ProcurementDashboardComponent)
      },
      {
        path: "requisitions",
        loadComponent: () => import("./chunk-YYUVGED2.js").then((m) => m.RequisitionListComponent)
      },
      {
        path: "purchase-orders",
        loadComponent: () => import("./chunk-DD7WH7RW.js").then((m) => m.PurchaseOrderListComponent)
      }
    ]
  }
];
var _ProcurementRoutingModule = class _ProcurementRoutingModule {
};
_ProcurementRoutingModule.\u0275fac = function ProcurementRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ProcurementRoutingModule)();
};
_ProcurementRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ProcurementRoutingModule });
_ProcurementRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var ProcurementRoutingModule = _ProcurementRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProcurementRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/procurement/procurement.module.ts
var _ProcurementModule = class _ProcurementModule {
};
_ProcurementModule.\u0275fac = function ProcurementModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ProcurementModule)();
};
_ProcurementModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ProcurementModule });
_ProcurementModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  ProcurementRoutingModule,
  ProcurementComponent
] });
var ProcurementModule = _ProcurementModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProcurementModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        ProcurementRoutingModule,
        ProcurementComponent
      ]
    }]
  }], null, null);
})();
export {
  ProcurementModule
};
//# sourceMappingURL=chunk-5JG7WZNF.js.map
