import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  ElementRef,
  Input,
  ViewChild,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵqueryRefresh,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-K6SHDSEK.js";

// src/app/shared/ui/stats-card/stats-card.component.ts
var _c0 = ["valueRef"];
function StatsCardComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 7);
    \u0275\u0275domElement(1, "i");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r0.trendTone);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.trendIcon || "ti-minus");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.trendText, " ");
  }
}
var _StatsCardComponent = class _StatsCardComponent {
  constructor() {
    this.label = "";
    this.value = 0;
    this.icon = "ti-chart-bar";
    this.variant = "blue";
    this.trendText = "";
    this.trendIcon = "";
    this.trendTone = "neutral";
    this.displayedValue = signal("0", ...ngDevMode ? [{ debugName: "displayedValue" }] : []);
  }
  reduceMotion() {
    return typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  ngOnChanges() {
    const numeric = typeof this.value === "number" ? this.value : Number(String(this.value).replace(/[^0-9.\-]/g, ""));
    if (!Number.isFinite(numeric) || this.reduceMotion()) {
      this.displayedValue.set(String(this.value));
      return;
    }
    const from = 0;
    const to = numeric;
    const duration = 600;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      this.displayedValue.set(String(Math.round(from + (to - from) * eased)));
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        this.displayedValue.set(String(to));
      }
    };
    requestAnimationFrame(tick);
    window.setTimeout(() => this.displayedValue.set(String(to)), duration + 100);
  }
};
_StatsCardComponent.\u0275fac = function StatsCardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _StatsCardComponent)();
};
_StatsCardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StatsCardComponent, selectors: [["app-stats-card"]], viewQuery: function StatsCardComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5, ElementRef);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.valueEl = _t.first);
  }
}, inputs: { label: "label", value: "value", icon: "icon", variant: "variant", trendText: "trendText", trendIcon: "trendIcon", trendTone: "trendTone" }, features: [\u0275\u0275NgOnChangesFeature], decls: 10, vars: 8, consts: [["valueRef", ""], ["role", "group", 1, "stats-card"], ["aria-hidden", "true", 1, "icon-wrapper"], [1, "stat-content"], [1, "stat-label"], [1, "stat-value"], [1, "stat-trend", 3, "class"], [1, "stat-trend"]], template: function StatsCardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 1)(1, "div", 2);
    \u0275\u0275domElement(2, "i");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 3)(4, "span", 4);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "span", 5, 0);
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(9, StatsCardComponent_Conditional_9_Template, 3, 5, "span", 6);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275classMap(ctx.variant);
    \u0275\u0275attribute("aria-label", ctx.label + ": " + ctx.displayedValue());
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.label);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.displayedValue());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.trendText ? 9 : -1);
  }
}, dependencies: [CommonModule], styles: ['@charset "UTF-8";\n\n\n\n.stats-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 20px 22px;\n  border-radius: var(--radius-md, 12px);\n  background: var(--surface, #ffffff);\n  border: 1px solid var(--border-color, rgba(0, 0, 0, 0.08));\n  box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.06), 0 2px 8px rgba(0, 0, 0, 0.04));\n  transition: transform var(--dur-med, 200ms) var(--ease-fluent, cubic-bezier(0.4, 0, 0.2, 1)), box-shadow var(--dur-med, 200ms) var(--ease-fluent, cubic-bezier(0.4, 0, 0.2, 1));\n  min-width: 0;\n  flex: 1 1 0;\n}\n.stats-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--elev-2, 0 4px 20px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04));\n}\n.stats-card[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 42px;\n  height: 42px;\n  flex: 0 0 42px;\n  border-radius: 10px;\n  font-size: 20px;\n  background: rgba(0, 120, 212, 0.1);\n  color: #0078d4;\n}\n.stats-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.stats-card[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-transform: uppercase;\n  color: var(--text-secondary, #4b5563);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.stats-card[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1.1;\n  color: var(--text-primary, #111827);\n  font-variant-numeric: tabular-nums;\n  letter-spacing: -0.5px;\n}\n.stats-card[_ngcontent-%COMP%]   .stat-trend[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.stats-card[_ngcontent-%COMP%]   .stat-trend.positive[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.stats-card[_ngcontent-%COMP%]   .stat-trend.negative[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.stats-card[_ngcontent-%COMP%]   .stat-trend.neutral[_ngcontent-%COMP%] {\n  color: var(--text-secondary, #4b5563);\n}\n.stats-card.blue[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(0, 120, 212, 0.1);\n  color: #0078d4;\n}\n.stats-card.orange[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #d97706;\n}\n.stats-card.purple[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(139, 92, 246, 0.1);\n  color: #7c3aed;\n}\n.stats-card.green[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.1);\n  color: #16a34a;\n}\n.stats-card.gold[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(247, 201, 72, 0.18);\n  color: #b8860b;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .stats-card[_ngcontent-%COMP%] {\n  background: var(--surface-dark, #2c2c2e);\n  border-color: rgba(255, 255, 255, 0.08);\n}\nbody.dark-theme[_ngcontent-%COMP%]   .stats-card[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .stats-card[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  color: #a0a0a0;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .stats-card.blue[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(0, 120, 212, 0.22);\n  color: #4cc2ff;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .stats-card.orange[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.2);\n  color: #fbbf24;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .stats-card.purple[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(139, 92, 246, 0.22);\n  color: #a78bfa;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .stats-card.green[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.2);\n  color: #34d399;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .stats-card.gold[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(247, 201, 72, 0.2);\n  color: #f7c948;\n}\n@media (prefers-reduced-motion: reduce) {\n  .stats-card[_ngcontent-%COMP%] {\n    transition: none;\n  }\n  .stats-card[_ngcontent-%COMP%]:hover {\n    transform: none;\n  }\n}\n@media (max-width: 900px) {\n  .stats-card[_ngcontent-%COMP%] {\n    flex: 1 1 45%;\n  }\n}\n/*# sourceMappingURL=stats-card.component.css.map */'] });
var StatsCardComponent = _StatsCardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StatsCardComponent, [{
    type: Component,
    args: [{ selector: "app-stats-card", standalone: true, imports: [CommonModule], template: `
    <div class="stats-card" [class]="variant" role="group" [attr.aria-label]="label + ': ' + displayedValue()">
      <div class="icon-wrapper" aria-hidden="true">
        <i class="{{ icon }}"></i>
      </div>
      <div class="stat-content">
        <span class="stat-label">{{ label }}</span>
        <span class="stat-value" #valueRef>{{ displayedValue() }}</span>
        @if (trendText) {
          <span class="stat-trend" [class]="trendTone">
            <i class="{{ trendIcon || 'ti-minus' }}"></i> {{ trendText }}
          </span>
        }
      </div>
    </div>
  `, styles: ['@charset "UTF-8";\n\n/* src/app/shared/ui/stats-card/stats-card.component.scss */\n.stats-card {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 20px 22px;\n  border-radius: var(--radius-md, 12px);\n  background: var(--surface, #ffffff);\n  border: 1px solid var(--border-color, rgba(0, 0, 0, 0.08));\n  box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.06), 0 2px 8px rgba(0, 0, 0, 0.04));\n  transition: transform var(--dur-med, 200ms) var(--ease-fluent, cubic-bezier(0.4, 0, 0.2, 1)), box-shadow var(--dur-med, 200ms) var(--ease-fluent, cubic-bezier(0.4, 0, 0.2, 1));\n  min-width: 0;\n  flex: 1 1 0;\n}\n.stats-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--elev-2, 0 4px 20px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04));\n}\n.stats-card .icon-wrapper {\n  display: grid;\n  place-items: center;\n  width: 42px;\n  height: 42px;\n  flex: 0 0 42px;\n  border-radius: 10px;\n  font-size: 20px;\n  background: rgba(0, 120, 212, 0.1);\n  color: #0078d4;\n}\n.stats-card .stat-content {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.stats-card .stat-label {\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-transform: uppercase;\n  color: var(--text-secondary, #4b5563);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.stats-card .stat-value {\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1.1;\n  color: var(--text-primary, #111827);\n  font-variant-numeric: tabular-nums;\n  letter-spacing: -0.5px;\n}\n.stats-card .stat-trend {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.stats-card .stat-trend.positive {\n  color: #16a34a;\n}\n.stats-card .stat-trend.negative {\n  color: #dc2626;\n}\n.stats-card .stat-trend.neutral {\n  color: var(--text-secondary, #4b5563);\n}\n.stats-card.blue .icon-wrapper {\n  background: rgba(0, 120, 212, 0.1);\n  color: #0078d4;\n}\n.stats-card.orange .icon-wrapper {\n  background: rgba(245, 158, 11, 0.1);\n  color: #d97706;\n}\n.stats-card.purple .icon-wrapper {\n  background: rgba(139, 92, 246, 0.1);\n  color: #7c3aed;\n}\n.stats-card.green .icon-wrapper {\n  background: rgba(22, 163, 74, 0.1);\n  color: #16a34a;\n}\n.stats-card.gold .icon-wrapper {\n  background: rgba(247, 201, 72, 0.18);\n  color: #b8860b;\n}\nbody.dark-theme .stats-card {\n  background: var(--surface-dark, #2c2c2e);\n  border-color: rgba(255, 255, 255, 0.08);\n}\nbody.dark-theme .stats-card .stat-value {\n  color: #ffffff;\n}\nbody.dark-theme .stats-card .stat-label {\n  color: #a0a0a0;\n}\nbody.dark-theme .stats-card.blue .icon-wrapper {\n  background: rgba(0, 120, 212, 0.22);\n  color: #4cc2ff;\n}\nbody.dark-theme .stats-card.orange .icon-wrapper {\n  background: rgba(245, 158, 11, 0.2);\n  color: #fbbf24;\n}\nbody.dark-theme .stats-card.purple .icon-wrapper {\n  background: rgba(139, 92, 246, 0.22);\n  color: #a78bfa;\n}\nbody.dark-theme .stats-card.green .icon-wrapper {\n  background: rgba(22, 163, 74, 0.2);\n  color: #34d399;\n}\nbody.dark-theme .stats-card.gold .icon-wrapper {\n  background: rgba(247, 201, 72, 0.2);\n  color: #f7c948;\n}\n@media (prefers-reduced-motion: reduce) {\n  .stats-card {\n    transition: none;\n  }\n  .stats-card:hover {\n    transform: none;\n  }\n}\n@media (max-width: 900px) {\n  .stats-card {\n    flex: 1 1 45%;\n  }\n}\n/*# sourceMappingURL=stats-card.component.css.map */\n'] }]
  }], null, { label: [{
    type: Input
  }], value: [{
    type: Input
  }], icon: [{
    type: Input
  }], variant: [{
    type: Input
  }], trendText: [{
    type: Input
  }], trendIcon: [{
    type: Input
  }], trendTone: [{
    type: Input
  }], valueEl: [{
    type: ViewChild,
    args: ["valueRef", { read: ElementRef }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StatsCardComponent, { className: "StatsCardComponent", filePath: "app/shared/ui/stats-card/stats-card.component.ts", lineNumber: 33 });
})();

// src/app/shared/ui/dashboard-card/dashboard-card.component.ts
var _c02 = ["*", [["", "cardActions", ""]]];
var _c1 = ["*", "[cardActions]"];
function DashboardCardComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "h3", 4);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.title);
  }
}
function DashboardCardComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 5);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.subtitle);
  }
}
function DashboardCardComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "header", 1)(1, "div", 3);
    \u0275\u0275conditionalCreate(2, DashboardCardComponent_Conditional_1_Conditional_2_Template, 2, 1, "h3", 4);
    \u0275\u0275conditionalCreate(3, DashboardCardComponent_Conditional_1_Conditional_3_Template, 2, 1, "span", 5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "div", 6);
    \u0275\u0275projection(5, 1);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.title ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.subtitle ? 3 : -1);
  }
}
var _DashboardCardComponent = class _DashboardCardComponent {
  constructor() {
    this.title = "";
    this.subtitle = "";
  }
};
_DashboardCardComponent.\u0275fac = function DashboardCardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DashboardCardComponent)();
};
_DashboardCardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardCardComponent, selectors: [["app-dashboard-card"]], inputs: { title: "title", subtitle: "subtitle" }, ngContentSelectors: _c1, decls: 4, vars: 1, consts: [[1, "dashboard-card"], [1, "card-header"], [1, "card-body"], [1, "card-heading"], [1, "card-title"], [1, "card-subtitle"], [1, "card-actions"]], template: function DashboardCardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projectionDef(_c02);
    \u0275\u0275domElementStart(0, "section", 0);
    \u0275\u0275conditionalCreate(1, DashboardCardComponent_Conditional_1_Template, 6, 2, "header", 1);
    \u0275\u0275domElementStart(2, "div", 2);
    \u0275\u0275projection(3);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.title || ctx.subtitle ? 1 : -1);
  }
}, dependencies: [CommonModule], styles: ["\n\n.dashboard-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  border-radius: var(--radius-md, 12px);\n  background: var(--surface, #ffffff);\n  border: 1px solid var(--border-color, rgba(0, 0, 0, 0.08));\n  box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.06), 0 2px 8px rgba(0, 0, 0, 0.04));\n  min-width: 0;\n  overflow: hidden;\n  transition: box-shadow var(--dur-med, 200ms) var(--ease-fluent, cubic-bezier(0.4, 0, 0.2, 1));\n}\n.dashboard-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--elev-2, 0 4px 20px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04));\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 16px 20px;\n  border-bottom: 1px solid var(--border-color, rgba(0, 0, 0, 0.08));\n}\n.card-heading[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.card-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--text-primary, #111827);\n}\n.card-subtitle[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-secondary, #4b5563);\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 20px;\n  min-width: 0;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .dashboard-card[_ngcontent-%COMP%] {\n  background: var(--surface-dark, #2c2c2e);\n  border-color: rgba(255, 255, 255, 0.08);\n}\nbody.dark-theme[_ngcontent-%COMP%]   .dashboard-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(255, 255, 255, 0.08);\n}\nbody.dark-theme[_ngcontent-%COMP%]   .dashboard-card[_ngcontent-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .dashboard-card[_ngcontent-%COMP%]   .card-subtitle[_ngcontent-%COMP%] {\n  color: #a0a0a0;\n}\n/*# sourceMappingURL=dashboard-card.component.css.map */"] });
var DashboardCardComponent = _DashboardCardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardCardComponent, [{
    type: Component,
    args: [{ selector: "app-dashboard-card", standalone: true, imports: [CommonModule], template: `
    <section class="dashboard-card">
      @if (title || subtitle) {
        <header class="card-header">
          <div class="card-heading">
            @if (title) { <h3 class="card-title">{{ title }}</h3> }
            @if (subtitle) { <span class="card-subtitle">{{ subtitle }}</span> }
          </div>
          <div class="card-actions"><ng-content select="[cardActions]"></ng-content></div>
        </header>
      }
      <div class="card-body"><ng-content></ng-content></div>
    </section>
  `, styles: ["/* src/app/shared/ui/dashboard-card/dashboard-card.component.scss */\n.dashboard-card {\n  display: flex;\n  flex-direction: column;\n  border-radius: var(--radius-md, 12px);\n  background: var(--surface, #ffffff);\n  border: 1px solid var(--border-color, rgba(0, 0, 0, 0.08));\n  box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.06), 0 2px 8px rgba(0, 0, 0, 0.04));\n  min-width: 0;\n  overflow: hidden;\n  transition: box-shadow var(--dur-med, 200ms) var(--ease-fluent, cubic-bezier(0.4, 0, 0.2, 1));\n}\n.dashboard-card:hover {\n  box-shadow: var(--elev-2, 0 4px 20px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04));\n}\n.card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 16px 20px;\n  border-bottom: 1px solid var(--border-color, rgba(0, 0, 0, 0.08));\n}\n.card-heading {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.card-title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--text-primary, #111827);\n}\n.card-subtitle {\n  font-size: 12px;\n  color: var(--text-secondary, #4b5563);\n}\n.card-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.card-body {\n  padding: 20px;\n  min-width: 0;\n}\nbody.dark-theme .dashboard-card {\n  background: var(--surface-dark, #2c2c2e);\n  border-color: rgba(255, 255, 255, 0.08);\n}\nbody.dark-theme .dashboard-card .card-header {\n  border-bottom-color: rgba(255, 255, 255, 0.08);\n}\nbody.dark-theme .dashboard-card .card-title {\n  color: #ffffff;\n}\nbody.dark-theme .dashboard-card .card-subtitle {\n  color: #a0a0a0;\n}\n/*# sourceMappingURL=dashboard-card.component.css.map */\n"] }]
  }], null, { title: [{
    type: Input
  }], subtitle: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardCardComponent, { className: "DashboardCardComponent", filePath: "app/shared/ui/dashboard-card/dashboard-card.component.ts", lineNumber: 28 });
})();

export {
  StatsCardComponent,
  DashboardCardComponent
};
//# sourceMappingURL=chunk-PISGCEHF.js.map
