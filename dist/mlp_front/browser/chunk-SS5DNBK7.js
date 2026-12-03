import {
  HostelService
} from "./chunk-Y4IZQPOA.js";
import "./chunk-KR6IUXAB.js";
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
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵproperty,
  ɵɵpureFunction0
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/hostel-management/hostel-request-list/hostel-request-list.component.ts
var _c0 = () => ["Hostel Management", "Requests"];
var _HostelRequestListComponent = class _HostelRequestListComponent {
  constructor() {
    this.service = inject(HostelService);
    this.tableData = [];
    this.tableColumnHeaders = [
      { header: "ID", value: "id" },
      { header: "Student", value: "student" },
      { header: "Type", value: "type" },
      { header: "Date", value: "date", dataType: "date" },
      { header: "Status", value: "status", dataType: "status" }
    ];
  }
  ngOnInit() {
    this.service.getRequests().subscribe((data) => this.tableData = data);
  }
};
_HostelRequestListComponent.\u0275fac = function HostelRequestListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HostelRequestListComponent)();
};
_HostelRequestListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HostelRequestListComponent, selectors: [["app-hostel-request-list"]], decls: 2, vars: 6, consts: [[3, "title", "breadcrumb"], [3, "title", "data", "columnHeaders"]], template: function HostelRequestListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-breadcrumb", 0)(1, "app-data-grid", 1);
  }
  if (rf & 2) {
    \u0275\u0275property("title", "Hostel Requests")("breadcrumb", \u0275\u0275pureFunction0(5, _c0));
    \u0275\u0275advance();
    \u0275\u0275property("title", "Requests")("data", ctx.tableData)("columnHeaders", ctx.tableColumnHeaders);
  }
}, dependencies: [CommonModule, BreadcrumbComponent, DataGridComponent], encapsulation: 2 });
var HostelRequestListComponent = _HostelRequestListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HostelRequestListComponent, [{
    type: Component,
    args: [{
      selector: "app-hostel-request-list",
      standalone: true,
      imports: [CommonModule, BreadcrumbComponent, DataGridComponent],
      template: `
    <app-breadcrumb [title]="'Hostel Requests'" [breadcrumb]="['Hostel Management', 'Requests']"></app-breadcrumb>
    <app-data-grid
      [title]="'Requests'"
      [data]="tableData"
      [columnHeaders]="tableColumnHeaders">
    </app-data-grid>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HostelRequestListComponent, { className: "HostelRequestListComponent", filePath: "app/modules/hostel-management/hostel-request-list/hostel-request-list.component.ts", lineNumber: 21 });
})();
export {
  HostelRequestListComponent
};
//# sourceMappingURL=chunk-SS5DNBK7.js.map
