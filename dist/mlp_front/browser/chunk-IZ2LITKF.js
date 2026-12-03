import {
  AdmissionsService
} from "./chunk-NJZ4TUZ3.js";
import {
  MatTableModule
} from "./chunk-TJQGLHDT.js";
import {
  MatCardModule
} from "./chunk-ZWF4WI2E.js";
import "./chunk-KR6IUXAB.js";
import {
  FormActionsComponent,
  FormCardComponent,
  FormSectionComponent
} from "./chunk-VZ7Z2SDX.js";
import {
  CurriculumProgramService
} from "./chunk-SYEHYPII.js";
import {
  PaginationSearchAndSort
} from "./chunk-TQM7IRIG.js";
import "./chunk-346ISJSG.js";
import "./chunk-5X5FYKMZ.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from "./chunk-E5DGDBPR.js";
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
  MatLabel,
  MatSuffix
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
import {
  MatNativeDateModule
} from "./chunk-IIT4VSA5.js";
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
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate2
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/admission/setup/programs-setup/programs-setup.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ProgramsSetupComponent_Conditional_3_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prog_r3 = ctx.$implicit;
    \u0275\u0275property("value", prog_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", prog_r3.name, " (", prog_r3.code, ") ");
  }
}
function ProgramsSetupComponent_Conditional_3_mat_error_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Program is required");
    \u0275\u0275elementEnd();
  }
}
function ProgramsSetupComponent_Conditional_3_mat_error_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Start date is required");
    \u0275\u0275elementEnd();
  }
}
function ProgramsSetupComponent_Conditional_3_mat_error_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Closing date is required");
    \u0275\u0275elementEnd();
  }
}
function ProgramsSetupComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "app-form-card", 6)(2, "form", 7);
    \u0275\u0275listener("ngSubmit", function ProgramsSetupComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveProgram());
    });
    \u0275\u0275elementStart(3, "app-form-section", 8)(4, "div", 9)(5, "div", 10)(6, "mat-form-field", 11)(7, "mat-label");
    \u0275\u0275text(8, "Curriculum Program");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-select", 12);
    \u0275\u0275repeaterCreate(10, ProgramsSetupComponent_Conditional_3_For_11_Template, 2, 3, "mat-option", 13, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, ProgramsSetupComponent_Conditional_3_mat_error_12_Template, 2, 0, "mat-error", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 15)(14, "mat-form-field", 11)(15, "mat-label");
    \u0275\u0275text(16, "Application Opens");
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "input", 16)(18, "mat-datepicker-toggle", 17)(19, "mat-datepicker", null, 0);
    \u0275\u0275template(21, ProgramsSetupComponent_Conditional_3_mat_error_21_Template, 2, 0, "mat-error", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 15)(23, "mat-form-field", 11)(24, "mat-label");
    \u0275\u0275text(25, "Application Closes");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 18)(27, "mat-datepicker-toggle", 17)(28, "mat-datepicker", null, 1);
    \u0275\u0275template(30, ProgramsSetupComponent_Conditional_3_mat_error_30_Template, 2, 0, "mat-error", 14);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(31, "div", 19)(32, "app-form-actions")(33, "button", 20);
    \u0275\u0275listener("click", function ProgramsSetupComponent_Conditional_3_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(34, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "button", 21)(36, "mat-icon");
    \u0275\u0275text(37, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275text(38, " Save ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_9_0;
    let tmp_12_0;
    const pickerStart_r4 = \u0275\u0275reference(20);
    const pickerEnd_r5 = \u0275\u0275reference(29);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Link Program" : "Edit Program");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.programForm);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r1.curriculumPrograms);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (tmp_6_0 = ctx_r1.programForm.get("program")) == null ? null : tmp_6_0.hasError("required"));
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", pickerStart_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", pickerStart_r4);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", (tmp_9_0 = ctx_r1.programForm.get("applicationStartDate")) == null ? null : tmp_9_0.hasError("required"));
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", pickerEnd_r5);
    \u0275\u0275advance();
    \u0275\u0275property("for", pickerEnd_r5);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", (tmp_12_0 = ctx_r1.programForm.get("applicationClosingDate")) == null ? null : tmp_12_0.hasError("required"));
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.programForm.invalid);
  }
}
var _ProgramsSetupComponent = class _ProgramsSetupComponent extends PaginationSearchAndSort {
  handleBatchAction(event) {
    if (event.action === "modify") {
      this.openModal(event.data[0]);
    } else if (event.action === "delete") {
      if (confirm(`Are you sure you want to delete ${event.data.length} programs?`)) {
        event.data.forEach((item) => this.deleteProgram(item["id"]));
      }
    }
  }
  constructor() {
    super();
    this.admissionService = inject(AdmissionsService);
    this.programService = inject(CurriculumProgramService);
    this.fb = inject(FormBuilder);
    this.curriculumPrograms = [];
    this.admissionPrograms = [];
    this.sessions = [];
    this.tableColumnHeaders = [
      { header: "Program Name", value: "program.name" },
      { header: "Start Date", value: "applicationStartDate" },
      { header: "Closing Date", value: "applicationClosingDate" },
      { header: "Code", value: "program.code" }
    ];
    this.filterFields = [
      { name: "program.name", label: "Program Name", type: "text", colSpan: "col-md-5" },
      { name: "applicationStartDate", label: "Start Date", type: "date", colSpan: "col-md-2" },
      { name: "applicationClosingDate", label: "Closing Date", type: "date", colSpan: "col-md-2" },
      { name: "program.code", label: "Code", type: "text", colSpan: "col-md-3" }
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
          if (confirm("Are you sure you want to delete this program?")) {
            this.deleteProgram(data["id"]);
          }
        }
      }
    ];
    this.createButton = [{
      label: "Add Program",
      icon: "add_circle",
      modalId: "CREATE_PROGRAM",
      function: () => {
        this.openModal();
      }
    }];
    this.programForm = this.fb.group({
      id: [null],
      program: [null, Validators.required],
      applicationStartDate: ["", Validators.required],
      applicationClosingDate: ["", Validators.required]
    });
  }
  ngOnInit() {
    this.loadData();
    this.programService.findAll().subscribe((programs) => {
      this.curriculumPrograms = programs;
    });
    this.admissionService.getSessions().subscribe((sessions) => {
      this.sessions = sessions;
    });
  }
  loadData() {
    this.admissionService.getProgramsSearch(this.pageIndex, this.pageSize, this.searchQuery).subscribe({
      next: (response) => {
        this.admissionPrograms = response.content;
        this.tableData = response.content.map((p) => __spreadProps(__spreadValues({}, p), {
          id: p.id
        }));
        this.totalElements = response.totalElements;
      },
      error: (err) => {
        console.error("Failed to load admission programs", err);
      }
    });
  }
  openModal(data) {
    this.modalOpen = true;
    this.programForm.reset();
    if (data) {
      this.modalMode = "edit";
      const program = this.admissionPrograms.find((p) => p.id === data["id"]);
      if (program) {
        this.programForm.patchValue({
          id: program.id,
          program: program.program.id,
          applicationStartDate: program.applicationStartDate,
          applicationClosingDate: program.applicationClosingDate
        });
      }
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  saveProgram() {
    if (this.programForm.invalid)
      return;
    const formValue = this.programForm.value;
    const payload = __spreadProps(__spreadValues({}, formValue), {
      program: formValue.program,
      applicationStartDate: this.formatDate(formValue.applicationStartDate),
      applicationClosingDate: this.formatDate(formValue.applicationClosingDate)
    });
    if (formValue.id) {
      this.admissionService.updateProgram(formValue.id, payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createProgram(payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }
  deleteProgram(id) {
    this.admissionService.deleteProgram(id).subscribe(() => this.loadData());
  }
  formatDate(date) {
    if (!date)
      return "";
    const d = new Date(date);
    const day = `0${d.getDate()}`.slice(-2);
    const month = `0${d.getMonth() + 1}`.slice(-2);
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }
};
_ProgramsSetupComponent.\u0275fac = function ProgramsSetupComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ProgramsSetupComponent)();
};
_ProgramsSetupComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProgramsSetupComponent, selectors: [["app-programs-setup"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 11, consts: [["pickerStart", ""], ["pickerEnd", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "batchAction", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "filterFields", "selectable", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], ["icon", "ti-pie-chart", "accent", "blue", 3, "title"], [3, "ngSubmit", "formGroup"], ["title", "Admission Window", "icon", "ti-calendar", "description", "Program and application dates"], [1, "row", "g-3"], [1, "col-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["formControlName", "program"], [3, "value"], [4, "ngIf"], [1, "col-md-6"], ["matInput", "", "formControlName", "applicationStartDate", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "formControlName", "applicationClosingDate", 3, "matDatepicker"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "submit", 3, "disabled"]], template: function ProgramsSetupComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 2);
    \u0275\u0275element(1, "app-breadcrumb", 3);
    \u0275\u0275elementStart(2, "app-data-grid", 4);
    \u0275\u0275listener("openCreateModal", function ProgramsSetupComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("batchAction", function ProgramsSetupComponent_Template_app_data_grid_batchAction_2_listener($event) {
      return ctx.handleBatchAction($event);
    })("pageChange", function ProgramsSetupComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function ProgramsSetupComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ProgramsSetupComponent_Conditional_3_Template, 39, 10, "div", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Programs & Quotas");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("filterFields", ctx.filterFields)("selectable", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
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
  MatButtonModule,
  MatButton,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatError,
  MatSuffix,
  MatInputModule,
  MatInput,
  MatSelectModule,
  MatSelect,
  MatOption,
  MatOptionModule,
  MatIconModule,
  MatIcon,
  MatDatepickerModule,
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
  MatNativeDateModule,
  MatTableModule,
  DataGridComponent,
  FormCardComponent,
  FormSectionComponent,
  FormActionsComponent,
  BreadcrumbComponent
], encapsulation: 2 });
var ProgramsSetupComponent = _ProgramsSetupComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProgramsSetupComponent, [{
    type: Component,
    args: [{ selector: "app-programs-setup", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatCardModule,
      MatButtonModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatOptionModule,
      MatIconModule,
      MatDatepickerModule,
      MatNativeDateModule,
      MatTableModule,
      DataGridComponent,
      FormCardComponent,
      FormSectionComponent,
      FormActionsComponent,
      BreadcrumbComponent
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Programs & Quotas'"></app-breadcrumb>

    <!-- Passing (openCreateModal) to handle the Add button click -->
    <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
        [createButton]="createButton" (openCreateModal)="openModal()" [filterFields]="filterFields" [selectable]="true"
        (batchAction)="handleBatchAction($event)"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
        (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
    </app-data-grid>

    <!-- Program Modal -->
    @if (modalOpen) {
    <div class="modal-overlay">
        <app-form-card [title]="modalMode === 'create' ? 'Link Program' : 'Edit Program'" icon="ti-pie-chart"
            accent="blue">

            <form [formGroup]="programForm" (ngSubmit)="saveProgram()">
                <app-form-section title="Admission Window" icon="ti-calendar"
                    description="Program and application dates">
                    <div class="row g-3">
                        <!-- Curriculum Program Selection -->
                        <div class="col-12">
                            <mat-form-field appearance="outline" class="w-100" color="primary">
                                <mat-label>Curriculum Program</mat-label>
                                <mat-select formControlName="program">
                                    @for(prog of curriculumPrograms; track prog.id) {
                                    <mat-option [value]="prog.id">
                                        {{ prog.name }} ({{ prog.code }})
                                    </mat-option>
                                    }
                                </mat-select>
                                <mat-error *ngIf="programForm.get('program')?.hasError('required')">Program is
                                    required</mat-error>
                            </mat-form-field>
                        </div>

                        <!-- Application Start Date -->
                        <div class="col-md-6">
                            <mat-form-field appearance="outline" class="w-100" color="primary">
                                <mat-label>Application Opens</mat-label>
                                <input matInput [matDatepicker]="pickerStart" formControlName="applicationStartDate">
                                <mat-datepicker-toggle matSuffix [for]="pickerStart"></mat-datepicker-toggle>
                                <mat-datepicker #pickerStart></mat-datepicker>
                                <mat-error *ngIf="programForm.get('applicationStartDate')?.hasError('required')">Start
                                    date is required</mat-error>
                            </mat-form-field>
                        </div>

                        <!-- Application Closing Date -->
                        <div class="col-md-6">
                            <mat-form-field appearance="outline" class="w-100" color="primary">
                                <mat-label>Application Closes</mat-label>
                                <input matInput [matDatepicker]="pickerEnd" formControlName="applicationClosingDate">
                                <mat-datepicker-toggle matSuffix [for]="pickerEnd"></mat-datepicker-toggle>
                                <mat-datepicker #pickerEnd></mat-datepicker>
                                <mat-error *ngIf="programForm.get('applicationClosingDate')?.hasError('required')">Closing
                                    date is required</mat-error>
                            </mat-form-field>
                        </div>
                    </div>
                </app-form-section>
            </form>

            <div actions>
                <app-form-actions>
                    <button mat-button type="button" (click)="closeModal()">Cancel</button>
                    <button mat-flat-button color="primary" type="submit" [disabled]="programForm.invalid">
                        <mat-icon>save</mat-icon> Save
                    </button>
                </app-form-actions>
            </div>

        </app-form-card>
    </div>
    }


</main>` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProgramsSetupComponent, { className: "ProgramsSetupComponent", filePath: "app/modules/admission/setup/programs-setup/programs-setup.component.ts", lineNumber: 60 });
})();
export {
  ProgramsSetupComponent
};
//# sourceMappingURL=chunk-IZ2LITKF.js.map
