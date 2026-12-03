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

// src/app/modules/admission/setup/admission-semester-setup/admission-semester-setup.component.ts
function AdmissionSemesterSetupComponent_app_window_modal_8_mat_error_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Name is required ");
    \u0275\u0275elementEnd();
  }
}
function AdmissionSemesterSetupComponent_app_window_modal_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-window-modal", 6);
    \u0275\u0275listener("closeEvent", function AdmissionSemesterSetupComponent_app_window_modal_8_Template_app_window_modal_closeEvent_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "form", 7)(2, "div", 8)(3, "div", 9)(4, "mat-form-field", 10)(5, "mat-label");
    \u0275\u0275text(6, "Semester Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "input", 11);
    \u0275\u0275template(8, AdmissionSemesterSetupComponent_app_window_modal_8_mat_error_8_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 9)(10, "mat-form-field", 10)(11, "mat-label");
    \u0275\u0275text(12, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "textarea", 13);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(14, "div", 14)(15, "button", 15);
    \u0275\u0275listener("click", function AdmissionSemesterSetupComponent_app_window_modal_8_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(16, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 16);
    \u0275\u0275listener("click", function AdmissionSemesterSetupComponent_app_window_modal_8_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveSemester());
    });
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Semester" : "Edit Semester");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.semesterForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", (tmp_3_0 = ctx_r1.semesterForm.get("name")) == null ? null : tmp_3_0.hasError("required"));
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r1.semesterForm.invalid);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.modalMode === "create" ? "Create" : "Update", " ");
  }
}
var _AdmissionSemesterSetupComponent = class _AdmissionSemesterSetupComponent extends PaginationSearchAndSort {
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
  handleBatchAction(event) {
    if (event.action === "modify") {
      this.openModal(event.data[0]);
    } else if (event.action === "delete") {
      if (confirm(`Are you sure you want to delete ${event.data.length} items?`)) {
        event.data.forEach((item) => this.deleteSemester(item["id"]));
      }
    }
  }
  constructor() {
    super();
    this.admissionService = inject(AdmissionsService);
    this.fb = inject(FormBuilder);
    this.tableColumnHeaders = [
      { header: "Semester Name", value: "name" },
      { header: "Description", value: "description" }
    ];
    this.filterFields = [
      { name: "name", label: "Semester Name", type: "text", colSpan: "col-md-5" },
      { name: "description", label: "Description", type: "text", colSpan: "col-md-7" }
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
          if (confirm("Are you sure you want to delete this semester?")) {
            this.deleteSemester(data["id"]);
          }
        }
      }
    ];
    this.createButton = [{
      label: "Add Semester",
      icon: "add_circle",
      modalId: "CREATE_SEMESTER",
      function: () => {
        this.openModal();
      }
    }];
    this.semesterForm = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      description: [""]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.admissionService.getSemestersSearch(this.pageIndex, this.pageSize, this.searchQuery).subscribe({
      next: (response) => {
        this.tableData = response.content.map((s) => __spreadProps(__spreadValues({}, s), {
          id: s.id
        }));
        this.totalElements = response.totalElements;
      },
      error: (err) => {
        console.error("Failed to load semesters", err);
      }
    });
  }
  openModal(data) {
    this.modalOpen = true;
    this.semesterForm.reset();
    if (data) {
      this.modalMode = "edit";
      const semester = this.tableData.find((s) => s["id"] === data["id"]);
      if (semester) {
        this.semesterForm.patchValue({
          id: semester["id"],
          name: semester["name"],
          description: semester["description"]
        });
      }
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  saveSemester() {
    if (this.semesterForm.invalid)
      return;
    const formValue = this.semesterForm.value;
    if (formValue.id) {
      this.admissionService.updateSemester(formValue.id, formValue).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createSemester(formValue).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }
  deleteSemester(id) {
    this.admissionService.deleteSemester(id).subscribe(() => this.loadData());
  }
};
_AdmissionSemesterSetupComponent.\u0275fac = function AdmissionSemesterSetupComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionSemesterSetupComponent)();
};
_AdmissionSemesterSetupComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdmissionSemesterSetupComponent, selectors: [["app-admission-semester-setup"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 9, vars: 11, consts: [[3, "name"], [1, "row"], [1, "col-sm-12"], [1, "card-no-shadow"], [3, "pageChange", "searchInput", "openCreateModal", "batchAction", "data", "columnHeaders", "actions", "createButton", "totalElements", "pageSize", "pageIndex", "filterFields", "selectable"], [3, "title", "closeEvent", 4, "ngIf"], [3, "closeEvent", "title"], [1, "p-3", 3, "formGroup"], [1, "row", "g-3"], [1, "col-12"], ["appearance", "outline", 1, "w-100"], ["matInput", "", "formControlName", "name", "placeholder", "e.g. Semester 1, Term 2"], [4, "ngIf"], ["matInput", "", "formControlName", "description", "rows", "3"], ["footer", "", 1, "d-flex", "justify-content-end", "gap-2", "w-100"], ["mat-stroked-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "click", "disabled"]], template: function AdmissionSemesterSetupComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-breadcrumb", 0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "mat-card", 3)(4, "mat-card-content")(5, "div", 1)(6, "div", 2)(7, "app-data-grid", 4);
    \u0275\u0275listener("pageChange", function AdmissionSemesterSetupComponent_Template_app_data_grid_pageChange_7_listener($event) {
      return ctx.onPageChange($event);
    })("searchInput", function AdmissionSemesterSetupComponent_Template_app_data_grid_searchInput_7_listener($event) {
      return ctx.onSearch($event);
    })("openCreateModal", function AdmissionSemesterSetupComponent_Template_app_data_grid_openCreateModal_7_listener() {
      return ctx.openModal();
    })("batchAction", function AdmissionSemesterSetupComponent_Template_app_data_grid_batchAction_7_listener($event) {
      return ctx.handleBatchAction($event);
    });
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275template(8, AdmissionSemesterSetupComponent_app_window_modal_8_Template, 19, 5, "app-window-modal", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("name", "Semester Setup");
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
], styles: ["\n\nmat-card[_ngcontent-%COMP%] {\n  background-color: var(--bg-glass, rgba(30, 30, 30, 0.75)) !important;\n  color: var(--text-primary, #ffffff) !important;\n  border: 1px solid var(--border-glass, rgba(255, 255, 255, 0.15));\n  border-radius: 12px;\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  backdrop-filter: blur(20px) saturate(180%);\n}\n.card-no-shadow[_ngcontent-%COMP%] {\n  box-shadow: none !important;\n}\n/*# sourceMappingURL=admission-semester-setup.component.css.map */"] });
var AdmissionSemesterSetupComponent = _AdmissionSemesterSetupComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionSemesterSetupComponent, [{
    type: Component,
    args: [{ selector: "app-admission-semester-setup", standalone: true, imports: [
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
    ], template: `<app-breadcrumb [name]="'Semester Setup'"></app-breadcrumb>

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

<app-window-modal *ngIf="modalOpen" [title]="modalMode === 'create' ? 'Create Semester' : 'Edit Semester'"
    (closeEvent)="closeModal()">

    <form [formGroup]="semesterForm" class="p-3">
        <div class="row g-3">
            <div class="col-12">
                <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Semester Name</mat-label>
                    <input matInput formControlName="name" placeholder="e.g. Semester 1, Term 2">
                    <mat-error *ngIf="semesterForm.get('name')?.hasError('required')">
                        Name is required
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
        <button mat-flat-button color="primary" type="button" (click)="saveSemester()"
            [disabled]="semesterForm.invalid">
            {{ modalMode === 'create' ? 'Create' : 'Update' }}
        </button>
    </div>

</app-window-modal>`, styles: ["/* src/app/modules/admission/setup/admission-semester-setup/admission-semester-setup.component.scss */\nmat-card {\n  background-color: var(--bg-glass, rgba(30, 30, 30, 0.75)) !important;\n  color: var(--text-primary, #ffffff) !important;\n  border: 1px solid var(--border-glass, rgba(255, 255, 255, 0.15));\n  border-radius: 12px;\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  backdrop-filter: blur(20px) saturate(180%);\n}\n.card-no-shadow {\n  box-shadow: none !important;\n}\n/*# sourceMappingURL=admission-semester-setup.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdmissionSemesterSetupComponent, { className: "AdmissionSemesterSetupComponent", filePath: "app/modules/admission/setup/admission-semester-setup/admission-semester-setup.component.ts", lineNumber: 42 });
})();
export {
  AdmissionSemesterSetupComponent
};
//# sourceMappingURL=chunk-UEHIILIH.js.map
