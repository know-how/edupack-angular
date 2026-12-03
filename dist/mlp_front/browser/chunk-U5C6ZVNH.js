import {
  FleetVehicleService
} from "./chunk-OERIVV6V.js";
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
import "./chunk-5X5FYKMZ.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import "./chunk-44SH5TOH.js";
import "./chunk-EWTSTZMV.js";
import "./chunk-AOFB76G5.js";
import "./chunk-VF365AI7.js";
import "./chunk-DNT53SXW.js";
import "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import "./chunk-4TPKQAVG.js";
import "./chunk-XWLJ6UHY.js";
import "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import "./chunk-GYIHY3GY.js";
import "./chunk-MIKBIBK7.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import "./chunk-IIT4VSA5.js";
import "./chunk-DGLLQEAK.js";
import "./chunk-L5HFXBT4.js";
import "./chunk-QQQI3IT2.js";
import "./chunk-KTWYMEMV.js";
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
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/fleet-management/maintenance/maintenance-schedule.component.ts
var _c0 = () => [];
function MaintenanceScheduleComponent_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2014 ");
    \u0275\u0275elementStart(1, "strong", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " within 7 days ");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.urgentCount);
  }
}
function MaintenanceScheduleComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "span", 5);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 6)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " document(s) expire within the next ");
    \u0275\u0275elementStart(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " days ");
    \u0275\u0275conditionalCreate(10, MaintenanceScheduleComponent_Conditional_2_Conditional_10_Template, 4, 1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("ms-summary-warn", ctx_r0.urgentCount > 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.urgentCount > 0 ? "warning_amber" : "verified_user");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.items.length);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.scheduleWindowDays);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.urgentCount > 0 ? 10 : -1);
  }
}
var _MaintenanceScheduleComponent = class _MaintenanceScheduleComponent {
  get urgentCount() {
    return this.items.filter((i) => i.daysRemaining <= 7).length;
  }
  constructor(vehicleService) {
    this.vehicleService = vehicleService;
    this.cdr = inject(ChangeDetectorRef);
    this.workflows = inject(WorkflowRegistryService);
    this.items = [];
    this.isLoading = false;
    this.scheduleWindowDays = 30;
    this.createButtonConfig = [];
    this.tableColumns = [
      { value: "registrationNumber", header: "Registration" },
      { value: "vehicleLabel", header: "Vehicle" },
      { value: "documentType", header: "Document", dataType: "status" },
      { value: "expiryDate", header: "Expiry Date" },
      { value: "daysRemaining", header: "Days Left" },
      { value: "status", header: "Vehicle Status", dataType: "status" }
    ];
    this.filterFields = [
      { name: "registrationNumber", label: "Registration", type: "text", colSpan: "col-md-4" },
      { name: "documentType", label: "Document", type: "select", options: [
        { label: "License", value: "LICENSE" },
        { label: "Insurance", value: "INSURANCE" }
      ], colSpan: "col-md-3" }
    ];
  }
  ngOnInit() {
    this.registerWorkflows();
    this.loadSchedule();
  }
  registerWorkflows() {
    this.workflows.addActions("fleet", [
      {
        id: "fleet-maintenance-view",
        label: "Maintenance Schedule",
        icon: "build",
        description: "Vehicles with expiring license or insurance",
        run: () => this.loadSchedule()
      }
    ]);
  }
  loadSchedule() {
    this.isLoading = true;
    this.vehicleService.getMaintenanceSchedule(this.scheduleWindowDays).subscribe({
      next: (items) => {
        this.items = items.map((i) => __spreadProps(__spreadValues({}, i), { vehicleLabel: `${i.make} ${i.model}` }));
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load maintenance schedule", err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
};
_MaintenanceScheduleComponent.\u0275fac = function MaintenanceScheduleComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MaintenanceScheduleComponent)(\u0275\u0275directiveInject(FleetVehicleService));
};
_MaintenanceScheduleComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MaintenanceScheduleComponent, selectors: [["app-maintenance-schedule"]], decls: 4, vars: 12, consts: [[1, "pageWrapper"], [3, "name"], [1, "ms-summary", 3, "ms-summary-warn"], [3, "complexSearch", "data", "columnHeaders", "actions", "filterFields", "selectable", "totalElements", "pageSize", "pageIndex", "loading"], [1, "ms-summary"], [1, "material-icons", "ms-summary-icon"], [1, "ms-summary-text"], [1, "ms-urgent"]], template: function MaintenanceScheduleComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275conditionalCreate(2, MaintenanceScheduleComponent_Conditional_2_Template, 11, 6, "div", 2);
    \u0275\u0275elementStart(3, "app-data-grid", 3);
    \u0275\u0275listener("complexSearch", function MaintenanceScheduleComponent_Template_app_data_grid_complexSearch_3_listener() {
      return ctx.loadSchedule();
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Maintenance Scheduler");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.items.length > 0 && !ctx.isLoading ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.items)("columnHeaders", ctx.tableColumns)("actions", \u0275\u0275pureFunction0(11, _c0))("filterFields", ctx.filterFields)("selectable", false)("totalElements", ctx.items.length)("pageSize", ctx.items.length)("pageIndex", 0)("loading", ctx.isLoading);
  }
}, dependencies: [
  CommonModule,
  DataGridComponent,
  BreadcrumbComponent
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.ms-summary[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 14px;\n  margin-bottom: 12px;\n  border-radius: var(--radius-md, 12px);\n  border: 1px solid rgba(22, 163, 74, 0.25);\n  background: rgba(22, 163, 74, 0.08);\n  color: var(--text-primary, #1f2937);\n  font-size: 13px;\n}\n.ms-summary.ms-summary-warn[_ngcontent-%COMP%] {\n  border-color: rgba(217, 119, 6, 0.35);\n  background: rgba(217, 119, 6, 0.1);\n}\n.ms-summary-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #16a34a;\n  flex-shrink: 0;\n}\n.ms-summary-warn[_ngcontent-%COMP%]   .ms-summary-icon[_ngcontent-%COMP%] {\n  color: #d97706;\n}\n.ms-urgent[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n/*# sourceMappingURL=maintenance-schedule.component.css.map */"] });
var MaintenanceScheduleComponent = _MaintenanceScheduleComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MaintenanceScheduleComponent, [{
    type: Component,
    args: [{ selector: "app-maintenance-schedule", standalone: true, imports: [
      CommonModule,
      DataGridComponent,
      BreadcrumbComponent
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Maintenance Scheduler'"></app-breadcrumb>

    @if (items.length > 0 && !isLoading) {
    <div class="ms-summary" [class.ms-summary-warn]="urgentCount > 0">
        <span class="material-icons ms-summary-icon">{{ urgentCount > 0 ? 'warning_amber' : 'verified_user' }}</span>
        <span class="ms-summary-text">
            <strong>{{ items.length }}</strong> document(s) expire within the next
            <strong>{{ scheduleWindowDays }}</strong> days
            @if (urgentCount > 0) {
            \u2014 <strong class="ms-urgent">{{ urgentCount }}</strong> within 7 days
            }
        </span>
    </div>
    }

    <app-data-grid [data]="items" [columnHeaders]="tableColumns" [actions]="[]"
        [filterFields]="filterFields" [selectable]="false"
        [totalElements]="items.length" [pageSize]="items.length" [pageIndex]="0"
        [loading]="isLoading" (complexSearch)="loadSchedule()">
    </app-data-grid>
</main>
`, styles: ["/* src/app/modules/fleet-management/maintenance/maintenance-schedule.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n.ms-summary {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 14px;\n  margin-bottom: 12px;\n  border-radius: var(--radius-md, 12px);\n  border: 1px solid rgba(22, 163, 74, 0.25);\n  background: rgba(22, 163, 74, 0.08);\n  color: var(--text-primary, #1f2937);\n  font-size: 13px;\n}\n.ms-summary.ms-summary-warn {\n  border-color: rgba(217, 119, 6, 0.35);\n  background: rgba(217, 119, 6, 0.1);\n}\n.ms-summary-icon {\n  font-size: 20px;\n  color: #16a34a;\n  flex-shrink: 0;\n}\n.ms-summary-warn .ms-summary-icon {\n  color: #d97706;\n}\n.ms-urgent {\n  color: #dc2626;\n}\n/*# sourceMappingURL=maintenance-schedule.component.css.map */\n"] }]
  }], () => [{ type: FleetVehicleService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MaintenanceScheduleComponent, { className: "MaintenanceScheduleComponent", filePath: "app/modules/fleet-management/maintenance/maintenance-schedule.component.ts", lineNumber: 23 });
})();
export {
  MaintenanceScheduleComponent
};
//# sourceMappingURL=chunk-U5C6ZVNH.js.map
