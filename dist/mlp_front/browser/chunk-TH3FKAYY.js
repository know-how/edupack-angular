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
  FiltableSelectInputComponent
} from "./chunk-BK7EXWTL.js";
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
  MatHint,
  MatLabel,
  MatSuffix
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
import {
  MatNativeDateModule,
  NativeDateAdapter
} from "./chunk-IIT4VSA5.js";
import {
  DateAdapter,
  MAT_DATE_FORMATS
} from "./chunk-DGLLQEAK.js";
import {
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
  Injectable,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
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

// src/app/modules/admission/setup/admission-academic-year-setup/admission-academic-year-setup.component.ts
function AdmissionAcademicYearSetupComponent_app_window_modal_8_mat_error_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Year is required ");
    \u0275\u0275elementEnd();
  }
}
function AdmissionAcademicYearSetupComponent_app_window_modal_8_mat_error_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Semester is required ");
    \u0275\u0275elementEnd();
  }
}
function AdmissionAcademicYearSetupComponent_app_window_modal_8_mat_error_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Start date required ");
    \u0275\u0275elementEnd();
  }
}
function AdmissionAcademicYearSetupComponent_app_window_modal_8_mat_error_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " End date required ");
    \u0275\u0275elementEnd();
  }
}
function AdmissionAcademicYearSetupComponent_app_window_modal_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-window-modal", 9);
    \u0275\u0275listener("closeEvent", function AdmissionAcademicYearSetupComponent_app_window_modal_8_Template_app_window_modal_closeEvent_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "form", 10)(2, "div", 11)(3, "div", 12)(4, "mat-form-field", 13)(5, "mat-label");
    \u0275\u0275text(6, "Academic Year");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "input", 14)(8, "mat-datepicker-toggle", 15);
    \u0275\u0275elementStart(9, "mat-datepicker", 16, 0);
    \u0275\u0275listener("yearSelected", function AdmissionAcademicYearSetupComponent_app_window_modal_8_Template_mat_datepicker_yearSelected_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      const yearPicker_r3 = \u0275\u0275reference(10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.chosenYearHandler($event, yearPicker_r3));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-hint");
    \u0275\u0275text(12, "Select a future or current year");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, AdmissionAcademicYearSetupComponent_app_window_modal_8_mat_error_13_Template, 2, 0, "mat-error", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 12)(15, "app-filtable-select-input", 18);
    \u0275\u0275listener("search", function AdmissionAcademicYearSetupComponent_app_window_modal_8_Template_app_filtable_select_input_search_15_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSemesterSearch($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, AdmissionAcademicYearSetupComponent_app_window_modal_8_mat_error_16_Template, 2, 0, "mat-error", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 12)(18, "mat-form-field", 13)(19, "mat-label");
    \u0275\u0275text(20, "Semester Start");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 19)(22, "mat-datepicker-toggle", 15)(23, "mat-datepicker", null, 1);
    \u0275\u0275template(25, AdmissionAcademicYearSetupComponent_app_window_modal_8_mat_error_25_Template, 2, 0, "mat-error", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 12)(27, "mat-form-field", 13)(28, "mat-label");
    \u0275\u0275text(29, "Semester End");
    \u0275\u0275elementEnd();
    \u0275\u0275element(30, "input", 20)(31, "mat-datepicker-toggle", 15)(32, "mat-datepicker", null, 2);
    \u0275\u0275template(34, AdmissionAcademicYearSetupComponent_app_window_modal_8_mat_error_34_Template, 2, 0, "mat-error", 17);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(35, "div", 21)(36, "button", 22);
    \u0275\u0275listener("click", function AdmissionAcademicYearSetupComponent_app_window_modal_8_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(37, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "button", 23);
    \u0275\u0275listener("click", function AdmissionAcademicYearSetupComponent_app_window_modal_8_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveAcademicYear());
    });
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_12_0;
    let tmp_15_0;
    let tmp_18_0;
    const yearPicker_r3 = \u0275\u0275reference(10);
    const startPicker_r4 = \u0275\u0275reference(24);
    const endPicker_r5 = \u0275\u0275reference(33);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Academic Year" : "Edit Academic Year");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.yearForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("matDatepicker", yearPicker_r3)("min", ctx_r1.minDate);
    \u0275\u0275advance();
    \u0275\u0275property("for", yearPicker_r3);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", (tmp_9_0 = ctx_r1.yearForm.get("year")) == null ? null : tmp_9_0.hasError("required"));
    \u0275\u0275advance(2);
    \u0275\u0275property("options", ctx_r1.semesters)("loading", ctx_r1.loadingSemesters);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_12_0 = ctx_r1.yearForm.get("semester")) == null ? null : tmp_12_0.hasError("required")) && ((tmp_12_0 = ctx_r1.yearForm.get("semester")) == null ? null : tmp_12_0.touched));
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", startPicker_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", startPicker_r4);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", (tmp_15_0 = ctx_r1.yearForm.get("semesterStart")) == null ? null : tmp_15_0.hasError("required"));
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", endPicker_r5);
    \u0275\u0275advance();
    \u0275\u0275property("for", endPicker_r5);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", (tmp_18_0 = ctx_r1.yearForm.get("semesterEnd")) == null ? null : tmp_18_0.hasError("required"));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.yearForm.invalid);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.modalMode === "create" ? "Create" : "Update", " ");
  }
}
var _CustomDateAdapter = class _CustomDateAdapter extends NativeDateAdapter {
  format(date, displayFormat) {
    if (displayFormat === "YYYY") {
      return date.getFullYear().toString();
    }
    return super.format(date, displayFormat);
  }
};
_CustomDateAdapter.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275CustomDateAdapter_BaseFactory;
  return function CustomDateAdapter_Factory(__ngFactoryType__) {
    return (\u0275CustomDateAdapter_BaseFactory || (\u0275CustomDateAdapter_BaseFactory = \u0275\u0275getInheritedFactory(_CustomDateAdapter)))(__ngFactoryType__ || _CustomDateAdapter);
  };
})();
_CustomDateAdapter.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CustomDateAdapter, factory: _CustomDateAdapter.\u0275fac });
var CustomDateAdapter = _CustomDateAdapter;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CustomDateAdapter, [{
    type: Injectable
  }], null, null);
})();
var YEAR_MODE_FORMATS = {
  parse: {
    dateInput: "YYYY"
  },
  display: {
    dateInput: "YYYY",
    monthYearLabel: "MMM YYYY",
    dateA11yLabel: "LL",
    monthYearA11yLabel: "MMMM YYYY"
  }
};
var _AdmissionAcademicYearSetupComponent = class _AdmissionAcademicYearSetupComponent extends PaginationSearchAndSort {
  handleBatchAction(event) {
    if (event.action === "modify") {
      this.openModal(event.data[0]);
    } else if (event.action === "delete") {
      if (confirm(`Are you sure you want to delete ${event.data.length} academic years?`)) {
        event.data.forEach((item) => this.deleteAcademicYear(item["id"]));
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
  onSemesterSearch(query) {
    this.loadingSemesters = true;
    this.admissionService.getSemestersSearch(0, 10, query).subscribe({
      next: (response) => {
        this.semesters = response.content || [];
        this.loadingSemesters = false;
      },
      error: () => {
        this.loadingSemesters = false;
        this.semesters = [];
      }
    });
  }
  constructor() {
    super();
    this.admissionService = inject(AdmissionsService);
    this.fb = inject(FormBuilder);
    this.semesters = [];
    this.loadingSemesters = false;
    this.tableColumnHeaders = [
      { header: "Year", value: "year", dataType: "date" },
      { header: "Semester", value: "semester.name" },
      { header: "Start Date", value: "semesterStart" },
      { header: "End Date", value: "semesterEnd" }
    ];
    this.filterFields = [
      { name: "year", label: "Year", type: "date", colSpan: "col-md-2" },
      { name: "semester.name", label: "Semester", type: "text", colSpan: "col-md-4" },
      { name: "semesterStart", label: "Start Date", type: "date", colSpan: "col-md-3" },
      { name: "semesterEnd", label: "End Date", type: "date", colSpan: "col-md-3" }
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
          if (confirm("Are you sure you want to delete this academic year?")) {
            this.deleteAcademicYear(data["id"]);
          }
        }
      }
    ];
    this.createButton = [{
      label: "Add Academic Year",
      icon: "add_circle",
      modalId: "CREATE_ACADEMIC_YEAR",
      function: () => {
        this.openModal();
      }
    }];
    this.minDate = /* @__PURE__ */ new Date();
    this.yearForm = this.fb.group({
      id: [null],
      year: ["", Validators.required],
      semester: [null, Validators.required],
      semesterStart: ["", Validators.required],
      semesterEnd: ["", Validators.required]
    });
  }
  ngOnInit() {
    this.loadData();
    this.onSemesterSearch("");
  }
  loadData() {
    this.admissionService.getAcademicYears().subscribe({
      next: (data) => {
        this.tableData = data.map((y) => __spreadProps(__spreadValues({}, y), {
          id: y.id
        }));
        this.totalElements = data.length;
      },
      error: (err) => {
        console.error("Failed to load academic years", err);
      }
    });
  }
  openModal(data) {
    this.modalOpen = true;
    this.yearForm.reset();
    this.onSemesterSearch("");
    if (data) {
      this.modalMode = "edit";
      const yearRecord = this.tableData.find((y) => y["id"] === data["id"]);
      if (yearRecord) {
        this.yearForm.patchValue({
          id: yearRecord.id,
          year: yearRecord.year,
          semester: yearRecord.semester?.id,
          semesterStart: yearRecord.semesterStart,
          semesterEnd: yearRecord.semesterEnd
        });
      }
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  chosenYearHandler(normalizedYear, datepicker) {
    const ctrlValue = this.yearForm.get("year")?.value || /* @__PURE__ */ new Date();
    ctrlValue.setFullYear(normalizedYear.getFullYear());
    this.yearForm.get("year")?.setValue(ctrlValue);
    datepicker.close();
  }
  saveAcademicYear() {
    if (this.yearForm.invalid)
      return;
    const formValue = this.yearForm.value;
    const payload = __spreadProps(__spreadValues({}, formValue), {
      year: this.formatDate(formValue.year),
      semesterStart: this.formatDate(formValue.semesterStart),
      semesterEnd: this.formatDate(formValue.semesterEnd)
    });
    if (formValue.id) {
      this.admissionService.updateAcademicYear(formValue.id, payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createAcademicYear(payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }
  deleteAcademicYear(id) {
    this.admissionService.deleteAcademicYear(id).subscribe(() => this.loadData());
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
_AdmissionAcademicYearSetupComponent.\u0275fac = function AdmissionAcademicYearSetupComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionAcademicYearSetupComponent)();
};
_AdmissionAcademicYearSetupComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdmissionAcademicYearSetupComponent, selectors: [["app-admission-academic-year-setup"]], features: [\u0275\u0275ProvidersFeature([
  { provide: DateAdapter, useClass: CustomDateAdapter },
  { provide: MAT_DATE_FORMATS, useValue: YEAR_MODE_FORMATS }
]), \u0275\u0275InheritDefinitionFeature], decls: 9, vars: 11, consts: [["yearPicker", ""], ["startPicker", ""], ["endPicker", ""], [3, "name"], [1, "row"], [1, "col-sm-12"], [1, "card-no-shadow"], [3, "pageChange", "searchInput", "openCreateModal", "batchAction", "data", "columnHeaders", "actions", "createButton", "totalElements", "pageSize", "pageIndex", "filterFields", "selectable"], [3, "title", "closeEvent", 4, "ngIf"], [3, "closeEvent", "title"], [1, "p-4", 3, "formGroup"], [1, "row", "g-3"], [1, "col-md-6"], ["appearance", "outline", 1, "w-100"], ["matInput", "", "formControlName", "year", 3, "matDatepicker", "min"], ["matSuffix", "", 3, "for"], ["startView", "multi-year", 3, "yearSelected"], [4, "ngIf"], ["label", "Semester", "displayKey", "name", "valueKey", "id", "formControlName", "semester", 3, "search", "options", "loading"], ["matInput", "", "formControlName", "semesterStart", 3, "matDatepicker"], ["matInput", "", "formControlName", "semesterEnd", 3, "matDatepicker"], ["footer", "", 1, "d-flex", "justify-content-end", "gap-2", "w-100"], ["mat-stroked-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "click", "disabled"]], template: function AdmissionAcademicYearSetupComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-breadcrumb", 3);
    \u0275\u0275elementStart(1, "div", 4)(2, "div", 5)(3, "mat-card", 6)(4, "mat-card-content")(5, "div", 4)(6, "div", 5)(7, "app-data-grid", 7);
    \u0275\u0275listener("pageChange", function AdmissionAcademicYearSetupComponent_Template_app_data_grid_pageChange_7_listener($event) {
      return ctx.onPageChange($event);
    })("searchInput", function AdmissionAcademicYearSetupComponent_Template_app_data_grid_searchInput_7_listener($event) {
      return ctx.onSearch($event);
    })("openCreateModal", function AdmissionAcademicYearSetupComponent_Template_app_data_grid_openCreateModal_7_listener() {
      return ctx.openModal();
    })("batchAction", function AdmissionAcademicYearSetupComponent_Template_app_data_grid_batchAction_7_listener($event) {
      return ctx.handleBatchAction($event);
    });
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275template(8, AdmissionAcademicYearSetupComponent_app_window_modal_8_Template, 40, 17, "app-window-modal", 8);
  }
  if (rf & 2) {
    \u0275\u0275property("name", "Academic Year Setup");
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
  MatHint,
  MatError,
  MatSuffix,
  MatInputModule,
  MatInput,
  MatSelectModule,
  MatOptionModule,
  MatIconModule,
  MatDatepickerModule,
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
  MatNativeDateModule,
  DataGridComponent,
  BreadcrumbComponent,
  WindowModalComponent,
  FiltableSelectInputComponent
], styles: ["\n\nmat-card[_ngcontent-%COMP%] {\n  background-color: var(--bg-glass, rgba(30, 30, 30, 0.75)) !important;\n  color: var(--text-primary, #ffffff) !important;\n  border: 1px solid var(--border-glass, rgba(255, 255, 255, 0.15));\n  border-radius: 12px;\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  backdrop-filter: blur(20px) saturate(180%);\n}\n.card-no-shadow[_ngcontent-%COMP%] {\n  box-shadow: none !important;\n}\n/*# sourceMappingURL=admission-academic-year-setup.component.css.map */"] });
var AdmissionAcademicYearSetupComponent = _AdmissionAcademicYearSetupComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionAcademicYearSetupComponent, [{
    type: Component,
    args: [{ selector: "app-admission-academic-year-setup", standalone: true, imports: [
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
      WindowModalComponent,
      FiltableSelectInputComponent
    ], providers: [
      { provide: DateAdapter, useClass: CustomDateAdapter },
      { provide: MAT_DATE_FORMATS, useValue: YEAR_MODE_FORMATS }
    ], template: `<app-breadcrumb [name]="'Academic Year Setup'"></app-breadcrumb>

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

<app-window-modal *ngIf="modalOpen" [title]="modalMode === 'create' ? 'Create Academic Year' : 'Edit Academic Year'"
    (closeEvent)="closeModal()">

    <form [formGroup]="yearForm" class="p-4">
        <div class="row g-3">
            <div class="col-md-6">
                <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Academic Year</mat-label>
                    <input matInput [matDatepicker]="yearPicker" formControlName="year" [min]="minDate">
                    <mat-datepicker-toggle matSuffix [for]="yearPicker"></mat-datepicker-toggle>
                    <mat-datepicker #yearPicker startView="multi-year"
                        (yearSelected)="chosenYearHandler($event, yearPicker)"></mat-datepicker>
                    <mat-hint>Select a future or current year</mat-hint>
                    <mat-error *ngIf="yearForm.get('year')?.hasError('required')">
                        Year is required
                    </mat-error>
                </mat-form-field>
            </div>

            <div class="col-md-6">
                <app-filtable-select-input label="Semester" [options]="semesters" [loading]="loadingSemesters"
                    displayKey="name" valueKey="id" formControlName="semester" (search)="onSemesterSearch($event)">
                </app-filtable-select-input>
                <mat-error *ngIf="yearForm.get('semester')?.hasError('required') && yearForm.get('semester')?.touched">
                    Semester is required
                </mat-error>
            </div>

            <div class="col-md-6">
                <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Semester Start</mat-label>
                    <input matInput [matDatepicker]="startPicker" formControlName="semesterStart">
                    <mat-datepicker-toggle matSuffix [for]="startPicker"></mat-datepicker-toggle>
                    <mat-datepicker #startPicker></mat-datepicker>
                    <mat-error *ngIf="yearForm.get('semesterStart')?.hasError('required')">
                        Start date required
                    </mat-error>
                </mat-form-field>
            </div>
            <div class="col-md-6">
                <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Semester End</mat-label>
                    <input matInput [matDatepicker]="endPicker" formControlName="semesterEnd">
                    <mat-datepicker-toggle matSuffix [for]="endPicker"></mat-datepicker-toggle>
                    <mat-datepicker #endPicker></mat-datepicker>
                    <mat-error *ngIf="yearForm.get('semesterEnd')?.hasError('required')">
                        End date required
                    </mat-error>
                </mat-form-field>
            </div>
        </div>
    </form>

    <div footer class="d-flex justify-content-end gap-2 w-100">
        <button mat-stroked-button type="button" (click)="closeModal()">Cancel</button>
        <button mat-flat-button color="primary" type="button" (click)="saveAcademicYear()"
            [disabled]="yearForm.invalid">
            {{ modalMode === 'create' ? 'Create' : 'Update' }}
        </button>
    </div>

</app-window-modal>`, styles: ["/* src/app/modules/admission/setup/admission-academic-year-setup/admission-academic-year-setup.component.scss */\nmat-card {\n  background-color: var(--bg-glass, rgba(30, 30, 30, 0.75)) !important;\n  color: var(--text-primary, #ffffff) !important;\n  border: 1px solid var(--border-glass, rgba(255, 255, 255, 0.15));\n  border-radius: 12px;\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  backdrop-filter: blur(20px) saturate(180%);\n}\n.card-no-shadow {\n  box-shadow: none !important;\n}\n/*# sourceMappingURL=admission-academic-year-setup.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdmissionAcademicYearSetupComponent, { className: "AdmissionAcademicYearSetupComponent", filePath: "app/modules/admission/setup/admission-academic-year-setup/admission-academic-year-setup.component.ts", lineNumber: 79 });
})();
export {
  AdmissionAcademicYearSetupComponent,
  CustomDateAdapter,
  YEAR_MODE_FORMATS
};
//# sourceMappingURL=chunk-TH3FKAYY.js.map
