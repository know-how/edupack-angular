import {
  AdmissionsService
} from "./chunk-NJZ4TUZ3.js";
import {
  MatCard,
  MatCardModule
} from "./chunk-ZWF4WI2E.js";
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
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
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
  CommonModule,
  NgIf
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/admission/decisions/selection-committee/selection-committee.component.ts
function SelectionCommitteeComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "button", 8);
    \u0275\u0275listener("click", function SelectionCommitteeComponent_div_5_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.approveSelected());
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Approve Selected ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 9);
    \u0275\u0275listener("click", function SelectionCommitteeComponent_div_5_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.rejectSelected());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Reject Selected ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.selected.length, " candidates selected");
  }
}
var _SelectionCommitteeComponent = class _SelectionCommitteeComponent {
  constructor() {
    this.service = inject(AdmissionsService);
    this.candidates = [];
    this.selected = [];
    this.loading = false;
    this.tableColumns = [
      { value: "applicantName", header: "Applicant" },
      { value: "programName", header: "Program" },
      { value: "interviewScore", header: "Interview Score" },
      { value: "aggregateScore", header: "Aggregate Score" },
      { value: "status", header: "Status", dataType: "status" }
    ];
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.loading = true;
    this.service.getSelectionCandidates().subscribe({
      next: (data) => {
        this.candidates = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  onSelectionChange(rows) {
    this.selected = rows;
  }
  approveSelected() {
    const ids = this.selected.map((s) => s.id);
    if (ids.length === 0)
      return;
    if (confirm(`Approve ${ids.length} candidates?`)) {
      this.service.approveCandidates(ids).subscribe(() => {
        this.selected = [];
        this.loadData();
      });
    }
  }
  rejectSelected() {
    const ids = this.selected.map((s) => s.id);
    if (ids.length === 0)
      return;
    if (confirm(`Reject ${ids.length} candidates?`)) {
      this.service.rejectCandidates(ids).subscribe(() => {
        this.selected = [];
        this.loadData();
      });
    }
  }
};
_SelectionCommitteeComponent.\u0275fac = function SelectionCommitteeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SelectionCommitteeComponent)();
};
_SelectionCommitteeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SelectionCommitteeComponent, selectors: [["app-selection-committee"]], decls: 7, vars: 8, consts: [[1, "pageWrapper"], [3, "name"], [1, "row"], [1, "col-12"], [1, "data-table-card"], ["class", "d-flex justify-content-between align-items-center p-3", 4, "ngIf"], ["emptyTitle", "No candidates ready for review", "emptyMessage", "Candidates appear here once they have completed interviews and scoring.", 3, "selectionChange", "columnHeaders", "data", "selectable", "loading", "virtualScroll", "totalElements"], [1, "d-flex", "justify-content-between", "align-items-center", "p-3"], ["mat-raised-button", "", "color", "primary", 1, "mr-2", 3, "click"], ["mat-stroked-button", "", "color", "warn", 3, "click"]], template: function SelectionCommitteeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "mat-card", 4);
    \u0275\u0275template(5, SelectionCommitteeComponent_div_5_Template, 12, 1, "div", 5);
    \u0275\u0275elementStart(6, "app-data-grid", 6);
    \u0275\u0275listener("selectionChange", function SelectionCommitteeComponent_Template_app_data_grid_selectionChange_6_listener($event) {
      return ctx.onSelectionChange($event);
    });
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Selection Committee");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx.selected.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumns)("data", ctx.candidates)("selectable", true)("loading", ctx.loading)("virtualScroll", false)("totalElements", ctx.candidates.length);
  }
}, dependencies: [
  CommonModule,
  NgIf,
  MatButtonModule,
  MatButton,
  MatIconModule,
  MatIcon,
  MatCardModule,
  MatCard,
  BreadcrumbComponent,
  DataGridComponent
], encapsulation: 2 });
var SelectionCommitteeComponent = _SelectionCommitteeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectionCommitteeComponent, [{
    type: Component,
    args: [{ selector: "app-selection-committee", standalone: true, imports: [
      CommonModule,
      MatButtonModule,
      MatIconModule,
      MatCardModule,
      BreadcrumbComponent,
      DataGridComponent
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Selection Committee'"></app-breadcrumb>

    <div class="row">
        <div class="col-12">
            <mat-card class="data-table-card">
                <!-- Bulk Actions Toolbar -->
                <div class="d-flex justify-content-between align-items-center p-3" *ngIf="selected.length > 0">
                    <span>{{selected.length}} candidates selected</span>
                    <div>
                        <button mat-raised-button color="primary" (click)="approveSelected()" class="mr-2">
                            <mat-icon>check</mat-icon> Approve Selected
                        </button>
                        <button mat-stroked-button color="warn" (click)="rejectSelected()">
                            <mat-icon>close</mat-icon> Reject Selected
                        </button>
                    </div>
                </div>

                <app-data-grid
                    [columnHeaders]="tableColumns"
                    [data]="candidates"
                    [selectable]="true"
                    [loading]="loading"
                    [virtualScroll]="false"
                    [totalElements]="candidates.length"
                    emptyTitle="No candidates ready for review"
                    emptyMessage="Candidates appear here once they have completed interviews and scoring."
                    (selectionChange)="onSelectionChange($event)">
                </app-data-grid>
            </mat-card>
        </div>
    </div>
</main>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SelectionCommitteeComponent, { className: "SelectionCommitteeComponent", filePath: "app/modules/admission/decisions/selection-committee/selection-committee.component.ts", lineNumber: 25 });
})();
export {
  SelectionCommitteeComponent
};
//# sourceMappingURL=chunk-LHXD4H72.js.map
