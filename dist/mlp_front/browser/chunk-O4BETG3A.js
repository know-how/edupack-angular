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
  ɵɵtextInterpolate3
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/admission/setup/admission-session-setup/admission-session-setup.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AdmissionSessionSetupComponent_Conditional_3_mat_error_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Name is required");
    \u0275\u0275elementEnd();
  }
}
function AdmissionSessionSetupComponent_Conditional_3_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const year_r3 = ctx.$implicit;
    \u0275\u0275property("value", year_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", year_r3.year, " (", year_r3.semesterStart, " - ", year_r3.semesterEnd, ") ");
  }
}
function AdmissionSessionSetupComponent_Conditional_3_mat_error_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Academic Year is required");
    \u0275\u0275elementEnd();
  }
}
function AdmissionSessionSetupComponent_Conditional_3_mat_error_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Start date is required");
    \u0275\u0275elementEnd();
  }
}
function AdmissionSessionSetupComponent_Conditional_3_mat_error_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "End date is required");
    \u0275\u0275elementEnd();
  }
}
function AdmissionSessionSetupComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "app-window-modal", 6);
    \u0275\u0275listener("closeEvent", function AdmissionSessionSetupComponent_Conditional_3_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 7);
    \u0275\u0275listener("ngSubmit", function AdmissionSessionSetupComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveSession());
    });
    \u0275\u0275elementStart(3, "div", 8)(4, "div", 9)(5, "mat-form-field", 10)(6, "mat-label");
    \u0275\u0275text(7, "Session Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 11);
    \u0275\u0275template(9, AdmissionSessionSetupComponent_Conditional_3_mat_error_9_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 13)(11, "mat-form-field", 10)(12, "mat-label");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-select", 14)(15, "mat-option", 15);
    \u0275\u0275text(16, "Open");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-option", 16);
    \u0275\u0275text(18, "Closed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-option", 17);
    \u0275\u0275text(20, "Archived");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(21, "div", 18)(22, "mat-form-field", 10)(23, "mat-label");
    \u0275\u0275text(24, "Academic Year");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-select", 19);
    \u0275\u0275repeaterCreate(26, AdmissionSessionSetupComponent_Conditional_3_For_27_Template, 2, 4, "mat-option", 20, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, AdmissionSessionSetupComponent_Conditional_3_mat_error_28_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 18)(30, "mat-form-field", 10)(31, "mat-label");
    \u0275\u0275text(32, "Application Fee ($)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(33, "input", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 18)(35, "mat-form-field", 10)(36, "mat-label");
    \u0275\u0275text(37, "Start Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(38, "input", 22)(39, "mat-datepicker-toggle", 23)(40, "mat-datepicker", null, 0);
    \u0275\u0275template(42, AdmissionSessionSetupComponent_Conditional_3_mat_error_42_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 18)(44, "mat-form-field", 10)(45, "mat-label");
    \u0275\u0275text(46, "End Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(47, "input", 24)(48, "mat-datepicker-toggle", 23)(49, "mat-datepicker", null, 1);
    \u0275\u0275template(51, AdmissionSessionSetupComponent_Conditional_3_mat_error_51_Template, 2, 0, "mat-error", 12);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(52, "div", 25)(53, "div", 26)(54, "div", 27)(55, "button", 28)(56, "mat-icon");
    \u0275\u0275text(57, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275text(58, " Save ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "button", 29);
    \u0275\u0275listener("click", function AdmissionSessionSetupComponent_Conditional_3_Template_button_click_59_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(60, "mat-icon");
    \u0275\u0275text(61, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275text(62, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_8_0;
    let tmp_11_0;
    let tmp_14_0;
    const pickerStart_r4 = \u0275\u0275reference(41);
    const pickerEnd_r5 = \u0275\u0275reference(50);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Session" : "Edit Session")("icon", "ti-time");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.sessionForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", (tmp_6_0 = ctx_r1.sessionForm.get("name")) == null ? null : tmp_6_0.hasError("required"));
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r1.academicYears);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (tmp_8_0 = ctx_r1.sessionForm.get("academicYearId")) == null ? null : tmp_8_0.hasError("required"));
    \u0275\u0275advance(10);
    \u0275\u0275property("matDatepicker", pickerStart_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", pickerStart_r4);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", (tmp_11_0 = ctx_r1.sessionForm.get("startDate")) == null ? null : tmp_11_0.hasError("required"));
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", pickerEnd_r5);
    \u0275\u0275advance();
    \u0275\u0275property("for", pickerEnd_r5);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", (tmp_14_0 = ctx_r1.sessionForm.get("endDate")) == null ? null : tmp_14_0.hasError("required"));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.sessionForm.invalid);
  }
}
var _AdmissionSessionSetupComponent = class _AdmissionSessionSetupComponent extends PaginationSearchAndSort {
  handleBatchAction(event) {
    if (event.action === "modify") {
      this.openModal(event.data[0]);
    } else if (event.action === "delete") {
      if (confirm(`Are you sure you want to delete ${event.data.length} sessions?`)) {
        event.data.forEach((item) => this.deleteSession(item["id"]));
      }
    }
  }
  constructor() {
    super();
    this.admissionService = inject(AdmissionsService);
    this.fb = inject(FormBuilder);
    this.sessions = [];
    this.academicYears = [];
    this.tableColumnHeaders = [
      { header: "Session Name", value: "name" },
      { header: "Start Date", value: "startDate" },
      { header: "End Date", value: "endDate" },
      { header: "Status", value: "status" }
    ];
    this.filterFields = [
      { name: "name", label: "Session Name", type: "text", colSpan: "col-md-5" },
      { name: "startDate", label: "Start Date", type: "date", colSpan: "col-md-2" },
      { name: "endDate", label: "End Date", type: "date", colSpan: "col-md-2" },
      {
        name: "status",
        label: "Status",
        type: "select",
        colSpan: "col-md-3",
        options: [
          { label: "Open", value: "Open" },
          { label: "Closed", value: "Closed" },
          { label: "Archived", value: "Archived" }
        ]
      }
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
          if (confirm("Are you sure you want to delete this session?")) {
            this.deleteSession(data["id"]);
          }
        }
      }
    ];
    this.createButton = [{
      label: "Add Session",
      icon: "add_circle",
      modalId: "CREATE_SESSION",
      function: () => {
        this.openModal();
      }
    }];
    this.sessionForm = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      academicYearId: [null, Validators.required],
      startDate: ["", Validators.required],
      endDate: ["", Validators.required],
      applicationFeeAmount: [0],
      status: ["Open", Validators.required]
    });
  }
  ngOnInit() {
    this.loadData();
    this.admissionService.getAcademicYears().subscribe((years) => {
      this.academicYears = years;
    });
  }
  loadData() {
    this.admissionService.getSessionsSearch(this.pageIndex, this.pageSize, this.searchQuery).subscribe({
      next: (response) => {
        this.tableData = response.content.map((s) => __spreadProps(__spreadValues({}, s), {
          id: s.id
        }));
        this.totalElements = response.totalElements;
      },
      error: (err) => {
        console.error("Failed to load sessions", err);
      }
    });
  }
  openModal(data) {
    this.modalOpen = true;
    this.sessionForm.reset();
    if (data) {
      this.modalMode = "edit";
      const session = this.sessions.find((s) => s.id === data["id"]);
      if (session) {
        this.sessionForm.patchValue({
          id: session.id,
          name: session.name,
          academicYearId: session.academicYear?.id,
          startDate: session.startDate,
          endDate: session.endDate,
          applicationFeeAmount: session.applicationFeeAmount,
          status: session.status
        });
      }
    } else {
      this.modalMode = "create";
      this.sessionForm.patchValue({ status: "Open", applicationFeeAmount: 0 });
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  saveSession() {
    if (this.sessionForm.invalid)
      return;
    const formValue = this.sessionForm.value;
    const payload = __spreadProps(__spreadValues({}, formValue), {
      startDate: this.formatDate(formValue.startDate),
      endDate: this.formatDate(formValue.endDate)
    });
    if (formValue.id) {
      this.admissionService.updateSession(formValue.id, payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createSession(payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }
  deleteSession(id) {
    this.admissionService.deleteSession(id).subscribe(() => this.loadData());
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
_AdmissionSessionSetupComponent.\u0275fac = function AdmissionSessionSetupComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionSessionSetupComponent)();
};
_AdmissionSessionSetupComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdmissionSessionSetupComponent, selectors: [["app-admission-session-setup"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 11, consts: [["pickerStart", ""], ["pickerEnd", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "batchAction", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "filterFields", "selectable", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], [3, "closeEvent", "title", "icon"], ["id", "sessionForm", 2, "padding", "16px", 3, "ngSubmit", "formGroup"], [1, "row", "g-3"], [1, "col-md-8"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "formControlName", "name", "placeholder", "e.g. Fall 2024 Intake"], [4, "ngIf"], [1, "col-md-4"], ["formControlName", "status"], ["value", "Open"], ["value", "Closed"], ["value", "Archived"], [1, "col-md-6"], ["formControlName", "academicYearId"], [3, "value"], ["matInput", "", "type", "number", "formControlName", "applicationFeeAmount"], ["matInput", "", "formControlName", "startDate", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "formControlName", "endDate", 3, "matDatepicker"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "sessionForm", 2, "margin-right", "8px", 3, "disabled"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click"]], template: function AdmissionSessionSetupComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 2);
    \u0275\u0275element(1, "app-breadcrumb", 3);
    \u0275\u0275elementStart(2, "app-data-grid", 4);
    \u0275\u0275listener("openCreateModal", function AdmissionSessionSetupComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("batchAction", function AdmissionSessionSetupComponent_Template_app_data_grid_batchAction_2_listener($event) {
      return ctx.handleBatchAction($event);
    })("pageChange", function AdmissionSessionSetupComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function AdmissionSessionSetupComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AdmissionSessionSetupComponent_Conditional_3_Template, 63, 12, "div", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Intake Sessions");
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
  DataGridComponent,
  BreadcrumbComponent,
  WindowModalComponent
], styles: ["\n\n.pageWrapper[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n/*# sourceMappingURL=admission-session-setup.component.css.map */"] });
var AdmissionSessionSetupComponent = _AdmissionSessionSetupComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionSessionSetupComponent, [{
    type: Component,
    args: [{ selector: "app-admission-session-setup", standalone: true, imports: [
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
      DataGridComponent,
      BreadcrumbComponent,
      WindowModalComponent
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Intake Sessions'"></app-breadcrumb>

    <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
        [createButton]="createButton" (openCreateModal)="openModal()" [filterFields]="filterFields" [selectable]="true"
        (batchAction)="handleBatchAction($event)"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
        (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
    </app-data-grid>

    @if (modalOpen) {
    <div class="modal-overlay">
        <app-window-modal [title]="modalMode === 'create' ? 'Create Session' : 'Edit Session'" [icon]="'ti-time'"
            (closeEvent)="closeModal()">

            <form [formGroup]="sessionForm" id="sessionForm" (ngSubmit)="saveSession()" style="padding: 16px;">
                <div class="row g-3">
                    <!-- Session Name -->
                    <div class="col-md-8">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Session Name</mat-label>
                            <input matInput formControlName="name" placeholder="e.g. Fall 2024 Intake">
                            <mat-error *ngIf="sessionForm.get('name')?.hasError('required')">Name is
                                required</mat-error>
                        </mat-form-field>
                    </div>

                    <!-- Status -->
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Status</mat-label>
                            <mat-select formControlName="status">
                                <mat-option value="Open">Open</mat-option>
                                <mat-option value="Closed">Closed</mat-option>
                                <mat-option value="Archived">Archived</mat-option>
                            </mat-select>
                        </mat-form-field>
                    </div>

                    <!-- Academic Year -->
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Academic Year</mat-label>
                            <mat-select formControlName="academicYearId">
                                @for(year of academicYears; track year.id) {
                                <mat-option [value]="year.id">
                                    {{ year.year }} ({{ year.semesterStart }} - {{ year.semesterEnd }})
                                </mat-option>
                                }
                            </mat-select>
                            <mat-error *ngIf="sessionForm.get('academicYearId')?.hasError('required')">Academic Year is
                                required</mat-error>
                        </mat-form-field>
                    </div>

                    <!-- Application Fee -->
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Application Fee ($)</mat-label>
                            <input matInput type="number" formControlName="applicationFeeAmount">
                        </mat-form-field>
                    </div>

                    <!-- Start Date -->
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Start Date</mat-label>
                            <input matInput [matDatepicker]="pickerStart" formControlName="startDate">
                            <mat-datepicker-toggle matSuffix [for]="pickerStart"></mat-datepicker-toggle>
                            <mat-datepicker #pickerStart></mat-datepicker>
                            <mat-error *ngIf="sessionForm.get('startDate')?.hasError('required')">Start date is
                                required</mat-error>
                        </mat-form-field>
                    </div>

                    <!-- End Date -->
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>End Date</mat-label>
                            <input matInput [matDatepicker]="pickerEnd" formControlName="endDate">
                            <mat-datepicker-toggle matSuffix [for]="pickerEnd"></mat-datepicker-toggle>
                            <mat-datepicker #pickerEnd></mat-datepicker>
                            <mat-error *ngIf="sessionForm.get('endDate')?.hasError('required')">End date is
                                required</mat-error>
                        </mat-form-field>
                    </div>

                </div>
            </form>

            <div footer>
                <div class="row justify-content-end">
                    <div class="col-sm-12 text-right">
                        <button mat-raised-button color="primary" type="submit" form="sessionForm"
                            [disabled]="sessionForm.invalid" style="margin-right: 8px;">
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
</main>`, styles: ["/* src/app/modules/admission/setup/admission-session-setup/admission-session-setup.component.scss */\n.pageWrapper {\n  padding: 20px;\n}\n/*# sourceMappingURL=admission-session-setup.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdmissionSessionSetupComponent, { className: "AdmissionSessionSetupComponent", filePath: "app/modules/admission/setup/admission-session-setup/admission-session-setup.component.ts", lineNumber: 51 });
})();
export {
  AdmissionSessionSetupComponent
};
//# sourceMappingURL=chunk-O4BETG3A.js.map
