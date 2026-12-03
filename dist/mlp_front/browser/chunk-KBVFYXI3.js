import {
  AdmissionsService
} from "./chunk-NJZ4TUZ3.js";
import {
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
  MatError,
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon,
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
  NumberValueAccessor,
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
import {
  MatOption,
  MatOptionModule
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
  CommonModule,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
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
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/admission/setup/quotas-setup/quotas-setup.component.ts
function QuotasSetupComponent_Conditional_3_mat_option_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prog_r3 = ctx.$implicit;
    \u0275\u0275property("value", prog_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", prog_r3.program.name, " (", prog_r3.program.code, ") ");
  }
}
function QuotasSetupComponent_Conditional_3_mat_error_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Program is required");
    \u0275\u0275elementEnd();
  }
}
function QuotasSetupComponent_Conditional_3_mat_option_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sess_r4 = ctx.$implicit;
    \u0275\u0275property("value", sess_r4.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", sess_r4.name, " ");
  }
}
function QuotasSetupComponent_Conditional_3_mat_error_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Session is required");
    \u0275\u0275elementEnd();
  }
}
function QuotasSetupComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-window-modal", 4);
    \u0275\u0275listener("closeEvent", function QuotasSetupComponent_Conditional_3_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function QuotasSetupComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveQuota());
    });
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7)(5, "mat-form-field", 8)(6, "mat-label");
    \u0275\u0275text(7, "Admission Program");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-select", 9);
    \u0275\u0275template(9, QuotasSetupComponent_Conditional_3_mat_option_9_Template, 2, 3, "mat-option", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, QuotasSetupComponent_Conditional_3_mat_error_10_Template, 2, 0, "mat-error", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 7)(12, "mat-form-field", 8)(13, "mat-label");
    \u0275\u0275text(14, "Academic Session");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-select", 12);
    \u0275\u0275template(16, QuotasSetupComponent_Conditional_3_mat_option_16_Template, 2, 2, "mat-option", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, QuotasSetupComponent_Conditional_3_mat_error_17_Template, 2, 0, "mat-error", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 13)(19, "mat-form-field", 8)(20, "mat-label");
    \u0275\u0275text(21, "Total Seats");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 13)(24, "mat-form-field", 8)(25, "mat-label");
    \u0275\u0275text(26, "Reserved");
    \u0275\u0275elementEnd();
    \u0275\u0275element(27, "input", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 13)(29, "mat-form-field", 8)(30, "mat-label");
    \u0275\u0275text(31, "Waitlist Limit");
    \u0275\u0275elementEnd();
    \u0275\u0275element(32, "input", 16);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(33, "div", 17)(34, "div", 18)(35, "div", 19)(36, "button", 20)(37, "mat-icon");
    \u0275\u0275text(38, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275text(39, " Save ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "button", 21);
    \u0275\u0275listener("click", function QuotasSetupComponent_Conditional_3_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(41, "mat-icon");
    \u0275\u0275text(42, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275text(43, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_7_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Quota" : "Edit Quota")("icon", "ti-pie-chart");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.quotaForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx_r1.admissionPrograms);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_5_0 = ctx_r1.quotaForm.get("programId")) == null ? null : tmp_5_0.hasError("required"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.sessions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_7_0 = ctx_r1.quotaForm.get("sessionId")) == null ? null : tmp_7_0.hasError("required"));
    \u0275\u0275advance(19);
    \u0275\u0275property("disabled", ctx_r1.quotaForm.invalid);
  }
}
var _QuotasSetupComponent = class _QuotasSetupComponent extends PaginationSearchAndSort {
  handleBatchAction(event) {
    if (event.action === "modify") {
      this.openModal(event.data[0]);
    } else if (event.action === "delete") {
      if (confirm(`Are you sure you want to delete ${event.data.length} quotas?`)) {
        event.data.forEach((item) => this.deleteQuota(item["id"]));
      }
    }
  }
  constructor() {
    super();
    this.admissionService = inject(AdmissionsService);
    this.fb = inject(FormBuilder);
    this.admissionPrograms = [];
    this.sessions = [];
    this.tableColumnHeaders = [
      { header: "Program", value: "program.name" },
      { header: "Session", value: "session.name" },
      { header: "Total Seats", value: "totalSeats" },
      { header: "Reserved", value: "reservedSeats" },
      { header: "Waiting Limit", value: "waitlistLimit" }
    ];
    this.filterFields = [
      { name: "program.name", label: "Program", type: "text", colSpan: "col-md-5" },
      { name: "session.name", label: "Session", type: "text", colSpan: "col-md-4" },
      { name: "totalSeats", label: "Total Seats", type: "text", colSpan: "col-md-3" }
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
          if (confirm("Are you sure you want to delete this quota?")) {
            this.deleteQuota(data["id"]);
          }
        }
      }
    ];
    this.createButton = [{
      label: "Add Quota",
      icon: "add_circle",
      modalId: "CREATE_QUOTA",
      function: () => {
        this.openModal();
      }
    }];
    this.quotaForm = this.fb.group({
      id: [null],
      programId: [null, Validators.required],
      sessionId: [null, Validators.required],
      totalSeats: [0, [Validators.required, Validators.min(0)]],
      reservedSeats: [0, [Validators.required, Validators.min(0)]],
      waitlistLimit: [0, [Validators.required, Validators.min(0)]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadDependencies();
  }
  loadData() {
    this.admissionService.getQuotasSearch(this.pageIndex, this.pageSize, this.searchQuery).subscribe({
      next: (response) => {
        this.tableData = response.content.map((q) => __spreadProps(__spreadValues({}, q), {
          id: q.id,
          "program.name": q.program?.program?.name || "N/A",
          "session.name": q.session?.name || "N/A"
        }));
        this.totalElements = response.totalElements;
      },
      error: (err) => {
        console.error("Failed to load quotas", err);
      }
    });
  }
  loadDependencies() {
    this.admissionService.getPrograms().subscribe((programs) => this.admissionPrograms = programs);
    this.admissionService.getSessions().subscribe((sessions) => this.sessions = sessions);
  }
  openModal(data) {
    this.modalOpen = true;
    this.quotaForm.reset({
      totalSeats: 0,
      reservedSeats: 0,
      waitlistLimit: 0
    });
    if (data) {
      this.modalMode = "edit";
      const quotaId = data["id"];
      this.quotaForm.patchValue({
        id: quotaId,
        programId: data["program"]?.id,
        // NOTE: Check if tableData preserves full objects or just flat values.
        sessionId: data["session"]?.id,
        totalSeats: data["totalSeats"],
        reservedSeats: data["reservedSeats"],
        waitlistLimit: data["waitlistLimit"]
      });
      const original = this.tableData.find((d) => d["id"] === quotaId);
      if (original) {
        this.quotaForm.patchValue({
          id: original["id"],
          programId: original["program"]?.id,
          sessionId: original["session"]?.id,
          totalSeats: original["totalSeats"],
          reservedSeats: original["reservedSeats"],
          waitlistLimit: original["waitlistLimit"]
        });
      }
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  saveQuota() {
    if (this.quotaForm.invalid)
      return;
    const formValue = this.quotaForm.value;
    const payload = __spreadValues({}, formValue);
    if (formValue.id) {
      this.admissionService.updateQuota(formValue.id, payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createQuota(payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }
  deleteQuota(id) {
    this.admissionService.deleteQuota(id).subscribe(() => this.loadData());
  }
};
_QuotasSetupComponent.\u0275fac = function QuotasSetupComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _QuotasSetupComponent)();
};
_QuotasSetupComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QuotasSetupComponent, selectors: [["app-quotas-setup"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 11, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "batchAction", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "filterFields", "selectable", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], [3, "closeEvent", "title", "icon"], ["id", "quotaForm", 1, "p-4", 3, "ngSubmit", "formGroup"], [1, "row", "g-3"], [1, "col-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["formControlName", "programId"], [3, "value", 4, "ngFor", "ngForOf"], [4, "ngIf"], ["formControlName", "sessionId"], [1, "col-md-4"], ["matInput", "", "type", "number", "formControlName", "totalSeats"], ["matInput", "", "type", "number", "formControlName", "reservedSeats"], ["matInput", "", "type", "number", "formControlName", "waitlistLimit"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "quotaForm", 2, "margin-right", "8px", 3, "disabled"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click"], [3, "value"]], template: function QuotasSetupComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function QuotasSetupComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("batchAction", function QuotasSetupComponent_Template_app_data_grid_batchAction_2_listener($event) {
      return ctx.handleBatchAction($event);
    })("pageChange", function QuotasSetupComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function QuotasSetupComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, QuotasSetupComponent_Conditional_3_Template, 44, 8, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Quotas Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("filterFields", ctx.filterFields)("selectable", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [
  CommonModule,
  NgForOf,
  NgIf,
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NumberValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  FormGroupDirective,
  FormControlName,
  MatCardModule,
  MatButtonModule,
  MatButton,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatError,
  MatInputModule,
  MatInput,
  MatSelectModule,
  MatSelect,
  MatOption,
  MatOptionModule,
  MatIconModule,
  MatIcon,
  DataGridComponent,
  BreadcrumbComponent,
  WindowModalComponent
], styles: ["\n\n.pageWrapper[_ngcontent-%COMP%] {\n  height: 100%;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  animation: modalFadeIn 0.2s ease-out;\n}\n/*# sourceMappingURL=quotas-setup.component.css.map */"] });
var QuotasSetupComponent = _QuotasSetupComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuotasSetupComponent, [{
    type: Component,
    args: [{ selector: "app-quotas-setup", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatCardModule,
      MatButtonModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatOptionModule,
      MatIconModule,
      DataGridComponent,
      BreadcrumbComponent,
      WindowModalComponent
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Quotas Management'"></app-breadcrumb>

    <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
        [createButton]="createButton" (openCreateModal)="openModal()" [filterFields]="filterFields" [selectable]="true"
        (batchAction)="handleBatchAction($event)"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
        (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
    </app-data-grid>

    @if (modalOpen) {
    <div class="modal-overlay">
        <app-window-modal [title]="modalMode === 'create' ? 'Create Quota' : 'Edit Quota'" [icon]="'ti-pie-chart'"
            (closeEvent)="closeModal()">

            <form [formGroup]="quotaForm" id="quotaForm" (ngSubmit)="saveQuota()" class="p-4">
                <div class="row g-3">

                    <!-- Program Selection -->
                    <div class="col-12">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Admission Program</mat-label>
                            <mat-select formControlName="programId">
                                <mat-option *ngFor="let prog of admissionPrograms" [value]="prog.id">
                                    {{ prog.program.name }} ({{ prog.program.code }})
                                </mat-option>
                            </mat-select>
                            <mat-error *ngIf="quotaForm.get('programId')?.hasError('required')">Program is
                                required</mat-error>
                        </mat-form-field>
                    </div>

                    <!-- Session Selection -->
                    <div class="col-12">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Academic Session</mat-label>
                            <mat-select formControlName="sessionId">
                                <mat-option *ngFor="let sess of sessions" [value]="sess.id">
                                    {{ sess.name }}
                                </mat-option>
                            </mat-select>
                            <mat-error *ngIf="quotaForm.get('sessionId')?.hasError('required')">Session is
                                required</mat-error>
                        </mat-form-field>
                    </div>

                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Total Seats</mat-label>
                            <input matInput type="number" formControlName="totalSeats">
                        </mat-form-field>
                    </div>

                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Reserved</mat-label>
                            <input matInput type="number" formControlName="reservedSeats">
                        </mat-form-field>
                    </div>

                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Waitlist Limit</mat-label>
                            <input matInput type="number" formControlName="waitlistLimit">
                        </mat-form-field>
                    </div>

                </div>
            </form>

            <div footer>
                <div class="row justify-content-end">
                    <div class="col-sm-12 text-right">
                        <button mat-raised-button color="primary" type="submit" form="quotaForm"
                            [disabled]="quotaForm.invalid" style="margin-right: 8px;">
                            <mat-icon>save</mat-icon> Save
                        </button>
                        <button mat-stroked-button color="warn" type="button" (click)="closeModal()">
                            <mat-icon>close</mat-icon> Cancel
                        </button>
                    </div>
                </div>
            </div>

        </app-window-modal>
    </div>
    }
</main>`, styles: ["/* src/app/modules/admission/setup/quotas-setup/quotas-setup.component.scss */\n.pageWrapper {\n  height: 100%;\n}\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  animation: modalFadeIn 0.2s ease-out;\n}\n/*# sourceMappingURL=quotas-setup.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QuotasSetupComponent, { className: "QuotasSetupComponent", filePath: "app/modules/admission/setup/quotas-setup/quotas-setup.component.ts", lineNumber: 49 });
})();
export {
  QuotasSetupComponent
};
//# sourceMappingURL=chunk-KBVFYXI3.js.map
