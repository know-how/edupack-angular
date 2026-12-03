import {
  ProcurementService
} from "./chunk-EMUN235Z.js";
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/procurement/requisition-list/requisition-list.component.ts
var _RequisitionListComponent = class _RequisitionListComponent {
  constructor() {
    this.service = inject(ProcurementService);
    this.tableData = [];
    this.tableColumnHeaders = [
      { header: "ID", value: "id" },
      { header: "Title", value: "title" },
      { header: "Department", value: "department" },
      { header: "Amount ($)", value: "amount", dataType: "currency" },
      { header: "Date", value: "date", dataType: "date" },
      { header: "Status", value: "status", dataType: "status" }
    ];
  }
  ngOnInit() {
    this.service.getRequisitions().subscribe((data) => {
      this.tableData = data;
    });
  }
};
_RequisitionListComponent.\u0275fac = function RequisitionListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RequisitionListComponent)();
};
_RequisitionListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RequisitionListComponent, selectors: [["app-requisition-list"]], decls: 3, vars: 5, consts: [[1, "pageWrapper"], [3, "name"], [3, "columnHeaders", "data", "title", "totalElements"]], template: function RequisitionListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1)(2, "app-data-grid", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Requisition Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("title", "Requisitions")("totalElements", ctx.tableData.length);
  }
}, dependencies: [CommonModule, BreadcrumbComponent, DataGridComponent], encapsulation: 2 });
var RequisitionListComponent = _RequisitionListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RequisitionListComponent, [{
    type: Component,
    args: [{ selector: "app-requisition-list", standalone: true, imports: [CommonModule, BreadcrumbComponent, DataGridComponent], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Requisition Management'"></app-breadcrumb>
    <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData"
        [title]="'Requisitions'" [totalElements]="tableData.length"></app-data-grid>
</main>` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RequisitionListComponent, { className: "RequisitionListComponent", filePath: "app/modules/procurement/requisition-list/requisition-list.component.ts", lineNumber: 15 });
})();
export {
  RequisitionListComponent
};
//# sourceMappingURL=chunk-YYUVGED2.js.map
