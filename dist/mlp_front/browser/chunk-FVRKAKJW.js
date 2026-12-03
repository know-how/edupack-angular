import {
  AdmissionsService
} from "./chunk-NJZ4TUZ3.js";
import "./chunk-KR6IUXAB.js";
import {
  PaginationSearchAndSort
} from "./chunk-TQM7IRIG.js";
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
import {
  Router
} from "./chunk-JQSNJEU4.js";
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
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/admission/processing/applicant-list/applicant-list.component.ts
var _ApplicantListComponent = class _ApplicantListComponent extends PaginationSearchAndSort {
  constructor() {
    super();
    this.service = inject(AdmissionsService);
    this.router = inject(Router);
    this.applicants = [];
    this.tableColumnHeaders = [
      { header: "App Code", value: "code" },
      { header: "Last Name", value: "lastName" },
      { header: "First Name", value: "firstName" },
      { header: "Program", value: "programName" },
      { header: "Stage", value: "stage" },
      { header: "Status", value: "status", dataType: "status" },
      { header: "Date", value: "applicationDate" }
    ];
    this.tableActions = [
      {
        label: "View Profile",
        icon: "visibility",
        color: "primary",
        function: (data) => {
          this.router.navigate(["/admissions/applicants", data["id"]]);
        }
      }
    ];
  }
  ngOnInit() {
    this.loadData();
  }
  loadData(query) {
    this.service.getApplicants(this.pageIndex, this.pageSize, query).subscribe({
      next: (response) => {
        if (response && response.content) {
          this.applicants = response.content;
          this.totalElements = response.totalElements;
        } else if (Array.isArray(response)) {
          this.applicants = response;
          this.totalElements = response.length;
        }
        this.tableData = this.applicants.map((a) => __spreadProps(__spreadValues({}, a), { id: a.id }));
      },
      error: (err) => console.error("Error loading applicants", err)
    });
  }
  // Removing override as these are likely not abstract in the base class, or base class doesn't have them
  onSearch(query) {
    this.pageIndex = 0;
    this.loadData(query);
  }
  onPageChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }
};
_ApplicantListComponent.\u0275fac = function ApplicantListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ApplicantListComponent)();
};
_ApplicantListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ApplicantListComponent, selectors: [["app-applicant-list"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 3, vars: 7, consts: [[1, "pageWrapper"], [3, "name"], [3, "searchInput", "pageChange", "columnHeaders", "data", "actions", "totalElements", "pageSize", "pageIndex"]], template: function ApplicantListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("searchInput", function ApplicantListComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearch($event);
    })("pageChange", function ApplicantListComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "All Applications");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
  }
}, dependencies: [CommonModule, DataGridComponent, BreadcrumbComponent], encapsulation: 2 });
var ApplicantListComponent = _ApplicantListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ApplicantListComponent, [{
    type: Component,
    args: [{ selector: "app-applicant-list", standalone: true, imports: [CommonModule, DataGridComponent, BreadcrumbComponent], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'All Applications'"></app-breadcrumb>

    <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex" (searchInput)="onSearch($event)"
        (pageChange)="onPageChange($event)">
    </app-data-grid>
</main>` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ApplicantListComponent, { className: "ApplicantListComponent", filePath: "app/modules/admission/processing/applicant-list/applicant-list.component.ts", lineNumber: 19 });
})();
export {
  ApplicantListComponent
};
//# sourceMappingURL=chunk-FVRKAKJW.js.map
