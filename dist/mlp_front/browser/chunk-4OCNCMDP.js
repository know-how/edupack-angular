import {
  DashboardCardComponent,
  StatsCardComponent
} from "./chunk-PISGCEHF.js";
import {
  WorkflowRegistryService
} from "./chunk-DGZWDG4A.js";
import {
  environment
} from "./chunk-KR6IUXAB.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import {
  EmptyStateComponent
} from "./chunk-GYIHY3GY.js";
import {
  HttpClient
} from "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  Injectable,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinject,
  ɵɵinterpolate,
  ɵɵinterpolate2,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";

// src/app/modules/financials/services/financial-dashboard/financial-dashboard.service.ts
var _FinancialDashboardService = class _FinancialDashboardService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/api/v1/financials/dashboard`;
  }
  getMetrics() {
    return this.http.get(`${this.apiUrl}/metrics`);
  }
  getActivity() {
    return this.http.get(`${this.apiUrl}/activity`);
  }
  getAccountTypes() {
    return this.http.get(`${this.apiUrl}/account-types`);
  }
};
_FinancialDashboardService.\u0275fac = function FinancialDashboardService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FinancialDashboardService)(\u0275\u0275inject(HttpClient));
};
_FinancialDashboardService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FinancialDashboardService, factory: _FinancialDashboardService.\u0275fac, providedIn: "root" });
var FinancialDashboardService = _FinancialDashboardService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FinancialDashboardService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/modules/financials/financials.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.accountType;
function FinancialsComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Balanced \u2014 debits equal credits across ", ctx_r0.metrics.journalCount, " posted journal(s).");
  }
}
function FinancialsComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Unbalanced \u2014 check pending postings for missing legs.");
    \u0275\u0275elementEnd();
  }
}
function FinancialsComponent_Conditional_34_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 27);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 28);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const type_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(type_r2.accountType);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", type_r2.accountCount, " accounts");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.formatCompact(type_r2.totalBalance));
  }
}
function FinancialsComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, FinancialsComponent_Conditional_34_For_1_Template, 7, 3, "div", 25, _forTrack1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.accountTypes);
  }
}
function FinancialsComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 20);
  }
}
function FinancialsComponent_For_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 29);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "span", 30);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const activity_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(activity_r3.entryNumber);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(activity_r3.description);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r0.statusClass(activity_r3.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(activity_r3.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(activity_r3.entryDate);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(activity_r3.timeAgo);
  }
}
function FinancialsComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 24);
  }
}
var _FinancialsComponent = class _FinancialsComponent {
  constructor() {
    this.dashboardService = inject(FinancialDashboardService);
    this.workflows = inject(WorkflowRegistryService);
    this.cdr = inject(ChangeDetectorRef);
    this.metrics = {
      journalCount: 0,
      ledgerAccountCount: 0,
      costCenterCount: 0,
      openFiscalYearCount: 0,
      closedFiscalYearCount: 0,
      totalDebits: 0,
      totalCredits: 0,
      netLedgerBalance: 0,
      currentOpenYear: null,
      postingAvailable: false
    };
    this.activities = [];
    this.accountTypes = [];
    this.loading = true;
  }
  ngOnInit() {
    this.registerWorkflows();
    this.loadDashboard();
  }
  registerWorkflows() {
    this.workflows.register("financial-management", [
      {
        id: "fin-open",
        label: "Open Financials",
        icon: "account_balance_wallet",
        run: () => this.workflows.openModule("/financial-management")
      },
      {
        id: "fin-currency",
        label: "System Currencies",
        icon: "currency_bitcoin",
        run: () => this.workflows.openModule("/financial-management", "/financial-management/system-currencies")
      },
      {
        id: "fin-post",
        label: "Post Journal Entry",
        icon: "receipt_long",
        run: () => this.workflows.openModule("/financial-management")
      }
    ]);
  }
  loadDashboard() {
    this.loading = true;
    this.dashboardService.getMetrics().subscribe({
      next: (data) => {
        this.metrics = data;
        this.cdr.markForCheck();
      },
      error: () => console.warn("Could not load finance metrics")
    });
    this.dashboardService.getActivity().subscribe({
      next: (data) => {
        this.activities = data;
        this.cdr.markForCheck();
      },
      error: () => console.warn("Could not load finance activity")
    });
    this.dashboardService.getAccountTypes().subscribe({
      next: (data) => {
        this.accountTypes = data;
        this.cdr.markForCheck();
      },
      error: () => console.warn("Could not load account type breakdown"),
      complete: () => {
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }
  /** Formats a raw numeric balance with thousands separators. */
  formatMoney(value) {
    const n = Number(value ?? 0);
    return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  /** Compact form for stat cards (e.g. 1,250,000.00). */
  formatCompact(value) {
    const n = Number(value ?? 0);
    const abs = Math.abs(n);
    if (abs >= 1e6)
      return (n / 1e6).toFixed(2) + "M";
    if (abs >= 1e3)
      return (n / 1e3).toFixed(1) + "K";
    return n.toFixed(2);
  }
  statusClass(status) {
    return String(status ?? "").toLowerCase().replace(/_/g, "-");
  }
  get balanced() {
    return this.metrics.totalDebits === this.metrics.totalCredits;
  }
};
_FinancialsComponent.\u0275fac = function FinancialsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FinancialsComponent)();
};
_FinancialsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FinancialsComponent, selectors: [["app-financials"]], decls: 55, vars: 23, consts: [[1, "pageWrapper"], [3, "name"], [1, "dashboard-container"], [1, "stats-row"], ["label", "Posted Journals", "icon", "ti-wallet", "variant", "blue", "trendText", "Total Posted", "trendIcon", "ti-check", "trendTone", "positive", 3, "value"], ["label", "Ledger Accounts", "icon", "ti-layout-grid2", "variant", "purple", "trendText", "Chart of Accounts", "trendIcon", "ti-arrow-up", "trendTone", "positive", 3, "value"], ["label", "Net Ledger Balance", "icon", "ti-credit-card", "variant", "green", "trendIcon", "ti-calendar", "trendTone", "neutral", 3, "value", "trendText"], ["label", "Cost Centers", "icon", "ti-layers", "variant", "orange", "trendIcon", "ti-folder", "trendTone", "neutral", 3, "value", "trendText"], [1, "charts-row"], ["title", "Ledger Health", "subtitle", "Posted journals must balance"], [1, "ledger-health"], [1, "health-grid"], [1, "health-cell"], [1, "health-label"], [1, "health-value"], [1, "health-cell", "health-net"], [1, "health-status"], ["aria-hidden", "true", 1, "material-icons"], ["title", "Accounts by Type"], [1, "type-list"], ["icon", "ti-layout-grid2", "title", "No ledger accounts yet", "message", "Ledger accounts appear here once they are created for an open fiscal year."], ["title", "Recent Journal Activity"], [1, "table-responsive"], [1, "styled-table"], ["icon", "ti-receipt", "title", "No journal activity yet", "message", "Posted journal entries will appear here as the finance team records transactions."], [1, "type-row"], [1, "type-name"], [1, "type-count"], [1, "type-balance"], [1, "mono"], [1, "badge"]], template: function FinancialsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "div", 3);
    \u0275\u0275element(4, "app-stats-card", 4)(5, "app-stats-card", 5)(6, "app-stats-card", 6)(7, "app-stats-card", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 8)(9, "app-dashboard-card", 9)(10, "div", 10)(11, "div", 11)(12, "div", 12)(13, "span", 13);
    \u0275\u0275text(14, "Total Debits");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 14);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 12)(18, "span", 13);
    \u0275\u0275text(19, "Total Credits");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 14);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 15)(23, "span", 13);
    \u0275\u0275text(24, "Net Ledger Balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 14);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 16)(28, "span", 17);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(30, FinancialsComponent_Conditional_30_Template, 2, 1, "span")(31, FinancialsComponent_Conditional_31_Template, 2, 0, "span");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "app-dashboard-card", 18)(33, "div", 19);
    \u0275\u0275conditionalCreate(34, FinancialsComponent_Conditional_34_Template, 2, 0)(35, FinancialsComponent_Conditional_35_Template, 1, 0, "app-empty-state", 20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "app-dashboard-card", 21)(37, "div", 22)(38, "table", 23)(39, "thead")(40, "tr")(41, "th");
    \u0275\u0275text(42, "Entry");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "th");
    \u0275\u0275text(44, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "th");
    \u0275\u0275text(46, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "th");
    \u0275\u0275text(48, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "th");
    \u0275\u0275text(50, "When");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(51, "tbody");
    \u0275\u0275repeaterCreate(52, FinancialsComponent_For_53_Template, 12, 7, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(54, FinancialsComponent_Conditional_54_Template, 1, 0, "app-empty-state", 24);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Finance Dashboard");
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx.metrics.journalCount);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx.metrics.ledgerAccountCount);
    \u0275\u0275advance();
    \u0275\u0275property("trendText", \u0275\u0275interpolate(ctx.metrics.currentOpenYear ?? "No open year"))("value", ctx.metrics.netLedgerBalance);
    \u0275\u0275advance();
    \u0275\u0275property("trendText", \u0275\u0275interpolate2("", ctx.metrics.openFiscalYearCount, " Open \xB7 ", ctx.metrics.closedFiscalYearCount, " Closed"))("value", ctx.metrics.costCenterCount);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("good", ctx.balanced);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.formatMoney(ctx.metrics.totalDebits));
    \u0275\u0275advance();
    \u0275\u0275classProp("good", ctx.balanced);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.formatMoney(ctx.metrics.totalCredits));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.formatMoney(ctx.metrics.netLedgerBalance));
    \u0275\u0275advance();
    \u0275\u0275classProp("ok", ctx.balanced);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.balanced ? "verified_user" : "warning");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.balanced ? 30 : 31);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.accountTypes.length > 0 ? 34 : 35);
    \u0275\u0275advance(18);
    \u0275\u0275repeater(ctx.activities);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.activities.length === 0 ? 54 : -1);
  }
}, dependencies: [CommonModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent], styles: ['@charset "UTF-8";\n\n\n\n.dashboard-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  min-height: 100%;\n}\n.stats-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1200px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.charts-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 992px) {\n  .charts-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.ledger-health[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.health-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n@media (max-width: 640px) {\n  .health-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.health-cell[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 12px;\n  background: rgba(15, 98, 254, 0.06);\n  border: 1px solid rgba(15, 98, 254, 0.15);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.health-cell.health-net[_ngcontent-%COMP%] {\n  background: rgba(247, 201, 72, 0.08);\n  border-color: rgba(247, 201, 72, 0.3);\n}\n.health-cell.good[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.07);\n  border-color: rgba(34, 197, 94, 0.25);\n}\n.health-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: #64748b;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .health-label[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.health-value[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 700;\n  color: #0f172a;\n  font-variant-numeric: tabular-nums;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .health-value[_ngcontent-%COMP%] {\n  color: #f1f5f9;\n}\n.health-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 12px;\n  background: rgba(239, 68, 68, 0.08);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #dc2626;\n  font-size: 13px;\n  font-weight: 600;\n}\n.health-status[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.health-status.ok[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.08);\n  border-color: rgba(34, 197, 94, 0.3);\n  color: #16a34a;\n}\n.type-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.type-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  border: 1px solid rgba(15, 98, 254, 0.12);\n  background: rgba(15, 98, 254, 0.04);\n  transition: background 0.16s ease, border-color 0.16s ease;\n}\n.type-row[_ngcontent-%COMP%]:hover {\n  background: rgba(15, 98, 254, 0.08);\n  border-color: rgba(15, 98, 254, 0.3);\n}\n.type-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: #334155;\n  flex: 1;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .type-name[_ngcontent-%COMP%] {\n  color: #e2e8f0;\n}\n.type-count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #64748b;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .type-count[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.type-balance[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: #0f172a;\n  font-variant-numeric: tabular-nums;\n  min-width: 72px;\n  text-align: right;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .type-balance[_ngcontent-%COMP%] {\n  color: #f1f5f9;\n}\n.styled-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.styled-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.styled-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px;\n  text-align: left;\n  border-bottom: 1px solid #e2e8f0;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .styled-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \nbody.dark-theme[_ngcontent-%COMP%]   .styled-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(255, 255, 255, 0.05);\n}\n.styled-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #64748b;\n  font-size: 13px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .styled-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.styled-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #334155;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .styled-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: #e2e8f0;\n}\n.styled-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.mono[_ngcontent-%COMP%] {\n  font-family:\n    "JetBrains Mono",\n    Consolas,\n    monospace;\n  font-size: 13px;\n  color: #0f62fe;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .mono[_ngcontent-%COMP%] {\n  color: #7aa7ff;\n}\n.badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.badge.posted[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.12);\n  color: #16a34a;\n}\n.badge.draft[_ngcontent-%COMP%] {\n  background: rgba(249, 115, 22, 0.12);\n  color: #ea580c;\n}\n.badge.pending-approval[_ngcontent-%COMP%] {\n  background: rgba(247, 201, 72, 0.16);\n  color: #b45309;\n}\n.badge.approved[_ngcontent-%COMP%] {\n  background: rgba(15, 98, 254, 0.12);\n  color: #0f62fe;\n}\n.badge.reversed[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.12);\n  color: #dc2626;\n}\n/*# sourceMappingURL=financials.component.css.map */'] });
var FinancialsComponent = _FinancialsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FinancialsComponent, [{
    type: Component,
    args: [{ selector: "app-financials", standalone: true, imports: [CommonModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Finance Dashboard'"></app-breadcrumb>

    <div class="dashboard-container">
        <!-- Stats Cards Row (shared StatsCardComponent) -->
        <div class="stats-row">
            <app-stats-card
                label="Posted Journals"
                [value]="metrics.journalCount"
                icon="ti-wallet"
                variant="blue"
                trendText="Total Posted"
                trendIcon="ti-check"
                trendTone="positive">
            </app-stats-card>

            <app-stats-card
                label="Ledger Accounts"
                [value]="metrics.ledgerAccountCount"
                icon="ti-layout-grid2"
                variant="purple"
                trendText="Chart of Accounts"
                trendIcon="ti-arrow-up"
                trendTone="positive">
            </app-stats-card>

            <app-stats-card
                label="Net Ledger Balance"
                [value]="metrics.netLedgerBalance"
                icon="ti-credit-card"
                variant="green"
                trendText="{{ metrics.currentOpenYear ?? 'No open year' }}"
                trendIcon="ti-calendar"
                trendTone="neutral">
            </app-stats-card>

            <app-stats-card
                label="Cost Centers"
                [value]="metrics.costCenterCount"
                icon="ti-layers"
                variant="orange"
                trendText="{{ metrics.openFiscalYearCount }} Open \xB7 {{ metrics.closedFiscalYearCount }} Closed"
                trendIcon="ti-folder"
                trendTone="neutral">
            </app-stats-card>
        </div>

        <!-- Balance + Account Type Breakdown (shared DashboardCardComponent) -->
        <div class="charts-row">
            <app-dashboard-card title="Ledger Health" subtitle="Posted journals must balance">
                <div class="ledger-health">
                    <div class="health-grid">
                        <div class="health-cell" [class.good]="balanced">
                            <span class="health-label">Total Debits</span>
                            <span class="health-value">{{ formatMoney(metrics.totalDebits) }}</span>
                        </div>
                        <div class="health-cell" [class.good]="balanced">
                            <span class="health-label">Total Credits</span>
                            <span class="health-value">{{ formatMoney(metrics.totalCredits) }}</span>
                        </div>
                        <div class="health-cell health-net">
                            <span class="health-label">Net Ledger Balance</span>
                            <span class="health-value">{{ formatMoney(metrics.netLedgerBalance) }}</span>
                        </div>
                    </div>
                    <div class="health-status" [class.ok]="balanced">
                        <span class="material-icons" aria-hidden="true">{{ balanced ? 'verified_user' : 'warning' }}</span>
                        @if (balanced) {
                            <span>Balanced \u2014 debits equal credits across {{ metrics.journalCount }} posted journal(s).</span>
                        } @else {
                            <span>Unbalanced \u2014 check pending postings for missing legs.</span>
                        }
                    </div>
                </div>
            </app-dashboard-card>

            <app-dashboard-card title="Accounts by Type">
                <div class="type-list">
                    @if (accountTypes.length > 0) {
                        @for (type of accountTypes; track type.accountType) {
                        <div class="type-row">
                            <span class="type-name">{{ type.accountType }}</span>
                            <span class="type-count">{{ type.accountCount }} accounts</span>
                            <span class="type-balance">{{ formatCompact(type.totalBalance) }}</span>
                        </div>
                        }
                    } @else {
                        <app-empty-state
                            icon="ti-layout-grid2"
                            title="No ledger accounts yet"
                            message="Ledger accounts appear here once they are created for an open fiscal year.">
                        </app-empty-state>
                    }
                </div>
            </app-dashboard-card>
        </div>

        <!-- Recent Journal Activity (shared DashboardCardComponent + EmptyStateComponent) -->
        <app-dashboard-card title="Recent Journal Activity">
            <div class="table-responsive">
                <table class="styled-table">
                    <thead>
                        <tr>
                            <th>Entry</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>When</th>
                        </tr>
                    </thead>
                    <tbody>
                        @for (activity of activities; track activity.id) {
                        <tr>
                            <td class="mono">{{ activity.entryNumber }}</td>
                            <td>{{ activity.description }}</td>
                            <td><span class="badge" [class]="statusClass(activity.status)">{{ activity.status }}</span></td>
                            <td>{{ activity.entryDate }}</td>
                            <td>{{ activity.timeAgo }}</td>
                        </tr>
                        }
                    </tbody>
                </table>
                @if (activities.length === 0) {
                <app-empty-state
                    icon="ti-receipt"
                    title="No journal activity yet"
                    message="Posted journal entries will appear here as the finance team records transactions.">
                </app-empty-state>
                }
            </div>
        </app-dashboard-card>
    </div>
</main>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/financials/financials.component.scss */\n.dashboard-container {\n  padding: 24px;\n  min-height: 100%;\n}\n.stats-row {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1200px) {\n  .stats-row {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-row {\n    grid-template-columns: 1fr;\n  }\n}\n.charts-row {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 992px) {\n  .charts-row {\n    grid-template-columns: 1fr;\n  }\n}\n.ledger-health {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.health-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n@media (max-width: 640px) {\n  .health-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.health-cell {\n  padding: 16px;\n  border-radius: 12px;\n  background: rgba(15, 98, 254, 0.06);\n  border: 1px solid rgba(15, 98, 254, 0.15);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.health-cell.health-net {\n  background: rgba(247, 201, 72, 0.08);\n  border-color: rgba(247, 201, 72, 0.3);\n}\n.health-cell.good {\n  background: rgba(34, 197, 94, 0.07);\n  border-color: rgba(34, 197, 94, 0.25);\n}\n.health-label {\n  font-size: 12px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: #64748b;\n}\nbody.dark-theme .health-label {\n  color: #94a3b8;\n}\n.health-value {\n  font-size: 20px;\n  font-weight: 700;\n  color: #0f172a;\n  font-variant-numeric: tabular-nums;\n}\nbody.dark-theme .health-value {\n  color: #f1f5f9;\n}\n.health-status {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 12px;\n  background: rgba(239, 68, 68, 0.08);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #dc2626;\n  font-size: 13px;\n  font-weight: 600;\n}\n.health-status .material-icons {\n  font-size: 18px;\n}\n.health-status.ok {\n  background: rgba(34, 197, 94, 0.08);\n  border-color: rgba(34, 197, 94, 0.3);\n  color: #16a34a;\n}\n.type-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.type-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  border: 1px solid rgba(15, 98, 254, 0.12);\n  background: rgba(15, 98, 254, 0.04);\n  transition: background 0.16s ease, border-color 0.16s ease;\n}\n.type-row:hover {\n  background: rgba(15, 98, 254, 0.08);\n  border-color: rgba(15, 98, 254, 0.3);\n}\n.type-name {\n  font-size: 13px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: #334155;\n  flex: 1;\n}\nbody.dark-theme .type-name {\n  color: #e2e8f0;\n}\n.type-count {\n  font-size: 12px;\n  color: #64748b;\n}\nbody.dark-theme .type-count {\n  color: #94a3b8;\n}\n.type-balance {\n  font-size: 13px;\n  font-weight: 700;\n  color: #0f172a;\n  font-variant-numeric: tabular-nums;\n  min-width: 72px;\n  text-align: right;\n}\nbody.dark-theme .type-balance {\n  color: #f1f5f9;\n}\n.styled-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.styled-table th,\n.styled-table td {\n  padding: 12px;\n  text-align: left;\n  border-bottom: 1px solid #e2e8f0;\n}\nbody.dark-theme .styled-table th,\nbody.dark-theme .styled-table td {\n  border-bottom-color: rgba(255, 255, 255, 0.05);\n}\n.styled-table th {\n  font-weight: 600;\n  color: #64748b;\n  font-size: 13px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\nbody.dark-theme .styled-table th {\n  color: #94a3b8;\n}\n.styled-table td {\n  font-size: 14px;\n  color: #334155;\n}\nbody.dark-theme .styled-table td {\n  color: #e2e8f0;\n}\n.styled-table tr:last-child td {\n  border-bottom: none;\n}\n.mono {\n  font-family:\n    "JetBrains Mono",\n    Consolas,\n    monospace;\n  font-size: 13px;\n  color: #0f62fe;\n}\nbody.dark-theme .mono {\n  color: #7aa7ff;\n}\n.badge {\n  display: inline-block;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.badge.posted {\n  background: rgba(34, 197, 94, 0.12);\n  color: #16a34a;\n}\n.badge.draft {\n  background: rgba(249, 115, 22, 0.12);\n  color: #ea580c;\n}\n.badge.pending-approval {\n  background: rgba(247, 201, 72, 0.16);\n  color: #b45309;\n}\n.badge.approved {\n  background: rgba(15, 98, 254, 0.12);\n  color: #0f62fe;\n}\n.badge.reversed {\n  background: rgba(239, 68, 68, 0.12);\n  color: #dc2626;\n}\n/*# sourceMappingURL=financials.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FinancialsComponent, { className: "FinancialsComponent", filePath: "app/modules/financials/financials.component.ts", lineNumber: 17 });
})();

export {
  FinancialsComponent
};
//# sourceMappingURL=chunk-4OCNCMDP.js.map
