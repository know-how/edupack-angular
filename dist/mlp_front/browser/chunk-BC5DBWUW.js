import {
  DashboardCardComponent,
  StatsCardComponent
} from "./chunk-PISGCEHF.js";
import {
  BillingRunService,
  InvoiceService,
  PaymentAllocationService,
  StudentAccountService
} from "./chunk-LG2FHIJ6.js";
import "./chunk-5X5FYKMZ.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import {
  EmptyStateComponent
} from "./chunk-GYIHY3GY.js";
import "./chunk-MIKBIBK7.js";
import "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule,
  DecimalPipe,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  forkJoin,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵreference,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/billing/billing-dashboard/billing-dashboard.component.ts
function BillingDashboardComponent_div_10_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td")(11, "span", 15);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const inv_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(inv_r1.invoiceNumber);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(inv_r1.studentAccount.accountNumber);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(inv_r1.invoiceDate);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(9, 5, inv_r1.totalAmount, "1.2-2"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(inv_r1.status);
  }
}
function BillingDashboardComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "table", 13)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Invoice No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, BillingDashboardComponent_div_10_tr_15_Template, 13, 8, "tr", 14);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("ngForOf", ctx_r1.recentInvoices);
  }
}
function BillingDashboardComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 16);
  }
}
var _BillingDashboardComponent = class _BillingDashboardComponent {
  constructor() {
    this.accountCount = 0;
    this.invoiceCount = 0;
    this.runCount = 0;
    this.allocationCount = 0;
    this.recentInvoices = [];
    this.accounts = inject(StudentAccountService);
    this.invoices = inject(InvoiceService);
    this.runs = inject(BillingRunService);
    this.allocations = inject(PaymentAllocationService);
  }
  ngOnInit() {
    this.loadMetrics();
    this.loadRecentInvoices();
  }
  loadMetrics() {
    forkJoin({
      accounts: this.accounts.getPage(0, 1, "", ["id", "asc"]),
      invoices: this.invoices.getPage(0, 1, "", ["id", "asc"]),
      runs: this.runs.getPage(0, 1, "", ["id", "asc"]),
      allocations: this.allocations.getPage(0, 1, "", ["id", "asc"])
    }).subscribe({
      next: (res) => {
        this.accountCount = res.accounts.totalElements;
        this.invoiceCount = res.invoices.totalElements;
        this.runCount = res.runs.totalElements;
        this.allocationCount = res.allocations.totalElements;
      },
      error: (err) => console.error("Failed to load billing metrics", err)
    });
  }
  loadRecentInvoices() {
    this.invoices.getPage(0, 5, "", ["id", "desc"]).subscribe({
      next: (page) => {
        this.recentInvoices = page.content;
      },
      error: (err) => console.error("Failed to load recent invoices", err)
    });
  }
};
_BillingDashboardComponent.\u0275fac = function BillingDashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BillingDashboardComponent)();
};
_BillingDashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BillingDashboardComponent, selectors: [["app-billing-dashboard"]], decls: 13, vars: 7, consts: [["noInvoices", ""], [1, "pageWrapper"], [3, "name"], [1, "dashboard-container"], [1, "stats-row"], ["label", "Student Accounts", "icon", "ti-id-badge", "variant", "blue", "trendText", "Active", "trendIcon", "ti-arrow-up", "trendTone", "positive", 3, "value"], ["label", "Invoices", "icon", "ti-receipt", "variant", "green", "trendText", "All Statuses", "trendIcon", "ti-minus", "trendTone", "neutral", 3, "value"], ["label", "Billing Runs", "icon", "ti-loop", "variant", "orange", "trendText", "Total", "trendIcon", "ti-minus", "trendTone", "neutral", 3, "value"], ["label", "Payment Allocations", "icon", "ti-wallet", "variant", "purple", "trendText", "Recorded", "trendIcon", "ti-arrow-up", "trendTone", "positive", 3, "value"], [1, "charts-grid"], ["title", "Recent Invoices"], ["class", "table-wrap", 4, "ngIf", "ngIfElse"], [1, "table-wrap"], [1, "dg-table"], [4, "ngFor", "ngForOf"], [1, "status-chip"], ["icon", "ti-receipt", "title", "No invoices yet", "message", "Create an invoice or run a billing run to see it here."]], template: function BillingDashboardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 1);
    \u0275\u0275element(1, "app-breadcrumb", 2);
    \u0275\u0275elementStart(2, "div", 3)(3, "div", 4);
    \u0275\u0275element(4, "app-stats-card", 5)(5, "app-stats-card", 6)(6, "app-stats-card", 7)(7, "app-stats-card", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 9)(9, "app-dashboard-card", 10);
    \u0275\u0275template(10, BillingDashboardComponent_div_10_Template, 16, 1, "div", 11)(11, BillingDashboardComponent_ng_template_11_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noInvoices_r3 = \u0275\u0275reference(12);
    \u0275\u0275advance();
    \u0275\u0275property("name", "Billing Dashboard");
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx.accountCount);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx.invoiceCount);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx.runCount);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx.allocationCount);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx.recentInvoices.length > 0)("ngIfElse", noInvoices_r3);
  }
}, dependencies: [CommonModule, NgForOf, NgIf, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent, DecimalPipe], styles: ["\n\n.dashboard-container[_ngcontent-%COMP%] {\n  padding: 4px 0;\n}\n.stats-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 14px;\n  margin-bottom: 16px;\n}\n.charts-grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 14px;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.dg-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.dg-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  text-align: left;\n  padding: 10px 12px;\n  font-weight: 600;\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  opacity: 0.6;\n  border-bottom: 1px solid rgba(127, 127, 127, 0.2);\n}\n.dg-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border-bottom: 1px solid rgba(127, 127, 127, 0.1);\n}\n.status-chip[_ngcontent-%COMP%] {\n  color: #0f62fe;\n  font-weight: 600;\n}\n/*# sourceMappingURL=billing-dashboard.component.css.map */"] });
var BillingDashboardComponent = _BillingDashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BillingDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-billing-dashboard", standalone: true, imports: [CommonModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Billing Dashboard'"></app-breadcrumb>

    <div class="dashboard-container">
        <div class="stats-row">
            <app-stats-card label="Student Accounts" [value]="accountCount" icon="ti-id-badge" variant="blue"
                trendText="Active" trendIcon="ti-arrow-up" trendTone="positive">
            </app-stats-card>
            <app-stats-card label="Invoices" [value]="invoiceCount" icon="ti-receipt" variant="green"
                trendText="All Statuses" trendIcon="ti-minus" trendTone="neutral">
            </app-stats-card>
            <app-stats-card label="Billing Runs" [value]="runCount" icon="ti-loop" variant="orange"
                trendText="Total" trendIcon="ti-minus" trendTone="neutral">
            </app-stats-card>
            <app-stats-card label="Payment Allocations" [value]="allocationCount" icon="ti-wallet" variant="purple"
                trendText="Recorded" trendIcon="ti-arrow-up" trendTone="positive">
            </app-stats-card>
        </div>

        <div class="charts-grid">
            <app-dashboard-card title="Recent Invoices">
                <div class="table-wrap" *ngIf="recentInvoices.length > 0; else noInvoices">
                    <table class="dg-table">
                        <thead>
                            <tr>
                                <th>Invoice No.</th>
                                <th>Account</th>
                                <th>Date</th>
                                <th>Total</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr *ngFor="let inv of recentInvoices">
                                <td>{{ inv.invoiceNumber }}</td>
                                <td>{{ inv.studentAccount.accountNumber }}</td>
                                <td>{{ inv.invoiceDate }}</td>
                                <td>{{ inv.totalAmount | number:'1.2-2' }}</td>
                                <td><span class="status-chip">{{ inv.status }}</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <ng-template #noInvoices>
                    <app-empty-state icon="ti-receipt" title="No invoices yet"
                        message="Create an invoice or run a billing run to see it here.">
                    </app-empty-state>
                </ng-template>
            </app-dashboard-card>
        </div>
    </div>
</main>
`, styles: ["/* src/app/modules/billing/billing-dashboard/billing-dashboard.component.scss */\n.dashboard-container {\n  padding: 4px 0;\n}\n.stats-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 14px;\n  margin-bottom: 16px;\n}\n.charts-grid {\n  display: grid;\n  gap: 14px;\n}\n.table-wrap {\n  overflow-x: auto;\n}\n.dg-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.dg-table th {\n  text-align: left;\n  padding: 10px 12px;\n  font-weight: 600;\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  opacity: 0.6;\n  border-bottom: 1px solid rgba(127, 127, 127, 0.2);\n}\n.dg-table td {\n  padding: 10px 12px;\n  border-bottom: 1px solid rgba(127, 127, 127, 0.1);\n}\n.status-chip {\n  color: #0f62fe;\n  font-weight: 600;\n}\n/*# sourceMappingURL=billing-dashboard.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BillingDashboardComponent, { className: "BillingDashboardComponent", filePath: "app/modules/billing/billing-dashboard/billing-dashboard.component.ts", lineNumber: 23 });
})();
export {
  BillingDashboardComponent
};
//# sourceMappingURL=chunk-BC5DBWUW.js.map
