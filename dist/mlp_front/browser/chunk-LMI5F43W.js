import {
  AdmissionsService
} from "./chunk-NJZ4TUZ3.js";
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty
} from "./chunk-K6SHDSEK.js";
import {
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/admission/processing/offer-management/offer-management.component.ts
var _OfferManagementComponent = class _OfferManagementComponent {
  constructor() {
    this.service = inject(AdmissionsService);
    this.tableData = [];
    this.tableColumnHeaders = [
      { header: "Applicant", value: "applicantName" },
      { header: "Program", value: "programName" },
      { header: "Date Issued", value: "dateIssued" },
      { header: "Expiry Date", value: "expiryDate" },
      { header: "Status", value: "status" }
    ];
    this.tableActions = [
      {
        label: "Mark Accepted",
        icon: "check",
        color: "primary",
        function: (data) => {
          this.updateStatus(data["id"], "ACCEPTED");
        }
      },
      {
        label: "Mark Declined",
        icon: "close",
        color: "warn",
        function: (data) => {
          this.updateStatus(data["id"], "DECLINED");
        }
      }
    ];
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.service.getOffers().subscribe((data) => {
      this.tableData = data.map((o) => __spreadValues({}, o));
    });
  }
  updateStatus(id, status) {
    if (confirm(`Mark offer as ${status}?`)) {
      this.service.updateOfferStatus(id, status).subscribe(() => {
        this.loadData();
      });
    }
  }
};
_OfferManagementComponent.\u0275fac = function OfferManagementComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _OfferManagementComponent)();
};
_OfferManagementComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OfferManagementComponent, selectors: [["app-offer-management"]], decls: 3, vars: 5, consts: [[1, "pageWrapper"], [3, "name"], [3, "columnHeaders", "data", "actions", "totalElements"]], template: function OfferManagementComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1)(2, "app-data-grid", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Offer Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("totalElements", ctx.tableData.length);
  }
}, dependencies: [CommonModule, BreadcrumbComponent, DataGridComponent], encapsulation: 2 });
var OfferManagementComponent = _OfferManagementComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OfferManagementComponent, [{
    type: Component,
    args: [{ selector: "app-offer-management", standalone: true, imports: [CommonModule, BreadcrumbComponent, DataGridComponent], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Offer Management'"></app-breadcrumb>

    <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
        [totalElements]="tableData.length">
    </app-data-grid>
</main>` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OfferManagementComponent, { className: "OfferManagementComponent", filePath: "app/modules/admission/processing/offer-management/offer-management.component.ts", lineNumber: 17 });
})();
export {
  OfferManagementComponent
};
//# sourceMappingURL=chunk-LMI5F43W.js.map
