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
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/student-portal/student-portal.component.ts
var _StudentPortalComponent = class _StudentPortalComponent {
};
_StudentPortalComponent.\u0275fac = function StudentPortalComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _StudentPortalComponent)();
};
_StudentPortalComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StudentPortalComponent, selectors: [["app-student-portal"]], decls: 2, vars: 0, consts: [[1, "student-portal-container"]], template: function StudentPortalComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "router-outlet");
    \u0275\u0275elementEnd();
  }
}, dependencies: [RouterModule, RouterOutlet], encapsulation: 2 });
var StudentPortalComponent = _StudentPortalComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StudentPortalComponent, [{
    type: Component,
    args: [{ selector: "app-student-portal", imports: [RouterModule], template: '<div class="student-portal-container">\r\n    <router-outlet></router-outlet>\r\n</div>\r\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StudentPortalComponent, { className: "StudentPortalComponent", filePath: "app/modules/student-portal/student-portal.component.ts", lineNumber: 10 });
})();

// src/app/modules/student-portal/student-portal.routing.ts
var routes = [
  {
    path: "",
    component: StudentPortalComponent,
    children: [
      { path: "dashboard", loadComponent: () => import("./chunk-MT7QWHVE.js").then((m) => m.StudentDashboardComponent) },
      // Add more routes here (timetable, financials)
      { path: "", redirectTo: "dashboard", pathMatch: "full" }
    ]
  }
];
var _StudentPortalRoutingModule = class _StudentPortalRoutingModule {
};
_StudentPortalRoutingModule.\u0275fac = function StudentPortalRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _StudentPortalRoutingModule)();
};
_StudentPortalRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _StudentPortalRoutingModule });
_StudentPortalRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var StudentPortalRoutingModule = _StudentPortalRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StudentPortalRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/student-portal/student-portal.module.ts
var _StudentPortalModule = class _StudentPortalModule {
};
_StudentPortalModule.\u0275fac = function StudentPortalModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _StudentPortalModule)();
};
_StudentPortalModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _StudentPortalModule });
_StudentPortalModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  StudentPortalRoutingModule,
  StudentPortalComponent
] });
var StudentPortalModule = _StudentPortalModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StudentPortalModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        StudentPortalRoutingModule,
        StudentPortalComponent
      ]
    }]
  }], null, null);
})();
export {
  StudentPortalModule
};
//# sourceMappingURL=chunk-4BR3B7K5.js.map
