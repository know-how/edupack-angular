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
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  inject,
  map,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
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
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/admission/setup/stages-setup/stages-setup.component.ts
function StagesSetupComponent_Conditional_3_mat_error_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Name is required");
    \u0275\u0275elementEnd();
  }
}
function StagesSetupComponent_Conditional_3_mat_error_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Type is required");
    \u0275\u0275elementEnd();
  }
}
function StagesSetupComponent_Conditional_3_mat_error_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Priority is required");
    \u0275\u0275elementEnd();
  }
}
function StagesSetupComponent_Conditional_3_mat_error_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Must be at least 1");
    \u0275\u0275elementEnd();
  }
}
function StagesSetupComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-window-modal", 4);
    \u0275\u0275listener("closeEvent", function StagesSetupComponent_Conditional_3_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function StagesSetupComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveStage());
    });
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7)(5, "mat-form-field", 8)(6, "mat-label");
    \u0275\u0275text(7, "Stage Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 9);
    \u0275\u0275template(9, StagesSetupComponent_Conditional_3_mat_error_9_Template, 2, 0, "mat-error", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 7)(11, "mat-form-field", 8)(12, "mat-label");
    \u0275\u0275text(13, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-select", 11)(15, "mat-option", 12);
    \u0275\u0275text(16, "Review");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-option", 13);
    \u0275\u0275text(18, "Interview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-option", 14);
    \u0275\u0275text(20, "Decision");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "mat-option", 15);
    \u0275\u0275text(22, "Offer");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, StagesSetupComponent_Conditional_3_mat_error_23_Template, 2, 0, "mat-error", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 7)(25, "mat-form-field", 8)(26, "mat-label");
    \u0275\u0275text(27, "Priority (Order)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(28, "input", 16);
    \u0275\u0275template(29, StagesSetupComponent_Conditional_3_mat_error_29_Template, 2, 0, "mat-error", 10)(30, StagesSetupComponent_Conditional_3_mat_error_30_Template, 2, 0, "mat-error", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 7)(32, "mat-form-field", 8)(33, "mat-label");
    \u0275\u0275text(34, "Is Final Stage?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "mat-select", 17)(36, "mat-option", 18);
    \u0275\u0275text(37, "Yes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "mat-option", 18);
    \u0275\u0275text(39, "No");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(40, "div", 19)(41, "mat-form-field", 8)(42, "mat-label");
    \u0275\u0275text(43, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(44, "textarea", 20);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(45, "div", 21)(46, "div", 22)(47, "div", 23)(48, "button", 24)(49, "mat-icon");
    \u0275\u0275text(50, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275text(51, " Save ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "button", 25);
    \u0275\u0275listener("click", function StagesSetupComponent_Conditional_3_Template_button_click_52_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(53, "mat-icon");
    \u0275\u0275text(54, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275text(55, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Stage" : "Edit Stage")("icon", "ti-layers");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.stageForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", (tmp_4_0 = ctx_r1.stageForm.get("name")) == null ? null : tmp_4_0.hasError("required"));
    \u0275\u0275advance(14);
    \u0275\u0275property("ngIf", (tmp_5_0 = ctx_r1.stageForm.get("stageType")) == null ? null : tmp_5_0.hasError("required"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", (tmp_6_0 = ctx_r1.stageForm.get("priority")) == null ? null : tmp_6_0.hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_7_0 = ctx_r1.stageForm.get("priority")) == null ? null : tmp_7_0.hasError("min"));
    \u0275\u0275advance(6);
    \u0275\u0275property("value", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", false);
    \u0275\u0275advance(10);
    \u0275\u0275property("disabled", ctx_r1.stageForm.invalid);
  }
}
var _StagesSetupComponent = class _StagesSetupComponent extends PaginationSearchAndSort {
  constructor(fb) {
    super();
    this.fb = fb;
    this.admissionService = inject(AdmissionsService);
    this.stages = [];
    this.tableColumnHeaders = [
      { header: "Order", value: "priority" },
      { header: "Stage Name", value: "name" },
      { header: "Type", value: "stageType" },
      { header: "Is Final", value: "isFinal", dataType: "boolean" }
    ];
    this.tableActions = [
      {
        label: "Move Up",
        icon: "arrow_upward",
        color: "primary",
        function: (data) => {
          this.moveStage(data, "up");
        }
      },
      {
        label: "Move Down",
        icon: "arrow_downward",
        color: "primary",
        function: (data) => {
          this.moveStage(data, "down");
        }
      },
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
          if (confirm("Are you sure you want to delete this stage?")) {
            this.deleteStage(data["id"]);
          }
        }
      }
    ];
    this.createButton = [{
      label: "Add Stage",
      icon: "add_circle",
      modalId: "CREATE_STAGE",
      function: () => {
        this.openModal();
      }
    }];
    this.stageForm = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      description: [""],
      stageType: ["REVIEW", Validators.required],
      priority: [1, [Validators.required, Validators.min(1)]],
      isFinal: [false]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.admissionService.getStages().pipe(map((stages) => {
      return stages.sort((a, b) => a.priority - b.priority);
    })).subscribe({
      next: (data) => {
        this.stages = data;
        this.tableData = data.map((s) => __spreadProps(__spreadValues({}, s), {
          // Ensure required interface properties if not already present
          id: s.id
        }));
        this.totalElements = data.length;
      },
      error: (err) => {
        console.error("Failed to load stages", err);
        alert(`Failed to load stages. Status: ${err.status}. Message: ${err.message || err.statusText}`);
      }
    });
  }
  openModal(data) {
    this.modalOpen = true;
    this.stageForm.reset();
    if (data) {
      this.modalMode = "edit";
      const stage = this.stages.find((s) => s.id === data["id"]);
      if (stage) {
        this.stageForm.patchValue(stage);
      }
    } else {
      this.modalMode = "create";
      const maxPriority = this.stages.length > 0 ? Math.max(...this.stages.map((s) => s.priority)) : 0;
      this.stageForm.patchValue({ priority: maxPriority + 1, stageType: "REVIEW", isFinal: false });
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  saveStage() {
    if (this.stageForm.invalid)
      return;
    const formValue = this.stageForm.value;
    const payload = __spreadProps(__spreadValues({}, formValue), { type: formValue.stageType });
    if (formValue.id) {
      this.admissionService.updateStage(formValue.id, payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createStage(payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }
  deleteStage(id) {
    this.admissionService.deleteStage(id).subscribe(() => this.loadData());
  }
  moveStage(stage, direction) {
    const index = this.stages.findIndex((s) => s.id === stage.id);
    if (index === -1)
      return;
    if (direction === "up" && index > 0) {
      this.swapPriorities(index, index - 1);
    } else if (direction === "down" && index < this.stages.length - 1) {
      this.swapPriorities(index, index + 1);
    }
  }
  swapPriorities(index1, index2) {
    const temp = this.stages[index1];
    this.stages[index1] = this.stages[index2];
    this.stages[index2] = temp;
    const orderedIds = this.stages.map((s) => s.id);
    this.admissionService.reorderStages(orderedIds).subscribe(() => this.loadData());
  }
};
_StagesSetupComponent.\u0275fac = function StagesSetupComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _StagesSetupComponent)(\u0275\u0275directiveInject(FormBuilder));
};
_StagesSetupComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StagesSetupComponent, selectors: [["app-stages-setup"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], [3, "closeEvent", "title", "icon"], ["id", "stageForm", 2, "padding", "16px", 3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-md-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "formControlName", "name", "placeholder", "E.g. Initial Review"], [4, "ngIf"], ["formControlName", "stageType"], ["value", "REVIEW"], ["value", "INTERVIEW"], ["value", "DECISION"], ["value", "OFFER"], ["matInput", "", "type", "number", "formControlName", "priority", "placeholder", "1"], ["formControlName", "isFinal"], [3, "value"], [1, "col-md-12"], ["matInput", "", "formControlName", "description", "rows", "3"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "stageForm", 2, "margin-right", "8px", 3, "disabled"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click"]], template: function StagesSetupComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function StagesSetupComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function StagesSetupComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function StagesSetupComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, StagesSetupComponent_Conditional_3_Template, 56, 10, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Workflow Stages");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [
  CommonModule,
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
], styles: ["\n\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: modalFadeIn 0.2s ease-out;\n}\n.modal-overlay[_ngcontent-%COMP%]   app-window-modal[_ngcontent-%COMP%] {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=stages-setup.component.css.map */"] });
var StagesSetupComponent = _StagesSetupComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StagesSetupComponent, [{
    type: Component,
    args: [{ selector: "app-stages-setup", standalone: true, imports: [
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
    <app-breadcrumb [name]="'Workflow Stages'"></app-breadcrumb>

    <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
        [createButton]="createButton" (openCreateModal)="openModal()"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
        (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
    </app-data-grid>

    @if (modalOpen) {
    <div class="modal-overlay">
        <app-window-modal [title]="modalMode === 'create' ? 'Create Stage' : 'Edit Stage'" [icon]="'ti-layers'"
            (closeEvent)="closeModal()">

            <form [formGroup]="stageForm" id="stageForm" (ngSubmit)="saveStage()" style="padding: 16px;">
                <div class="row">
                    <!-- Stage Name -->
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Stage Name</mat-label>
                            <input matInput formControlName="name" placeholder="E.g. Initial Review">
                            <mat-error *ngIf="stageForm.get('name')?.hasError('required')">Name is required</mat-error>
                        </mat-form-field>
                    </div>

                    <!-- Type -->
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Type</mat-label>
                            <mat-select formControlName="stageType">
                                <mat-option value="REVIEW">Review</mat-option>
                                <mat-option value="INTERVIEW">Interview</mat-option>
                                <mat-option value="DECISION">Decision</mat-option>
                                <mat-option value="OFFER">Offer</mat-option>
                            </mat-select>
                            <mat-error *ngIf="stageForm.get('stageType')?.hasError('required')">Type is
                                required</mat-error>
                        </mat-form-field>
                    </div>

                    <!-- Priority -->
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Priority (Order)</mat-label>
                            <input matInput type="number" formControlName="priority" placeholder="1">
                            <mat-error *ngIf="stageForm.get('priority')?.hasError('required')">Priority is
                                required</mat-error>
                            <mat-error *ngIf="stageForm.get('priority')?.hasError('min')">Must be at least 1</mat-error>
                        </mat-form-field>
                    </div>

                    <!-- Is Final -->
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Is Final Stage?</mat-label>
                            <mat-select formControlName="isFinal">
                                <mat-option [value]="true">Yes</mat-option>
                                <mat-option [value]="false">No</mat-option>
                            </mat-select>
                        </mat-form-field>
                    </div>

                    <!-- Description -->
                    <div class="col-md-12">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Description</mat-label>
                            <textarea matInput formControlName="description" rows="3"></textarea>
                        </mat-form-field>
                    </div>
                </div>
            </form>

            <div footer>
                <div class="row justify-content-end">
                    <div class="col-sm-12 text-right">
                        <button mat-raised-button color="primary" type="submit" form="stageForm"
                            [disabled]="stageForm.invalid" style="margin-right: 8px;">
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
</main>`, styles: ["/* src/app/modules/admission/setup/stages-setup/stages-setup.component.scss */\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: modalFadeIn 0.2s ease-out;\n}\n.modal-overlay app-window-modal {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=stages-setup.component.css.map */\n"] }]
  }], () => [{ type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StagesSetupComponent, { className: "StagesSetupComponent", filePath: "app/modules/admission/setup/stages-setup/stages-setup.component.ts", lineNumber: 51 });
})();
export {
  StagesSetupComponent
};
//# sourceMappingURL=chunk-IUZSVZLF.js.map
