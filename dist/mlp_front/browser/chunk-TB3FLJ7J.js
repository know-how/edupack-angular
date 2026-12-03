import {
  RecruitmentApprovalStageService
} from "./chunk-KCD35LAD.js";
import {
  RowReorderTableComponent
} from "./chunk-LF6DGVR4.js";
import {
  EmployeeService
} from "./chunk-FREN7R2N.js";
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable
} from "./chunk-TJQGLHDT.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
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
  MatInput
} from "./chunk-DNT53SXW.js";
import {
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButton
} from "./chunk-XWLJ6UHY.js";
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
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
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
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/recruitment/approval-stage/approval-stage.component.ts
function ApprovalStageComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function ApprovalStageComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createRecruitmentApprovalStage());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11)(9, "mat-form-field", 12)(10, "mat-label");
    \u0275\u0275text(11, "Approval Stage Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 13);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(13, "hr");
    \u0275\u0275elementStart(14, "mat-card-footer")(15, "div", 14)(16, "div", 15)(17, "button", 16)(18, "span", 17);
    \u0275\u0275element(19, "i", 18);
    \u0275\u0275text(20, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "button", 19);
    \u0275\u0275listener("click", function ApprovalStageComponent_Conditional_3_Conditional_1_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(22, "span", 17);
    \u0275\u0275element(23, "i", 20);
    \u0275\u0275text(24, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Approval Stage" : "Edit Approval Stage ");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.approvalForm);
    \u0275\u0275advance(12);
    \u0275\u0275property("disabled", ctx_r1.approvalForm.invalid);
  }
}
function ApprovalStageComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, ApprovalStageComponent_Conditional_3_Conditional_1_Template, 25, 3, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
function ApprovalStageComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 21)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4, "Set Approval Stage Order");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function ApprovalStageComponent_Conditional_4_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createRecruitmentApprovalStage());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 22);
    \u0275\u0275element(9, "app-row-reorder-table");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(10, "hr");
    \u0275\u0275elementStart(11, "mat-card-footer")(12, "div", 14)(13, "div", 15)(14, "button", 16)(15, "span", 17);
    \u0275\u0275element(16, "i", 18);
    \u0275\u0275text(17, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "button", 19);
    \u0275\u0275listener("click", function ApprovalStageComponent_Conditional_4_Conditional_1_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(19, "span", 17);
    \u0275\u0275element(20, "i", 20);
    \u0275\u0275text(21, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.approvalForm);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r1.approvalForm.invalid);
  }
}
function ApprovalStageComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, ApprovalStageComponent_Conditional_4_Conditional_1_Template, 22, 2, "mat-card", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.priorityModal ? 1 : -1);
  }
}
function ApprovalStageComponent_Conditional_5_Conditional_1_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, " Approver ");
    \u0275\u0275elementEnd();
  }
}
function ApprovalStageComponent_Conditional_5_Conditional_1_td_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const approver_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", approver_r5.approver.firstname + " " + approver_r5.approver.lastname, " ");
  }
}
function ApprovalStageComponent_Conditional_5_Conditional_1_th_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, " Action ");
    \u0275\u0275elementEnd();
  }
}
function ApprovalStageComponent_Conditional_5_Conditional_1_td_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 36)(1, "button", 37);
    \u0275\u0275listener("click", function ApprovalStageComponent_Conditional_5_Conditional_1_td_27_Template_button_click_1_listener() {
      const approver_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeApprover(approver_r7));
    });
    \u0275\u0275element(2, "i", 38);
    \u0275\u0275text(3, " Remove ");
    \u0275\u0275elementEnd()();
  }
}
function ApprovalStageComponent_Conditional_5_Conditional_1_tr_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 39);
  }
}
function ApprovalStageComponent_Conditional_5_Conditional_1_tr_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 40);
  }
}
function ApprovalStageComponent_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 23)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4, "Add Approvers");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "mat-card-content", 9)(6, "div", 10)(7, "div", 11)(8, "form", 8);
    \u0275\u0275listener("ngSubmit", function ApprovalStageComponent_Conditional_5_Conditional_1_Template_form_ngSubmit_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addApprovers());
    });
    \u0275\u0275elementStart(9, "div", 10)(10, "div", 24);
    \u0275\u0275element(11, "app-filtable-select-input", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 26)(13, "button", 16)(14, "span", 17);
    \u0275\u0275element(15, "i", 18);
    \u0275\u0275text(16, " Save");
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(17, "div", 11)(18, "div", 27)(19, "h4");
    \u0275\u0275text(20, "Approvers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "table", 28);
    \u0275\u0275elementContainerStart(22, 29);
    \u0275\u0275template(23, ApprovalStageComponent_Conditional_5_Conditional_1_th_23_Template, 2, 0, "th", 30)(24, ApprovalStageComponent_Conditional_5_Conditional_1_td_24_Template, 2, 1, "td", 31);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(25, 32);
    \u0275\u0275template(26, ApprovalStageComponent_Conditional_5_Conditional_1_th_26_Template, 2, 0, "th", 30)(27, ApprovalStageComponent_Conditional_5_Conditional_1_td_27_Template, 4, 0, "td", 31);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(28, ApprovalStageComponent_Conditional_5_Conditional_1_tr_28_Template, 1, 0, "tr", 33)(29, ApprovalStageComponent_Conditional_5_Conditional_1_tr_29_Template, 1, 0, "tr", 34);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275element(30, "hr");
    \u0275\u0275elementStart(31, "mat-card-footer")(32, "div", 14)(33, "div", 15)(34, "button", 19);
    \u0275\u0275listener("click", function ApprovalStageComponent_Conditional_5_Conditional_1_Template_button_click_34_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(35, "span", 17);
    \u0275\u0275element(36, "i", 20);
    \u0275\u0275text(37, " Cancel");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275property("formGroup", ctx_r1.approversForm);
    \u0275\u0275advance(3);
    \u0275\u0275property("data", ctx_r1.employeeList)("dataDisplay", "name")("value", (tmp_5_0 = ctx_r1.approversForm.get("approvers")) == null ? null : tmp_5_0.value)("multiple", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.approversForm.invalid);
    \u0275\u0275advance(8);
    \u0275\u0275property("dataSource", ctx_r1.stageApprovers);
    \u0275\u0275advance(7);
    \u0275\u0275property("matHeaderRowDef", ctx_r1.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r1.displayedColumns);
  }
}
function ApprovalStageComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, ApprovalStageComponent_Conditional_5_Conditional_1_Template, 38, 9, "mat-card", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.appoverModalOpen ? 1 : -1);
  }
}
var _ApprovalStageComponent = class _ApprovalStageComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.recruitmentApprovalStageService = inject(RecruitmentApprovalStageService);
    this.employeeService = inject(EmployeeService);
    this.employeeList = [];
    this.selecteApprovers = [];
    this.stageApprovers = [];
    this.appoverModalOpen = false;
    this.priorityModal = false;
    this.displayedColumns = ["approver", "action"];
    this.tableColumnHeaders = [
      { header: "Name", value: "name" },
      { header: "Priority", value: "priority" },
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
        label: "Add Approvers",
        icon: "ti-id-badge",
        color: "accent",
        function: (data) => {
          this.openApproversModal(data);
        }
      },
      {
        label: "Active",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.deactivateRecruitmentApprovalStage(data["id"], data["active"]);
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
    this.createButton = [
      {
        label: "Change Priorities",
        icon: "ti-list",
        modalId: "ADDPRIORITY",
        function: () => {
          this.openPriorityModal();
        }
      },
      {
        label: "Add Approval Stage",
        icon: "add_circle",
        modalId: "CREATEAPPROVALSTAGE",
        function: () => {
          this.openModal();
        }
      }
    ];
    this.approvalForm = this.formBuilder.group({
      name: ["", [
        Validators.required
        /*, Validators.email*/
      ]]
    });
    this.approversForm = this.formBuilder.group({
      approvers: ["", [
        Validators.required
        /*, Validators.email*/
      ]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadEmployeeData();
  }
  onSearch(query) {
    this.searchQuery = query;
    this.pageIndex = 0;
    this.loadData();
  }
  loadData() {
    this.recruitmentApprovalStageService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        return pageData.content.map((approvalStage) => ({
          id: approvalStage.id,
          name: approvalStage.name,
          priority: approvalStage.priority,
          active: approvalStage.active,
          approvers: approvalStage.approvers || []
        }));
      } else {
        this.totalElements = 0;
        return [];
      }
    })).subscribe((data) => {
      this.tableData = data;
    });
  }
  loadEmployeeData() {
    this.employeeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((employee) => ({
          id: employee.id,
          name: employee.firstname + " " + employee.lastname
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe((data) => {
      this.employeeList = data;
    });
  }
  createRecruitmentApprovalStage() {
    if (!this.approvalForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.recruitmentApprovalStageService.create(this.approvalForm.value).subscribe({
      next: (recruitmentApprovalStage) => {
        if (recruitmentApprovalStage) {
          this.toastr.success(this.translateService.instant(`Recruitment approval stage successfully created `), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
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
  addApprovers() {
    this.selecteApprovers = [];
    if (!this.approversForm.valid) {
      this.toastr.error(this.translateService.instant("Please Select an approver"));
      return;
    }
    Object.values(this.approversForm.value).forEach((approver) => {
      if (approver && Array.isArray(approver)) {
        approver.forEach((singleApprover) => {
          this.selecteApprovers.push({
            approver: singleApprover,
            stage: this.stageId
          });
        });
      } else if (approver) {
        this.selecteApprovers.push({
          approver,
          stage: this.stageId
        });
      }
    });
    this.recruitmentApprovalStageService.addStageApprovers(this.selecteApprovers).subscribe({
      next: (jobCategory) => {
        if (jobCategory) {
          this.toastr.success(this.translateService.instant("Approvers successfully added to stage"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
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
  removeApprover(approver) {
    this.recruitmentApprovalStageService.removeStageApprover({ approver: approver.approver.id, stageId: this.stageId }).subscribe({
      next: (jobCategory) => {
        if (jobCategory) {
          this.toastr.success(this.translateService.instant("Recruitment approver successfully removed"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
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
  updateJobCategory() {
    if (!this.approvalForm.valid) {
      this.toastr.error(this.translateService.instant("Invalid form data"));
      return;
    }
    this.recruitmentApprovalStageService.update(this.approvalForm.value.id, this.approvalForm.value).subscribe({
      next: (approvalStage) => {
        if (approvalStage) {
          this.toastr.success(this.translateService.instant("Successfully updated recruitment approval stage"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("Failed to update recruitment approval stage.");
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
        this.deleteRecruitmentApprovalStage(id);
      }
    });
  }
  deleteRecruitmentApprovalStage(id) {
    this.recruitmentApprovalStageService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Recruitment approval stage successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateRecruitmentApprovalStage(id, status) {
    this.recruitmentApprovalStageService.activateOrDeactivate(id, status).subscribe({
      next: (approvalStage) => {
        if (approvalStage) {
          this.toastr.success(this.translateService.instant("Recruiement approval stage successfully " + (approvalStage.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobCategory.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating approval stage: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating approval stage`;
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
    this.approvalForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.approvalForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  openApproversModal(data) {
    this.appoverModalOpen = true;
    if (data) {
      this.stageApprovers = data["approvers"];
      this.stageId = data["id"];
    } else {
      this.toastr.error(this.translateService.instant("Failed to load stage")), void 0, {
        progressBar: true,
        positionClass: "toast-bottom-right"
      };
    }
  }
  openPriorityModal(data) {
    this.priorityModal = true;
    console.log("data");
  }
  handleOpenModal(modalId) {
    if (modalId === "CREATEAPPROVALSTAGE") {
      this.openModal();
    } else if (modalId === "ADDPRIORITY") {
      this.openPriorityModal();
    }
  }
  closeModal() {
    this.modalOpen = false;
    this.priorityModal = false;
    this.appoverModalOpen = false;
  }
};
_ApprovalStageComponent.\u0275fac = function ApprovalStageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ApprovalStageComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_ApprovalStageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ApprovalStageComponent, selectors: [["app-approval-stage"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 6, vars: 12, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "searchInput", "columnHeaders", "data", "actions", "createButton", "serverSideFiltering", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Approval stage name", "formControlName", "name"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", 2, "width", "749px"], [1, "col-md-12"], [1, "modal-lg", "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content"], [1, "col-md-8"], ["selectLabel", "Select Approvers", "formControlName", "approvers", 3, "data", "dataDisplay", "value", "multiple"], [1, "4"], [1, "table-responsive", "m-t-16"], ["mat-table", "", 1, "mat-elevation-z8", "styled-table", 3, "dataSource"], ["matColumnDef", "approver"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "action"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-raised-button", "", "color", "warn", 3, "click"], [1, "delete"], ["mat-header-row", ""], ["mat-row", ""]], template: function ApprovalStageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function ApprovalStageComponent_Template_app_data_grid_openCreateModal_2_listener($event) {
      return ctx.handleOpenModal($event);
    })("pageChange", function ApprovalStageComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function ApprovalStageComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function ApprovalStageComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearch($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ApprovalStageComponent_Conditional_3_Template, 2, 1, "div", 3);
    \u0275\u0275conditionalCreate(4, ApprovalStageComponent_Conditional_4_Template, 2, 1, "div", 3);
    \u0275\u0275conditionalCreate(5, ApprovalStageComponent_Conditional_5_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Recruitment Approval Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("serverSideFiltering", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.priorityModal ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.appoverModalOpen ? 5 : -1);
  }
}, dependencies: [BreadcrumbComponent, MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle, MatFormField, MatInput, MatLabel, DataGridComponent, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, FiltableSelectInputComponent, RowReorderTableComponent, MatTable, MatHeaderCell, MatHeaderRow, MatColumnDef, MatCell, MatRow, MatHeaderCellDef, MatCellDef, MatButton, MatHeaderRowDef, MatRowDef], encapsulation: 2 });
var ApprovalStageComponent = _ApprovalStageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ApprovalStageComponent, [{
    type: Component,
    args: [{ selector: "app-approval-stage", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Recruitment Approval Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" [serverSideFiltering]="true" (openCreateModal)="handleOpenModal($event)"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)" (searchInput)="onSearch($event)">
  </app-data-grid>

  @if (modalOpen) {
  <div class="modal">
    @if (modalOpen) {
    <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content">
      <mat-card-header class="mat-mdc-card-header">
        <div class="mat-mdc-card-header-text">
          <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Approval Stage' : 'Edit
            Approval Stage '}}</mat-card-title>
        </div>
      </mat-card-header>
      <form [formGroup]="approvalForm" (ngSubmit)="createRecruitmentApprovalStage()">
        <mat-card-content class="mat-mdc-card-content b-t-1">
          <div class="row">
            <div class="col-sm-12">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Approval Stage Name</mat-label>
                <input type="text" matInput placeholder="Approval stage name" formControlName="name" />
              </mat-form-field>
            </div>
          </div>
        </mat-card-content>
        <hr>
        <mat-card-footer>
          <div class="row m-t-16">
            <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
              <button type="submit" [disabled]="approvalForm.invalid" color="primary"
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

  @if (priorityModal) {
  <div class="modal">
    @if (priorityModal) {
    <mat-card style="width: 749px" class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content">
      <mat-card-header class="mat-mdc-card-header">
        <div class="mat-mdc-card-header-text">
          <mat-card-title class="mat-mdc-card-title m-b-0">Set Approval Stage Order</mat-card-title>
        </div>
      </mat-card-header>
      <form [formGroup]="approvalForm" (ngSubmit)="createRecruitmentApprovalStage()">
        <mat-card-content class="mat-mdc-card-content b-t-1">
          <div class="row">
            <div class="col-md-12">
              <app-row-reorder-table>
              </app-row-reorder-table>
            </div>
          </div>
        </mat-card-content>
        <hr>
        <mat-card-footer>
          <div class="row m-t-16">
            <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
              <button type="submit" [disabled]="approvalForm.invalid" color="primary"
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

  @if (appoverModalOpen) {
  <div class="modal">
    @if (appoverModalOpen) {
    <mat-card class="modal-lg mat-mdc-card mdc-card cardWithShadow theme-card modal-content">
      <mat-card-header class="mat-mdc-card-header">
        <div class="mat-mdc-card-header-text">
          <mat-card-title class="mat-mdc-card-title m-b-0">Add Approvers</mat-card-title>
        </div>
      </mat-card-header>
      <mat-card-content class="mat-mdc-card-content b-t-1">
        <div class="row">
          <div class="col-sm-12">
            <form [formGroup]="approversForm" (ngSubmit)="addApprovers()">
              <div class="row">
                <div class="col-md-8">
                  <app-filtable-select-input [data]="employeeList" [dataDisplay]="'name'"
                    [value]="approversForm.get('approvers')?.value" [multiple]=true selectLabel="Select Approvers"
                    formControlName="approvers"></app-filtable-select-input>
                </div>
                <div class="4">
                  <button type="submit" [disabled]="approversForm.invalid" color="primary"
                    mat-ripple-loader-class-name="mat-mdc-button-ripple"
                    class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                    <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
          <div class="col-sm-12 ">
            <div class="table-responsive m-t-16">
              <h4>Approvers</h4>
              <table mat-table [dataSource]="stageApprovers" class="mat-elevation-z8 styled-table">
                <ng-container matColumnDef="approver">
                  <th mat-header-cell *matHeaderCellDef> Approver </th>
                  <td mat-cell *matCellDef="let approver">
                    {{ approver.approver.firstname + ' ' + approver.approver.lastname }}
                  </td>
                </ng-container>
                <ng-container matColumnDef="action">
                  <th mat-header-cell *matHeaderCellDef> Action </th>
                  <td mat-cell *matCellDef="let approver">
                    <button mat-raised-button (click)="removeApprover(approver)" color="warn">
                      <i class="delete"></i> Remove
                    </button>
                  </td>
                </ng-container>
                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
              </table>
            </div>
          </div>
        </div>
      </mat-card-content>
      <hr>
      <mat-card-footer>
        <div class="row m-t-16">
          <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
            <button (click)="closeModal()" color="warn"
              class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base"
              mat-ripple-loader-class-name="mat-mdc-button-ripple">
              <span class="mdc-button__label"><i class="ti-close"></i> Cancel</span>
            </button>
          </div>
        </div>
      </mat-card-footer>
    </mat-card>
    }
  </div>
  }
</main>` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ApprovalStageComponent, { className: "ApprovalStageComponent", filePath: "app/modules/human-resource/recruitment/approval-stage/approval-stage.component.ts", lineNumber: 25 });
})();

export {
  ApprovalStageComponent
};
//# sourceMappingURL=chunk-TB3FLJ7J.js.map
