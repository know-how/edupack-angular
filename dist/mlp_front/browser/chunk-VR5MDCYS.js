import {
  DesignationService,
  JobVacantService
} from "./chunk-D2MLZFPM.js";
import {
  JobCategoryService
} from "./chunk-7SSXCBFM.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  EmploymentType
} from "./chunk-UJYT5WS7.js";
import {
  SubDepartmentService
} from "./chunk-SN2LTH5A.js";
import {
  FiltableSelectInputComponent
} from "./chunk-BK7EXWTL.js";
import {
  PaginationSearchAndSort
} from "./chunk-TQM7IRIG.js";
import {
  ConfirmationDialogComponent
} from "./chunk-XACAJJCE.js";
import {
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  ToastrService
} from "./chunk-H7H2IUXH.js";
import {
  MatDialog
} from "./chunk-4TVPANBN.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle
} from "./chunk-E5DGDBPR.js";
import {
  MatSelect
} from "./chunk-44SH5TOH.js";
import {
  MatInput
} from "./chunk-DNT53SXW.js";
import {
  MatError,
  MatFormField,
  MatLabel,
  MatSuffix
} from "./chunk-4TPKQAVG.js";
import {
  DefaultValueAccessor,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import {
  Router
} from "./chunk-JQSNJEU4.js";
import {
  DatePipe
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  inject,
  map,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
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
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/recruitment/job-vacant/job-vacant.component.ts
function JobVacantComponent_Conditional_3_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Job Category is Required");
    \u0275\u0275elementEnd();
  }
}
function JobVacantComponent_Conditional_3_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Job Designation/Position is Required");
    \u0275\u0275elementEnd();
  }
}
function JobVacantComponent_Conditional_3_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Sub Department the job for is Required");
    \u0275\u0275elementEnd();
  }
}
function JobVacantComponent_Conditional_3_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Sub Department the job for is Required");
    \u0275\u0275elementEnd();
  }
}
function JobVacantComponent_Conditional_3_Conditional_1_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Opening date is Required");
    \u0275\u0275elementEnd();
  }
}
function JobVacantComponent_Conditional_3_Conditional_1_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Opening date cannot be in the past");
    \u0275\u0275elementEnd();
  }
}
function JobVacantComponent_Conditional_3_Conditional_1_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Closing date is Required");
    \u0275\u0275elementEnd();
  }
}
function JobVacantComponent_Conditional_3_Conditional_1_For_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const employmentType_r3 = ctx.$implicit;
    \u0275\u0275property("value", employmentType_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(employmentType_r3);
  }
}
function JobVacantComponent_Conditional_3_Conditional_1_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Employment type is required");
    \u0275\u0275elementEnd();
  }
}
function JobVacantComponent_Conditional_3_Conditional_1_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Description is Required");
    \u0275\u0275elementEnd();
  }
}
function JobVacantComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 6)(1, "mat-card-header", 7)(2, "div", 8)(3, "mat-card-title", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 10);
    \u0275\u0275listener("ngSubmit", function JobVacantComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createJobVacant());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 11)(7, "div", 12)(8, "div", 13);
    \u0275\u0275element(9, "app-filtable-select-input", 14);
    \u0275\u0275conditionalCreate(10, JobVacantComponent_Conditional_3_Conditional_1_Conditional_10_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 13);
    \u0275\u0275element(12, "app-filtable-select-input", 15);
    \u0275\u0275conditionalCreate(13, JobVacantComponent_Conditional_3_Conditional_1_Conditional_13_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 13);
    \u0275\u0275element(15, "app-filtable-select-input", 16);
    \u0275\u0275conditionalCreate(16, JobVacantComponent_Conditional_3_Conditional_1_Conditional_16_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 13);
    \u0275\u0275element(18, "app-filtable-select-input", 17);
    \u0275\u0275conditionalCreate(19, JobVacantComponent_Conditional_3_Conditional_1_Conditional_19_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 13)(21, "mat-form-field", 18)(22, "mat-label");
    \u0275\u0275text(23, "Opening Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "input", 19)(25, "mat-datepicker-toggle", 20)(26, "mat-datepicker", null, 0);
    \u0275\u0275conditionalCreate(28, JobVacantComponent_Conditional_3_Conditional_1_Conditional_28_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(29, JobVacantComponent_Conditional_3_Conditional_1_Conditional_29_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 13)(31, "mat-form-field", 18)(32, "mat-label");
    \u0275\u0275text(33, "Closing date of application");
    \u0275\u0275elementEnd();
    \u0275\u0275element(34, "input", 21)(35, "mat-datepicker-toggle", 20)(36, "mat-datepicker", null, 1);
    \u0275\u0275conditionalCreate(38, JobVacantComponent_Conditional_3_Conditional_1_Conditional_38_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 13)(40, "mat-form-field", 18)(41, "mat-label");
    \u0275\u0275text(42, "Employment Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "mat-select", 22);
    \u0275\u0275repeaterCreate(44, JobVacantComponent_Conditional_3_Conditional_1_For_45_Template, 2, 2, "mat-option", 23, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(46, JobVacantComponent_Conditional_3_Conditional_1_Conditional_46_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "div", 24)(48, "mat-form-field", 18)(49, "mat-label");
    \u0275\u0275text(50, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(51, "textarea", 25);
    \u0275\u0275conditionalCreate(52, JobVacantComponent_Conditional_3_Conditional_1_Conditional_52_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(53, "hr");
    \u0275\u0275elementStart(54, "mat-card-footer")(55, "div", 26)(56, "div", 27)(57, "button", 28)(58, "span", 29);
    \u0275\u0275element(59, "i", 30);
    \u0275\u0275text(60, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "button", 31);
    \u0275\u0275listener("click", function JobVacantComponent_Conditional_3_Conditional_1_Template_button_click_61_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(62, "span", 29);
    \u0275\u0275element(63, "i", 32);
    \u0275\u0275text(64, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_9_0;
    let tmp_12_0;
    let tmp_13_0;
    let tmp_16_0;
    let tmp_17_0;
    let tmp_20_0;
    let tmp_21_0;
    let tmp_24_0;
    let tmp_25_0;
    let tmp_28_0;
    let tmp_30_0;
    let tmp_31_0;
    const openingDatepicker_r4 = \u0275\u0275reference(27);
    const closingDatepicker_r5 = \u0275\u0275reference(37);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Job Vacant" : "Edit Job Vacant");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.jobVacantForm);
    \u0275\u0275advance(4);
    \u0275\u0275property("data", ctx_r1.categories)("dataDisplay", "category")("value", (tmp_8_0 = ctx_r1.jobVacantForm.get("category")) == null ? null : tmp_8_0.value);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_9_0 = ctx_r1.jobVacantForm.get("category")) == null ? null : tmp_9_0.hasError("required")) ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", ctx_r1.designations)("dataDisplay", "title")("value", (tmp_12_0 = ctx_r1.jobVacantForm.get("designation")) == null ? null : tmp_12_0.value);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_13_0 = ctx_r1.jobVacantForm.get("designation")) == null ? null : tmp_13_0.hasError("required")) ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", ctx_r1.subDepartments)("dataDisplay", "name")("value", (tmp_16_0 = ctx_r1.jobVacantForm.get("subDepartment")) == null ? null : tmp_16_0.value);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_17_0 = ctx_r1.jobVacantForm.get("subDepartment")) == null ? null : tmp_17_0.hasError("required")) ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", ctx_r1.subDepartments)("dataDisplay", "name")("value", (tmp_20_0 = ctx_r1.jobVacantForm.get("section")) == null ? null : tmp_20_0.value);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_21_0 = ctx_r1.jobVacantForm.get("section")) == null ? null : tmp_21_0.hasError("required")) ? 19 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", openingDatepicker_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", openingDatepicker_r4);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_24_0 = ctx_r1.jobVacantForm.get("openingDate")) == null ? null : tmp_24_0.hasError("required")) ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_25_0 = ctx_r1.jobVacantForm.get("openingDate")) == null ? null : tmp_25_0.hasError("pastDate")) ? 29 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", closingDatepicker_r5);
    \u0275\u0275advance();
    \u0275\u0275property("for", closingDatepicker_r5);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_28_0 = ctx_r1.jobVacantForm.get("closingDate")) == null ? null : tmp_28_0.hasError("required")) ? 38 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.employmentType);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_30_0 = ctx_r1.jobVacantForm.get("jobType")) == null ? null : tmp_30_0.hasError("required")) ? 46 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_31_0 = ctx_r1.jobVacantForm.get("description")) == null ? null : tmp_31_0.hasError("required")) ? 52 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.jobVacantForm.invalid);
  }
}
function JobVacantComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275conditionalCreate(1, JobVacantComponent_Conditional_3_Conditional_1_Template, 65, 28, "mat-card", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _JobVacantComponent = class _JobVacantComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog, datePipe) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.datePipe = datePipe;
    this.jobVacantService = inject(JobVacantService);
    this.jobCategoryService = inject(JobCategoryService);
    this.designationService = inject(DesignationService);
    this.subDepartmentService = inject(SubDepartmentService);
    this.router = inject(Router);
    this.employmentType = [];
    this.designations = [];
    this.categories = [];
    this.subDepartments = [];
    this.tableColumnHeaders = [
      { header: "Category", value: "category.category" },
      { header: "Designation", value: "designation.title" },
      { header: "Job Type", value: "designation.jobType" },
      { header: "Sub Department", value: "subDepartment.name" },
      { header: "Opening Date", value: "openingDate" },
      { header: "Closing Date", value: "closedDate" },
      { header: "Status", value: "active" }
    ];
    this.tableActions = [
      {
        label: "Edit",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.openModal(data);
        }
      },
      {
        label: "Applicants",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.navigateToDetails(data);
        }
      },
      {
        label: "Active",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.deactivateJobVacant(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["vacant"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Job Vacant",
      icon: "add_circle",
      modalId: "CREATEJOBCATEGORY",
      function: () => {
        this.openModal();
      }
    }];
    this.jobVacantForm = this.formBuilder.group({
      designation: ["", [Validators.required]],
      category: ["", [Validators.required]],
      subDepartment: ["", [Validators.required]],
      openingDate: ["", [Validators.required, this.pastDateValidator.bind(this)]],
      closingDate: ["", [Validators.required]],
      description: ["", [Validators.required]],
      jobType: ["", [Validators.required]]
    }, { validators: [this.closingDateValidator.bind(this)] });
  }
  ngOnInit() {
    this.employmentType = Object.values(EmploymentType).filter((value) => isNaN(Number(value)));
    this.loadData();
    this.loadSubDepartmentsData();
    this.loadCategoriesData();
    this.loadDesignationData();
  }
  loadData() {
    this.jobVacantService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((jobVacant) => ({
          id: jobVacant.id,
          designation: jobVacant.designation,
          category: jobVacant.category,
          subDepartment: jobVacant.subDepartment,
          openingDate: jobVacant.openingDate,
          closingDate: jobVacant.closingDate,
          description: jobVacant.description,
          active: jobVacant.active,
          applicants: jobVacant.applicants,
          jobType: jobVacant.jobType
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe((data) => {
      this.tableData = data;
    });
  }
  loadDesignationData() {
    this.designationService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.filter((designation) => designation.active).map((designation) => ({
          id: designation.id,
          title: designation.title,
          description: designation.description,
          grade: designation.grade,
          active: designation.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe((data) => {
      this.designations = data;
    });
  }
  loadSubDepartmentsData() {
    this.subDepartmentService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((subDepartments) => {
      if (subDepartments && subDepartments.content) {
        this.totalElements = subDepartments.totalElements;
        this.pageSize = subDepartments.size;
        this.pageIndex = subDepartments.number;
        return subDepartments.content.filter((subDepartment) => subDepartment.active).map((subDepartment) => ({
          id: subDepartment.id,
          name: subDepartment.name,
          code: subDepartment.code,
          description: subDepartment.description,
          department: subDepartment.department,
          active: subDepartment.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe((data) => {
      this.subDepartments = data;
    });
  }
  loadCategoriesData() {
    this.jobCategoryService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((jobCategory) => ({
          id: jobCategory.id,
          category: jobCategory.category,
          description: jobCategory.description,
          active: jobCategory.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe((data) => {
      this.categories = data;
    });
  }
  createJobVacant() {
    if (!this.jobVacantForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.jobVacantService.create(this.jobVacantForm.value).subscribe({
      next: (jobVacant) => {
        if (jobVacant) {
          this.toastr.success(this.translateService.instant("JobVacant successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.closeModal();
        this.loadData();
      },
      error: (error) => {
        let errorMessage = this.translateService.instant(error.message);
        if (error.error && error.error.message) {
          errorMessage += `. ${error.error.message}`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  updateJobVacant() {
    if (!this.jobVacantForm.valid) {
      this.toastr.error(this.translateService.instant("Invalid form data"));
      return;
    }
    this.jobVacantService.create(this.jobVacantForm.value).subscribe({
      next: (jobVacant) => {
        if (jobVacant) {
          this.toastr.success(this.translateService.instant("Successfully updated job vacant"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
      },
      error: (error) => {
        console.error("API error", error);
        let errorMessage = this.translateService.instant("Failed to update vacant.");
        if (error.error && error.error.message) {
          errorMessage += `. ${error.error.message}`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  openDeleteConfirmationDialog(id, title) {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: "400px",
      data: {
        title: this.translateService.instant("Are you sure?"),
        message: this.translateService.instant(`Delete ${title}`),
        confirmButtonText: this.translateService.instant("Delete"),
        cancelButtonText: this.translateService.instant("Cancel")
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.deleteJobVacant(id);
      }
    });
  }
  deleteJobVacant(id) {
    this.jobVacantService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Job vacant successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateJobVacant(id, status) {
    this.jobVacantService.activateOrDeactivate(id, status).subscribe({
      next: (jobVacant) => {
        if (jobVacant) {
          this.toastr.success(this.translateService.instant("Job Vacant successfully " + (jobVacant.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobVacant.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating jobVacant: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating jobVacant`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  openModal(data) {
    this.modalOpen = true;
    this.jobVacantForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.jobVacantForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  navigateToDetails(applicants) {
    this.router.navigate(["/human-resource/recruitment/job-vacant-applicants-management", { data: JSON.stringify(applicants) }]);
  }
};
_JobVacantComponent.\u0275fac = function JobVacantComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _JobVacantComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog), \u0275\u0275directiveInject(DatePipe));
};
_JobVacantComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _JobVacantComponent, selectors: [["app-job-vacant"]], standalone: false, features: [\u0275\u0275ProvidersFeature([DatePipe]), \u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [["openingDatepicker", ""], ["closingDatepicker", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-6"], ["selectLabel", "Job Category", "formControlName", "category", 3, "data", "dataDisplay", "value"], ["selectLabel", "Job Designation/Position", "formControlName", "designation", 3, "data", "dataDisplay", "value"], ["selectLabel", "Sub Department the job for", "formControlName", "subDepartment", 3, "data", "dataDisplay", "value"], ["selectLabel", "Section the job for", "formControlName", "subDepartment", 3, "data", "dataDisplay", "value"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "Vacant opening date", "formControlName", "openingDate", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "placeholder", "Vacant", "formControlName", "closingDate", 3, "matDatepicker"], ["formControlName", "jobType"], [3, "value"], [1, "col-sm-12"], ["matInput", "", "placeholder", "Please enter description", "formControlName", "description"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function JobVacantComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 2);
    \u0275\u0275element(1, "app-breadcrumb", 3);
    \u0275\u0275elementStart(2, "app-data-grid", 4);
    \u0275\u0275listener("openCreateModal", function JobVacantComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function JobVacantComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function JobVacantComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, JobVacantComponent_Conditional_3_Template, 2, 1, "div", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Job Vacant Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [BreadcrumbComponent, MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle, MatFormField, MatInput, MatLabel, DataGridComponent, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatSelect, MatOption, FiltableSelectInputComponent, MatError, MatDatepickerInput, MatDatepicker, MatDatepickerToggle, MatSuffix], encapsulation: 2 });
var JobVacantComponent = _JobVacantComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JobVacantComponent, [{
    type: Component,
    args: [{ selector: "app-job-vacant", providers: [DatePipe], standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Job Vacant Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
  </app-data-grid>

  @if (modalOpen) {
  <div class="modal">
    @if (modalOpen) {
    <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
      <mat-card-header class="mat-mdc-card-header">
        <div class="mat-mdc-card-header-text">
          <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Job Vacant' : 'Edit Job
            Vacant'}}</mat-card-title>
        </div>
      </mat-card-header>
      <form [formGroup]="jobVacantForm" (ngSubmit)="createJobVacant()">
        <mat-card-content class="mat-mdc-card-content b-t-1">
          <div class="row">
            <div class="col-sm-6">
              <app-filtable-select-input [data]="categories" [dataDisplay]="'category'"
                [value]="jobVacantForm.get('category')?.value" selectLabel="Job Category"
                formControlName="category"></app-filtable-select-input>
              @if (jobVacantForm.get('category')?.hasError('required')) {
              <mat-error>Job Category is Required</mat-error>
              }
            </div>
            <div class="col-sm-6">
              <app-filtable-select-input [data]="designations" [dataDisplay]="'title'"
                [value]="jobVacantForm.get('designation')?.value" selectLabel="Job Designation/Position"
                formControlName="designation"></app-filtable-select-input>
              @if (jobVacantForm.get('designation')?.hasError('required')) {
              <mat-error>Job Designation/Position is Required</mat-error>
              }
            </div>
            <div class="col-sm-6">
              <app-filtable-select-input [data]="subDepartments" [dataDisplay]="'name'"
                [value]="jobVacantForm.get('subDepartment')?.value" selectLabel="Sub Department the job for"
                formControlName="subDepartment"></app-filtable-select-input>
              @if (jobVacantForm.get('subDepartment')?.hasError('required')) {
              <mat-error>Sub Department the job for is Required</mat-error>
              }
            </div>
            <div class="col-sm-6">
              <app-filtable-select-input [data]="subDepartments" [dataDisplay]="'name'"
                [value]="jobVacantForm.get('section')?.value" selectLabel="Section the job for"
                formControlName="subDepartment"></app-filtable-select-input>
              @if (jobVacantForm.get('section')?.hasError('required')) {
              <mat-error>Sub Department the job for is Required</mat-error>
              }
            </div>
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Opening Date</mat-label>
                <input matInput [matDatepicker]="openingDatepicker" placeholder="Vacant opening date"
                  formControlName="openingDate" />
                <mat-datepicker-toggle matSuffix [for]="openingDatepicker"></mat-datepicker-toggle>
                <mat-datepicker #openingDatepicker></mat-datepicker>
                @if (jobVacantForm.get('openingDate')?.hasError('required')) {
                <mat-error>Opening date is Required</mat-error>
                }
                @if (jobVacantForm.get('openingDate')?.hasError('pastDate')) {
                <mat-error>Opening date cannot be in the past</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Closing date of application</mat-label>
                <input matInput [matDatepicker]="closingDatepicker" placeholder="Vacant"
                  formControlName="closingDate" />
                <mat-datepicker-toggle matSuffix [for]="closingDatepicker"></mat-datepicker-toggle>
                <mat-datepicker #closingDatepicker></mat-datepicker>
                @if (jobVacantForm.get('closingDate')?.hasError('required')) {
                <mat-error>Closing date is Required</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Employment Type</mat-label>
                <mat-select formControlName="jobType">
                  @for (employmentType of employmentType; track employmentType) {
                  <mat-option [value]="employmentType">{{ employmentType }}</mat-option>
                  }
                </mat-select>
                @if (jobVacantForm.get('jobType')?.hasError('required')) {
                <mat-error>Employment type is required</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-12">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Description</mat-label>
                <textarea matInput placeholder="Please enter description" formControlName="description"></textarea>
                @if (jobVacantForm.get('description')?.hasError('required')) {
                <mat-error>Description is Required</mat-error>
                }
              </mat-form-field>
            </div>
            <!--            <mat-error *ngIf="jobVacantForm.hasError('closingDateBeforeOpening')">Closing Date cannot be before the opening date</mat-error>-->
          </div>
        </mat-card-content>
        <hr>
        <mat-card-footer>
          <div class="row m-t-16">
            <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
              <button type="submit" [disabled]="jobVacantForm.invalid" color="primary"
                mat-ripple-loader-class-name="mat-mdc-button-ripple"
                class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
              </button>
              <button (click)="closeModal()" color="warn"
                class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base"
                mat-ripple-loader-class-name="mat-mdc-button-ripple">
                <span class="mdc-button__label"><i class="ti-close"></i> Cancel</span>
              </button>
            </div>
          </div>
        </mat-card-footer>
      </form>
    </mat-card>
    }
  </div>
  }
</main>` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }, { type: DatePipe }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(JobVacantComponent, { className: "JobVacantComponent", filePath: "app/modules/human-resource/recruitment/job-vacant/job-vacant.component.ts", lineNumber: 38 });
})();

export {
  JobVacantComponent
};
//# sourceMappingURL=chunk-VR5MDCYS.js.map
