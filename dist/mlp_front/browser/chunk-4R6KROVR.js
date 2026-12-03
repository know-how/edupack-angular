import {
  WorkflowRegistryService
} from "./chunk-DGZWDG4A.js";
import "./chunk-OJZYU3MB.js";
import "./chunk-E45IPHTM.js";
import "./chunk-ABXGO2NR.js";
import "./chunk-ZNMCGNKF.js";
import "./chunk-Y6JHMK7H.js";
import "./chunk-5MH3DFRK.js";
import "./chunk-AEMY43XF.js";
import "./chunk-COCKXPS2.js";
import "./chunk-2JFTL337.js";
import "./chunk-KHYB7ABZ.js";
import "./chunk-JNQHTUGR.js";
import {
  NavigationEnd,
  Router
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import "./chunk-H3WRYBJM.js";
import {
  Component,
  filter,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/hr/hr.component.ts
var _HrComponent = class _HrComponent {
  constructor(router) {
    this.router = router;
    this.workflows = inject(WorkflowRegistryService);
  }
  ngOnInit() {
    this.registerWorkflows();
    this.routerSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.loadData();
    });
  }
  /** HR owns its workflow shortcuts — they navigate to the module's real screens. */
  registerWorkflows() {
    this.workflows.register("human-resource", [
      {
        id: "hr-dashboard",
        label: "HR Dashboard",
        icon: "dashboard",
        run: () => this.workflows.openModule("/human-resource", "/human-resource/hr")
      },
      {
        id: "hr-employees",
        label: "Employee Database",
        icon: "groups",
        run: () => this.workflows.openModule("/human-resource", "/human-resource/hr/employee-management")
      },
      {
        id: "hr-grades",
        label: "Grades",
        icon: "grade",
        run: () => this.workflows.openModule("/human-resource", "/human-resource/hr/grade-management")
      },
      {
        id: "hr-departments",
        label: "Departments",
        icon: "corporate_fare",
        run: () => this.workflows.openModule("/human-resource", "/human-resource/hr/department-management")
      },
      {
        id: "hr-leave",
        label: "Leave Requests",
        icon: "event_available",
        run: () => this.workflows.openModule("/human-resource", "/human-resource/leave/leave-request")
      },
      {
        id: "hr-applicants",
        label: "Recruitment Applicants",
        icon: "person_search",
        run: () => this.workflows.openModule("/human-resource", "/human-resource/recruitment/all-applicants")
      },
      {
        id: "hr-vacancies",
        label: "Vacancies",
        icon: "work_outline",
        run: () => this.workflows.openModule("/human-resource", "/human-resource/recruitment/job-vacancies")
      }
    ]);
  }
  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
  loadData() {
    console.log("Component is loading Data");
  }
};
_HrComponent.\u0275fac = function HrComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HrComponent)(\u0275\u0275directiveInject(Router));
};
_HrComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HrComponent, selectors: [["app-hr"]], decls: 2, vars: 0, template: function HrComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p");
    \u0275\u0275text(1, "hr works!");
    \u0275\u0275domElementEnd();
  }
}, encapsulation: 2 });
var HrComponent = _HrComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HrComponent, [{
    type: Component,
    args: [{ selector: "app-hr", imports: [], template: "<p>hr works!</p>\r\n" }]
  }], () => [{ type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HrComponent, { className: "HrComponent", filePath: "app/modules/human-resource/hr/hr.component.ts", lineNumber: 12 });
})();
export {
  HrComponent
};
//# sourceMappingURL=chunk-4R6KROVR.js.map
