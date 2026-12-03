import {
  NotificationService
} from "./chunk-HM63VQUA.js";
import {
  BillingRunService
} from "./chunk-LG2FHIJ6.js";
import {
  FormActionsComponent,
  FormCardComponent,
  FormSectionComponent
} from "./chunk-VZ7Z2SDX.js";
import "./chunk-346ISJSG.js";
import "./chunk-5X5FYKMZ.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-44SH5TOH.js";
import "./chunk-EWTSTZMV.js";
import "./chunk-AOFB76G5.js";
import "./chunk-VF365AI7.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-DNT53SXW.js";
import {
  MatFormFieldModule
} from "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import {
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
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
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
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
  Subject,
  debounceTime,
  distinctUntilChanged,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/billing/runs/billing-runs.component.ts
function BillingRunsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-form-card", 4)(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function BillingRunsComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveRun());
    });
    \u0275\u0275elementStart(3, "app-form-section", 6)(4, "div", 7)(5, "div", 8)(6, "mat-form-field", 9)(7, "mat-label");
    \u0275\u0275text(8, "Run Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 8)(11, "mat-form-field", 9)(12, "mat-label");
    \u0275\u0275text(13, "Run Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-select", 11)(15, "mat-option", 12);
    \u0275\u0275text(16, "Tuition");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-option", 13);
    \u0275\u0275text(18, "Hostel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-option", 14);
    \u0275\u0275text(20, "Registration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "mat-option", 15);
    \u0275\u0275text(22, "Library");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "mat-option", 16);
    \u0275\u0275text(24, "All");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(25, "div", 8)(26, "mat-form-field", 9)(27, "mat-label");
    \u0275\u0275text(28, "Fiscal Year ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(29, "input", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 8)(31, "mat-form-field", 9)(32, "mat-label");
    \u0275\u0275text(33, "Run Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(34, "input", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 8)(36, "mat-form-field", 9)(37, "mat-label");
    \u0275\u0275text(38, "Academic Year ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(39, "input", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 8)(41, "mat-form-field", 9)(42, "mat-label");
    \u0275\u0275text(43, "Program ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(44, "input", 20);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(45, "div", 21)(46, "app-form-actions")(47, "button", 22);
    \u0275\u0275listener("click", function BillingRunsComponent_Conditional_3_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(48, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "button", 23);
    \u0275\u0275listener("click", function BillingRunsComponent_Conditional_3_Template_button_click_49_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveRun());
    });
    \u0275\u0275text(50, " Create Run ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r1.runForm);
    \u0275\u0275advance(47);
    \u0275\u0275property("disabled", ctx_r1.runForm.invalid || ctx_r1.isLoading);
  }
}
var _BillingRunsComponent = class _BillingRunsComponent {
  constructor(service, notificationService, fb) {
    this.service = service;
    this.notificationService = notificationService;
    this.fb = fb;
    this.cdr = inject(ChangeDetectorRef);
    this.isModalOpen = false;
    this.runs = [];
    this.isLoading = false;
    this.totalElements = 0;
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchQuery = "";
    this.currentSort = ["id", "asc"];
    this.searchSubject = new Subject();
    this.createButtonConfig = [
      { label: "Create Run", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "runNumber", header: "Run No." },
      { value: "runName", header: "Name" },
      { value: "runType", header: "Type" },
      { value: "runDate", header: "Date" },
      { value: "status", header: "Status", dataType: "status" },
      { value: "summaryJson.generated", header: "Invoices" }
    ];
    this.filterFields = [
      { name: "runNumber", label: "Run No.", type: "text", colSpan: "col-md-4" },
      { name: "status", label: "Status", type: "select", options: [
        { label: "Draft", value: "DRAFT" },
        { label: "Completed", value: "COMPLETED" },
        { label: "Partial", value: "PARTIAL" },
        { label: "Failed", value: "FAILED" }
      ], colSpan: "col-md-3" }
    ];
    this.tableActions = [
      { label: "Execute", icon: "play_arrow", color: "primary", function: (row) => this.executeRun(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteRun(row) }
    ];
    this.runForm = this.fb.group({
      runName: ["", Validators.required],
      runType: ["TUITION", Validators.required],
      fiscalYearId: [null, Validators.required],
      runDate: [(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)],
      academicYearId: [null],
      programId: [null]
    });
  }
  ngOnInit() {
    this.loadData();
    this.searchSubject.pipe(debounceTime(300), distinctUntilChanged()).subscribe((query) => {
      this.searchQuery = query;
      this.pageIndex = 0;
      this.loadData();
    });
  }
  loadData() {
    this.isLoading = true;
    this.service.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.runs = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load billing runs", err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
  onPageChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }
  onSortChange(event) {
    this.currentSort = event.direction ? [event.active, event.direction] : ["id", "asc"];
    this.pageIndex = 0;
    this.loadData();
  }
  onSearchInput(query) {
    this.searchSubject.next(query);
  }
  openCreateModal() {
    this.runForm.reset({
      runType: "TUITION",
      runDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }
  saveRun() {
    if (this.runForm.invalid)
      return;
    this.service.create(this.runForm.value).subscribe({
      next: () => {
        this.notificationService.showSuccess("Billing run created as DRAFT");
        this.loadData();
        this.closeModal();
      },
      error: (err) => {
        console.error("Failed to create billing run", err);
        this.notificationService.showError("Could not create billing run");
      }
    });
  }
  executeRun(run) {
    if (!run.id)
      return;
    if (confirm(`Execute billing run ${run.runNumber}? This generates and issues one invoice per active student account.`)) {
      this.service.execute(run.id).subscribe({
        next: (updated) => {
          this.notificationService.showSuccess(`Run ${updated.runNumber} ${updated.status}: ${updated.summaryJson?.["generated"] ?? 0} invoices`);
          this.loadData();
        },
        error: (err) => {
          console.error("Failed to execute billing run", err);
          this.notificationService.showError("Could not execute billing run");
        }
      });
    }
  }
  deleteRun(run) {
    if (confirm(`Are you sure you want to delete billing run ${run.runNumber}?`) && run.id) {
      this.service.delete(run.id).subscribe({
        next: () => this.loadData(),
        error: (err) => console.error("Failed to delete billing run", err)
      });
    }
  }
};
_BillingRunsComponent.\u0275fac = function BillingRunsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BillingRunsComponent)(\u0275\u0275directiveInject(BillingRunService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(FormBuilder));
};
_BillingRunsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BillingRunsComponent, selectors: [["app-billing-runs"]], decls: 4, vars: 14, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "complexSearch", "pageChange", "sortChange", "searchInput", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "contextMenuOnly", "totalElements", "pageSize", "pageIndex", "currentSort", "loading"], [1, "modal-overlay"], ["title", "Create Billing Run", "icon", "ti-loop", "accent", "blue"], [3, "ngSubmit", "formGroup"], ["title", "Billing Run", "icon", "ti-loop", "description", "Generates and issues one invoice per active student account"], [1, "row", "g-3"], [1, "col-md-6"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "runName", "placeholder", "e.g. 2026 Semester 1 Tuition"], ["formControlName", "runType"], ["value", "TUITION"], ["value", "HOSTEL"], ["value", "REGISTRATION"], ["value", "LIBRARY"], ["value", "ALL"], ["matInput", "", "type", "number", "formControlName", "fiscalYearId", "placeholder", "Fiscal year id"], ["matInput", "", "type", "date", "formControlName", "runDate"], ["matInput", "", "type", "number", "formControlName", "academicYearId", "placeholder", "Optional"], ["matInput", "", "type", "number", "formControlName", "programId", "placeholder", "Optional"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"]], template: function BillingRunsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function BillingRunsComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("complexSearch", function BillingRunsComponent_Template_app_data_grid_complexSearch_2_listener() {
      return ctx.loadData();
    })("pageChange", function BillingRunsComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function BillingRunsComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function BillingRunsComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearchInput($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, BillingRunsComponent_Conditional_3_Template, 51, 2, "div", 3);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Billing Runs");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.runs)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("contextMenuOnly", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("currentSort", ctx.currentSort)("loading", ctx.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isModalOpen ? 3 : -1);
  }
}, dependencies: [
  CommonModule,
  FormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NumberValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  FormGroupDirective,
  FormControlName,
  DataGridComponent,
  FormCardComponent,
  FormSectionComponent,
  FormActionsComponent,
  BreadcrumbComponent,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatInputModule,
  MatInput,
  MatButtonModule,
  MatButton,
  MatSelectModule,
  MatSelect,
  MatOption
], styles: ["\n\n.w-full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=billing-runs.component.css.map */"] });
var BillingRunsComponent = _BillingRunsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BillingRunsComponent, [{
    type: Component,
    args: [{ selector: "app-billing-runs", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      DataGridComponent,
      FormCardComponent,
      FormSectionComponent,
      FormActionsComponent,
      BreadcrumbComponent,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatSelectModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Billing Runs'"></app-breadcrumb>
    <app-data-grid [data]="runs" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (complexSearch)="loadData()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" [contextMenuOnly]="true"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex" [currentSort]="currentSort"
        [loading]="isLoading" (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
        (searchInput)="onSearchInput($event)">
    </app-data-grid>
</main>

@if (isModalOpen) {
<div class="modal-overlay">
    <app-form-card title="Create Billing Run" icon="ti-loop" accent="blue">
        <form [formGroup]="runForm" (ngSubmit)="saveRun()">
            <app-form-section title="Billing Run" icon="ti-loop"
                description="Generates and issues one invoice per active student account">
                <div class="row g-3">
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Run Name</mat-label>
                            <input matInput formControlName="runName" placeholder="e.g. 2026 Semester 1 Tuition">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Run Type</mat-label>
                            <mat-select formControlName="runType">
                                <mat-option value="TUITION">Tuition</mat-option>
                                <mat-option value="HOSTEL">Hostel</mat-option>
                                <mat-option value="REGISTRATION">Registration</mat-option>
                                <mat-option value="LIBRARY">Library</mat-option>
                                <mat-option value="ALL">All</mat-option>
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Fiscal Year ID</mat-label>
                            <input matInput type="number" formControlName="fiscalYearId" placeholder="Fiscal year id">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Run Date</mat-label>
                            <input matInput type="date" formControlName="runDate">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Academic Year ID</mat-label>
                            <input matInput type="number" formControlName="academicYearId" placeholder="Optional">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Program ID</mat-label>
                            <input matInput type="number" formControlName="programId" placeholder="Optional">
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>
        </form>
        <div actions>
            <app-form-actions>
                <button mat-button type="button" (click)="closeModal()">Cancel</button>
                <button mat-flat-button color="primary" (click)="saveRun()" [disabled]="runForm.invalid || isLoading">
                    Create Run
                </button>
            </app-form-actions>
        </div>
    </app-form-card>
</div>
}
`, styles: ["/* src/app/modules/billing/runs/billing-runs.component.scss */\n.w-full {\n  width: 100%;\n}\n/*# sourceMappingURL=billing-runs.component.css.map */\n"] }]
  }], () => [{ type: BillingRunService }, { type: NotificationService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BillingRunsComponent, { className: "BillingRunsComponent", filePath: "app/modules/billing/runs/billing-runs.component.ts", lineNumber: 35 });
})();
export {
  BillingRunsComponent
};
//# sourceMappingURL=chunk-DECV4D7Z.js.map
