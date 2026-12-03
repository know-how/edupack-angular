import {
  RouterModule
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import "./chunk-H3WRYBJM.js";
import {
  NgModule,
  setClassMetadata,
  ɵɵdefineInjector,
  ɵɵdefineNgModule
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/hr/hr.routes.ts
var hrRoutes = [
  // { path: "", component: HrComponent },
  // { path: "grade-management", component: GradeComponent },
  // { path: "designation-management", component: DesignationComponent },
  // { path: "department-management", component: DepartmentComponent },
  // { path: "sub-department-management", component: SubDepartmentComponent },
  // { path: "section-management", component: SectionComponent },
  // { path: "employee-management", component: EmployeeDatabaseComponent },
];
var _HrRoutes = class _HrRoutes {
};
_HrRoutes.\u0275fac = function HrRoutes_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HrRoutes)();
};
_HrRoutes.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HrRoutes });
_HrRoutes.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(hrRoutes), RouterModule] });
var HrRoutes = _HrRoutes;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HrRoutes, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(hrRoutes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/human-resource/hr/hr.module.ts
var _HrModule = class _HrModule {
};
_HrModule.\u0275fac = function HrModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HrModule)();
};
_HrModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HrModule });
_HrModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [HrRoutes] });
var HrModule = _HrModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HrModule, [{
    type: NgModule,
    args: [{
      declarations: [],
      imports: [
        HrRoutes
      ]
      // providers: [
      //   { provide: NAV_ITEMS, useValue: hrMenu }
      // ]
    }]
  }], null, null);
})();
export {
  HrModule
};
//# sourceMappingURL=chunk-ZEMCZWJB.js.map
