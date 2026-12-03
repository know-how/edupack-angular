import {
  HostelService
} from "./chunk-Y4IZQPOA.js";
import {
  MatCard,
  MatCardContent,
  MatCardModule
} from "./chunk-ZWF4WI2E.js";
import "./chunk-KR6IUXAB.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import "./chunk-Y45D6ODI.js";
import "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule,
  NgClass,
  NgForOf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/hostel-management/hostel-dashboard/hostel-dashboard.component.ts
var _c0 = () => ["Hostel Management", "Dashboard"];
function HostelDashboardComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "mat-card", 6)(2, "mat-card-content")(3, "div", 7)(4, "div")(5, "div", 8);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 9);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 10);
    \u0275\u0275element(10, "i");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const metric_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", metric_r1.color);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(metric_r1.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(metric_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(metric_r1.icon);
  }
}
var _HostelDashboardComponent = class _HostelDashboardComponent {
  constructor() {
    this.service = inject(HostelService);
    this.metrics = [];
  }
  ngOnInit() {
    this.service.getDashboardMetrics().subscribe((data) => this.metrics = data);
  }
};
_HostelDashboardComponent.\u0275fac = function HostelDashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HostelDashboardComponent)();
};
_HostelDashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HostelDashboardComponent, selectors: [["app-hostel-dashboard"]], decls: 9, vars: 4, consts: [[3, "title", "breadcrumb"], [1, "row"], ["class", "col-md-3", 4, "ngFor", "ngForOf"], [1, "row", "mt-4"], [1, "col-md-12"], [1, "col-md-3"], [1, "dashboard-card", 3, "ngClass"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "card-value"], [1, "card-title"], [1, "card-icon"]], template: function HostelDashboardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-breadcrumb", 0);
    \u0275\u0275elementStart(1, "div", 1);
    \u0275\u0275template(2, HostelDashboardComponent_div_2_Template, 11, 5, "div", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 3)(4, "div", 4)(5, "h3");
    \u0275\u0275text(6, "Recent Activities");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Activity feed coming soon...");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275property("title", "Hostel Dashboard")("breadcrumb", \u0275\u0275pureFunction0(3, _c0));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx.metrics);
  }
}, dependencies: [CommonModule, NgClass, NgForOf, MatCardModule, MatCard, MatCardContent, BreadcrumbComponent], styles: ["\n\n.dashboard-card[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.card-value[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: bold;\n}\n.card-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  opacity: 0.8;\n}\n.card-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n  opacity: 0.5;\n}\n.primary[_ngcontent-%COMP%] {\n  border-left: 4px solid #007bff;\n}\n.accent[_ngcontent-%COMP%] {\n  border-left: 4px solid #6c757d;\n}\n.warn[_ngcontent-%COMP%] {\n  border-left: 4px solid #ffc107;\n}\n/*# sourceMappingURL=hostel-dashboard.component.css.map */"] });
var HostelDashboardComponent = _HostelDashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HostelDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-hostel-dashboard", standalone: true, imports: [CommonModule, MatCardModule, BreadcrumbComponent], template: `
    <app-breadcrumb [title]="'Hostel Dashboard'" [breadcrumb]="['Hostel Management', 'Dashboard']"></app-breadcrumb>
    
    <div class="row">
      <div class="col-md-3" *ngFor="let metric of metrics">
        <mat-card class="dashboard-card" [ngClass]="metric.color">
          <mat-card-content>
            <div class="d-flex align-items-center justify-content-between">
              <div>
                <div class="card-value">{{ metric.value }}</div>
                <div class="card-title">{{ metric.title }}</div>
              </div>
              <div class="card-icon">
                <i [class]="metric.icon"></i>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
    
    <div class="row mt-4">
        <div class="col-md-12">
            <h3>Recent Activities</h3>
            <!-- Placeholder for chart or list -->
            <p>Activity feed coming soon...</p>
        </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;9c754f994b6931ac55b1cd15610d32166db8d645bd54f21ee8a3334c4c5b2d1c;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/modules/hostel-management/hostel-dashboard/hostel-dashboard.component.ts */\n.dashboard-card {\n  margin-bottom: 20px;\n}\n.card-value {\n  font-size: 24px;\n  font-weight: bold;\n}\n.card-title {\n  font-size: 14px;\n  opacity: 0.8;\n}\n.card-icon {\n  font-size: 32px;\n  opacity: 0.5;\n}\n.primary {\n  border-left: 4px solid #007bff;\n}\n.accent {\n  border-left: 4px solid #6c757d;\n}\n.warn {\n  border-left: 4px solid #ffc107;\n}\n/*# sourceMappingURL=hostel-dashboard.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HostelDashboardComponent, { className: "HostelDashboardComponent", filePath: "app/modules/hostel-management/hostel-dashboard/hostel-dashboard.component.ts", lineNumber: 61 });
})();
export {
  HostelDashboardComponent
};
//# sourceMappingURL=chunk-4GH527OC.js.map
