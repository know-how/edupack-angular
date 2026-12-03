import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import "./chunk-Y45D6ODI.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/student-portal/pages/dashboard/student-dashboard.component.ts
var _StudentDashboardComponent = class _StudentDashboardComponent {
  constructor() {
  }
  ngOnInit() {
  }
};
_StudentDashboardComponent.\u0275fac = function StudentDashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _StudentDashboardComponent)();
};
_StudentDashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StudentDashboardComponent, selectors: [["app-student-dashboard"]], decls: 25, vars: 0, consts: [[1, "p-6"], [1, "text-2xl", "font-bold", "mb-4"], [1, "grid", "grid-cols-1", "md:grid-cols-3", "gap-6"], [1, "dashboard-card", "bg-blue-50"], [1, "text-xl"], [1, "dashboard-card", "bg-green-50"], [1, "dashboard-card", "bg-purple-50"], [1, "text-xl", "text-green-700"]], template: function StudentDashboardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "h1", 1);
    \u0275\u0275text(2, "Welcome, Student");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 2)(4, "mat-card", 3)(5, "mat-card-header")(6, "mat-card-title");
    \u0275\u0275text(7, "Current Term");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-card-content")(9, "h2", 4);
    \u0275\u0275text(10, "Term 1, 2026");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "mat-card", 5)(12, "mat-card-header")(13, "mat-card-title");
    \u0275\u0275text(14, "Enrolled Courses");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "mat-card-content")(16, "h2", 4);
    \u0275\u0275text(17, "5");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "mat-card", 6)(19, "mat-card-header")(20, "mat-card-title");
    \u0275\u0275text(21, "Financial Status");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "mat-card-content")(23, "h2", 7);
    \u0275\u0275text(24, "Paid");
    \u0275\u0275elementEnd()()()()();
  }
}, dependencies: [CommonModule, MatCardModule, MatCard, MatCardContent, MatCardHeader, MatCardTitle], styles: ["\n\n.dashboard-card[_ngcontent-%COMP%] {\n  min-height: 120px;\n}\n/*# sourceMappingURL=student-dashboard.component.css.map */"] });
var StudentDashboardComponent = _StudentDashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StudentDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-student-dashboard", standalone: true, imports: [CommonModule, MatCardModule], template: `
    <div class="p-6">
      <h1 class="text-2xl font-bold mb-4">Welcome, Student</h1>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Stats Cards -->
        <mat-card class="dashboard-card bg-blue-50">
          <mat-card-header>
            <mat-card-title>Current Term</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <h2 class="text-xl">Term 1, 2026</h2>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="dashboard-card bg-green-50">
           <mat-card-header>
            <mat-card-title>Enrolled Courses</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <h2 class="text-xl">5</h2>
          </mat-card-content>
        </mat-card>

        <mat-card class="dashboard-card bg-purple-50">
           <mat-card-header>
            <mat-card-title>Financial Status</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <h2 class="text-xl text-green-700">Paid</h2>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;c3ae98b1faaf76891441ce313b8988ae2dc571224004e53b9a4f22c05f17105c;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/modules/student-portal/pages/dashboard/student-dashboard.component.ts */\n.dashboard-card {\n  min-height: 120px;\n}\n/*# sourceMappingURL=student-dashboard.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StudentDashboardComponent, { className: "StudentDashboardComponent", filePath: "app/modules/student-portal/pages/dashboard/student-dashboard.component.ts", lineNumber: 49 });
})();
export {
  StudentDashboardComponent
};
//# sourceMappingURL=chunk-MT7QWHVE.js.map
