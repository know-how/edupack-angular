import {
  LeaveTypeAttachmentService
} from "./chunk-7WYOIEO7.js";
import {
  LeaveTypeService
} from "./chunk-UV7JQ2ML.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  NotificationService
} from "./chunk-HM63VQUA.js";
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
  TranslateModule,
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  MatDialog,
  MatDialogModule
} from "./chunk-4TVPANBN.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-44SH5TOH.js";
import {
  MatCheckboxModule
} from "./chunk-EWTSTZMV.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-DNT53SXW.js";
import {
  MatFormFieldModule
} from "./chunk-7MXKKEFO.js";
import {
  MatError,
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import {
  DefaultValueAccessor,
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
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  debounceTime,
  distinctUntilChanged,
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
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/leave/leave-type/leave-type.component.ts
function LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Name is required");
    \u0275\u0275elementEnd();
  }
}
function LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Eligibility Criteria is required");
    \u0275\u0275elementEnd();
  }
}
function LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Duration is required");
    \u0275\u0275elementEnd();
  }
}
function LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Select if the leave is paid or not");
    \u0275\u0275elementEnd();
  }
}
function LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Select if the leave days can be carried over");
    \u0275\u0275elementEnd();
  }
}
function LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Accrual rate is required");
    \u0275\u0275elementEnd();
  }
}
function LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Maximum Accumulation is required");
    \u0275\u0275elementEnd();
  }
}
function LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Attachment type");
    \u0275\u0275elementEnd();
  }
}
function LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "An restrictions for the leave");
    \u0275\u0275elementEnd();
  }
}
function LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Description for the leave");
    \u0275\u0275elementEnd();
  }
}
function LeaveTypeComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function LeaveTypeComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createLeaveType());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11)(9, "mat-form-field", 12)(10, "mat-label");
    \u0275\u0275text(11, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 13);
    \u0275\u0275conditionalCreate(13, LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_13_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 11)(15, "mat-form-field", 12)(16, "mat-label");
    \u0275\u0275text(17, "Eligibility Criteria");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 14);
    \u0275\u0275conditionalCreate(19, LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_19_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 11)(21, "mat-form-field", 12)(22, "mat-label");
    \u0275\u0275text(23, "Duration");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "input", 15);
    \u0275\u0275conditionalCreate(25, LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_25_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 11)(27, "mat-form-field", 12)(28, "mat-label");
    \u0275\u0275text(29, "Is It Paid");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-select", 16)(31, "mat-option", 17);
    \u0275\u0275text(32, "Yes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "mat-option", 17);
    \u0275\u0275text(34, "No");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(35, LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_35_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 11)(37, "mat-form-field", 12)(38, "mat-label");
    \u0275\u0275text(39, "Is carry over allowed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "mat-select", 18)(41, "mat-option", 17);
    \u0275\u0275text(42, "Yes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "mat-option", 17);
    \u0275\u0275text(44, "No");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(45, LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_45_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 11)(47, "mat-form-field", 12)(48, "mat-label");
    \u0275\u0275text(49, "Accrual Rate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(50, "input", 19);
    \u0275\u0275conditionalCreate(51, LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_51_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 11)(53, "mat-form-field", 12)(54, "mat-label");
    \u0275\u0275text(55, "Maximum Accumulation");
    \u0275\u0275elementEnd();
    \u0275\u0275element(56, "input", 20);
    \u0275\u0275conditionalCreate(57, LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_57_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 11);
    \u0275\u0275element(59, "app-filtable-select-input", 21);
    \u0275\u0275conditionalCreate(60, LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_60_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "div", 22)(62, "mat-form-field", 12)(63, "mat-label");
    \u0275\u0275text(64, "Usage Restrictions");
    \u0275\u0275elementEnd();
    \u0275\u0275element(65, "textarea", 23);
    \u0275\u0275conditionalCreate(66, LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_66_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "div", 22)(68, "mat-form-field", 12)(69, "mat-label");
    \u0275\u0275text(70, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(71, "textarea", 24);
    \u0275\u0275conditionalCreate(72, LeaveTypeComponent_Conditional_3_Conditional_1_Conditional_72_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(73, "hr");
    \u0275\u0275elementStart(74, "mat-card-footer")(75, "div", 25)(76, "div", 26)(77, "button", 27)(78, "span", 28);
    \u0275\u0275element(79, "i", 29);
    \u0275\u0275text(80, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "button", 30);
    \u0275\u0275listener("click", function LeaveTypeComponent_Conditional_3_Conditional_1_Template_button_click_81_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(82, "span", 28);
    \u0275\u0275element(83, "i", 31);
    \u0275\u0275text(84, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_9_0;
    let tmp_12_0;
    let tmp_13_0;
    let tmp_14_0;
    let tmp_18_0;
    let tmp_19_0;
    let tmp_20_0;
    let tmp_21_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Leave Type" : "Edit Leave Type");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.leaveTypeForm);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.leaveTypeForm.get("name")) == null ? null : tmp_4_0.hasError("required")) ? 13 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.leaveTypeForm.get("eligibilityCriteria")) == null ? null : tmp_5_0.hasError("required")) ? 19 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_6_0 = ctx_r1.leaveTypeForm.get("duration")) == null ? null : tmp_6_0.hasError("required")) ? 25 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", false);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_9_0 = ctx_r1.leaveTypeForm.get("isPaid")) == null ? null : tmp_9_0.hasError("required")) ? 35 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", false);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_12_0 = ctx_r1.leaveTypeForm.get("carryoverAllowed")) == null ? null : tmp_12_0.hasError("required")) ? 45 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_13_0 = ctx_r1.leaveTypeForm.get("accrualRate")) == null ? null : tmp_13_0.hasError("required")) ? 51 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_14_0 = ctx_r1.leaveTypeForm.get("maximumAccumulation")) == null ? null : tmp_14_0.hasError("required")) ? 57 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", ctx_r1.leaveAttachments)("multiple", true)("dataDisplay", "documentName")("value", (tmp_18_0 = ctx_r1.leaveTypeForm.get("documentationRequirements")) == null ? null : tmp_18_0.value);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_19_0 = ctx_r1.leaveTypeForm.get("documentationRequirements")) == null ? null : tmp_19_0.hasError("required")) ? 60 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_20_0 = ctx_r1.leaveTypeForm.get("usageRestrictions")) == null ? null : tmp_20_0.hasError("required")) ? 66 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_21_0 = ctx_r1.leaveTypeForm.get("description")) == null ? null : tmp_21_0.hasError("required")) ? 72 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.leaveTypeForm.invalid);
  }
}
function LeaveTypeComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, LeaveTypeComponent_Conditional_3_Conditional_1_Template, 85, 21, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _LeaveTypeComponent = class _LeaveTypeComponent extends PaginationSearchAndSort {
  constructor(translateService, notificationService, dialog) {
    super();
    this.translateService = translateService;
    this.notificationService = notificationService;
    this.dialog = dialog;
    this.leaveTypeService = inject(LeaveTypeService);
    this.leaveAttachmentTypeService = inject(LeaveTypeAttachmentService);
    this.leaveAttachments = [];
    this.tableColumnHeaders = [
      { header: "Name", value: "name" },
      { header: "Accrual Rate", value: "accrualRate" },
      { header: "Maximum Accumulation", value: "maximumAccumulation" },
      { header: "Carryover Allowed", value: "carryoverAllowed", dataType: "boolean" },
      { header: "Is Paid", value: "isPaid", dataType: "boolean" },
      { header: "Duration", value: "duration" },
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
        label: "Active",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.deactivateLeaveType(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["category"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Leave Type",
      icon: "add_circle",
      modalId: "CREATELEAVETYPE",
      function: () => {
        this.openModal();
      }
    }];
    this.leaveTypeForm = this.formBuilder.group({
      name: ["", [Validators.required]],
      description: ["", [Validators.required]],
      eligibilityCriteria: ["", [Validators.required]],
      duration: ["", [Validators.required]],
      isPaid: ["", [Validators.required]],
      accrualRate: ["", [Validators.required]],
      maximumAccumulation: ["", [Validators.required]],
      carryoverAllowed: ["", [Validators.required]],
      usageRestrictions: ["", [Validators.required]],
      documentationRequirements: [[], [Validators.required]]
    });
  }
  ngOnInit() {
    this.loadLeaveAttachmentsTypeData();
    this.loadData();
    this.searchSubject.pipe(
      debounceTime(300),
      // Wait for 300ms after the last keystroke
      distinctUntilChanged()
      // Only emit if the current value is different from the last
    ).subscribe((searchText) => {
      this.searchQuery = searchText;
      this.pageIndex = 0;
      this.loadData();
    });
  }
  loadData() {
    this.leaveTypeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          name: item.name,
          isPaid: item.isPaid,
          accrualRate: item.accrualRate,
          maximumAccumulation: item.maximumAccumulation,
          carryoverAllowed: item.carryoverAllowed,
          active: item.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe({
      next: (data) => {
        this.tableData = data;
      },
      error: (error) => {
        console.error("Error loading data:", error);
        this.notificationService.error(this.translateService.instant("Error loading data"));
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  loadLeaveAttachmentsTypeData() {
    this.leaveAttachmentTypeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((attachmentTypes) => {
      if (attachmentTypes && attachmentTypes.content) {
        this.totalElements = attachmentTypes.totalElements;
        this.pageSize = attachmentTypes.size;
        this.pageIndex = attachmentTypes.number;
        return attachmentTypes.content.filter((item) => item.active).map((attachmentType) => ({
          id: attachmentType.id,
          documentName: attachmentType.documentName,
          required: attachmentType.required,
          active: attachmentType.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe({
      next: (data) => {
        this.leaveAttachments = data;
      },
      error: (error) => {
        console.error("Error loading data:", error);
        this.notificationService.error(this.translateService.instant("Error loading data"));
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  createLeaveType() {
    console.log(this.leaveTypeForm.value);
    if (!this.leaveTypeForm.valid) {
      this.notificationService.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.leaveTypeService.create(this.leaveTypeForm.value).subscribe({
      next: (leaveType) => {
        if (leaveType) {
          this.notificationService.success(this.translateService.instant("Leave type successfully created"));
        }
        this.loadData();
        this.closeModal();
      },
      error: (error) => {
        let errorMessage = this.translateService.instant(error.message);
        if (error.error && error.error.message) {
          errorMessage += `.${error.error.message} `;
        }
        this.notificationService.error(errorMessage);
      }
    });
  }
  openDeleteConfirmationDialog(id, title) {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: "400px",
      data: {
        title: this.translateService.instant("Are you sure?"),
        message: this.translateService.instant(`Delete ${title} `),
        confirmButtonText: this.translateService.instant("Delete"),
        cancelButtonText: this.translateService.instant("Cancel")
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.deleteLeaveType(id);
      }
    });
  }
  deleteLeaveType(id) {
    this.leaveTypeService.softDelete(id).subscribe((value) => {
      this.notificationService.success(this.translateService.instant("Leave type successfully deleted"));
      this.loadData();
    });
  }
  deactivateLeaveType(id, status) {
    this.leaveTypeService.activateOrDeactivate(id, status).subscribe({
      next: (leaveType) => {
        if (leaveType) {
          this.notificationService.success(this.translateService.instant("Leave Type successfully " + (leaveType.active ? "activated" : "deactivated")));
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobCategory.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating leave type: ${error.error.message} `;
        } else {
          errorMessage = `Error deactivating leave type`;
        }
        this.notificationService.error(errorMessage);
      }
    });
  }
  openModal(data) {
    this.modalOpen = true;
    this.leaveTypeForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.leaveTypeForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_LeaveTypeComponent.\u0275fac = function LeaveTypeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LeaveTypeComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(MatDialog));
};
_LeaveTypeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveTypeComponent, selectors: [["app-leave-type"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "Name", "formControlName", "name"], ["matInput", "", "placeholder", "Eligibility Criteria", "formControlName", "eligibilityCriteria"], ["type", "number", "matInput", "", "placeholder", "Duration", "formControlName", "duration"], ["formControlName", "isPaid"], [3, "value"], ["formControlName", "carryoverAllowed"], ["type", "number", "matInput", "", "placeholder", "Accrual Rate", "formControlName", "accrualRate"], ["type", "number", "matInput", "", "placeholder", "Maximum Accumulation", "formControlName", "maximumAccumulation"], ["selectLabel", "Required Documents", "formControlName", "documentationRequirements", 3, "data", "multiple", "dataDisplay", "value"], [1, "col-sm-12"], ["matInput", "", "placeholder", "Please enter description", "formControlName", "usageRestrictions"], ["matInput", "", "placeholder", "Please enter description", "formControlName", "description"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function LeaveTypeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function LeaveTypeComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function LeaveTypeComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function LeaveTypeComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, LeaveTypeComponent_Conditional_3_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Leave Type Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [
  CommonModule,
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NumberValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  FormGroupDirective,
  FormControlName,
  MatCardModule,
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatError,
  MatInputModule,
  MatInput,
  MatSelectModule,
  MatSelect,
  MatOption,
  MatCheckboxModule,
  MatButtonModule,
  MatIconModule,
  MatDialogModule,
  TranslateModule,
  BreadcrumbComponent,
  DataGridComponent,
  FiltableSelectInputComponent
], encapsulation: 2 });
var LeaveTypeComponent = _LeaveTypeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveTypeComponent, [{
    type: Component,
    args: [{ selector: "app-leave-type", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatCheckboxModule,
      MatButtonModule,
      MatIconModule,
      MatDialogModule,
      TranslateModule,
      BreadcrumbComponent,
      DataGridComponent,
      FiltableSelectInputComponent
    ], template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Leave Type Management'"></app-breadcrumb>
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
          <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Leave Type' : 'Edit Leave
            Type'}}</mat-card-title>
        </div>
      </mat-card-header>
      <form [formGroup]="leaveTypeForm" (ngSubmit)="createLeaveType()">
        <mat-card-content class="mat-mdc-card-content b-t-1">
          <div class="row">
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Name</mat-label>
                <input matInput placeholder="Name" formControlName="name" />
                @if (leaveTypeForm.get('name')?.hasError('required')) {
                <mat-error>Name is required</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Eligibility Criteria</mat-label>
                <input matInput placeholder="Eligibility Criteria" formControlName="eligibilityCriteria" />
                @if (leaveTypeForm.get('eligibilityCriteria')?.hasError('required')) {
                <mat-error>Eligibility Criteria is required</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Duration</mat-label>
                <input type="number" matInput placeholder="Duration" formControlName="duration" />
                @if (leaveTypeForm.get('duration')?.hasError('required')) {
                <mat-error>Duration is required</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Is It Paid</mat-label>
                <mat-select formControlName="isPaid">
                  <mat-option [value]="true">Yes</mat-option>
                  <mat-option [value]="false">No</mat-option>
                </mat-select>
                @if (leaveTypeForm.get('isPaid')?.hasError('required')) {
                <mat-error>Select if the leave is paid or not</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Is carry over allowed</mat-label>
                <mat-select formControlName="carryoverAllowed">
                  <mat-option [value]="true">Yes</mat-option>
                  <mat-option [value]="false">No</mat-option>
                </mat-select>
                @if (leaveTypeForm.get('carryoverAllowed')?.hasError('required')) {
                <mat-error>Select if the leave days can be carried over</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Accrual Rate</mat-label>
                <input type="number" matInput placeholder="Accrual Rate" formControlName="accrualRate" />
                @if (leaveTypeForm.get('accrualRate')?.hasError('required')) {
                <mat-error>Accrual rate is required</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Maximum Accumulation</mat-label>
                <input type="number" matInput placeholder="Maximum Accumulation"
                  formControlName="maximumAccumulation" />
                @if (leaveTypeForm.get('maximumAccumulation')?.hasError('required')) {
                <mat-error>Maximum Accumulation is required</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-6">
              <app-filtable-select-input [data]="leaveAttachments" [multiple]=true [dataDisplay]="'documentName'"
                [value]="leaveTypeForm.get('documentationRequirements')?.value" selectLabel="Required Documents"
                formControlName="documentationRequirements"></app-filtable-select-input>
              @if (leaveTypeForm.get('documentationRequirements')?.hasError('required')) {
              <mat-error>Attachment type</mat-error>
              }
            </div>
            <div class="col-sm-12">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Usage Restrictions</mat-label>
                <textarea matInput placeholder="Please enter description"
                  formControlName="usageRestrictions"></textarea>
                @if (leaveTypeForm.get('usageRestrictions')?.hasError('required')) {
                <mat-error>An restrictions for the leave</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-12">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Description</mat-label>
                <textarea matInput placeholder="Please enter description" formControlName="description"></textarea>
                @if (leaveTypeForm.get('description')?.hasError('required')) {
                <mat-error>Description for the leave</mat-error>
                }
              </mat-form-field>
            </div>
          </div>
        </mat-card-content>
        <hr>
        <mat-card-footer>
          <div class="row m-t-16">
            <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
              <button type="submit" [disabled]="leaveTypeForm.invalid" color="primary"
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
  }], () => [{ type: TranslateService }, { type: NotificationService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveTypeComponent, { className: "LeaveTypeComponent", filePath: "app/modules/human-resource/leave/leave-type/leave-type.component.ts", lineNumber: 53 });
})();

export {
  LeaveTypeComponent
};
//# sourceMappingURL=chunk-AQVGJ26G.js.map
