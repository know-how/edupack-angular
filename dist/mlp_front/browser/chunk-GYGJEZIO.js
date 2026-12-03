import {
  ProcurementService
} from "./chunk-EMUN235Z.js";
import {
  DashboardCardComponent,
  StatsCardComponent
} from "./chunk-PISGCEHF.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import {
  EmptyStateComponent
} from "./chunk-GYIHY3GY.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/procurement/procurement-dashboard/procurement-dashboard.component.ts
var _forTrack0 = ($index, $item) => $item.title;
function ProcurementDashboardComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-stats-card", 4);
  }
  if (rf & 2) {
    const metric_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("label", metric_r1.title)("value", metric_r1.value)("icon", metric_r1.icon)("variant", ctx_r1.variantFor(metric_r1.color))("trendText", metric_r1.trend);
  }
}
function ProcurementDashboardComponent_ForEmpty_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 5);
  }
}
var _ProcurementDashboardComponent = class _ProcurementDashboardComponent {
  constructor() {
    this.service = inject(ProcurementService);
    this.cdr = inject(ChangeDetectorRef);
    this.metrics = [];
  }
  ngOnInit() {
    this.service.getDashboardMetrics().subscribe((data) => {
      this.metrics = data;
      this.cdr.markForCheck();
    });
  }
  /** Map legacy metric colors (primary/accent/warn) to shared StatsCard variants. */
  variantFor(color) {
    switch (color) {
      case "accent":
        return "gold";
      case "warn":
        return "orange";
      default:
        return "blue";
    }
  }
};
_ProcurementDashboardComponent.\u0275fac = function ProcurementDashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ProcurementDashboardComponent)();
};
_ProcurementDashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProcurementDashboardComponent, selectors: [["app-procurement-dashboard"]], decls: 21, vars: 2, consts: [[1, "pageWrapper"], [3, "name"], [1, "dashboard-container"], [1, "stats-row"], ["trendIcon", "ti-stats-up", "trendTone", "positive", 3, "label", "value", "icon", "variant", "trendText"], ["icon", "ti-shopping-cart", "title", "No procurement metrics", "message", "Metrics will appear here once procurement data is available."], ["title", "Quick Actions", "subtitle", "Common procurement tasks"], [1, "quick-actions"], ["mat-raised-button", "", "color", "primary", 1, "quick-action"], ["mat-stroked-button", "", 1, "quick-action"]], template: function ProcurementDashboardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "div", 3);
    \u0275\u0275repeaterCreate(4, ProcurementDashboardComponent_For_5_Template, 1, 5, "app-stats-card", 4, _forTrack0, false, ProcurementDashboardComponent_ForEmpty_6_Template, 1, 0, "app-empty-state", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-dashboard-card", 6)(8, "div", 7)(9, "button", 8)(10, "mat-icon");
    \u0275\u0275text(11, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, " New Requisition ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 9)(14, "mat-icon");
    \u0275\u0275text(15, "inventory");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16, " Check Stock ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 9)(18, "mat-icon");
    \u0275\u0275text(19, "local_shipping");
    \u0275\u0275elementEnd();
    \u0275\u0275text(20, " Supplier Portal ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Procurement Dashboard");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx.metrics);
  }
}, dependencies: [CommonModule, MatIconModule, MatIcon, MatButtonModule, MatButton, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent], styles: ["\n\n.dashboard-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  min-height: 100%;\n}\n.stats-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1200px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.quick-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.quick-actions[_ngcontent-%COMP%]   .quick-action[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin-right: 4px;\n  font-size: 16px;\n  height: 16px;\n  width: 16px;\n  vertical-align: middle;\n}\n/*# sourceMappingURL=procurement-dashboard.component.css.map */"] });
var ProcurementDashboardComponent = _ProcurementDashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProcurementDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-procurement-dashboard", standalone: true, imports: [CommonModule, MatIconModule, MatButtonModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent], template: `<main class="pageWrapper">\r
    <app-breadcrumb [name]="'Procurement Dashboard'"></app-breadcrumb>\r
\r
    <div class="dashboard-container">\r
        <!-- Metrics Row (shared StatsCardComponent) -->\r
        <div class="stats-row">\r
            @for (metric of metrics; track metric.title) {\r
            <app-stats-card\r
                [label]="metric.title"\r
                [value]="metric.value"\r
                [icon]="metric.icon"\r
                [variant]="variantFor(metric.color)"\r
                [trendText]="metric.trend"\r
                trendIcon="ti-stats-up"\r
                trendTone="positive">\r
            </app-stats-card>\r
            } @empty {\r
            <app-empty-state\r
                icon="ti-shopping-cart"\r
                title="No procurement metrics"\r
                message="Metrics will appear here once procurement data is available.">\r
            </app-empty-state>\r
            }\r
        </div>\r
\r
        <!-- Quick Actions (shared DashboardCardComponent) -->\r
        <app-dashboard-card title="Quick Actions" subtitle="Common procurement tasks">\r
            <div class="quick-actions">\r
                <button mat-raised-button color="primary" class="quick-action">\r
                    <mat-icon>add</mat-icon> New Requisition\r
                </button>\r
                <button mat-stroked-button class="quick-action">\r
                    <mat-icon>inventory</mat-icon> Check Stock\r
                </button>\r
                <button mat-stroked-button class="quick-action">\r
                    <mat-icon>local_shipping</mat-icon> Supplier Portal\r
                </button>\r
            </div>\r
        </app-dashboard-card>\r
    </div>\r
</main>`, styles: ["/* src/app/modules/procurement/procurement-dashboard/procurement-dashboard.component.scss */\n.dashboard-container {\n  padding: 24px;\n  min-height: 100%;\n}\n.stats-row {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1200px) {\n  .stats-row {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-row {\n    grid-template-columns: 1fr;\n  }\n}\n.quick-actions {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.quick-actions .quick-action mat-icon {\n  margin-right: 4px;\n  font-size: 16px;\n  height: 16px;\n  width: 16px;\n  vertical-align: middle;\n}\n/*# sourceMappingURL=procurement-dashboard.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProcurementDashboardComponent, { className: "ProcurementDashboardComponent", filePath: "app/modules/procurement/procurement-dashboard/procurement-dashboard.component.ts", lineNumber: 18 });
})();
export {
  ProcurementDashboardComponent
};
//# sourceMappingURL=chunk-GYGJEZIO.js.map
