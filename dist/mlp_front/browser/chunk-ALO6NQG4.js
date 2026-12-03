import {
  AdmissionsService
} from "./chunk-NJZ4TUZ3.js";
import {
  MatCard,
  MatCardContent,
  MatCardModule
} from "./chunk-ZWF4WI2E.js";
import "./chunk-KR6IUXAB.js";
import {
  WindowModalComponent
} from "./chunk-WCAPJGFD.js";
import {
  PaginationSearchAndSort
} from "./chunk-TQM7IRIG.js";
import "./chunk-YBI4R5O5.js";
import "./chunk-346ISJSG.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import "./chunk-44SH5TOH.js";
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
  MatError,
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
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
  ɵɵInheritDefinitionFeature,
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
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/admission/setup/admission-selection-criteria-setup/admission-selection-criteria-setup.component.ts
function AdmissionSelectionCriteriaSetupComponent_app_window_modal_8_mat_error_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Name is required ");
    \u0275\u0275elementEnd();
  }
}
function AdmissionSelectionCriteriaSetupComponent_app_window_modal_8_mat_error_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Formula is required ");
    \u0275\u0275elementEnd();
  }
}
function AdmissionSelectionCriteriaSetupComponent_app_window_modal_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-window-modal", 6);
    \u0275\u0275listener("closeEvent", function AdmissionSelectionCriteriaSetupComponent_app_window_modal_8_Template_app_window_modal_closeEvent_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "form", 7)(2, "div", 8)(3, "div", 9)(4, "mat-form-field", 10)(5, "mat-label");
    \u0275\u0275text(6, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "input", 11);
    \u0275\u0275template(8, AdmissionSelectionCriteriaSetupComponent_app_window_modal_8_mat_error_8_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 13)(10, "mat-form-field", 10)(11, "mat-label");
    \u0275\u0275text(12, "Formula");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "textarea", 14);
    \u0275\u0275template(14, AdmissionSelectionCriteriaSetupComponent_app_window_modal_8_mat_error_14_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 13)(16, "mat-form-field", 10)(17, "mat-label");
    \u0275\u0275text(18, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "textarea", 15);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(20, "div", 16)(21, "button", 17);
    \u0275\u0275listener("click", function AdmissionSelectionCriteriaSetupComponent_app_window_modal_8_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(22, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 18);
    \u0275\u0275listener("click", function AdmissionSelectionCriteriaSetupComponent_app_window_modal_8_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCriteria());
    });
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Criteria" : "Edit Criteria");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.criteriaForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", (tmp_3_0 = ctx_r1.criteriaForm.get("name")) == null ? null : tmp_3_0.hasError("required"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", (tmp_4_0 = ctx_r1.criteriaForm.get("formula")) == null ? null : tmp_4_0.hasError("required"));
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r1.criteriaForm.invalid);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.modalMode === "create" ? "Create" : "Update", " ");
  }
}
var _AdmissionSelectionCriteriaSetupComponent = class _AdmissionSelectionCriteriaSetupComponent extends PaginationSearchAndSort {
  handleBatchAction(event) {
    if (event.action === "modify") {
      this.openModal(event.data[0]);
    } else if (event.action === "delete") {
      if (confirm(`Are you sure you want to delete ${event.data.length} criteria?`)) {
        event.data.forEach((item) => this.deleteCriteria(item["id"]));
      }
    }
  }
  onPageChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }
  onSearch(query) {
    this.searchQuery = query;
    this.pageIndex = 0;
    this.loadData();
  }
  constructor() {
    super();
    this.admissionService = inject(AdmissionsService);
    this.fb = inject(FormBuilder);
    this.tableColumnHeaders = [
      { header: "Name", value: "name" },
      { header: "Formula", value: "formula" },
      { header: "Description", value: "description" }
    ];
    this.filterFields = [
      { name: "name", label: "Name", type: "text", colSpan: "col-md-3" },
      { name: "formula", label: "Formula", type: "text", colSpan: "col-md-5" },
      { name: "description", label: "Description", type: "text", colSpan: "col-md-4" }
    ];
    this.tableActions = [
      {
        label: "Edit",
        icon: "edit",
        color: "accent",
        function: (data) => {
          this.openModal(data);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          if (confirm("Are you sure you want to delete this criteria?")) {
            this.deleteCriteria(data["id"]);
          }
        }
      }
    ];
    this.createButton = [{
      label: "Add Criteria",
      icon: "add_circle",
      modalId: "CREATE_CRITERIA",
      function: () => {
        this.openModal();
      }
    }];
    this.criteriaForm = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      formula: ["", Validators.required],
      description: [""]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.admissionService.getSelectionCriteriaSearch(this.pageIndex, this.pageSize, this.searchQuery).subscribe({
      next: (response) => {
        this.tableData = response.content.map((c) => __spreadProps(__spreadValues({}, c), {
          id: c.id
        }));
        this.totalElements = response.totalElements;
      },
      error: (err) => {
        console.error("Failed to load selection criteria", err);
      }
    });
  }
  openModal(data) {
    this.modalOpen = true;
    this.criteriaForm.reset();
    if (data) {
      this.modalMode = "edit";
      const criteria = this.tableData.find((c) => c["id"] === data["id"]);
      if (criteria) {
        this.criteriaForm.patchValue({
          id: criteria["id"],
          name: criteria["name"],
          formula: criteria["formula"],
          description: criteria["description"]
        });
      }
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  saveCriteria() {
    if (this.criteriaForm.invalid)
      return;
    const formValue = this.criteriaForm.value;
    if (formValue.id) {
      this.admissionService.updateSelectionCriteria(formValue.id, formValue).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createSelectionCriteria(formValue).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }
  deleteCriteria(id) {
    this.admissionService.deleteSelectionCriteria(id).subscribe(() => this.loadData());
  }
};
_AdmissionSelectionCriteriaSetupComponent.\u0275fac = function AdmissionSelectionCriteriaSetupComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionSelectionCriteriaSetupComponent)();
};
_AdmissionSelectionCriteriaSetupComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdmissionSelectionCriteriaSetupComponent, selectors: [["app-admission-selection-criteria-setup"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 9, vars: 11, consts: [[3, "name"], [1, "row"], [1, "col-sm-12"], [1, "card-no-shadow"], [3, "pageChange", "searchInput", "openCreateModal", "batchAction", "data", "columnHeaders", "actions", "createButton", "totalElements", "pageSize", "pageIndex", "filterFields", "selectable"], [3, "title", "closeEvent", 4, "ngIf"], [3, "closeEvent", "title"], [1, "p-4", 3, "formGroup"], [1, "row", "g-3"], [1, "col-md-8"], ["appearance", "outline", 1, "w-100"], ["matInput", "", "formControlName", "name", "placeholder", "e.g. Merit Based"], [4, "ngIf"], [1, "col-12"], ["matInput", "", "formControlName", "formula", "rows", "2", "placeholder", "Describe the selection formula..."], ["matInput", "", "formControlName", "description", "rows", "3"], ["footer", "", 1, "d-flex", "justify-content-end", "gap-2", "w-100"], ["mat-stroked-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "click", "disabled"]], template: function AdmissionSelectionCriteriaSetupComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-breadcrumb", 0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "mat-card", 3)(4, "mat-card-content")(5, "div", 1)(6, "div", 2)(7, "app-data-grid", 4);
    \u0275\u0275listener("pageChange", function AdmissionSelectionCriteriaSetupComponent_Template_app_data_grid_pageChange_7_listener($event) {
      return ctx.onPageChange($event);
    })("searchInput", function AdmissionSelectionCriteriaSetupComponent_Template_app_data_grid_searchInput_7_listener($event) {
      return ctx.onSearch($event);
    })("openCreateModal", function AdmissionSelectionCriteriaSetupComponent_Template_app_data_grid_openCreateModal_7_listener() {
      return ctx.openModal();
    })("batchAction", function AdmissionSelectionCriteriaSetupComponent_Template_app_data_grid_batchAction_7_listener($event) {
      return ctx.handleBatchAction($event);
    });
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275template(8, AdmissionSelectionCriteriaSetupComponent_app_window_modal_8_Template, 25, 6, "app-window-modal", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("name", "Selection Criteria");
    \u0275\u0275advance(7);
    \u0275\u0275property("data", ctx.tableData)("columnHeaders", ctx.tableColumnHeaders)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("filterFields", ctx.filterFields)("selectable", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.modalOpen);
  }
}, dependencies: [
  CommonModule,
  NgIf,
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  FormGroupDirective,
  FormControlName,
  MatCardModule,
  MatCard,
  MatCardContent,
  MatButtonModule,
  MatButton,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatError,
  MatInputModule,
  MatInput,
  MatIconModule,
  DataGridComponent,
  BreadcrumbComponent,
  WindowModalComponent
], styles: ["\n\nmat-card[_ngcontent-%COMP%] {\n  background-color: var(--bg-glass, rgba(30, 30, 30, 0.75)) !important;\n  color: var(--text-primary, #ffffff) !important;\n  border: 1px solid var(--border-glass, rgba(255, 255, 255, 0.15));\n  border-radius: 12px;\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  backdrop-filter: blur(20px) saturate(180%);\n}\n.card-no-shadow[_ngcontent-%COMP%] {\n  box-shadow: none !important;\n}\n/*# sourceMappingURL=admission-selection-criteria-setup.component.css.map */"] });
var AdmissionSelectionCriteriaSetupComponent = _AdmissionSelectionCriteriaSetupComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionSelectionCriteriaSetupComponent, [{
    type: Component,
    args: [{ selector: "app-admission-selection-criteria-setup", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatCardModule,
      MatButtonModule,
      MatFormFieldModule,
      MatInputModule,
      MatIconModule,
      DataGridComponent,
      BreadcrumbComponent,
      WindowModalComponent
    ], template: `<app-breadcrumb [name]="'Selection Criteria'"></app-breadcrumb>

<div class="row">
    <div class="col-sm-12">
        <mat-card class="card-no-shadow">
            <mat-card-content>
                <div class="row">
                    <div class="col-sm-12">
                        <app-data-grid [data]="tableData" [columnHeaders]="tableColumnHeaders"
                            [actions]="tableActions" [createButton]="createButton" [totalElements]="totalElements"
                            [pageSize]="pageSize" [pageIndex]="pageIndex" (pageChange)="onPageChange($event)"
                            (searchInput)="onSearch($event)" (openCreateModal)="openModal()"
                            [filterFields]="filterFields" [selectable]="true" (batchAction)="handleBatchAction($event)">
                        </app-data-grid>
                    </div>
                </div>
            </mat-card-content>
        </mat-card>
    </div>
</div>

<app-window-modal *ngIf="modalOpen" [title]="modalMode === 'create' ? 'Create Criteria' : 'Edit Criteria'"
    (closeEvent)="closeModal()">

    <form [formGroup]="criteriaForm" class="p-4">
        <div class="row g-3">
            <div class="col-md-8">
                <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Name</mat-label>
                    <input matInput formControlName="name" placeholder="e.g. Merit Based">
                    <mat-error *ngIf="criteriaForm.get('name')?.hasError('required')">
                        Name is required
                    </mat-error>
                </mat-form-field>
            </div>

            <div class="col-12">
                <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Formula</mat-label>
                    <textarea matInput formControlName="formula" rows="2"
                        placeholder="Describe the selection formula..."></textarea>
                    <mat-error *ngIf="criteriaForm.get('formula')?.hasError('required')">
                        Formula is required
                    </mat-error>
                </mat-form-field>
            </div>

            <div class="col-12">
                <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Description</mat-label>
                    <textarea matInput formControlName="description" rows="3"></textarea>
                </mat-form-field>
            </div>
        </div>
    </form>

    <div footer class="d-flex justify-content-end gap-2 w-100">
        <button mat-stroked-button type="button" (click)="closeModal()">Cancel</button>
        <button mat-flat-button color="primary" type="button" (click)="saveCriteria()"
            [disabled]="criteriaForm.invalid">
            {{ modalMode === 'create' ? 'Create' : 'Update' }}
        </button>
    </div>

</app-window-modal>`, styles: ["/* src/app/modules/admission/setup/admission-selection-criteria-setup/admission-selection-criteria-setup.component.scss */\nmat-card {\n  background-color: var(--bg-glass, rgba(30, 30, 30, 0.75)) !important;\n  color: var(--text-primary, #ffffff) !important;\n  border: 1px solid var(--border-glass, rgba(255, 255, 255, 0.15));\n  border-radius: 12px;\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  backdrop-filter: blur(20px) saturate(180%);\n}\n.card-no-shadow {\n  box-shadow: none !important;\n}\n/*# sourceMappingURL=admission-selection-criteria-setup.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdmissionSelectionCriteriaSetupComponent, { className: "AdmissionSelectionCriteriaSetupComponent", filePath: "app/modules/admission/setup/admission-selection-criteria-setup/admission-selection-criteria-setup.component.ts", lineNumber: 42 });
})();
export {
  AdmissionSelectionCriteriaSetupComponent
};
//# sourceMappingURL=chunk-ALO6NQG4.js.map
