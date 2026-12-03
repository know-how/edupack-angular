import {
  FleetDashboardService,
  FleetRequestService
} from "./chunk-OERIVV6V.js";
import {
  DashboardCardComponent,
  StatsCardComponent
} from "./chunk-PISGCEHF.js";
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
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/fleet-management/dashboard/fleet-dashboard.component.ts
var _forTrack0 = ($index, $item) => $item.type;
var _forTrack1 = ($index, $item) => $item.id;
function FleetDashboardComponent_Conditional_15_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "span", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const type_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(type_r1.type);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(type_r1.count);
  }
}
function FleetDashboardComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, FleetDashboardComponent_Conditional_15_For_1_Template, 5, 2, "div", 18, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.typeBreakdown);
  }
}
function FleetDashboardComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 14);
  }
}
function FleetDashboardComponent_Conditional_19_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 22)(2, "span", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 24);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 25);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const req_r3 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(req_r3.requestReference);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(req_r3.purpose);
    \u0275\u0275advance();
    \u0275\u0275classMap((req_r3.status || "").toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(req_r3.status);
  }
}
function FleetDashboardComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, FleetDashboardComponent_Conditional_19_For_1_Template, 8, 5, "div", 21, _forTrack1);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.recentRequests);
  }
}
function FleetDashboardComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 17);
  }
}
var _FleetDashboardComponent = class _FleetDashboardComponent {
  constructor(dashboardService, requestService) {
    this.dashboardService = dashboardService;
    this.requestService = requestService;
    this.cdr = inject(ChangeDetectorRef);
    this.stats = null;
    this.recentRequests = [];
    this.loading = true;
    this.typeBreakdown = [];
  }
  ngOnInit() {
    this.loadDashboard();
  }
  loadDashboard() {
    this.loading = true;
    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.typeBreakdown = Object.entries(stats.vehiclesByType ?? {}).map(([type, count]) => ({ type, count })).sort((a, b) => b.count - a.count);
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load fleet dashboard", err);
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
    this.requestService.findAll().subscribe({
      next: (requests) => {
        this.recentRequests = (requests ?? []).slice(0, 6);
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load recent requests", err);
        this.cdr.markForCheck();
      }
    });
  }
  formatNumber(value) {
    return new Intl.NumberFormat().format(value ?? 0);
  }
};
_FleetDashboardComponent.\u0275fac = function FleetDashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FleetDashboardComponent)(\u0275\u0275directiveInject(FleetDashboardService), \u0275\u0275directiveInject(FleetRequestService));
};
_FleetDashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetDashboardComponent, selectors: [["app-fleet-dashboard"]], decls: 21, vars: 10, consts: [[1, "pageWrapper"], [3, "name"], [1, "dashboard-container"], [1, "stats-row"], ["label", "Total Vehicles", "icon", "ti-car", "variant", "blue", "trendText", "Fleet Registry", "trendIcon", "ti-truck", "trendTone", "neutral", 3, "value"], ["label", "Available", "icon", "ti-check", "variant", "green", "trendText", "Ready for assignment", "trendIcon", "ti-check", "trendTone", "positive", 3, "value"], ["label", "In Use", "icon", "ti-truck", "variant", "orange", "trendText", "On active trips", "trendIcon", "ti-direction", "trendTone", "neutral", 3, "value"], ["label", "Maintenance", "icon", "ti-settings", "variant", "purple", "trendText", "Out of service", "trendIcon", "ti-wrench", "trendTone", "neutral", 3, "value"], ["label", "Pending Requests", "icon", "ti-notepad", "variant", "gold", "trendText", "Awaiting approval", "trendIcon", "ti-alarm-clock", "trendTone", "neutral", 3, "value"], ["label", "Trips Logged (Month)", "icon", "ti-book", "variant", "blue", "trendText", "Daily log entries this month", "trendIcon", "ti-calendar", "trendTone", "positive", 3, "value"], ["label", "Total Mileage", "icon", "ti-ruler", "variant", "purple", "trendText", "Across all logged trips", "trendIcon", "ti-location-arrow", "trendTone", "neutral", 3, "value"], [1, "charts-row"], ["title", "Fleet Composition", "subtitle", "Vehicles by type"], [1, "type-list"], ["icon", "ti-car", "title", "No vehicles yet", "message", "Register your first vehicle to see the fleet composition."], ["title", "Recent Vehicle Requests", "subtitle", "Latest requisitions"], [1, "request-list"], ["icon", "ti-notepad", "title", "No requests yet", "message", "Vehicle requests will appear here once created."], [1, "type-row"], [1, "type-name"], [1, "type-count"], [1, "request-row"], [1, "request-info"], [1, "request-ref"], [1, "request-purpose"], [1, "request-status"]], template: function FleetDashboardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "div", 3);
    \u0275\u0275element(4, "app-stats-card", 4)(5, "app-stats-card", 5)(6, "app-stats-card", 6)(7, "app-stats-card", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 3);
    \u0275\u0275element(9, "app-stats-card", 8)(10, "app-stats-card", 9)(11, "app-stats-card", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 11)(13, "app-dashboard-card", 12)(14, "div", 13);
    \u0275\u0275conditionalCreate(15, FleetDashboardComponent_Conditional_15_Template, 2, 0)(16, FleetDashboardComponent_Conditional_16_Template, 1, 0, "app-empty-state", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "app-dashboard-card", 15)(18, "div", 16);
    \u0275\u0275conditionalCreate(19, FleetDashboardComponent_Conditional_19_Template, 2, 0)(20, FleetDashboardComponent_Conditional_20_Template, 1, 0, "app-empty-state", 17);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Fleet Dashboard");
    \u0275\u0275advance(3);
    \u0275\u0275property("value", (ctx.stats == null ? null : ctx.stats.totalVehicles) ?? 0);
    \u0275\u0275advance();
    \u0275\u0275property("value", (ctx.stats == null ? null : ctx.stats.availableVehicles) ?? 0);
    \u0275\u0275advance();
    \u0275\u0275property("value", (ctx.stats == null ? null : ctx.stats.inUseVehicles) ?? 0);
    \u0275\u0275advance();
    \u0275\u0275property("value", (ctx.stats == null ? null : ctx.stats.maintenanceVehicles) ?? 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", (ctx.stats == null ? null : ctx.stats.pendingRequests) ?? 0);
    \u0275\u0275advance();
    \u0275\u0275property("value", (ctx.stats == null ? null : ctx.stats.completedRequestsThisMonth) ?? 0);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx.formatNumber(ctx.stats == null ? null : ctx.stats.totalMileage));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.typeBreakdown.length > 0 ? 15 : 16);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.recentRequests.length > 0 ? 19 : 20);
  }
}, dependencies: [
  CommonModule,
  StatsCardComponent,
  DashboardCardComponent,
  EmptyStateComponent,
  BreadcrumbComponent
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.dashboard-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.stats-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 16px;\n}\n.charts-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 16px;\n}\n.type-list[_ngcontent-%COMP%], \n.request-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.type-row[_ngcontent-%COMP%], \n.request-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  font-size: 13px;\n}\n.type-row[_ngcontent-%COMP%]:nth-child(even), \n.request-row[_ngcontent-%COMP%]:nth-child(even) {\n  background: rgba(15, 98, 254, 0.04);\n}\n.type-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--edupack-text-primary, #0f172a);\n}\n.type-count[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #0f62fe;\n}\n.request-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.request-ref[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 12px;\n  color: var(--edupack-text-primary, #0f172a);\n}\n.request-purpose[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--edupack-text-secondary, #64748b);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.request-status[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding: 2px 10px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 600;\n  background: rgba(100, 116, 139, 0.12);\n  color: #64748b;\n}\n.request-status.requested[_ngcontent-%COMP%] {\n  background: rgba(247, 201, 72, 0.15);\n  color: #b7791f;\n}\n.request-status.approved[_ngcontent-%COMP%] {\n  background: rgba(15, 98, 254, 0.12);\n  color: #0f62fe;\n}\n.request-status.assigned[_ngcontent-%COMP%] {\n  background: rgba(139, 92, 246, 0.12);\n  color: #7c3aed;\n}\n.request-status.completed[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.12);\n  color: #059669;\n}\n.request-status.rejected[_ngcontent-%COMP%], \n.request-status.cancelled[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.12);\n  color: #dc2626;\n}\n/*# sourceMappingURL=fleet-dashboard.component.css.map */"] });
var FleetDashboardComponent = _FleetDashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-fleet-dashboard", standalone: true, imports: [
      CommonModule,
      StatsCardComponent,
      DashboardCardComponent,
      EmptyStateComponent,
      BreadcrumbComponent
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Fleet Dashboard'"></app-breadcrumb>

    <div class="dashboard-container">
        <div class="stats-row">
            <app-stats-card label="Total Vehicles" [value]="stats?.totalVehicles ?? 0" icon="ti-car"
                variant="blue" trendText="Fleet Registry" trendIcon="ti-truck" trendTone="neutral">
            </app-stats-card>

            <app-stats-card label="Available" [value]="stats?.availableVehicles ?? 0" icon="ti-check"
                variant="green" trendText="Ready for assignment" trendIcon="ti-check" trendTone="positive">
            </app-stats-card>

            <app-stats-card label="In Use" [value]="stats?.inUseVehicles ?? 0" icon="ti-truck"
                variant="orange" trendText="On active trips" trendIcon="ti-direction" trendTone="neutral">
            </app-stats-card>

            <app-stats-card label="Maintenance" [value]="stats?.maintenanceVehicles ?? 0" icon="ti-settings"
                variant="purple" trendText="Out of service" trendIcon="ti-wrench" trendTone="neutral">
            </app-stats-card>
        </div>

        <div class="stats-row">
            <app-stats-card label="Pending Requests" [value]="stats?.pendingRequests ?? 0" icon="ti-notepad"
                variant="gold" trendText="Awaiting approval" trendIcon="ti-alarm-clock" trendTone="neutral">
            </app-stats-card>

            <app-stats-card label="Trips Logged (Month)" [value]="stats?.completedRequestsThisMonth ?? 0"
                icon="ti-book" variant="blue" trendText="Daily log entries this month"
                trendIcon="ti-calendar" trendTone="positive">
            </app-stats-card>

            <app-stats-card label="Total Mileage" [value]="formatNumber(stats?.totalMileage)" icon="ti-ruler"
                variant="purple" trendText="Across all logged trips" trendIcon="ti-location-arrow" trendTone="neutral">
            </app-stats-card>
        </div>

        <div class="charts-row">
            <app-dashboard-card title="Fleet Composition" subtitle="Vehicles by type">
                <div class="type-list">
                    @if (typeBreakdown.length > 0) {
                        @for (type of typeBreakdown; track type.type) {
                        <div class="type-row">
                            <span class="type-name">{{ type.type }}</span>
                            <span class="type-count">{{ type.count }}</span>
                        </div>
                        }
                    } @else {
                        <app-empty-state icon="ti-car" title="No vehicles yet"
                            message="Register your first vehicle to see the fleet composition.">
                        </app-empty-state>
                    }
                </div>
            </app-dashboard-card>

            <app-dashboard-card title="Recent Vehicle Requests" subtitle="Latest requisitions">
                <div class="request-list">
                    @if (recentRequests.length > 0) {
                        @for (req of recentRequests; track req.id) {
                        <div class="request-row">
                            <div class="request-info">
                                <span class="request-ref">{{ req.requestReference }}</span>
                                <span class="request-purpose">{{ req.purpose }}</span>
                            </div>
                            <span class="request-status" [class]="(req.status || '').toLowerCase()">{{ req.status }}</span>
                        </div>
                        }
                    } @else {
                        <app-empty-state icon="ti-notepad" title="No requests yet"
                            message="Vehicle requests will appear here once created.">
                        </app-empty-state>
                    }
                </div>
            </app-dashboard-card>
        </div>
    </div>
</main>
`, styles: ["/* src/app/modules/fleet-management/dashboard/fleet-dashboard.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n.dashboard-container {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.stats-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 16px;\n}\n.charts-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 16px;\n}\n.type-list,\n.request-list {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.type-row,\n.request-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  font-size: 13px;\n}\n.type-row:nth-child(even),\n.request-row:nth-child(even) {\n  background: rgba(15, 98, 254, 0.04);\n}\n.type-name {\n  font-weight: 500;\n  color: var(--edupack-text-primary, #0f172a);\n}\n.type-count {\n  font-weight: 600;\n  color: #0f62fe;\n}\n.request-info {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.request-ref {\n  font-weight: 600;\n  font-size: 12px;\n  color: var(--edupack-text-primary, #0f172a);\n}\n.request-purpose {\n  font-size: 12px;\n  color: var(--edupack-text-secondary, #64748b);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.request-status {\n  flex-shrink: 0;\n  padding: 2px 10px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 600;\n  background: rgba(100, 116, 139, 0.12);\n  color: #64748b;\n}\n.request-status.requested {\n  background: rgba(247, 201, 72, 0.15);\n  color: #b7791f;\n}\n.request-status.approved {\n  background: rgba(15, 98, 254, 0.12);\n  color: #0f62fe;\n}\n.request-status.assigned {\n  background: rgba(139, 92, 246, 0.12);\n  color: #7c3aed;\n}\n.request-status.completed {\n  background: rgba(16, 185, 129, 0.12);\n  color: #059669;\n}\n.request-status.rejected,\n.request-status.cancelled {\n  background: rgba(239, 68, 68, 0.12);\n  color: #dc2626;\n}\n/*# sourceMappingURL=fleet-dashboard.component.css.map */\n"] }]
  }], () => [{ type: FleetDashboardService }, { type: FleetRequestService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetDashboardComponent, { className: "FleetDashboardComponent", filePath: "app/modules/fleet-management/dashboard/fleet-dashboard.component.ts", lineNumber: 23 });
})();
export {
  FleetDashboardComponent
};
//# sourceMappingURL=chunk-E6VEOJFB.js.map
