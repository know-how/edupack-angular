import {
  MatStep,
  MatStepper,
  MatStepperNext,
  MatStepperPrevious
} from "./chunk-EUHQMGS5.js";
import {
  PayrollComponentService,
  PayrollContributionService,
  PayrollDeductionService,
  PayrollItemService,
  PayrollPayGradeService,
  PayrollPayPeriodService,
  PayrollPayRateService,
  PayrollPayTaxService,
  PayrollTimeOffService,
  PayrollTimeOffTypeService
} from "./chunk-FF4FPQ67.js";
import {
  endDateGreaterThanStartDateValidator,
  greaterThanZeroValidator,
  maxGreaterThanMinValidator
} from "./chunk-ZSOJZIWS.js";
import {
  GradeService
} from "./chunk-XRSVWNGA.js";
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
  MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource
} from "./chunk-TJQGLHDT.js";
import {
  FinancialCurrencyService
} from "./chunk-JPDOF2VW.js";
import {
  MatProgressSpinner
} from "./chunk-DR3MZTGW.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  FormActionsComponent,
  FormCardComponent,
  FormSectionComponent
} from "./chunk-VZ7Z2SDX.js";
import {
  CalculationType,
  Cycle,
  PayRateType,
  PayRateTypeDisplay
} from "./chunk-UJYT5WS7.js";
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
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-4TVPANBN.js";
import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle
} from "./chunk-E5DGDBPR.js";
import {
  MatPaginator
} from "./chunk-2H3ZLDJU.js";
import {
  MatSelect
} from "./chunk-44SH5TOH.js";
import {
  MatCheckbox
} from "./chunk-EWTSTZMV.js";
import {
  MatInput
} from "./chunk-DNT53SXW.js";
import {
  MatError,
  MatFormField,
  MatHint,
  MatLabel,
  MatSuffix
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatIconButton
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon
} from "./chunk-O6HBRCDL.js";
import {
  DefaultValueAccessor,
  FormControlName,
  FormGroupDirective,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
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
  ActivatedRoute,
  Router,
  RouterModule
} from "./chunk-JQSNJEU4.js";
import {
  TitleCasePipe
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  Inject,
  Injectable,
  NgModule,
  Observable,
  Subject,
  ViewChild,
  catchError,
  debounceTime,
  distinctUntilChanged,
  inject,
  map,
  of,
  setClassMetadata,
  switchMap,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-K6SHDSEK.js";
import {
  __async,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/payroll/payroll.component.ts
var _PayrollComponent = class _PayrollComponent {
  ngOnInit() {
    throw new Error("Method not implemented.");
  }
};
_PayrollComponent.\u0275fac = function PayrollComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollComponent)();
};
_PayrollComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollComponent, selectors: [["app-payroll"]], standalone: false, decls: 2, vars: 0, template: function PayrollComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "payroll works!");
    \u0275\u0275elementEnd();
  }
}, encapsulation: 2 });
var PayrollComponent = _PayrollComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollComponent, [{
    type: Component,
    args: [{ selector: "app-payroll", standalone: false, template: "<p>payroll works!</p>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollComponent, { className: "PayrollComponent", filePath: "app/modules/human-resource/payroll/payroll.component.ts", lineNumber: 9 });
})();

// src/app/modules/human-resource/payroll/payroll-time-off-type/payroll-time-off-type.component.ts
function PayrollTimeOffTypeComponent_Conditional_3_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Name is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollTimeOffTypeComponent_Conditional_3_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Description for the leave");
    \u0275\u0275elementEnd();
  }
}
function PayrollTimeOffTypeComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function PayrollTimeOffTypeComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createPayrollTimeOff());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11)(9, "mat-form-field", 12)(10, "mat-label");
    \u0275\u0275text(11, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 13);
    \u0275\u0275conditionalCreate(13, PayrollTimeOffTypeComponent_Conditional_3_Conditional_1_Conditional_13_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 11)(15, "mat-form-field", 12)(16, "mat-label");
    \u0275\u0275text(17, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "textarea", 14);
    \u0275\u0275conditionalCreate(19, PayrollTimeOffTypeComponent_Conditional_3_Conditional_1_Conditional_19_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(20, "hr");
    \u0275\u0275elementStart(21, "mat-card-footer")(22, "div", 15)(23, "div", 11)(24, "button", 16)(25, "span", 17);
    \u0275\u0275element(26, "i", 18);
    \u0275\u0275text(27, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "button", 19);
    \u0275\u0275listener("click", function PayrollTimeOffTypeComponent_Conditional_3_Conditional_1_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(29, "span", 17);
    \u0275\u0275element(30, "i", 20);
    \u0275\u0275text(31, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Payroll Time Off Type" : "Edit Payroll Time Off Type");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.payrollTimeOffTypeForm);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.payrollTimeOffTypeForm.get("name")) == null ? null : tmp_4_0.hasError("required")) ? 13 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.payrollTimeOffTypeForm.get("description")) == null ? null : tmp_5_0.hasError("required")) ? 19 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.payrollTimeOffTypeForm.invalid);
  }
}
function PayrollTimeOffTypeComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, PayrollTimeOffTypeComponent_Conditional_3_Conditional_1_Template, 32, 5, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _PayrollTimeOffTypeComponent = class _PayrollTimeOffTypeComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.payrollTimeOffTypeService = inject(PayrollTimeOffTypeService);
    this.tableColumnHeaders = [
      { header: "Name", value: "name" },
      { header: "Description", value: "description" },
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
          this.deactivatePayrollTimeOff(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["name"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Payroll Time Off Type",
      icon: "add_circle",
      modalId: "CREATEPAYROLLTIMEOFFTYPE",
      function: () => {
        this.openModal();
      }
    }];
    this.payrollTimeOffTypeForm = this.formBuilder.group({
      name: ["", [Validators.required]],
      description: ["", [Validators.required]]
    });
  }
  ngOnInit() {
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
    this.payrollTimeOffTypeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      console.log(pageData);
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          name: item.name,
          description: item.description,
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
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  createPayrollTimeOff() {
    if (!this.payrollTimeOffTypeForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollTimeOffTypeService.create(this.payrollTimeOffTypeForm.value).subscribe({
      next: (payrollTimeOff) => {
        if (payrollTimeOff) {
          this.toastr.success(this.translateService.instant("Payroll time off successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
        this.closeModal();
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
        this.deletePayrollTimeOffType(id);
      }
    });
  }
  deletePayrollTimeOffType(id) {
    this.payrollTimeOffTypeService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Payroll Time off Type successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivatePayrollTimeOff(id, status) {
    this.payrollTimeOffTypeService.activateOrDeactivate(id, status).subscribe({
      next: (payrollTimeOff) => {
        if (payrollTimeOff) {
          this.toastr.success(this.translateService.instant("Payroll Time Off successfully " + (payrollTimeOff.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobCategory.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating payroll time off type: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating payroll time off type: ${error.error.message}`;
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
    this.payrollTimeOffTypeForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.payrollTimeOffTypeForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_PayrollTimeOffTypeComponent.\u0275fac = function PayrollTimeOffTypeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollTimeOffTypeComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_PayrollTimeOffTypeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollTimeOffTypeComponent, selectors: [["app-payroll-time-off"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "Name", "formControlName", "name"], ["matInput", "", "placeholder", "Please enter description", "formControlName", "description"], [1, "row", "justify-content-end"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function PayrollTimeOffTypeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function PayrollTimeOffTypeComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function PayrollTimeOffTypeComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function PayrollTimeOffTypeComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, PayrollTimeOffTypeComponent_Conditional_3_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Payroll Time Off Type");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [MatCardFooter, MatFormField, MatLabel, MatError, MatCardContent, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatCardTitle, MatCardHeader, MatCard, DataGridComponent, BreadcrumbComponent, MatInput], encapsulation: 2 });
var PayrollTimeOffTypeComponent = _PayrollTimeOffTypeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollTimeOffTypeComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-time-off", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Payroll Time Off Type'"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  </app-data-grid>

  @if (modalOpen) {
    <div class="modal">
      @if (modalOpen) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Payroll Time Off Type' : 'Edit Payroll Time Off Type'}}</mat-card-title>
            </div>
          </mat-card-header>
          <form [formGroup]="payrollTimeOffTypeForm" (ngSubmit)="createPayrollTimeOff()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <div class="row">
                <div class="col-sm-12">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Name</mat-label>
                    <input matInput placeholder="Name" formControlName="name" />
                    @if (payrollTimeOffTypeForm.get('name')?.hasError('required')) {
                      <mat-error>Name is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-12">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Description</mat-label>
                    <textarea matInput placeholder="Please enter description" formControlName="description"></textarea>
                    @if (payrollTimeOffTypeForm.get('description')?.hasError('required')) {
                      <mat-error>Description for the leave</mat-error>
                    }
                  </mat-form-field>
                </div>
              </div>
            </mat-card-content>
            <hr>
              <mat-card-footer>
                <div class="row justify-content-end">
                  <div class="col-sm-12">
                    <button type="submit" [disabled]="payrollTimeOffTypeForm.invalid" color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                      <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                    </button>
                    <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">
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
  </main>
` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollTimeOffTypeComponent, { className: "PayrollTimeOffTypeComponent", filePath: "app/modules/human-resource/payroll/payroll-time-off-type/payroll-time-off-type.component.ts", lineNumber: 24 });
})();

// src/app/modules/human-resource/payroll/payroll-pay-tax/payroll-pay-tax.component.ts
function PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Tax type is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Tax rate is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Tax Rate must be greater than 0 ");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Tax Rate cannot be greater than 1 ");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Minimum income is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Minimum Income cannot be less than 0 ");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Maximum income type is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Maximum Income must be greater than Minimum Income ");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayTaxComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function PayrollPayTaxComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createPayrollPayTax());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11)(9, "mat-form-field", 12)(10, "mat-label");
    \u0275\u0275text(11, "Tax Type");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 13);
    \u0275\u0275conditionalCreate(13, PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_13_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 11)(15, "mat-form-field", 12)(16, "mat-label");
    \u0275\u0275text(17, "Tax Rate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 14);
    \u0275\u0275conditionalCreate(19, PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_19_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(20, PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_20_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(21, PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_21_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 11)(23, "mat-form-field", 12)(24, "mat-label");
    \u0275\u0275text(25, "Minimum Income");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 15);
    \u0275\u0275conditionalCreate(27, PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_27_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(28, PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_28_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 11)(30, "mat-form-field", 12)(31, "mat-label");
    \u0275\u0275text(32, "Maximum Income");
    \u0275\u0275elementEnd();
    \u0275\u0275element(33, "input", 16);
    \u0275\u0275conditionalCreate(34, PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_34_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(35, PayrollPayTaxComponent_Conditional_3_Conditional_1_Conditional_35_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(36, "hr");
    \u0275\u0275elementStart(37, "mat-card-footer")(38, "div", 17)(39, "div", 18)(40, "button", 19)(41, "span", 20);
    \u0275\u0275element(42, "i", 21);
    \u0275\u0275text(43, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "button", 22);
    \u0275\u0275listener("click", function PayrollPayTaxComponent_Conditional_3_Conditional_1_Template_button_click_44_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(45, "span", 20);
    \u0275\u0275element(46, "i", 23);
    \u0275\u0275text(47, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_9_0;
    let tmp_10_0;
    let tmp_11_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Pay Tax Bracket" : "Edit Pay Tax Bracket");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.payrollPayTaxForm);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.payrollPayTaxForm.get("taxType")) == null ? null : tmp_4_0.hasError("required")) ? 13 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.payrollPayTaxForm.get("taxRate")) == null ? null : tmp_5_0.hasError("required")) ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_6_0 = ctx_r1.payrollPayTaxForm.get("taxRate")) == null ? null : tmp_6_0.hasError("notGreaterThanZero")) ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.payrollPayTaxForm.get("taxRate")) == null ? null : tmp_7_0.hasError("max")) ? 21 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.payrollPayTaxForm.get("minimumIncome")) == null ? null : tmp_8_0.hasError("required")) ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_9_0 = ctx_r1.payrollPayTaxForm.get("minimumIncome")) == null ? null : tmp_9_0.hasError("min")) ? 28 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_10_0 = ctx_r1.payrollPayTaxForm.get("maximumIncome")) == null ? null : tmp_10_0.hasError("required")) ? 34 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_11_0 = ctx_r1.payrollPayTaxForm.get("maximumIncome")) == null ? null : tmp_11_0.hasError("maxNotGreaterThanMin")) ? 35 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.payrollPayTaxForm.invalid);
  }
}
function PayrollPayTaxComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, PayrollPayTaxComponent_Conditional_3_Conditional_1_Template, 48, 11, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _PayrollPayTaxComponent = class _PayrollPayTaxComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.payrollPayTaxService = inject(PayrollPayTaxService);
    this.tableColumnHeaders = [
      { header: "Tax Type", value: "taxType" },
      { header: "Tax Rate", value: "taxRate" },
      { header: "Minimum Income", value: "minimumIncome" },
      { header: "Maximum Income", value: "maximumIncome" },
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
          this.deactivatePayrollPayTax(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["taxType"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Payroll Pay Tax",
      icon: "add_circle",
      modalId: "CREATEPAYROLLPAYTAX",
      function: () => {
        this.openModal();
      }
    }];
    this.payrollPayTaxForm = this.formBuilder.group({
      taxType: ["", [Validators.required]],
      // 1. minimumIncome: Required and must not be less than 0.
      minimumIncome: ["", [Validators.required, Validators.min(0)]],
      // 2. maximumIncome: Just required for now. The group validator will handle the rest.
      maximumIncome: ["", [Validators.required]],
      // 3. taxRate: Required, must be > 0 and <= 1.
      taxRate: ["", [
        Validators.required,
        greaterThanZeroValidator(),
        // Our custom validator for > 0
        Validators.max(1)
        // Built-in validator for max value
      ]]
    }, {
      // 4. Apply the cross-field validator to the entire group
      validators: maxGreaterThanMinValidator("minimumIncome", "maximumIncome")
    });
  }
  ngOnInit() {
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
    this.payrollPayTaxService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      console.log(pageData);
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          taxType: item.taxType,
          minimumIncome: item.minimumIncome,
          maximumIncome: item.maximumIncome,
          taxRate: item.taxRate,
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
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  createPayrollPayTax() {
    console.log(this.payrollPayTaxForm.value);
    if (!this.payrollPayTaxForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollPayTaxService.create(this.payrollPayTaxForm.value).subscribe({
      next: (payrollPayTax) => {
        if (payrollPayTax) {
          this.toastr.success(this.translateService.instant("Payroll pay tax successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
        this.closeModal();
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
        this.deletePayrollPayTax(id);
      }
    });
  }
  deletePayrollPayTax(id) {
    this.payrollPayTaxService.softDelete(id).subscribe(() => {
      this.toastr.success(this.translateService.instant("Payroll Pay Tax successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivatePayrollPayTax(id, status) {
    this.payrollPayTaxService.activateOrDeactivate(id, status).subscribe({
      next: (payrollPayTax) => {
        if (payrollPayTax) {
          this.toastr.success(this.translateService.instant("Payroll Pay Tax successfully " + (payrollPayTax.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobCategory.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating payroll pay tax: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating payroll pay tax: ${error.error.message}`;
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
    this.payrollPayTaxForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.payrollPayTaxForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_PayrollPayTaxComponent.\u0275fac = function PayrollPayTaxComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollPayTaxComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_PayrollPayTaxComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollPayTaxComponent, selectors: [["app-payroll-pay-tax"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "Tax Type", "formControlName", "taxType"], ["matInput", "", "type", "number", "min", "0", "max", "1", "placeholder", "Tax Rat eg 0.1 means 10%", "formControlName", "taxRate"], ["matInput", "", "type", "number", "min", "0", "placeholder", "Minimum Income", "formControlName", "minimumIncome"], ["matInput", "", "type", "number", "min", "0", "placeholder", "Maximum income", "formControlName", "maximumIncome"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function PayrollPayTaxComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function PayrollPayTaxComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function PayrollPayTaxComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function PayrollPayTaxComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, PayrollPayTaxComponent_Conditional_3_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Payroll Tax Bracket");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [MatCardFooter, MatFormField, MatLabel, MatError, MatCardContent, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, MaxValidator, FormGroupDirective, FormControlName, MatCardTitle, MatCardHeader, MatCard, DataGridComponent, BreadcrumbComponent, MatInput], encapsulation: 2 });
var PayrollPayTaxComponent = _PayrollPayTaxComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollPayTaxComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-pay-tax", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Payroll Tax Bracket'"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  </app-data-grid>

  @if (modalOpen) {
    <div class="modal">
      @if (modalOpen) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Pay Tax Bracket' : 'Edit Pay Tax Bracket'}}</mat-card-title>
            </div>
          </mat-card-header>
          <form [formGroup]="payrollPayTaxForm" (ngSubmit)="createPayrollPayTax()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <div class="row">
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Tax Type</mat-label>
                    <input matInput placeholder="Tax Type" formControlName="taxType" />
                    @if (payrollPayTaxForm.get('taxType')?.hasError('required')) {
                      <mat-error>Tax type is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Tax Rate</mat-label>
                    <input matInput type="number" min="0" max="1" placeholder="Tax Rat eg 0.1 means 10%" formControlName="taxRate" />
                    @if (payrollPayTaxForm.get('taxRate')?.hasError('required')) {
                      <mat-error>Tax rate is required</mat-error>
                    }
                    @if (payrollPayTaxForm.get('taxRate')?.hasError('notGreaterThanZero')) {
                      <mat-error>
                        Tax Rate must be greater than 0
                      </mat-error>
                    }
                    @if (payrollPayTaxForm.get('taxRate')?.hasError('max')) {
                      <mat-error>
                        Tax Rate cannot be greater than 1
                      </mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Minimum Income</mat-label>
                    <input matInput type="number" min="0" placeholder="Minimum Income" formControlName="minimumIncome" />
                    @if (payrollPayTaxForm.get('minimumIncome')?.hasError('required')) {
                      <mat-error>Minimum income is required</mat-error>
                    }
                    @if (payrollPayTaxForm.get('minimumIncome')?.hasError('min')) {
                      <mat-error>
                        Minimum Income cannot be less than 0
                      </mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Maximum Income</mat-label>
                    <input matInput type="number" min="0" placeholder="Maximum income" formControlName="maximumIncome" />
                    @if (payrollPayTaxForm.get('maximumIncome')?.hasError('required')) {
                      <mat-error>Maximum income type is required</mat-error>
                    }
                    @if (payrollPayTaxForm.get('maximumIncome')?.hasError('maxNotGreaterThanMin')) {
                      <mat-error>
                        Maximum Income must be greater than Minimum Income
                      </mat-error>
                    }
                  </mat-form-field>
                </div>
              </div>
            </mat-card-content>
            <hr>
              <mat-card-footer>
                <div class="row justify-content-end">
                  <div class="col-sm-12">
                    <button type="submit" [disabled]="payrollPayTaxForm.invalid"  color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                      <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                    </button>
                    <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">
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
  </main>
` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollPayTaxComponent, { className: "PayrollPayTaxComponent", filePath: "app/modules/human-resource/payroll/payroll-pay-tax/payroll-pay-tax.component.ts", lineNumber: 25 });
})();

// src/app/modules/human-resource/payroll/payroll-pay-rate/payroll-pay-rate.component.ts
function PayrollPayRateComponent_Conditional_3_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Pay Period is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayRateComponent_Conditional_3_Conditional_1_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const payType_r3 = ctx.$implicit;
    \u0275\u0275property("value", payType_r3.key)("title", payType_r3.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", payType_r3.key, " ");
  }
}
function PayrollPayRateComponent_Conditional_3_Conditional_1_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Pay rate type is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayRateComponent_Conditional_3_Conditional_1_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Pay rate is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayRateComponent_Conditional_3_Conditional_1_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Pay effective date is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayRateComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 5)(1, "mat-card-header", 6)(2, "div", 7)(3, "mat-card-title", 8);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 9);
    \u0275\u0275listener("ngSubmit", function PayrollPayRateComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createPayrollPayRate());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 10)(7, "div", 11)(8, "div", 12)(9, "mat-form-field", 13)(10, "mat-label");
    \u0275\u0275text(11, "Pay Period");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 14);
    \u0275\u0275conditionalCreate(13, PayrollPayRateComponent_Conditional_3_Conditional_1_Conditional_13_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 12)(15, "mat-form-field", 13)(16, "mat-label");
    \u0275\u0275text(17, "Pay Rate Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-select", 15);
    \u0275\u0275repeaterCreate(19, PayrollPayRateComponent_Conditional_3_Conditional_1_For_20_Template, 2, 3, "mat-option", 16, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, PayrollPayRateComponent_Conditional_3_Conditional_1_Conditional_21_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 12)(23, "mat-form-field", 13)(24, "mat-label");
    \u0275\u0275text(25, "Tax Rate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 17);
    \u0275\u0275conditionalCreate(27, PayrollPayRateComponent_Conditional_3_Conditional_1_Conditional_27_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 12);
    \u0275\u0275element(29, "app-filtable-select-input", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 12)(31, "mat-form-field", 13)(32, "mat-label");
    \u0275\u0275text(33, "Effective Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(34, "input", 19)(35, "mat-datepicker-toggle", 20)(36, "mat-datepicker", null, 0);
    \u0275\u0275conditionalCreate(38, PayrollPayRateComponent_Conditional_3_Conditional_1_Conditional_38_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(39, "hr");
    \u0275\u0275elementStart(40, "mat-card-footer")(41, "div", 21)(42, "div", 22)(43, "button", 23)(44, "span", 24);
    \u0275\u0275element(45, "i", 25);
    \u0275\u0275text(46, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "button", 26);
    \u0275\u0275listener("click", function PayrollPayRateComponent_Conditional_3_Conditional_1_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(48, "span", 24);
    \u0275\u0275element(49, "i", 27);
    \u0275\u0275text(50, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_11_0;
    let tmp_14_0;
    const openingDatepicker_r4 = \u0275\u0275reference(37);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Pay Rate" : "Edit Pay Rate");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.payrollPayRateForm);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.payrollPayRateForm.get("payPeriod")) == null ? null : tmp_5_0.hasError("required")) ? 13 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.payRateTypes);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.payrollPayRateForm.get("payType")) == null ? null : tmp_7_0.hasError("required")) ? 21 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.payrollPayRateForm.get("payRate")) == null ? null : tmp_8_0.hasError("required")) ? 27 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", ctx_r1.currencies)("dataDisplay", "code")("value", (tmp_11_0 = ctx_r1.payrollPayRateForm.get("currency")) == null ? null : tmp_11_0.value);
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", openingDatepicker_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", openingDatepicker_r4);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_14_0 = ctx_r1.payrollPayRateForm.get("effectiveDate")) == null ? null : tmp_14_0.hasError("required")) ? 38 : -1);
  }
}
function PayrollPayRateComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275conditionalCreate(1, PayrollPayRateComponent_Conditional_3_Conditional_1_Template, 51, 11, "mat-card", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _PayrollPayRateComponent = class _PayrollPayRateComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.payrollPayRateService = inject(PayrollPayRateService);
    this.financialCurrencyService = inject(FinancialCurrencyService);
    this.payrollPayPeriodService = inject(PayrollPayPeriodService);
    this.currencies = [];
    this.payPeriods = [];
    this.payRateTypes = [];
    this.selectedOptionId = null;
    this.tableColumnHeaders = [
      { header: "Effective Date", value: "effectiveDate" },
      { header: "Period", value: "payPeriod" },
      { header: "Rate", value: "payRate" },
      { header: "Currency", value: "currency" },
      { header: "Type", value: "payType" },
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
          this.deactivatePayrollPayRate(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["payType"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Payroll Pay Rate",
      icon: "add_circle",
      modalId: "CREATEPAYROLLPAYRATE",
      function: () => {
        this.openModal();
      }
    }];
    this.payrollPayRateForm = this.formBuilder.group({
      payPeriod: ["", [Validators.required]],
      effectiveDate: ["", [Validators.required]],
      payType: ["", [Validators.required]],
      currency: ["", [Validators.required]],
      payRate: ["", [Validators.required, Validators.min(0)]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadCurrencies();
    this.loadPayRatePeriod();
    this.payRateTypes = Object.keys(PayRateType).map((key) => ({
      key,
      value: PayRateTypeDisplay[key]
    }));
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
    this.payrollPayRateService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          payPeriod: item.payPeriod,
          effectiveDate: item.effectiveDate,
          payRate: item.payRate,
          payType: item.payType,
          currency: item?.currency?.name,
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
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  loadCurrencies() {
    return __async(this, null, function* () {
      this.financialCurrencyService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
        if (pageData && pageData.content) {
          this.totalElements = pageData.totalElements;
          this.pageSize = pageData.size;
          this.pageIndex = pageData.number;
          return pageData.content.filter((item) => item.active).map((item) => ({
            id: item.id,
            name: item.name,
            code: item.code
          }));
        } else {
          this.totalElements = 0;
          this.pageSize = 10;
          this.pageIndex = 0;
          return [];
        }
      })).subscribe({
        next: (data) => {
          this.currencies = data;
        },
        error: (error) => {
          console.error("Error loading data:", error);
          this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
            progressBar: true,
            positionClass: "toast-bottom-right"
          });
          this.tableData = [];
          this.totalElements = 0;
        }
      });
    });
  }
  loadPayRatePeriod() {
    return __async(this, null, function* () {
      this.payrollPayPeriodService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
        if (pageData && pageData.content) {
          this.totalElements = pageData.totalElements;
          this.pageSize = pageData.size;
          this.pageIndex = pageData.number;
          return pageData.content.filter((item) => item.active).map((item) => ({
            id: item.id,
            startDate: item.startDate,
            endDate: item.endDate,
            payDate: item.payDate,
            periodType: item.periodType
          }));
        } else {
          this.totalElements = 0;
          this.pageSize = 10;
          this.pageIndex = 0;
          return [];
        }
      })).subscribe({
        next: (data) => {
          this.payPeriods = data;
        },
        error: (error) => {
          console.error("Error loading data:", error);
          this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
            progressBar: true,
            positionClass: "toast-bottom-right"
          });
          this.tableData = [];
          this.totalElements = 0;
        }
      });
    });
  }
  createPayrollPayRate() {
    console.log(this.payrollPayRateForm.value);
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
        this.deletePayrollPayRate(id);
      }
    });
  }
  deletePayrollPayRate(id) {
    this.payrollPayRateService.softDelete(id).subscribe(() => {
      this.toastr.success(this.translateService.instant("Payroll Pay Tax successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivatePayrollPayRate(id, status) {
    this.payrollPayRateService.activateOrDeactivate(id, status).subscribe({
      next: (payrollPayRate) => {
        if (payrollPayRate) {
          this.toastr.success(this.translateService.instant("Payroll Pay Tax successfully " + (payrollPayRate.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobCategory.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating payroll pay rate: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating payroll pay rate: ${error.error.message}`;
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
    this.payrollPayRateForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.payrollPayRateForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_PayrollPayRateComponent.\u0275fac = function PayrollPayRateComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollPayRateComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_PayrollPayRateComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollPayRateComponent, selectors: [["app-payroll-pay-rate"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [["openingDatepicker", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "Pay Period", "formControlName", "payPeriod"], ["formControlName", "payType"], [3, "value", "title"], ["matInput", "", "type", "number", "min", "0", "placeholder", "Tax Rat eg 0.1 means 10%", "formControlName", "payRate"], ["selectLabel", "Currency", "formControlName", "currency", 3, "data", "dataDisplay", "value"], ["matInput", "", "placeholder", "Effective date", "formControlName", "effectiveDate", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function PayrollPayRateComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 1);
    \u0275\u0275element(1, "app-breadcrumb", 2);
    \u0275\u0275elementStart(2, "app-data-grid", 3);
    \u0275\u0275listener("openCreateModal", function PayrollPayRateComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function PayrollPayRateComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function PayrollPayRateComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, PayrollPayRateComponent_Conditional_3_Template, 2, 1, "div", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Payroll Pay Rate");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [MatCardFooter, MatFormField, MatDatepicker, MatDatepickerInput, MatLabel, MatError, MatCardContent, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, MatCardTitle, MatCardHeader, MatCard, DataGridComponent, BreadcrumbComponent, MatInput, FiltableSelectInputComponent, MatDatepickerToggle, MatSuffix, MatOption, MatSelect], encapsulation: 2 });
var PayrollPayRateComponent = _PayrollPayRateComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollPayRateComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-pay-rate", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Payroll Pay Rate'"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  </app-data-grid>

  @if (modalOpen) {
    <div class="modal">
      @if (modalOpen) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Pay Rate' : 'Edit Pay Rate'}}</mat-card-title>
            </div>
          </mat-card-header>
          <form [formGroup]="payrollPayRateForm" (ngSubmit)="createPayrollPayRate()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <div class="row">
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Pay Period</mat-label>
                    <input matInput placeholder="Pay Period" formControlName="payPeriod" />
                    @if (payrollPayRateForm.get('payPeriod')?.hasError('required')) {
                      <mat-error>Pay Period is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Pay Rate Type</mat-label>
                    <mat-select formControlName="payType">
                      @for (payType of payRateTypes; track payType) {
                        <mat-option [value]="payType.key" [title]="payType.value">
                          {{ payType.key }}
                        </mat-option>
                      }
                    </mat-select>
                    @if (payrollPayRateForm.get('payType')?.hasError('required')) {
                      <mat-error>Pay rate type is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Tax Rate</mat-label>
                    <input matInput type="number" min="0" placeholder="Tax Rat eg 0.1 means 10%" formControlName="payRate" />
                    @if (payrollPayRateForm.get('payRate')?.hasError('required')) {
                      <mat-error>Pay rate is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <app-filtable-select-input
                    [data]="currencies"
                    [dataDisplay]="'code'"
                    [value]="payrollPayRateForm.get('currency')?.value"
                    selectLabel ="Currency"
                    formControlName="currency"
                  ></app-filtable-select-input>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Effective Date</mat-label>
                    <input matInput [matDatepicker]="openingDatepicker" placeholder="Effective date" formControlName="effectiveDate" />
                    <mat-datepicker-toggle matSuffix [for]="openingDatepicker"></mat-datepicker-toggle>
                    <mat-datepicker #openingDatepicker></mat-datepicker>
                    @if (payrollPayRateForm.get('effectiveDate')?.hasError('required')) {
                      <mat-error>Pay effective date is required</mat-error>
                    }
                  </mat-form-field>
                </div>
              </div>
            </mat-card-content>
            <hr>
              <mat-card-footer>
                <div class="row justify-content-end">
                  <div class="col-sm-12">
                    <button type="submit"   color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                      <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                    </button>
                    <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">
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
  </main>
` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollPayRateComponent, { className: "PayrollPayRateComponent", filePath: "app/modules/human-resource/payroll/payroll-pay-rate/payroll-pay-rate.component.ts", lineNumber: 28 });
})();

// src/app/modules/human-resource/payroll/payroll-pay-period/payroll-pay-period.component.ts
function PayrollPayPeriodComponent_Conditional_3_Conditional_1_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cycle_r3 = ctx.$implicit;
    \u0275\u0275property("value", cycle_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cycle_r3, " ");
  }
}
function PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Pay Period Type is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Start Date is required ");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Start Date cannot be before today. ");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " End Date is required ");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " End Date must be on or after the Start Date. ");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Pay date is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayPeriodComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 7)(1, "mat-card-header", 8)(2, "div", 9)(3, "mat-card-title", 10);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 11);
    \u0275\u0275listener("ngSubmit", function PayrollPayPeriodComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createPayrollPayPeriod());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 12)(7, "div", 13)(8, "div", 14)(9, "mat-form-field", 15)(10, "mat-label");
    \u0275\u0275text(11, "Pay Period");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-select", 16);
    \u0275\u0275repeaterCreate(13, PayrollPayPeriodComponent_Conditional_3_Conditional_1_For_14_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_15_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 14)(17, "mat-form-field", 15)(18, "mat-label");
    \u0275\u0275text(19, "Start Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "input", 18)(21, "mat-datepicker-toggle", 19)(22, "mat-datepicker", null, 0);
    \u0275\u0275conditionalCreate(24, PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_24_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(25, PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_25_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 14)(27, "mat-form-field", 15)(28, "mat-label");
    \u0275\u0275text(29, "End Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(30, "input", 20)(31, "mat-datepicker-toggle", 19)(32, "mat-datepicker", null, 1);
    \u0275\u0275conditionalCreate(34, PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_34_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(35, PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_35_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 14)(37, "mat-form-field", 15)(38, "mat-label");
    \u0275\u0275text(39, "Period Pay Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(40, "input", 21)(41, "mat-datepicker-toggle", 19)(42, "mat-datepicker", null, 2);
    \u0275\u0275conditionalCreate(44, PayrollPayPeriodComponent_Conditional_3_Conditional_1_Conditional_44_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(45, "hr");
    \u0275\u0275elementStart(46, "mat-card-footer")(47, "div", 22)(48, "div", 23)(49, "button", 24)(50, "span", 25);
    \u0275\u0275element(51, "i", 26);
    \u0275\u0275text(52, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "button", 27);
    \u0275\u0275listener("click", function PayrollPayPeriodComponent_Conditional_3_Conditional_1_Template_button_click_53_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(54, "span", 25);
    \u0275\u0275element(55, "i", 28);
    \u0275\u0275text(56, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_11_0;
    let tmp_12_0;
    let tmp_15_0;
    let tmp_16_0;
    let tmp_19_0;
    const startDatePicker_r4 = \u0275\u0275reference(23);
    const endDatePicker_r5 = \u0275\u0275reference(33);
    const payDateDatepicker_r6 = \u0275\u0275reference(43);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Pay Period" : "Edit Pay Period");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.payrollPayPeriodForm);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r1.payRateCycles);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.payrollPayPeriodForm.get("periodType")) == null ? null : tmp_8_0.hasError("required")) ? 15 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", startDatePicker_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", startDatePicker_r4);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_11_0 = ctx_r1.payrollPayPeriodForm.get("startDate")) == null ? null : tmp_11_0.hasError("required")) ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_12_0 = ctx_r1.payrollPayPeriodForm.get("startDate")) == null ? null : tmp_12_0.hasError("startDateBeforeToday")) ? 25 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", endDatePicker_r5);
    \u0275\u0275advance();
    \u0275\u0275property("for", endDatePicker_r5);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_15_0 = ctx_r1.payrollPayPeriodForm.get("endDate")) == null ? null : tmp_15_0.hasError("required")) ? 34 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_16_0 = ctx_r1.payrollPayPeriodForm.get("endDate")) == null ? null : tmp_16_0.hasError("endDateNotGreaterThanStartDate")) ? 35 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", payDateDatepicker_r6);
    \u0275\u0275advance();
    \u0275\u0275property("for", payDateDatepicker_r6);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_19_0 = ctx_r1.payrollPayPeriodForm.get("payDate")) == null ? null : tmp_19_0.hasError("required")) ? 44 : -1);
  }
}
function PayrollPayPeriodComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275conditionalCreate(1, PayrollPayPeriodComponent_Conditional_3_Conditional_1_Template, 57, 14, "mat-card", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _PayrollPayPeriodComponent = class _PayrollPayPeriodComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.payrollPayPeriodService = inject(PayrollPayPeriodService);
    this.payRateCycles = [];
    this.tableColumnHeaders = [
      { header: "Period Type", value: "periodType" },
      { header: "Pay Date", value: "payDate" },
      { header: "Start Date", value: "startDate" },
      { header: "End Date", value: "endDate" },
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
          this.deactivatePayrollPayPeriod(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["payType"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Payroll Pay Period",
      icon: "add_circle",
      modalId: "CREATEPAYROLLPAYPERIOD",
      function: () => {
        this.openModal();
      }
    }];
    this.payrollPayPeriodForm = this.formBuilder.group({
      startDate: ["", [Validators.required]],
      endDate: ["", [Validators.required]],
      payDate: ["", [Validators.required]],
      periodType: ["", [Validators.required]]
    }, {
      // Apply cross-field validators to the FormGroup itself
      validators: endDateGreaterThanStartDateValidator("startDate", "endDate")
    });
    this.payrollPayPeriodForm.get("startDate")?.valueChanges.subscribe(() => {
      this.payrollPayPeriodForm.get("endDate")?.updateValueAndValidity({ emitEvent: false });
    });
  }
  ngOnInit() {
    this.loadData();
    this.payRateCycles = Object.values(Cycle).filter((key) => isNaN(Number(key)));
    console.log(this.payRateCycles);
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
    this.payrollPayPeriodService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          startDate: item.startDate,
          endDate: item.endDate,
          payDate: item.payDate,
          periodType: item.periodType,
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
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  createPayrollPayPeriod() {
    console.log(this.payrollPayPeriodForm.value);
    if (!this.payrollPayPeriodForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollPayPeriodService.create(this.payrollPayPeriodForm.value).subscribe({
      next: (payrollPayPeriod) => {
        if (payrollPayPeriod) {
          this.toastr.success(this.translateService.instant("Payroll period successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
        this.closeModal();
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
        this.deletePayrollPayPeriod(id);
      }
    });
  }
  deletePayrollPayPeriod(id) {
    this.payrollPayPeriodService.softDelete(id).subscribe(() => {
      this.toastr.success(this.translateService.instant("Payroll Pay Period successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivatePayrollPayPeriod(id, status) {
    this.payrollPayPeriodService.activateOrDeactivate(id, status).subscribe({
      next: (payrollPayPeriod) => {
        if (payrollPayPeriod) {
          this.toastr.success(this.translateService.instant("Payroll Pay Perion successfully " + (payrollPayPeriod.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobCategory.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating payroll pay period: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating payroll pay period: ${error.error.message}`;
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
    this.payrollPayPeriodForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.payrollPayPeriodForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_PayrollPayPeriodComponent.\u0275fac = function PayrollPayPeriodComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollPayPeriodComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_PayrollPayPeriodComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollPayPeriodComponent, selectors: [["app-payroll-pay-period"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [["startDatePicker", ""], ["endDatePicker", ""], ["payDateDatepicker", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["formControlName", "periodType"], [3, "value"], ["matInput", "", "placeholder", "Payroll Time Off start date", "formControlName", "startDate", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "placeholder", "Payroll Time Off End Date", "formControlName", "endDate", 3, "matDatepicker"], ["matInput", "", "placeholder", "Period Pay date", "formControlName", "payDate", 3, "matDatepicker"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function PayrollPayPeriodComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 3);
    \u0275\u0275element(1, "app-breadcrumb", 4);
    \u0275\u0275elementStart(2, "app-data-grid", 5);
    \u0275\u0275listener("openCreateModal", function PayrollPayPeriodComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function PayrollPayPeriodComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function PayrollPayPeriodComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, PayrollPayPeriodComponent_Conditional_3_Template, 2, 1, "div", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Payroll Pay Periods");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [MatCardFooter, MatFormField, MatDatepicker, MatDatepickerInput, MatLabel, MatError, MatCardContent, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatCardTitle, MatCardHeader, MatCard, DataGridComponent, BreadcrumbComponent, MatInput, MatDatepickerToggle, MatSuffix, MatOption, MatSelect], encapsulation: 2 });
var PayrollPayPeriodComponent = _PayrollPayPeriodComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollPayPeriodComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-pay-period", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Payroll Pay Periods'"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  </app-data-grid>

  @if (modalOpen) {
    <div class="modal">
      @if (modalOpen) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Pay Period' : 'Edit Pay Period'}}</mat-card-title>
            </div>
          </mat-card-header>
          <form [formGroup]="payrollPayPeriodForm" (ngSubmit)="createPayrollPayPeriod()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <div class="row">
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Pay Period</mat-label>
                    <mat-select formControlName="periodType">
                      @for (cycle of payRateCycles; track cycle) {
                        <mat-option [value]="cycle">
                          {{ cycle }}
                        </mat-option>
                      }
                    </mat-select>
                    @if (payrollPayPeriodForm.get('periodType')?.hasError('required')) {
                      <mat-error>Pay Period Type is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <!-- Start Date Field -->
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Start Date</mat-label>
                    <input
                      matInput
                      [matDatepicker]="startDatePicker"
                      placeholder="Payroll Time Off start date"
                      formControlName="startDate"
                      />
                      <!-- This toggle correctly points to 'startDatePicker' -->
                      <mat-datepicker-toggle matSuffix [for]="startDatePicker"></mat-datepicker-toggle>
                      <!-- This datepicker has a unique ID: #startDatePicker -->
                      <mat-datepicker #startDatePicker></mat-datepicker>
                      @if (payrollPayPeriodForm.get('startDate')?.hasError('required')) {
                        <mat-error>
                          Start Date is required
                        </mat-error>
                      }
                      @if (payrollPayPeriodForm.get('startDate')?.hasError('startDateBeforeToday')) {
                        <mat-error>
                          Start Date cannot be before today.
                        </mat-error>
                      }
                    </mat-form-field>
                  </div>
                  <!-- End Date Field -->
                  <div class="col-sm-6">
                    <mat-form-field appearance="outline" class="w-100" color="primary">
                      <mat-label>End Date</mat-label>
                      <input
                        matInput
                        [matDatepicker]="endDatePicker"
                        placeholder="Payroll Time Off End Date"
                        formControlName="endDate"
                        />
                        <!-- CORRECTED: This toggle now correctly points to 'endDatePicker' -->
                        <mat-datepicker-toggle matSuffix [for]="endDatePicker"></mat-datepicker-toggle>
                        <!-- CORRECTED: This datepicker now has its own unique ID: #endDatePicker -->
                        <mat-datepicker #endDatePicker></mat-datepicker>
                        @if (payrollPayPeriodForm.get('endDate')?.hasError('required')) {
                          <mat-error>
                            End Date is required
                          </mat-error>
                        }
                        @if (payrollPayPeriodForm.get('endDate')?.hasError('endDateNotGreaterThanStartDate')) {
                          <mat-error>
                            End Date must be on or after the Start Date.
                          </mat-error>
                        }
                      </mat-form-field>
                    </div>
                    <div class="col-sm-6">
                      <mat-form-field appearance="outline" class="w-100" color="primary">
                        <mat-label>Period Pay Date</mat-label>
                        <input matInput [matDatepicker]="payDateDatepicker" placeholder="Period Pay date" formControlName="payDate" />
                        <mat-datepicker-toggle matSuffix [for]="payDateDatepicker"></mat-datepicker-toggle>
                        <mat-datepicker #payDateDatepicker></mat-datepicker>
                        @if (payrollPayPeriodForm.get('payDate')?.hasError('required')) {
                          <mat-error>Pay date is required</mat-error>
                        }
                      </mat-form-field>
                    </div>
                  </div>
                </mat-card-content>
                <hr>
                  <mat-card-footer>
                    <div class="row justify-content-end">
                      <div class="col-sm-12">
                        <button type="submit"   color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                          <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                        </button>
                        <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">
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
      </main>
` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollPayPeriodComponent, { className: "PayrollPayPeriodComponent", filePath: "app/modules/human-resource/payroll/payroll-pay-period/payroll-pay-period.component.ts", lineNumber: 26 });
})();

// src/app/modules/human-resource/payroll/payroll-time-off/payroll-time-off.component.ts
function PayrollTimeOffComponent_Conditional_3_Conditional_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Duration is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollTimeOffComponent_Conditional_3_Conditional_1_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Start Date is required ");
    \u0275\u0275elementEnd();
  }
}
function PayrollTimeOffComponent_Conditional_3_Conditional_1_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Start Date cannot be before today. ");
    \u0275\u0275elementEnd();
  }
}
function PayrollTimeOffComponent_Conditional_3_Conditional_1_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " End Date is required ");
    \u0275\u0275elementEnd();
  }
}
function PayrollTimeOffComponent_Conditional_3_Conditional_1_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " End Date must be on or after the Start Date. ");
    \u0275\u0275elementEnd();
  }
}
function PayrollTimeOffComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 6)(1, "mat-card-header", 7)(2, "div", 8)(3, "mat-card-title", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 10);
    \u0275\u0275listener("ngSubmit", function PayrollTimeOffComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createPayrollTimeOff());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 11)(7, "div", 12)(8, "div", 13);
    \u0275\u0275element(9, "app-filtable-select-input", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 13)(11, "mat-form-field", 15)(12, "mat-label");
    \u0275\u0275text(13, "Duration");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 16);
    \u0275\u0275conditionalCreate(15, PayrollTimeOffComponent_Conditional_3_Conditional_1_Conditional_15_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 13)(17, "mat-form-field", 15)(18, "mat-label");
    \u0275\u0275text(19, "Start Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "input", 17)(21, "mat-datepicker-toggle", 18)(22, "mat-datepicker", null, 0);
    \u0275\u0275conditionalCreate(24, PayrollTimeOffComponent_Conditional_3_Conditional_1_Conditional_24_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(25, PayrollTimeOffComponent_Conditional_3_Conditional_1_Conditional_25_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 13)(27, "mat-form-field", 15)(28, "mat-label");
    \u0275\u0275text(29, "End Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(30, "input", 19)(31, "mat-datepicker-toggle", 18)(32, "mat-datepicker", null, 1);
    \u0275\u0275conditionalCreate(34, PayrollTimeOffComponent_Conditional_3_Conditional_1_Conditional_34_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(35, PayrollTimeOffComponent_Conditional_3_Conditional_1_Conditional_35_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(36, "hr");
    \u0275\u0275elementStart(37, "mat-card-footer")(38, "div", 20)(39, "div", 21)(40, "button", 22)(41, "span", 23);
    \u0275\u0275element(42, "i", 24);
    \u0275\u0275text(43, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "button", 25);
    \u0275\u0275listener("click", function PayrollTimeOffComponent_Conditional_3_Conditional_1_Template_button_click_44_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(45, "span", 23);
    \u0275\u0275element(46, "i", 26);
    \u0275\u0275text(47, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_9_0;
    let tmp_12_0;
    let tmp_13_0;
    let tmp_16_0;
    let tmp_17_0;
    const startDatePicker_r3 = \u0275\u0275reference(23);
    const endDatePicker_r4 = \u0275\u0275reference(33);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Payroll Time Off " : "Edit Payroll Time Off");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.payrollTimeOffForm);
    \u0275\u0275advance(4);
    \u0275\u0275property("data", ctx_r1.timeOffTypes)("dataDisplay", "name")("value", (tmp_8_0 = ctx_r1.payrollTimeOffForm.get("timeOffType")) == null ? null : tmp_8_0.value);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_9_0 = ctx_r1.payrollTimeOffForm.get("duration")) == null ? null : tmp_9_0.hasError("required")) ? 15 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", startDatePicker_r3);
    \u0275\u0275advance();
    \u0275\u0275property("for", startDatePicker_r3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_12_0 = ctx_r1.payrollTimeOffForm.get("startDate")) == null ? null : tmp_12_0.hasError("required")) ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_13_0 = ctx_r1.payrollTimeOffForm.get("startDate")) == null ? null : tmp_13_0.hasError("startDateBeforeToday")) ? 25 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", endDatePicker_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", endDatePicker_r4);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_16_0 = ctx_r1.payrollTimeOffForm.get("endDate")) == null ? null : tmp_16_0.hasError("required")) ? 34 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_17_0 = ctx_r1.payrollTimeOffForm.get("endDate")) == null ? null : tmp_17_0.hasError("endDateNotGreaterThanStartDate")) ? 35 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.payrollTimeOffForm.invalid);
  }
}
function PayrollTimeOffComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275conditionalCreate(1, PayrollTimeOffComponent_Conditional_3_Conditional_1_Template, 48, 15, "mat-card", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _PayrollTimeOffComponent = class _PayrollTimeOffComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.payrollTimeOffService = inject(PayrollTimeOffService);
    this.payrollTimeOffTypeService = inject(PayrollTimeOffTypeService);
    this.employeeService = inject(EmployeeService);
    this.timeOffTypes = [];
    this.tableColumnHeaders = [
      { header: "Time Off Type", value: "timeOffType" },
      { header: "Duration", value: "duration" },
      { header: "Start Date", value: "startDate" },
      { header: "End Date", value: "endDate" },
      { header: "Status", value: "active" }
    ];
    this.tableActions = [
      {
        label: "Add Employees",
        icon: "group_add",
        color: "accent",
        function: (data) => {
          this.openAddEmployeesModal(data);
        }
      },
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
          this.deactivatePayrollTimeOff(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["name"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Payroll Time Off ",
      icon: "add_circle",
      modalId: "CREATEPAYROLLTIMEOFF",
      function: () => {
        this.openModal();
      }
    }];
    this.payrollTimeOffForm = this.formBuilder.group({
      timeOffTypeId: ["", [Validators.required]],
      startDate: ["", [Validators.required]],
      endDate: ["", [Validators.required]],
      duration: ["", [Validators.required]]
    }, {
      // Apply cross-field validators to the FormGroup itself
      validators: endDateGreaterThanStartDateValidator("startDate", "endDate")
    });
    this.payrollTimeOffForm.get("startDate")?.valueChanges.subscribe(() => {
      this.payrollTimeOffForm.get("endDate")?.updateValueAndValidity({ emitEvent: false });
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadPayrollTimeOffTypes();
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
    this.payrollTimeOffService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          startDate: item.startDate,
          timeOffType: item.timeOffType?.name,
          endDate: item.endDate,
          duration: item.duration,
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
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  loadPayrollTimeOffTypes() {
    this.payrollTimeOffTypeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.filter((item) => item.active).map((item) => ({
          id: item.id,
          name: item.name,
          description: item.description
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe({
      next: (data) => {
        this.timeOffTypes = data;
      },
      error: (error) => {
        console.error("Error loading data:", error);
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  createPayrollTimeOff() {
    console.log(this.payrollTimeOffForm.value);
    debugger;
    if (!this.payrollTimeOffForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollTimeOffService.create(this.payrollTimeOffForm.value).subscribe({
      next: (payrollTimeOff) => {
        if (payrollTimeOff) {
          this.toastr.success(this.translateService.instant("Payroll time off successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
        this.closeModal();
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
        this.deletePayrollTimeOff(id);
      }
    });
  }
  deletePayrollTimeOff(id) {
    this.payrollTimeOffService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Payroll Time off  successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivatePayrollTimeOff(id, status) {
    this.payrollTimeOffService.activateOrDeactivate(id, status).subscribe({
      next: (payrollTimeOff) => {
        if (payrollTimeOff) {
          this.toastr.success(this.translateService.instant("Payroll Time Off successfully " + (payrollTimeOff.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobCategory.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating payroll time off type: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating payroll time off type: ${error.error.message}`;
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
    this.payrollTimeOffForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.payrollTimeOffForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  openAddEmployeesModal(payrollTimeOffData) {
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_PayrollTimeOffComponent.\u0275fac = function PayrollTimeOffComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollTimeOffComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_PayrollTimeOffComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollTimeOffComponent, selectors: [["app-payroll-time-off"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [["startDatePicker", ""], ["endDatePicker", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-6"], ["selectLabel", "Payroll Pay Off Time Type", "formControlName", "timeOffTypeId", 3, "data", "dataDisplay", "value"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "Duration", "formControlName", "duration"], ["matInput", "", "placeholder", "Payroll Time Off start date", "formControlName", "startDate", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "placeholder", "Payroll Time Off End Date", "formControlName", "endDate", 3, "matDatepicker"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function PayrollTimeOffComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 2);
    \u0275\u0275element(1, "app-breadcrumb", 3);
    \u0275\u0275elementStart(2, "app-data-grid", 4);
    \u0275\u0275listener("openCreateModal", function PayrollTimeOffComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function PayrollTimeOffComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function PayrollTimeOffComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, PayrollTimeOffComponent_Conditional_3_Template, 2, 1, "div", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Payroll Time Off ");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [MatCardFooter, MatFormField, MatDatepicker, MatDatepickerInput, MatLabel, MatError, MatCardContent, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatCardTitle, MatCardHeader, MatCard, DataGridComponent, BreadcrumbComponent, MatInput, FiltableSelectInputComponent, MatDatepickerToggle, MatSuffix], encapsulation: 2 });
var PayrollTimeOffComponent = _PayrollTimeOffComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollTimeOffComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-time-off", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Payroll Time Off '"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  </app-data-grid>

  @if (modalOpen) {
    <div class="modal">
      @if (modalOpen) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Payroll Time Off ' : 'Edit Payroll Time Off'}}</mat-card-title>
            </div>
          </mat-card-header>
          <form [formGroup]="payrollTimeOffForm" (ngSubmit)="createPayrollTimeOff()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <div class="row">
                <div class="col-sm-6">
                  <app-filtable-select-input
                    [data]="timeOffTypes"
                    [dataDisplay]="'name'"
                    [value]="payrollTimeOffForm.get('timeOffType')?.value"
                    selectLabel ="Payroll Pay Off Time Type"
                    formControlName="timeOffTypeId">
                  </app-filtable-select-input>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Duration</mat-label>
                    <input matInput placeholder="Duration" formControlName="duration" />
                    @if (payrollTimeOffForm.get('duration')?.hasError('required')) {
                      <mat-error>Duration is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <!-- Start Date Field -->
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Start Date</mat-label>
                    <input
                      matInput
                      [matDatepicker]="startDatePicker"
                      placeholder="Payroll Time Off start date"
                      formControlName="startDate"
                      />
                      <!-- This toggle correctly points to 'startDatePicker' -->
                      <mat-datepicker-toggle matSuffix [for]="startDatePicker"></mat-datepicker-toggle>
                      <!-- This datepicker has a unique ID: #startDatePicker -->
                      <mat-datepicker #startDatePicker></mat-datepicker>
                      @if (payrollTimeOffForm.get('startDate')?.hasError('required')) {
                        <mat-error>
                          Start Date is required
                        </mat-error>
                      }
                      @if (payrollTimeOffForm.get('startDate')?.hasError('startDateBeforeToday')) {
                        <mat-error>
                          Start Date cannot be before today.
                        </mat-error>
                      }
                    </mat-form-field>
                  </div>
                  <!-- End Date Field -->
                  <div class="col-sm-6">
                    <mat-form-field appearance="outline" class="w-100" color="primary">
                      <mat-label>End Date</mat-label>
                      <input
                        matInput
                        [matDatepicker]="endDatePicker"
                        placeholder="Payroll Time Off End Date"
                        formControlName="endDate"
                        />
                        <!-- CORRECTED: This toggle now correctly points to 'endDatePicker' -->
                        <mat-datepicker-toggle matSuffix [for]="endDatePicker"></mat-datepicker-toggle>
                        <!-- CORRECTED: This datepicker now has its own unique ID: #endDatePicker -->
                        <mat-datepicker #endDatePicker></mat-datepicker>
                        @if (payrollTimeOffForm.get('endDate')?.hasError('required')) {
                          <mat-error>
                            End Date is required
                          </mat-error>
                        }
                        @if (payrollTimeOffForm.get('endDate')?.hasError('endDateNotGreaterThanStartDate')) {
                          <mat-error>
                            End Date must be on or after the Start Date.
                          </mat-error>
                        }
                      </mat-form-field>
                    </div>
                  </div>
                </mat-card-content>
                <hr>
                  <mat-card-footer>
                    <div class="row justify-content-end">
                      <div class="col-sm-12">
                        <button type="submit" [disabled]="payrollTimeOffForm.invalid" color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                          <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                        </button>
                        <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">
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
      </main>
` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollTimeOffComponent, { className: "PayrollTimeOffComponent", filePath: "app/modules/human-resource/payroll/payroll-time-off/payroll-time-off.component.ts", lineNumber: 35 });
})();

// src/app/modules/human-resource/payroll/payroll-contribution-deduction-add-employee/payroll-contribution-deduction-add-employees.component.ts
var _c0 = () => [5, 10, 25, 50];
function PayrollContributionDeductionAddEmployeesComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "mat-spinner", 10);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading employees...");
    \u0275\u0275elementEnd()();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 46)(1, "mat-checkbox", 47);
    \u0275\u0275listener("change", function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_14_Template_mat_checkbox_change_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleAllOnPage($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isAllOnPageSelected())("indeterminate", ctx_r1.isAnyOnPageSelected() && !ctx_r1.isAllOnPageSelected());
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 48)(1, "mat-checkbox", 49);
    \u0275\u0275listener("change", function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_15_Template_mat_checkbox_change_1_listener($event) {
      const row_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleEmployee($event, row_r5));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isEmployeeSelected(row_r5));
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 46);
    \u0275\u0275text(1, " EC Number ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.ecnumber, " ");
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 46);
    \u0275\u0275text(1, " Name ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r7.name, " ");
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 46);
    \u0275\u0275text(1, " Job Title ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r8.jobTitle, " ");
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 46);
    \u0275\u0275text(1, " Department ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r9.department, " ");
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 46);
    \u0275\u0275text(1, "Sub Department ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r10.subDepartment, " ");
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 46);
    \u0275\u0275text(1, "Section ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r11.section, " ");
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 46);
    \u0275\u0275text(1, "Grade ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r12.grade, " ");
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_tr_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 50);
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_tr_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 51);
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_tr_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 52)(1, "td", 53);
    \u0275\u0275text(2, "No employees found.");
    \u0275\u0275elementEnd()();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Component type is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Amount is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Amount cannot be negative");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_68_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Amount cannot be negative");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "mat-form-field", 14)(2, "mat-label");
    \u0275\u0275text(3, "Company Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 54);
    \u0275\u0275elementStart(5, "mat-icon", 16);
    \u0275\u0275text(6, "attach_money");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_68_Conditional_7_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.assignmentForm.get("companyAmount")) == null ? null : tmp_4_0.hasError("min")) ? 7 : -1);
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Start date is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_82_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "End date must be after start date");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "mat-form-field", 14)(2, "mat-label");
    \u0275\u0275text(3, "End Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 55)(5, "mat-datepicker-toggle", 44)(6, "mat-datepicker", null, 2);
    \u0275\u0275conditionalCreate(8, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_82_Conditional_8_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const endDatePicker_r13 = \u0275\u0275reference(7);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("matDatepicker", endDatePicker_r13);
    \u0275\u0275advance();
    \u0275\u0275property("for", endDatePicker_r13);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.assignmentForm.hasError("endDateNotGreaterThanStartDate", "endDate") ? 8 : -1);
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-stepper", 7, 0)(2, "mat-step", 11)(3, "div", 12)(4, "div", 13)(5, "mat-form-field", 14)(6, "mat-label");
    \u0275\u0275text(7, "Search employees...");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 15);
    \u0275\u0275listener("keyup", function PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Template_input_keyup_8_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyFilter($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-icon", 16);
    \u0275\u0275text(10, "search");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(11, "div", 17)(12, "table", 18);
    \u0275\u0275elementContainerStart(13, 19);
    \u0275\u0275template(14, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_14_Template, 2, 2, "th", 20)(15, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_15_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 22);
    \u0275\u0275template(17, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_17_Template, 2, 0, "th", 20)(18, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_18_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 23);
    \u0275\u0275template(20, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_20_Template, 2, 0, "th", 20)(21, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_21_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(22, 24);
    \u0275\u0275template(23, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_23_Template, 2, 0, "th", 20)(24, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_24_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(25, 25);
    \u0275\u0275template(26, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_26_Template, 2, 0, "th", 20)(27, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_27_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(28, 26);
    \u0275\u0275template(29, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_29_Template, 2, 0, "th", 20)(30, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_30_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(31, 27);
    \u0275\u0275template(32, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_32_Template, 2, 0, "th", 20)(33, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_33_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(34, 28);
    \u0275\u0275template(35, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_th_35_Template, 2, 0, "th", 20)(36, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_td_36_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(37, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_tr_37_Template, 1, 0, "tr", 29)(38, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_tr_38_Template, 1, 0, "tr", 30)(39, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_tr_39_Template, 3, 0, "tr", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275element(40, "mat-paginator", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "p", 33);
    \u0275\u0275text(42, "Total employees selected: ");
    \u0275\u0275elementStart(43, "strong");
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "mat-step", 34)(46, "form", 35)(47, "div", 36)(48, "div", 37)(49, "mat-form-field", 14)(50, "mat-label");
    \u0275\u0275text(51, "Component Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "mat-select", 38)(53, "mat-option", 39);
    \u0275\u0275text(54, "Contribution");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "mat-option", 40);
    \u0275\u0275text(56, "Deduction");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(57, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_57_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 37)(59, "mat-form-field", 14)(60, "mat-label");
    \u0275\u0275text(61, "Employee Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275element(62, "input", 41);
    \u0275\u0275elementStart(63, "mat-icon", 16);
    \u0275\u0275text(64, "attach_money");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(65, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_65_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(66, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_66_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(67, "div", 36);
    \u0275\u0275conditionalCreate(68, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_68_Template, 8, 1, "div", 37);
    \u0275\u0275elementStart(69, "div", 37)(70, "mat-checkbox", 42);
    \u0275\u0275text(71, "Is this a recurring payment?");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(72, "div", 36)(73, "div", 37)(74, "mat-form-field", 14)(75, "mat-label");
    \u0275\u0275text(76, "Start Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(77, "input", 43)(78, "mat-datepicker-toggle", 44)(79, "mat-datepicker", null, 1);
    \u0275\u0275conditionalCreate(81, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_81_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(82, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Conditional_82_Template, 9, 3, "div", 37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "p", 45);
    \u0275\u0275text(84, "These details will be applied to all ");
    \u0275\u0275elementStart(85, "strong");
    \u0275\u0275text(86);
    \u0275\u0275elementEnd();
    \u0275\u0275text(87, " selected employees.");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_11_0;
    let tmp_12_0;
    let tmp_13_0;
    let tmp_14_0;
    let tmp_17_0;
    let tmp_18_0;
    const startDatePicker_r14 = \u0275\u0275reference(80);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("completed", ctx_r1.isSelectionComplete());
    \u0275\u0275advance(10);
    \u0275\u0275property("dataSource", ctx_r1.dataSource);
    \u0275\u0275advance(25);
    \u0275\u0275property("matHeaderRowDef", ctx_r1.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r1.displayedColumns);
    \u0275\u0275advance(2);
    \u0275\u0275property("pageSizeOptions", \u0275\u0275pureFunction0(17, _c0));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.selectedEmployees.length);
    \u0275\u0275advance();
    \u0275\u0275property("stepControl", ctx_r1.assignmentForm);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.assignmentForm);
    \u0275\u0275advance(11);
    \u0275\u0275conditional(((tmp_11_0 = ctx_r1.assignmentForm.get("componentType")) == null ? null : tmp_11_0.hasError("required")) ? 57 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_12_0 = ctx_r1.assignmentForm.get("amount")) == null ? null : tmp_12_0.hasError("required")) ? 65 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_13_0 = ctx_r1.assignmentForm.get("amount")) == null ? null : tmp_13_0.hasError("min")) ? 66 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_14_0 = ctx_r1.assignmentForm.get("componentType")) == null ? null : tmp_14_0.value) === "contributions" ? 68 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275property("matDatepicker", startDatePicker_r14);
    \u0275\u0275advance();
    \u0275\u0275property("for", startDatePicker_r14);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_17_0 = ctx_r1.assignmentForm.get("startDate")) == null ? null : tmp_17_0.hasError("required")) ? 81 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!((tmp_18_0 = ctx_r1.assignmentForm.get("isRecurring")) == null ? null : tmp_18_0.value) ? 82 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.selectedEmployees.length);
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 56);
    \u0275\u0275text(1, "Back");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275text(1, "Next");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", !ctx_r1.isSelectionComplete());
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function PayrollContributionDeductionAddEmployeesComponent_Conditional_12_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmAssignment());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Assign ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.assignmentForm.invalid);
  }
}
function PayrollContributionDeductionAddEmployeesComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PayrollContributionDeductionAddEmployeesComponent_Conditional_12_Conditional_0_Template, 2, 0, "button", 56);
    \u0275\u0275conditionalCreate(1, PayrollContributionDeductionAddEmployeesComponent_Conditional_12_Conditional_1_Template, 2, 1, "button", 57);
    \u0275\u0275conditionalCreate(2, PayrollContributionDeductionAddEmployeesComponent_Conditional_12_Conditional_2_Template, 4, 1, "button", 58);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.stepper.selectedIndex > 0 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.stepper.selectedIndex === 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.stepper.selectedIndex === 1 ? 2 : -1);
  }
}
var _PayrollContributionDeductionAddEmployeesComponent = class _PayrollContributionDeductionAddEmployeesComponent extends PaginationSearchAndSort {
  constructor(data) {
    super();
    this.data = data;
    this.dialogRef = inject(MatDialogRef);
    this.employeeService = inject(EmployeeService);
    this.dataSource = new MatTableDataSource([]);
    this.selectedEmployees = [];
    this.isLoading = true;
    this.displayedColumns = ["select", "ecnumber", "name", "department", "subDepartment", "section", "jobTitle", "grade"];
    this.assignmentForm = this.formBuilder.group({
      amount: [null, [Validators.required, Validators.min(0)]],
      companyAmount: [null, [Validators.min(0)]],
      componentType: [null, [Validators.required]],
      startDate: [/* @__PURE__ */ new Date(), [Validators.required]],
      endDate: [null],
      isRecurring: [false]
    }, {
      validators: endDateGreaterThanStartDateValidator("startDate", "endDate")
    });
  }
  ngOnInit() {
    this.fetchUnassignedEmployees();
    this.searchSubject.pipe(debounceTime(300), distinctUntilChanged()).subscribe((searchText) => {
      this.searchQuery = searchText;
      this.pageIndex = 0;
      this.fetchUnassignedEmployees();
    });
  }
  // This method correctly triggers the search by pushing to the INHERITED 'searchSubject'
  applyFilter(event) {
    const filterValue = event.target.value;
    this.searchSubject.next(filterValue);
  }
  fetchUnassignedEmployees() {
    this.isLoading = true;
    this.employeeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((results) => {
      if (results?.content) {
        this.totalElements = results.totalElements;
        return results.content.map((emp) => ({
          id: emp.id,
          ecnumber: emp.ecnumber,
          name: `${emp.firstname} ${emp.lastname}`,
          jobTitle: emp.position?.title,
          department: emp.department?.title,
          subDepartment: emp.subDepartment?.name,
          section: emp.section?.name,
          grade: emp.position?.grade?.grade
        }));
      }
      return [];
    })).subscribe((employees) => {
      this.dataSource.data = employees;
      this.dataSource.paginator = this.paginator;
      this.isLoading = false;
    });
  }
  confirmAssignment() {
    if (this.assignmentForm.invalid) {
      this.assignmentForm.markAllAsTouched();
      return;
    }
    const assignmentData = {
      payComponentId: this.data.payComponentId,
      employeeIds: this.selectedEmployees.map((e) => e.id),
      details: this.assignmentForm.value
    };
    this.dialogRef.close(assignmentData);
  }
  // --- Complete Selection Logic ---
  isSelectionComplete() {
    return this.selectedEmployees.length > 0;
  }
  toggleEmployee(event, employee) {
    if (event.checked) {
      if (!this.isEmployeeSelected(employee))
        this.selectedEmployees.push(employee);
    } else {
      this.selectedEmployees = this.selectedEmployees.filter((e) => e.id !== employee.id);
    }
  }
  isEmployeeSelected(employee) {
    return this.selectedEmployees.some((e) => e.id === employee.id);
  }
  toggleAllOnPage(event) {
    const currentPageData = this.getCurrentPageData();
    if (event.checked) {
      currentPageData.forEach((employee) => {
        if (!this.isEmployeeSelected(employee))
          this.selectedEmployees.push(employee);
      });
    } else {
      const pageIds = new Set(currentPageData.map((e) => e.id));
      this.selectedEmployees = this.selectedEmployees.filter((e) => !pageIds.has(e.id));
    }
  }
  isAllOnPageSelected() {
    const currentPageData = this.getCurrentPageData();
    if (currentPageData.length === 0)
      return false;
    return currentPageData.every((employee) => this.isEmployeeSelected(employee));
  }
  isAnyOnPageSelected() {
    const currentPageData = this.getCurrentPageData();
    if (currentPageData.length === 0)
      return false;
    return currentPageData.some((employee) => this.isEmployeeSelected(employee));
  }
  getCurrentPageData() {
    if (!this.paginator || !this.dataSource)
      return [];
    const startIndex = this.paginator.pageIndex * this.paginator.pageSize;
    const endIndex = startIndex + this.paginator.pageSize;
    return this.dataSource.filteredData.slice(startIndex, endIndex);
  }
};
_PayrollContributionDeductionAddEmployeesComponent.\u0275fac = function PayrollContributionDeductionAddEmployeesComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollContributionDeductionAddEmployeesComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
};
_PayrollContributionDeductionAddEmployeesComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollContributionDeductionAddEmployeesComponent, selectors: [["app-payroll-contribution-deduction-add-employees"]], viewQuery: function PayrollContributionDeductionAddEmployeesComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(MatPaginator, 5);
    \u0275\u0275viewQuery(MatStepper, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paginator = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.stepper = _t.first);
  }
}, standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 13, vars: 3, consts: [["stepper", ""], ["startDatePicker", ""], ["endDatePicker", ""], ["mat-dialog-title", "", 1, "d-flex", "justify-content-between"], ["mat-icon-button", "", "mat-dialog-close", ""], [1, "mat-typography", "modal-content"], [1, "loading-spinner"], ["linear", ""], ["align", "end"], ["mat-flat-button", "", "mat-dialog-close", "", "color", "warn"], ["diameter", "50"], ["label", "Select Employees", 3, "completed"], [1, "row", "mb-3"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "e.g. John Doe", 3, "keyup"], ["matSuffix", ""], [1, "mat-elevation-z2", "styled-table"], ["mat-table", "", 3, "dataSource"], ["matColumnDef", "select"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "ecnumber"], ["matColumnDef", "name"], ["matColumnDef", "jobTitle"], ["matColumnDef", "department"], ["matColumnDef", "subDepartment"], ["matColumnDef", "section"], ["matColumnDef", "grade"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "mat-row", 4, "matNoDataRow"], ["showFirstLastButtons", "", 3, "pageSizeOptions"], [1, "mt-3"], ["label", "Set Assignment Details", 3, "stepControl"], [3, "formGroup"], [1, "row"], [1, "col-sm-6"], ["formControlName", "componentType"], ["value", "contributions"], ["value", "deductions"], ["matInput", "", "type", "number", "step", ".01", "formControlName", "amount"], ["formControlName", "isRecurring", 1, "mt-3"], ["matInput", "", "formControlName", "startDate", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], [1, "mt-3", "text-muted"], ["mat-header-cell", ""], [3, "change", "checked", "indeterminate"], ["mat-cell", ""], [3, "change", "checked"], ["mat-header-row", ""], ["mat-row", ""], [1, "mat-row"], ["colspan", "8", 1, "mat-cell"], ["matInput", "", "type", "number", "step", ".01", "formControlName", "companyAmount"], ["matInput", "", "formControlName", "endDate", 3, "matDatepicker"], ["mat-button", "", "matStepperPrevious", ""], ["mat-flat-button", "", "color", "primary", "matStepperNext", "", 3, "disabled"], ["mat-flat-button", "", "color", "primary", 3, "disabled"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"]], template: function PayrollContributionDeductionAddEmployeesComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 3)(1, "span");
    \u0275\u0275text(2, "Add Employees to Roster");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 4)(4, "mat-icon");
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "mat-dialog-content", 5);
    \u0275\u0275conditionalCreate(7, PayrollContributionDeductionAddEmployeesComponent_Conditional_7_Template, 4, 0, "div", 6);
    \u0275\u0275conditionalCreate(8, PayrollContributionDeductionAddEmployeesComponent_Conditional_8_Template, 88, 18, "mat-stepper", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-dialog-actions", 8)(10, "button", 9);
    \u0275\u0275text(11, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, PayrollContributionDeductionAddEmployeesComponent_Conditional_12_Template, 3, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx.isLoading ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx.isLoading ? 8 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(!ctx.isLoading && ctx.stepper ? 12 : -1);
  }
}, dependencies: [MatFormField, MatDatepicker, MatDatepickerInput, MatLabel, MatError, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatInput, MatDatepickerToggle, MatSuffix, MatOption, MatSelect, MatIcon, MatTable, MatHeaderCell, MatCell, MatButton, MatColumnDef, MatIconButton, MatHeaderRow, MatRow, MatDialogActions, MatStepperPrevious, MatCheckbox, MatStep, MatPaginator, MatDialogContent, MatStepper, MatRowDef, MatHeaderRowDef, MatCellDef, MatHeaderCellDef, MatStepperNext, MatDialogTitle, MatDialogClose, MatNoDataRow, MatProgressSpinner], styles: ["\n\nh2[_ngcontent-%COMP%] {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.footer-buttons[_ngcontent-%COMP%] {\n  float: right;\n  margin-left: 60% !important;\n}\n.modal-content[_ngcontent-%COMP%] {\n  padding: 0;\n  overflow: auto;\n  background: transparent;\n  color: var(--text-primary, #333);\n}\n.modal-content[_ngcontent-%COMP%]   mat-card-content[_ngcontent-%COMP%] {\n  background: transparent;\n  color: var(--text-primary, #333);\n}\n.modal-content[_ngcontent-%COMP%]   table[_ngcontent-%COMP%] {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.modal-content[_ngcontent-%COMP%]   mat-stepper[_ngcontent-%COMP%] {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.modal-content[_ngcontent-%COMP%]   mat-paginator[_ngcontent-%COMP%] {\n  color: var(--text-secondary, #555) !important;\n}\nmat-dialog-actions[_ngcontent-%COMP%] {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.custom-dialog-backdrop-class[_ngcontent-%COMP%] {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n/*# sourceMappingURL=payroll-contribution-deduction-add-employees.component.css.map */"] });
var PayrollContributionDeductionAddEmployeesComponent = _PayrollContributionDeductionAddEmployeesComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollContributionDeductionAddEmployeesComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-contribution-deduction-add-employees", standalone: false, template: `<h2 mat-dialog-title class="d-flex justify-content-between">
  <span>Add Employees to Roster</span>
  <button mat-icon-button mat-dialog-close>
    <mat-icon>close</mat-icon>
  </button>
</h2>

<mat-dialog-content class="mat-typography  modal-content">
  @if (isLoading) {
    <div class="loading-spinner">
      <mat-spinner diameter="50"></mat-spinner>
      <p>Loading employees...</p>
    </div>
  }

  @if (!isLoading) {
    <mat-stepper linear #stepper>
      <!-- Step 1: Select Employees -->
      <mat-step [completed]="isSelectionComplete()" label="Select Employees">
        <!-- Table and search bar here... -->
        <div class="row mb-3">
          <div class="col-sm-12">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Search employees...</mat-label>
              <input matInput (keyup)="applyFilter($event)" placeholder="e.g. John Doe">
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>
          </div>
        </div>
        <div class="mat-elevation-z2 styled-table">
          <table mat-table [dataSource]="dataSource">
            <!-- All table ng-container definitions -->
            <ng-container matColumnDef="select"><th mat-header-cell *matHeaderCellDef><mat-checkbox (change)="toggleAllOnPage($event)" [checked]="isAllOnPageSelected()" [indeterminate]="isAnyOnPageSelected() && !isAllOnPageSelected()"></mat-checkbox></th><td mat-cell *matCellDef="let row"><mat-checkbox (change)="toggleEmployee($event, row)" [checked]="isEmployeeSelected(row)"></mat-checkbox></td></ng-container>
            <ng-container matColumnDef="ecnumber"><th mat-header-cell *matHeaderCellDef> EC Number </th><td mat-cell *matCellDef="let element"> {{element.ecnumber}} </td></ng-container>
            <ng-container matColumnDef="name"><th mat-header-cell *matHeaderCellDef> Name </th><td mat-cell *matCellDef="let element"> {{element.name}} </td></ng-container>
            <ng-container matColumnDef="jobTitle"><th mat-header-cell *matHeaderCellDef> Job Title </th><td mat-cell *matCellDef="let element"> {{element.jobTitle}} </td></ng-container>
            <ng-container matColumnDef="department"><th mat-header-cell *matHeaderCellDef> Department </th><td mat-cell *matCellDef="let element"> {{element.department}} </td></ng-container>
            <ng-container matColumnDef="subDepartment"><th mat-header-cell *matHeaderCellDef>Sub Department </th><td mat-cell *matCellDef="let element"> {{element.subDepartment}} </td></ng-container>
            <ng-container matColumnDef="section"><th mat-header-cell *matHeaderCellDef>Section </th><td mat-cell *matCellDef="let element"> {{element.section}} </td></ng-container>
            <ng-container matColumnDef="grade"><th mat-header-cell *matHeaderCellDef>Grade </th><td mat-cell *matCellDef="let element"> {{element.grade}} </td></ng-container>
            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            <tr class="mat-row" *matNoDataRow><td class="mat-cell" colspan="8">No employees found.</td></tr>
          </table>
          <mat-paginator [pageSizeOptions]="[5, 10, 25, 50]" showFirstLastButtons></mat-paginator>
        </div>
        <p class="mt-3">Total employees selected: <strong>{{ selectedEmployees.length }}</strong></p>
      </mat-step>
      <!-- Step 2: Set Details -->
      <mat-step [stepControl]="assignmentForm" label="Set Assignment Details">
        <form [formGroup]="assignmentForm">
          <!-- All form fields... -->
          <div class="row">
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Component Type</mat-label>
                <mat-select formControlName="componentType">
                  <mat-option value="contributions">Contribution</mat-option>
                  <mat-option value="deductions">Deduction</mat-option>
                </mat-select>
                @if (assignmentForm.get('componentType')?.hasError('required')) {
                  <mat-error>Component type is required</mat-error>
                }
              </mat-form-field>
            </div>
            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Employee Amount</mat-label>
                <input matInput type="number" step=".01" formControlName="amount">
                <mat-icon matSuffix>attach_money</mat-icon>
                @if (assignmentForm.get('amount')?.hasError('required')) {
                  <mat-error>Amount is required</mat-error>
                }
                @if (assignmentForm.get('amount')?.hasError('min')) {
                  <mat-error>Amount cannot be negative</mat-error>
                }
              </mat-form-field>
            </div>
          </div>
          <div class="row">
            @if (assignmentForm.get('componentType')?.value === 'contributions') {
              <div class="col-sm-6"><mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Company Amount</mat-label>
                <input matInput type="number" step=".01" formControlName="companyAmount">
                <mat-icon matSuffix>attach_money</mat-icon>
                @if (assignmentForm.get('companyAmount')?.hasError('min')) {
                  <mat-error>Amount cannot be negative</mat-error>
                }
              </mat-form-field>
            </div>
          }
          <div class="col-sm-6">
            <mat-checkbox class="mt-3" formControlName="isRecurring">Is this a recurring payment?</mat-checkbox>
          </div>
        </div>
        <div class="row">
          <div class="col-sm-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Start Date</mat-label>
              <input matInput [matDatepicker]="startDatePicker" formControlName="startDate"><mat-datepicker-toggle matSuffix [for]="startDatePicker">
            </mat-datepicker-toggle>
            <mat-datepicker #startDatePicker>
            </mat-datepicker>
            @if (assignmentForm.get('startDate')?.hasError('required')) {
              <mat-error>Start date is required</mat-error>
            }
          </mat-form-field>
        </div>
        @if (!assignmentForm.get('isRecurring')?.value) {
          <div class="col-sm-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>End Date</mat-label>
              <input matInput [matDatepicker]="endDatePicker" formControlName="endDate">
              <mat-datepicker-toggle matSuffix [for]="endDatePicker">
              </mat-datepicker-toggle><mat-datepicker #endDatePicker>
            </mat-datepicker>@if (assignmentForm.hasError('endDateNotGreaterThanStartDate', 'endDate')) {
            <mat-error>End date must be after start date</mat-error>
          }
        </mat-form-field>
      </div>
    }
  </div>
</form>
<p class="mt-3 text-muted">These details will be applied to all <strong>{{ selectedEmployees.length }}</strong> selected employees.</p>
</mat-step>
</mat-stepper>
}
</mat-dialog-content>

<!-- THE FIX IS IN THIS SECTION -->
<mat-dialog-actions align="end">
  <!-- The Cancel button is always visible and does not depend on the stepper -->
  <button mat-flat-button mat-dialog-close color="warn">Cancel</button>

  <!-- This container will only render when the stepper is available, preventing the error -->
  @if (!isLoading && stepper) {
    @if (stepper.selectedIndex > 0) {
      <button mat-button matStepperPrevious>Back</button>
    }
    @if (stepper.selectedIndex === 0) {
      <button mat-flat-button color="primary" matStepperNext [disabled]="!isSelectionComplete()">Next</button>
    }
    @if (stepper.selectedIndex === 1) {
      <button mat-flat-button color="primary" (click)="confirmAssignment()" [disabled]="assignmentForm.invalid">
        <mat-icon>save</mat-icon> Assign
      </button>
    }
  }
</mat-dialog-actions>
`, styles: ["/* src/app/modules/human-resource/payroll/payroll-contribution-deduction-add-employee/payroll-contribution-deduction-add-employees.component.scss */\nh2 {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.footer-buttons {\n  float: right;\n  margin-left: 60% !important;\n}\n.modal-content {\n  padding: 0;\n  overflow: auto;\n  background: transparent;\n  color: var(--text-primary, #333);\n}\n.modal-content mat-card-content {\n  background: transparent;\n  color: var(--text-primary, #333);\n}\n.modal-content table {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.modal-content mat-stepper {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.modal-content mat-paginator {\n  color: var(--text-secondary, #555) !important;\n}\nmat-dialog-actions {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.custom-dialog-backdrop-class {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n/*# sourceMappingURL=payroll-contribution-deduction-add-employees.component.css.map */\n"] }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], { paginator: [{
    type: ViewChild,
    args: [MatPaginator]
  }], stepper: [{
    type: ViewChild,
    args: [MatStepper]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollContributionDeductionAddEmployeesComponent, { className: "PayrollContributionDeductionAddEmployeesComponent", filePath: "app/modules/human-resource/payroll/payroll-contribution-deduction-add-employee/payroll-contribution-deduction-add-employees.component.ts", lineNumber: 21 });
})();

// src/app/modules/human-resource/payroll/PayrollDataService.ts
var _PayrollDataService = class _PayrollDataService {
  constructor() {
    this.deductionService = inject(PayrollDeductionService);
    this.contributionService = inject(PayrollContributionService);
  }
  getAssignedEmployees(payComponentId) {
    return this.deductionService.getAssignedEmployees(payComponentId).pipe(catchError(() => of(null)), switchMap((deductionEmployees) => {
      console.log(deductionEmployees);
      if (Array.isArray(deductionEmployees) && deductionEmployees.length > 0) {
        const validEmployees = deductionEmployees.filter((emp) => emp.id != null);
        if (validEmployees.length > 0) {
          return of({ type: "Deduction", employees: validEmployees });
        }
      }
      return this.contributionService.getAssignedEmployees(payComponentId).pipe(catchError(() => of(null)), map((contributionEmployees) => {
        if (Array.isArray(contributionEmployees) && contributionEmployees.length > 0) {
          const validEmployees = contributionEmployees.filter((emp) => emp.id != null);
          if (validEmployees.length > 0) {
            return { type: "Contribution", employees: validEmployees };
          }
        }
        return { type: "None", employees: [] };
      }));
    }));
  }
  /**
   * Checks if a specific employee is assigned to a pay component as either a deduction or a contribution.
   * This function sequentially checks the deduction service, then the contribution service.
   * @param payComponentId The ID of the payroll pay component.
   * @param employeeId The ID of the employee to check for.
   * @returns An Observable that emits the type of assignment ('Deduction', 'Contribution', or 'None')
   * and a list of the assigned employee(s).
   */
  getEmployeeContributionAndDeduction(payComponentId, employeeId) {
    return this.deductionService.getDeductionByComponentAndEmployee(payComponentId, employeeId).pipe(
      // If a deduction record is found, we map it to the expected response format and return.
      switchMap((deduction) => {
        if (deduction) {
          return of(deduction);
        } else {
          return this.contributionService.getContributionByComponentAndEmployee(payComponentId, employeeId).pipe(
            switchMap((contribution) => {
              if (contribution) {
                return of(contribution);
              } else {
                return of(null);
              }
            }),
            // Catch any errors from the contribution service and return 'None'.
            catchError(() => of(null))
          );
        }
      }),
      catchError(() => of(null))
    );
  }
  /**
   * Saves or updates a contribution or deduction based on the component type.
   * @param data The form data containing the amount, type, and other details.
   * @returns An Observable indicating the success or failure of the save operation.
   */
  saveContributionDeduction(data) {
    const _a = data, { componentType } = _a, rest = __objRest(_a, ["componentType"]);
    if (componentType === "Deduction") {
      const deductionData = {
        amount: rest.amount,
        startDate: rest.startDate,
        endDate: rest.endDate,
        isRecurring: rest.isRecurring
        // Add other properties as needed
      };
      return this.deductionService.update(data.id, deductionData);
    } else if (componentType === "Contribution") {
      const contributionData = {
        employeeAmount: rest.amount,
        companyAmount: rest.companyAmount,
        startDate: rest.startDate,
        endDate: rest.endDate,
        isRecurring: rest.isRecurring
        // Add other properties as needed
      };
      return this.contributionService.update(data.id, contributionData);
    }
    return new Observable((subscriber) => {
      subscriber.error(new Error("Invalid component type provided for saving."));
    });
  }
};
_PayrollDataService.\u0275fac = function PayrollDataService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollDataService)();
};
_PayrollDataService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollDataService, factory: _PayrollDataService.\u0275fac, providedIn: "root" });
var PayrollDataService = _PayrollDataService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollDataService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/modules/human-resource/payroll/payroll-contribution-deduction-remove-employee/payroll-contribution-deduction-remove-employee.component.ts
var _c02 = () => [5, 10, 25, 50];
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "mat-spinner", 7);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading assigned employees...");
    \u0275\u0275elementEnd()();
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 30)(1, "mat-checkbox", 31);
    \u0275\u0275listener("change", function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_11_Template_mat_checkbox_change_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleAllOnPage($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isAllOnPageSelected())("indeterminate", ctx_r1.isAnyOnPageSelected() && !ctx_r1.isAllOnPageSelected());
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 32)(1, "mat-checkbox", 33);
    \u0275\u0275listener("change", function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_12_Template_mat_checkbox_change_1_listener($event) {
      const row_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleEmployee($event, row_r5));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isEmployeeSelected(row_r5));
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, " EC Number ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.ecnumber, " ");
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, " Name ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r7.name, " ");
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, " Job Title ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r8.jobTitle, " ");
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, " Department ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r9.department, " ");
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, "Sub Department ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r10.subDepartment, " ");
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, "Section ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r11.section, " ");
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, "Grade ");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r12.grade, " ");
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_tr_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 34);
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_tr_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 35);
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_tr_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 36)(1, "td", 37);
    \u0275\u0275text(2, "No data matching the filter.");
    \u0275\u0275elementEnd()();
  }
}
function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9)(2, "mat-form-field", 10)(3, "mat-label");
    \u0275\u0275text(4, "Search employees...");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 11);
    \u0275\u0275listener("keyup", function PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_Template_input_keyup_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyFilter($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-icon", 12);
    \u0275\u0275text(7, "search");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(8, "div", 13)(9, "table", 14);
    \u0275\u0275elementContainerStart(10, 15);
    \u0275\u0275template(11, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_11_Template, 2, 2, "th", 16)(12, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_12_Template, 2, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 18);
    \u0275\u0275template(14, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_14_Template, 2, 0, "th", 16)(15, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_15_Template, 2, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 19);
    \u0275\u0275template(17, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_17_Template, 2, 0, "th", 16)(18, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_18_Template, 2, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(19, 20);
    \u0275\u0275template(20, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_20_Template, 2, 0, "th", 16)(21, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_21_Template, 2, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(22, 21);
    \u0275\u0275template(23, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_23_Template, 2, 0, "th", 16)(24, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_24_Template, 2, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(25, 22);
    \u0275\u0275template(26, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_26_Template, 2, 0, "th", 16)(27, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_27_Template, 2, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(28, 23);
    \u0275\u0275template(29, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_29_Template, 2, 0, "th", 16)(30, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_30_Template, 2, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(31, 24);
    \u0275\u0275template(32, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_th_32_Template, 2, 0, "th", 16)(33, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_td_33_Template, 2, 1, "td", 17);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(34, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_tr_34_Template, 1, 0, "tr", 25)(35, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_tr_35_Template, 1, 0, "tr", 26)(36, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_tr_36_Template, 3, 0, "tr", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "mat-paginator", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "p", 29);
    \u0275\u0275text(39, "Total employees selected: ");
    \u0275\u0275elementStart(40, "strong");
    \u0275\u0275text(41);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("dataSource", ctx_r1.dataSource);
    \u0275\u0275advance(25);
    \u0275\u0275property("matHeaderRowDef", ctx_r1.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r1.displayedColumns);
    \u0275\u0275advance(2);
    \u0275\u0275property("pageSizeOptions", \u0275\u0275pureFunction0(5, _c02));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.selectedEmployees.length);
  }
}
var _PayrollContributionDeductionRemoveEmployeeComponent = class _PayrollContributionDeductionRemoveEmployeeComponent {
  constructor(data) {
    this.data = data;
    this.dialogRef = inject(MatDialogRef);
    this.payrollDataService = inject(PayrollDataService);
    this.toastr = inject(ToastrService);
    this.translateService = inject(TranslateService);
    this.dataSource = new MatTableDataSource([]);
    this.selectedEmployees = [];
    this.isLoading = true;
    this.displayedColumns = ["select", "ecnumber", "name", "department", "subDepartment", "section", "jobTitle", "grade"];
  }
  ngOnInit() {
    this.fetchAssignedEmployees();
  }
  fetchAssignedEmployees() {
    this.isLoading = true;
    this.payrollDataService.getAssignedEmployees(this.data.payComponentId).subscribe({
      next: (response) => {
        this.dataSource = new MatTableDataSource(this.mapEmployeesToTableData(response.employees));
        this.dataSource.paginator = this.paginator;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.toastr.error("Failed to load assigned employees.");
        this.dialogRef.close();
      }
    });
  }
  mapEmployeesToTableData(employees) {
    return employees.map((emp) => ({
      id: emp.id,
      ecnumber: emp.ecnumber,
      name: `${emp.firstname} ${emp.lastname}`,
      jobTitle: emp.position?.title,
      department: emp.department?.title,
      subDepartment: emp.subDepartment?.name,
      section: emp.section?.name,
      grade: emp.position?.grade?.grade
    }));
  }
  confirmRemoval() {
    if (this.selectedEmployees.length === 0) {
      this.toastr.warning(this.translateService.instant("Please select at least one employee to remove."));
      return;
    }
    const removalData = {
      payComponentId: this.data.payComponentId,
      employeeIds: this.selectedEmployees.map((e) => e.id),
      componentType: this.data.componentType
    };
    this.dialogRef.close(removalData);
  }
  applyFilter(event) {
    const filterValue = event.target.value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  // --- Selection Logic ---
  toggleEmployee(event, employee) {
    if (event.checked) {
      if (!this.isEmployeeSelected(employee))
        this.selectedEmployees.push(employee);
    } else {
      this.selectedEmployees = this.selectedEmployees.filter((e) => e.id !== employee.id);
    }
  }
  isEmployeeSelected(employee) {
    return this.selectedEmployees.some((e) => e.id === employee.id);
  }
  toggleAllOnPage(event) {
    const currentPageData = this.getCurrentPageData();
    if (event.checked) {
      currentPageData.forEach((employee) => {
        if (!this.isEmployeeSelected(employee))
          this.selectedEmployees.push(employee);
      });
    } else {
      const pageIds = new Set(currentPageData.map((e) => e.id));
      this.selectedEmployees = this.selectedEmployees.filter((e) => !pageIds.has(e.id));
    }
  }
  isAllOnPageSelected() {
    const currentPageData = this.getCurrentPageData();
    if (currentPageData.length === 0)
      return false;
    return currentPageData.every((employee) => this.isEmployeeSelected(employee));
  }
  // <<< THIS METHOD WAS MISSING >>>
  isAnyOnPageSelected() {
    const currentPageData = this.getCurrentPageData();
    if (currentPageData.length === 0) {
      return false;
    }
    return currentPageData.some((employee) => this.isEmployeeSelected(employee));
  }
  getCurrentPageData() {
    if (!this.paginator || !this.dataSource)
      return [];
    const startIndex = this.paginator.pageIndex * this.paginator.pageSize;
    const endIndex = startIndex + this.paginator.pageSize;
    return this.dataSource.filteredData.slice(startIndex, endIndex);
  }
};
_PayrollContributionDeductionRemoveEmployeeComponent.\u0275fac = function PayrollContributionDeductionRemoveEmployeeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollContributionDeductionRemoveEmployeeComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
};
_PayrollContributionDeductionRemoveEmployeeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollContributionDeductionRemoveEmployeeComponent, selectors: [["app-payroll-contribution-deduction-remove-employee"]], viewQuery: function PayrollContributionDeductionRemoveEmployeeComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(MatPaginator, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paginator = _t.first);
  }
}, standalone: false, decls: 18, vars: 2, consts: [["mat-dialog-title", "", 1, "d-flex"], ["mat-icon-button", "", "mat-dialog-close", ""], [1, "mat-typography", "modal-content"], [1, "loading-spinner"], ["align", "end"], ["mat-flat-button", "", "mat-dialog-close", "", "color", "warn"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], ["diameter", "50"], [1, "row", "mb-3"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "e.g. John Doe", 3, "keyup"], ["matSuffix", ""], [1, "mat-elevation-z2", "styled-table"], ["mat-table", "", 3, "dataSource"], ["matColumnDef", "select"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "ecnumber"], ["matColumnDef", "name"], ["matColumnDef", "jobTitle"], ["matColumnDef", "department"], ["matColumnDef", "subDepartment"], ["matColumnDef", "section"], ["matColumnDef", "grade"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "mat-row", 4, "matNoDataRow"], ["showFirstLastButtons", "", 3, "pageSizeOptions"], [1, "mt-3"], ["mat-header-cell", ""], [3, "change", "checked", "indeterminate"], ["mat-cell", ""], [3, "change", "checked"], ["mat-header-row", ""], ["mat-row", ""], [1, "mat-row"], ["colspan", "8", 1, "mat-cell"]], template: function PayrollContributionDeductionRemoveEmployeeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 0)(1, "span");
    \u0275\u0275text(2, "Remove Employees from Roster");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 1)(4, "mat-icon");
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "mat-dialog-content", 2);
    \u0275\u0275conditionalCreate(7, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_7_Template, 4, 0, "div", 3)(8, PayrollContributionDeductionRemoveEmployeeComponent_Conditional_8_Template, 42, 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-dialog-actions", 4)(10, "button", 5)(11, "mat-icon");
    \u0275\u0275text(12, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 6);
    \u0275\u0275listener("click", function PayrollContributionDeductionRemoveEmployeeComponent_Template_button_click_14_listener() {
      return ctx.confirmRemoval();
    });
    \u0275\u0275elementStart(15, "mat-icon");
    \u0275\u0275text(16, "delete_sweep");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17, " Remove Selected ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx.isLoading ? 7 : 8);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx.selectedEmployees.length === 0);
  }
}, dependencies: [MatFormField, MatLabel, MatInput, MatSuffix, MatIcon, MatTable, MatHeaderCell, MatCell, MatButton, MatColumnDef, MatIconButton, MatHeaderRow, MatRow, MatDialogActions, MatCheckbox, MatPaginator, MatDialogContent, MatRowDef, MatHeaderRowDef, MatCellDef, MatHeaderCellDef, MatDialogTitle, MatDialogClose, MatNoDataRow, MatProgressSpinner], styles: ["\n\nh2[_ngcontent-%COMP%] {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.footer-buttons[_ngcontent-%COMP%] {\n  float: right;\n  margin-left: 60% !important;\n}\n.modal-content[_ngcontent-%COMP%] {\n  padding: 2rem;\n  overflow-y: auto;\n  z-index: 1050;\n  background: transparent;\n  color: var(--text-primary, #333) !important;\n  overflow: auto;\n}\n.modal-content[_ngcontent-%COMP%]   mat-card-content[_ngcontent-%COMP%] {\n  background: transparent;\n  color: var(--text-primary, #333) !important;\n}\n.modal-content[_ngcontent-%COMP%]   table[_ngcontent-%COMP%] {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.modal-content[_ngcontent-%COMP%]   mat-paginator[_ngcontent-%COMP%] {\n  color: var(--text-primary, #333) !important;\n}\nmat-dialog-actions[_ngcontent-%COMP%] {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.custom-dialog-backdrop-class[_ngcontent-%COMP%] {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n/*# sourceMappingURL=payroll-contribution-deduction-remove-employee.component.css.map */"] });
var PayrollContributionDeductionRemoveEmployeeComponent = _PayrollContributionDeductionRemoveEmployeeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollContributionDeductionRemoveEmployeeComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-contribution-deduction-remove-employee", standalone: false, template: '<!-- Use mat-dialog-title for the header, which is the standard for Material dialogs -->\n<h2 mat-dialog-title class="d-flex ">\n  <span>Remove Employees from Roster</span>\n  <button mat-icon-button mat-dialog-close>\n    <mat-icon>close</mat-icon>\n  </button>\n</h2>\n\n<!-- Use mat-dialog-content for the main scrollable area -->\n<mat-dialog-content class="mat-typography modal-content">\n  <!-- Show a loading spinner while data is being fetched -->\n  @if (isLoading) {\n    <div class="loading-spinner">\n      <mat-spinner diameter="50"></mat-spinner>\n      <p>Loading assigned employees...</p>\n    </div>\n  } @else {\n    <div class="row mb-3">\n      <div class="col-sm-12">\n        <mat-form-field appearance="outline" class="w-100" color="primary">\n          <mat-label>Search employees...</mat-label>\n          <input matInput (keyup)="applyFilter($event)" placeholder="e.g. John Doe">\n          <mat-icon matSuffix>search</mat-icon>\n        </mat-form-field>\n      </div>\n    </div>\n    <div class="mat-elevation-z2 styled-table">\n      <table mat-table [dataSource]="dataSource">\n        <!-- Select Column -->\n        <ng-container matColumnDef="select">\n          <th mat-header-cell *matHeaderCellDef>\n            <mat-checkbox (change)="toggleAllOnPage($event)"\n              [checked]="isAllOnPageSelected()"\n              [indeterminate]="isAnyOnPageSelected() && !isAllOnPageSelected()">\n            </mat-checkbox>\n          </th>\n          <td mat-cell *matCellDef="let row">\n            <mat-checkbox (change)="toggleEmployee($event, row)"\n              [checked]="isEmployeeSelected(row)">\n            </mat-checkbox>\n          </td>\n        </ng-container>\n        <!-- Data Columns (no changes here) -->\n        <ng-container matColumnDef="ecnumber">\n          <th mat-header-cell *matHeaderCellDef> EC Number </th>\n          <td mat-cell *matCellDef="let element"> {{element.ecnumber}} </td>\n        </ng-container>\n        <ng-container matColumnDef="name">\n          <th mat-header-cell *matHeaderCellDef> Name </th>\n          <td mat-cell *matCellDef="let element"> {{element.name}} </td>\n        </ng-container>\n        <ng-container matColumnDef="jobTitle">\n          <th mat-header-cell *matHeaderCellDef> Job Title </th>\n          <td mat-cell *matCellDef="let element"> {{element.jobTitle}} </td>\n        </ng-container>\n        <ng-container matColumnDef="department">\n          <th mat-header-cell *matHeaderCellDef> Department </th>\n          <td mat-cell *matCellDef="let element"> {{element.department}} </td>\n        </ng-container>\n        <ng-container matColumnDef="subDepartment">\n          <th mat-header-cell *matHeaderCellDef>Sub Department </th>\n          <td mat-cell *matCellDef="let element"> {{element.subDepartment}} </td>\n        </ng-container>\n        <ng-container matColumnDef="section">\n          <th mat-header-cell *matHeaderCellDef>Section </th>\n          <td mat-cell *matCellDef="let element"> {{element.section}} </td>\n        </ng-container>\n        <ng-container matColumnDef="grade">\n          <th mat-header-cell *matHeaderCellDef>Grade </th>\n          <td mat-cell *matCellDef="let element"> {{element.grade}} </td>\n        </ng-container>\n        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>\n        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>\n        <!-- Row to show when no data is found after filtering -->\n        <tr class="mat-row" *matNoDataRow>\n          <td class="mat-cell" colspan="8">No data matching the filter.</td>\n        </tr>\n      </table>\n      <mat-paginator [pageSizeOptions]="[5, 10, 25, 50]" showFirstLastButtons></mat-paginator>\n    </div>\n    <p class="mt-3">Total employees selected: <strong>{{ selectedEmployees.length }}</strong></p>\n  }\n\n  <!-- This block is shown only when isLoading is false -->\n</mat-dialog-content>\n\n<!-- Use mat-dialog-actions for the footer buttons -->\n<mat-dialog-actions align="end">\n  <button mat-flat-button mat-dialog-close color="warn">\n    <mat-icon>close</mat-icon> Cancel\n  </button>\n  <button mat-flat-button color="primary" (click)="confirmRemoval()" [disabled]="selectedEmployees.length === 0">\n    <mat-icon>delete_sweep</mat-icon> Remove Selected\n  </button>\n</mat-dialog-actions>\n', styles: ["/* src/app/modules/human-resource/payroll/payroll-contribution-deduction-remove-employee/payroll-contribution-deduction-remove-employee.component.scss */\nh2 {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.footer-buttons {\n  float: right;\n  margin-left: 60% !important;\n}\n.modal-content {\n  padding: 2rem;\n  overflow-y: auto;\n  z-index: 1050;\n  background: transparent;\n  color: var(--text-primary, #333) !important;\n  overflow: auto;\n}\n.modal-content mat-card-content {\n  background: transparent;\n  color: var(--text-primary, #333) !important;\n}\n.modal-content table {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.modal-content mat-paginator {\n  color: var(--text-primary, #333) !important;\n}\nmat-dialog-actions {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n.custom-dialog-backdrop-class {\n  color: var(--text-primary, #333) !important;\n  background: transparent;\n}\n/*# sourceMappingURL=payroll-contribution-deduction-remove-employee.component.css.map */\n"] }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], { paginator: [{
    type: ViewChild,
    args: [MatPaginator]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollContributionDeductionRemoveEmployeeComponent, { className: "PayrollContributionDeductionRemoveEmployeeComponent", filePath: "app/modules/human-resource/payroll/payroll-contribution-deduction-remove-employee/payroll-contribution-deduction-remove-employee.component.ts", lineNumber: 23 });
})();

// src/app/modules/human-resource/payroll/payroll-contribution-deduction-management/payroll-contribution-deduction-management.component.ts
function PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Component type is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Amount is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Amount cannot be negative");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_28_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Amount cannot be negative");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "mat-form-field", 14)(2, "mat-label");
    \u0275\u0275text(3, "Company Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 30);
    \u0275\u0275elementStart(5, "mat-icon", 19);
    \u0275\u0275text(6, "attach_money");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_28_Conditional_7_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.editContributionDeductionForm.get("companyAmount")) == null ? null : tmp_4_0.hasError("min")) ? 7 : -1);
  }
}
function PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Start date is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_42_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "End date must be after start date");
    \u0275\u0275elementEnd();
  }
}
function PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "mat-form-field", 14)(2, "mat-label");
    \u0275\u0275text(3, "End Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 31)(5, "mat-datepicker-toggle", 22)(6, "mat-datepicker", null, 1);
    \u0275\u0275conditionalCreate(8, PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_42_Conditional_8_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const endDatePicker_r3 = \u0275\u0275reference(7);
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275property("matDatepicker", endDatePicker_r3);
    \u0275\u0275advance();
    \u0275\u0275property("for", endDatePicker_r3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.editContributionDeductionForm.hasError("endDateNotGreaterThanStartDate", "endDate") ? 8 : -1);
  }
}
function PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 6)(1, "mat-card-header", 7)(2, "div", 8)(3, "mat-card-title", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 10);
    \u0275\u0275listener("ngSubmit", function PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveContributionDeduction());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 11)(7, "div", 12)(8, "div", 13)(9, "mat-form-field", 14)(10, "mat-label");
    \u0275\u0275text(11, "Component Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-select", 15)(13, "mat-option", 16);
    \u0275\u0275text(14, "Contribution");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-option", 17);
    \u0275\u0275text(16, "Deduction");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(17, PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_17_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 13)(19, "mat-form-field", 14)(20, "mat-label");
    \u0275\u0275text(21, "Employee Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 18);
    \u0275\u0275elementStart(23, "mat-icon", 19);
    \u0275\u0275text(24, "attach_money");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(25, PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_25_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(26, PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_26_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 12);
    \u0275\u0275conditionalCreate(28, PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_28_Template, 8, 1, "div", 13);
    \u0275\u0275elementStart(29, "div", 13)(30, "mat-checkbox", 20);
    \u0275\u0275text(31, "Is this a recurring payment?");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 12)(33, "div", 13)(34, "mat-form-field", 14)(35, "mat-label");
    \u0275\u0275text(36, "Start Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "input", 21)(38, "mat-datepicker-toggle", 22)(39, "mat-datepicker", null, 0);
    \u0275\u0275conditionalCreate(41, PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_41_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(42, PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Conditional_42_Template, 9, 3, "div", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(43, "hr");
    \u0275\u0275elementStart(44, "mat-card-footer")(45, "div", 23)(46, "div", 24)(47, "button", 25)(48, "span", 26);
    \u0275\u0275element(49, "i", 27);
    \u0275\u0275text(50, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "button", 28);
    \u0275\u0275listener("click", function PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Template_button_click_51_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(52, "span", 26);
    \u0275\u0275element(53, "i", 29);
    \u0275\u0275text(54, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_11_0;
    let tmp_12_0;
    const startDatePicker_r4 = \u0275\u0275reference(40);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate("Edit Payroll Component: " + ctx_r1.componentName + " " + ctx_r1.componentType);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.editContributionDeductionForm);
    \u0275\u0275advance(12);
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.editContributionDeductionForm.get("componentType")) == null ? null : tmp_5_0.hasError("required")) ? 17 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_6_0 = ctx_r1.editContributionDeductionForm.get("amount")) == null ? null : tmp_6_0.hasError("required")) ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.editContributionDeductionForm.get("amount")) == null ? null : tmp_7_0.hasError("min")) ? 26 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.editContributionDeductionForm.get("componentType")) == null ? null : tmp_8_0.value) === "Contribution" ? 28 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275property("matDatepicker", startDatePicker_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", startDatePicker_r4);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_11_0 = ctx_r1.editContributionDeductionForm.get("startDate")) == null ? null : tmp_11_0.hasError("required")) ? 41 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!((tmp_12_0 = ctx_r1.editContributionDeductionForm.get("isRecurring")) == null ? null : tmp_12_0.value) ? 42 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.editContributionDeductionForm.invalid);
  }
}
function PayrollContributionDeductionManagementComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275conditionalCreate(1, PayrollContributionDeductionManagementComponent_Conditional_3_Conditional_1_Template, 55, 11, "mat-card", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.editContributionDeductionModal ? 1 : -1);
  }
}
var _PayrollContributionDeductionManagementComponent = class _PayrollContributionDeductionManagementComponent extends PaginationSearchAndSort {
  constructor() {
    super();
    this.route = inject(ActivatedRoute);
    this.dialog = inject(MatDialog);
    this.translateService = inject(TranslateService);
    this.toastr = inject(ToastrService);
    this.payrollDataService = inject(PayrollDataService);
    this.contributionService = inject(PayrollContributionService);
    this.deductionService = inject(PayrollDeductionService);
    this.payComponentId = 0;
    this.payContributionDeductionId = 0;
    this.componentName = "";
    this.componentType = "None";
    this.assignedEmployees = [];
    this.destroy$ = new Subject();
    this.editContributionDeductionModal = false;
    this.tableColumnHeaders = [
      { header: "Ecnumber", value: "ecnumber" },
      { header: "Name", value: "name" },
      { header: "Department", value: "department" },
      { header: "Sub Department", value: "subDepartment" },
      { header: "Section", value: "section" },
      { header: "Grade", value: "grade" },
      { header: "Job Title", value: "jobTitle" }
    ];
    this.tableActions = [
      {
        label: "Edit Contribution/Deduction",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.openEditContributionDeductionModal(data);
        }
      },
      {
        label: "Remove",
        icon: "remove_circle_outline",
        color: "warn",
        function: (item) => this.openRemoveConfirmationDialog(item["id"], item["name"])
      }
    ];
    this.createButtons = [
      {
        label: "Add Employees",
        icon: "add_circle",
        modalId: "ADD_EMPLOYEES_MODAL",
        // Unique ID
        function() {
        }
      },
      {
        label: "Remove Employees",
        icon: "remove_circle_outline",
        modalId: "REMOVE_EMPLOYEES_MODAL",
        // Unique ID
        function() {
        }
      }
    ];
    this.editContributionDeductionForm = this.formBuilder.group({
      amount: [null, [Validators.required, Validators.min(0)]],
      companyAmount: [null, [Validators.min(0)]],
      componentType: [null, [Validators.required]],
      startDate: [/* @__PURE__ */ new Date(), [Validators.required]],
      endDate: [null],
      isRecurring: [false]
    }, {
      validators: endDateGreaterThanStartDateValidator("startDate", "endDate")
    });
  }
  ngOnInit() {
    this.route.paramMap.pipe(takeUntil(this.destroy$), switchMap((params) => {
      this.payComponentId = +(params.get("payComponentId") ?? 0);
      this.componentName = this.route.snapshot.queryParams["componentName"] || "Unknown";
      return this.fetchData();
    })).subscribe();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  fetchData() {
    return this.payrollDataService.getAssignedEmployees(this.payComponentId).pipe(map((response) => {
      console.log(this.payComponentId);
      this.componentType = response.type;
      this.assignedEmployees = this.mapEmployeesToTableData(response.employees);
    }));
  }
  openRemoveConfirmationDialog(id, name) {
    if (this.componentType === "None") {
      this.showNotification("error", "Cannot remove employee: component type is unknown.");
      return;
    }
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: "fit-content",
      backdropClass: "custom-dialog-backdrop-class",
      data: {
        title: this.translateService.instant("Are you sure?"),
        message: this.translateService.instant(`Remove ${name}`),
        confirmButtonText: this.translateService.instant("Remove")
      }
    });
    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.removeSingleEmployee(id);
      }
    });
  }
  openAddEmployeesModal() {
    console.log("Hello");
    const dialogRef = this.dialog.open(PayrollContributionDeductionAddEmployeesComponent, {
      width: "80vw",
      maxWidth: "900px",
      data: { payComponentId: this.payComponentId }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.processAddEmployeeResult(result);
      }
    });
  }
  openRemoveEmployeesModal() {
    const dialogRef = this.dialog.open(PayrollContributionDeductionRemoveEmployeeComponent, {
      width: "fit-content",
      data: { payComponentId: this.payComponentId, componentType: this.componentType }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log(result);
        this.processRemoveEmployeeResult(result);
      }
    });
  }
  openModal(modalId) {
    console.log(`Parent component received modalId: ${modalId}`);
    switch (modalId) {
      case "ADD_EMPLOYEES_MODAL":
        this.openAddEmployeesModal();
        break;
      case "REMOVE_EMPLOYEES_MODAL":
        this.openRemoveEmployeesModal();
        break;
      default:
        console.warn(`Unknown modalId received: ${modalId}`);
    }
  }
  openEditContributionDeductionModal(data) {
    this.fetchDeductionContributionByComponentAndEmployee(this.payComponentId, data["id"]);
    this.editContributionDeductionModal = true;
  }
  saveContributionDeduction() {
    if (!this.editContributionDeductionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    const formDataWithId = __spreadProps(__spreadValues({}, this.editContributionDeductionForm.value), {
      id: this.payContributionDeductionId
    });
    this.payrollDataService.saveContributionDeduction(formDataWithId).subscribe({
      next: () => {
        this.toastr.success(this.translateService.instant("Payroll item successfully saved"), void 0, {
          progressBar: true,
          positionClass: "toast-top-right"
        });
        this.fetchData().subscribe();
        this.closeModal();
      },
      error: (error) => {
        let errorMessage = this.translateService.instant(error.message);
        if (error.error && error.error.message) {
          errorMessage = error.error.message;
        }
        this.toastr.error(this.translateService.instant(errorMessage), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  closeModal() {
    this.editContributionDeductionModal = false;
  }
  fetchDeductionContributionByComponentAndEmployee(componentTypeId, employeeId) {
    this.payrollDataService.getEmployeeContributionAndDeduction(componentTypeId, employeeId).subscribe({
      next: (data) => {
        if (data) {
          this.payContributionDeductionId = data.id;
          if ("amount" in data) {
            const deduction = data;
            console.log("Fetched Deduction:", deduction);
            this.editContributionDeductionForm.patchValue({
              amount: deduction.amount,
              componentType: "Deduction",
              // Or get from deduction.componentType if available
              startDate: deduction.startDate,
              endDate: deduction.endDate,
              isRecurring: deduction.isRecurring
            });
          } else if ("employeeAmount" in data) {
            const contribution = data;
            console.log("Fetched Contribution:", contribution);
            this.editContributionDeductionForm.patchValue({
              amount: contribution.employeeAmount,
              companyAmount: contribution.companyAmount,
              componentType: "Contribution",
              // Or get from contribution.componentType if available
              startDate: contribution.startDate,
              endDate: contribution.endDate,
              isRecurring: contribution.isRecurring
            });
          }
        } else {
          console.log("No data found for the provided IDs.");
          this.editContributionDeductionForm.reset();
        }
      },
      error: (err) => {
        console.error("An error occurred during data fetch:", err);
      }
    });
  }
  mapEmployeesToTableData(employees) {
    if (!employees || employees.length === 0) {
      return [];
    }
    return employees.map((emp) => ({
      id: emp.id,
      ecnumber: emp.ecnumber,
      name: `${emp.firstname} ${emp.lastname}`,
      jobTitle: emp.position?.title,
      department: emp.department?.title,
      subDepartment: emp.subDepartment?.name,
      section: emp.section?.name,
      grade: emp.position?.grade?.grade
      // Corrected assumption
    }));
  }
  processAddEmployeeResult(result) {
    const batchCommand = {
      payComponentId: result.payComponentId,
      employeeIds: result.employeeIds,
      amount: result.details.amount,
      companyAmount: result.details.companyAmount,
      startDate: result.details.startDate,
      endDate: result.details.endDate,
      isRecurring: result.details.isRecurring
    };
    const isContribution = result.details.componentType === "contributions";
    const service = isContribution ? this.contributionService : this.deductionService;
    const successMessage = this.translateService.instant(isContribution ? "Payroll contributions created successfully" : "Payroll deductions created successfully");
    service.assignBatchEmployees(batchCommand).subscribe({
      next: () => {
        this.showNotification("success", successMessage);
        this.fetchData().subscribe();
      },
      error: (err) => this.handleError(err)
    });
  }
  processRemoveEmployeeResult(result) {
    const batchCommand = {
      payComponentId: result.payComponentId,
      employeeIds: result.employeeIds
    };
    if (result.componentType === "None" || !result.componentType) {
      this.showNotification("error", this.translateService.instant("Cannot determine component type to remove employees from."));
      return;
    }
    const isContribution = result.componentType === "Contribution";
    const service = isContribution ? this.contributionService : this.deductionService;
    const successMessage = this.translateService.instant(isContribution ? "Payroll contributions removed successfully" : "Payroll deductions removed successfully");
    console.log("service:   " + service);
    service.removeBatchEmployees(batchCommand).subscribe({
      next: () => {
        this.showNotification("success", successMessage);
        this.fetchData().subscribe();
      },
      error: (err) => this.handleError(err)
    });
  }
  removeSingleEmployee(employeeId) {
    const command = {
      payComponentId: this.payComponentId,
      employeeIds: [employeeId]
    };
    this.processRemoveEmployeeResult(__spreadProps(__spreadValues({}, command), { componentType: this.componentType }));
  }
  showNotification(type, message) {
    const options = { progressBar: true, positionClass: "toast-top-right" };
    if (type === "success") {
      this.toastr.success(message, void 0, options);
    } else {
      this.toastr.error(message, void 0, options);
    }
  }
  handleError(error) {
    let errorMessage = error.error?.message || error.message;
    this.showNotification("error", this.translateService.instant(errorMessage));
  }
};
_PayrollContributionDeductionManagementComponent.\u0275fac = function PayrollContributionDeductionManagementComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollContributionDeductionManagementComponent)();
};
_PayrollContributionDeductionManagementComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollContributionDeductionManagementComponent, selectors: [["app-payroll-contribution-deduction-management"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [["startDatePicker", ""], ["endDatePicker", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["formControlName", "componentType"], ["value", "Contribution"], ["value", "Deduction"], ["matInput", "", "type", "number", "step", ".01", "formControlName", "amount"], ["matSuffix", ""], ["formControlName", "isRecurring", 1, "mt-3"], ["matInput", "", "formControlName", "startDate", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"], ["matInput", "", "type", "number", "step", ".01", "formControlName", "companyAmount"], ["matInput", "", "formControlName", "endDate", 3, "matDatepicker"]], template: function PayrollContributionDeductionManagementComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 2);
    \u0275\u0275element(1, "app-breadcrumb", 3);
    \u0275\u0275elementStart(2, "app-data-grid", 4);
    \u0275\u0275listener("openCreateModal", function PayrollContributionDeductionManagementComponent_Template_app_data_grid_openCreateModal_2_listener($event) {
      return ctx.openModal($event);
    })("pageChange", function PayrollContributionDeductionManagementComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function PayrollContributionDeductionManagementComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, PayrollContributionDeductionManagementComponent_Conditional_3_Template, 2, 1, "div", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Pay Component: " + ctx.componentName);
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.assignedEmployees)("actions", ctx.tableActions)("createButton", ctx.createButtons)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.editContributionDeductionModal ? 3 : -1);
  }
}, dependencies: [MatCardFooter, MatFormField, MatDatepicker, MatDatepickerInput, MatLabel, MatError, MatCardContent, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatCardTitle, MatCardHeader, MatCard, DataGridComponent, BreadcrumbComponent, MatInput, MatDatepickerToggle, MatSuffix, MatOption, MatSelect, MatIcon, MatCheckbox], encapsulation: 2 });
var PayrollContributionDeductionManagementComponent = _PayrollContributionDeductionManagementComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollContributionDeductionManagementComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-contribution-deduction-management", standalone: false, template: `
<main class="pageWrapper">
  <app-breadcrumb [name]="'Pay Component: '+componentName"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="assignedEmployees"
    [actions]="tableActions"
    [createButton]="createButtons"
    (openCreateModal)="openModal($event)"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  </app-data-grid>

  @if (editContributionDeductionModal) {
    <div class="modal">
      @if (editContributionDeductionModal) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">{{'Edit Payroll Component: '+componentName+" "+componentType }}</mat-card-title>
            </div>
          </mat-card-header>
          <form [formGroup]="editContributionDeductionForm" (ngSubmit)="saveContributionDeduction()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <!-- All form fields... -->
              <div class="row">
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Component Type</mat-label>
                    <mat-select formControlName="componentType">
                      <mat-option value="Contribution">Contribution</mat-option>
                      <mat-option value="Deduction">Deduction</mat-option>
                    </mat-select>
                    @if (editContributionDeductionForm.get('componentType')?.hasError('required')) {
                      <mat-error>Component type is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Employee Amount</mat-label>
                    <input matInput type="number" step=".01" formControlName="amount">
                    <mat-icon matSuffix>attach_money</mat-icon>
                    @if (editContributionDeductionForm.get('amount')?.hasError('required')) {
                      <mat-error>Amount is required</mat-error>
                    }
                    @if (editContributionDeductionForm.get('amount')?.hasError('min')) {
                      <mat-error>Amount cannot be negative</mat-error>
                    }
                  </mat-form-field>
                </div>
              </div>
              <div class="row">
                @if (editContributionDeductionForm.get('componentType')?.value === 'Contribution') {
                  <div class="col-sm-6"><mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Company Amount</mat-label>
                    <input matInput type="number" step=".01" formControlName="companyAmount">
                    <mat-icon matSuffix>attach_money</mat-icon>
                    @if (editContributionDeductionForm.get('companyAmount')?.hasError('min')) {
                      <mat-error>Amount cannot be negative</mat-error>
                    }
                  </mat-form-field>
                </div>
              }
              <div class="col-sm-6">
                <mat-checkbox class="mt-3" formControlName="isRecurring">Is this a recurring payment?</mat-checkbox>
              </div>
            </div>
            <div class="row">
              <div class="col-sm-6">
                <mat-form-field appearance="outline" class="w-100" color="primary">
                  <mat-label>Start Date</mat-label>
                  <input matInput [matDatepicker]="startDatePicker" formControlName="startDate"><mat-datepicker-toggle matSuffix [for]="startDatePicker">
                </mat-datepicker-toggle>
                <mat-datepicker #startDatePicker>
                </mat-datepicker>
                @if (editContributionDeductionForm.get('startDate')?.hasError('required')) {
                  <mat-error>Start date is required</mat-error>
                }
              </mat-form-field>
            </div>
            @if (!editContributionDeductionForm.get('isRecurring')?.value) {
              <div class="col-sm-6">
                <mat-form-field appearance="outline" class="w-100" color="primary">
                  <mat-label>End Date</mat-label>
                  <input matInput [matDatepicker]="endDatePicker" formControlName="endDate">
                  <mat-datepicker-toggle matSuffix [for]="endDatePicker">
                  </mat-datepicker-toggle><mat-datepicker #endDatePicker>
                </mat-datepicker>@if (editContributionDeductionForm.hasError('endDateNotGreaterThanStartDate', 'endDate')) {
                <mat-error>End date must be after start date</mat-error>
              }
            </mat-form-field>
          </div>
        }
      </div>
    </mat-card-content>
    <hr>
      <mat-card-footer>
        <div class="row justify-content-end">
          <div class="col-sm-12">
            <button type="submit" [disabled]="editContributionDeductionForm.invalid" color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
              <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
            </button>
            <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">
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
</main>
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollContributionDeductionManagementComponent, { className: "PayrollContributionDeductionManagementComponent", filePath: "app/modules/human-resource/payroll/payroll-contribution-deduction-management/payroll-contribution-deduction-management.component.ts", lineNumber: 40 });
})();

// src/app/modules/human-resource/services/payroll/payroll.service.ts
var _PayrollService = class _PayrollService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-payrolls-pageable",
      create: "create-payroll",
      update: "update-payroll",
      findById: "get-payroll-by-id",
      findAll: "all-payrolls",
      activate: "activate-payroll",
      delete: "delete-payroll",
      softDelete: "soft-delete-payroll"
    });
  }
};
_PayrollService.\u0275fac = function PayrollService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollService)();
};
_PayrollService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollService, factory: _PayrollService.\u0275fac, providedIn: "root" });
var PayrollService = _PayrollService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/payroll/payroll-item/payroll-item.component.ts
function PayrollItemComponent_Conditional_3_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Please select payroll");
    \u0275\u0275elementEnd();
  }
}
function PayrollItemComponent_Conditional_3_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Please select employee");
    \u0275\u0275elementEnd();
  }
}
function PayrollItemComponent_Conditional_3_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Please select pay component");
    \u0275\u0275elementEnd();
  }
}
function PayrollItemComponent_Conditional_3_Conditional_1_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Quantity is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollItemComponent_Conditional_3_Conditional_1_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Minimum Quantity is 1");
    \u0275\u0275elementEnd();
  }
}
function PayrollItemComponent_Conditional_3_Conditional_1_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Select an option");
    \u0275\u0275elementEnd();
  }
}
function PayrollItemComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function PayrollItemComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createPayrollItem());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11);
    \u0275\u0275element(9, "app-filtable-select-input", 12);
    \u0275\u0275conditionalCreate(10, PayrollItemComponent_Conditional_3_Conditional_1_Conditional_10_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 11);
    \u0275\u0275element(12, "app-filtable-select-input", 13);
    \u0275\u0275conditionalCreate(13, PayrollItemComponent_Conditional_3_Conditional_1_Conditional_13_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 11);
    \u0275\u0275element(15, "app-filtable-select-input", 14);
    \u0275\u0275conditionalCreate(16, PayrollItemComponent_Conditional_3_Conditional_1_Conditional_16_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 11)(18, "mat-form-field", 15)(19, "mat-label");
    \u0275\u0275text(20, "Item Quantity");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 16);
    \u0275\u0275conditionalCreate(22, PayrollItemComponent_Conditional_3_Conditional_1_Conditional_22_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(23, PayrollItemComponent_Conditional_3_Conditional_1_Conditional_23_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 11)(25, "mat-form-field", 15)(26, "mat-label");
    \u0275\u0275text(27, "Is It Taxable");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "mat-select", 17)(29, "mat-option", 18);
    \u0275\u0275text(30, "Please Select option");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "mat-option", 19);
    \u0275\u0275text(32, "Yes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "mat-option", 19);
    \u0275\u0275text(34, "Not Taxable");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(35, PayrollItemComponent_Conditional_3_Conditional_1_Conditional_35_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(36, "hr");
    \u0275\u0275elementStart(37, "mat-card-footer")(38, "div", 20)(39, "div", 21)(40, "button", 22)(41, "span", 23);
    \u0275\u0275element(42, "i", 24);
    \u0275\u0275text(43, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "button", 25);
    \u0275\u0275listener("click", function PayrollItemComponent_Conditional_3_Conditional_1_Template_button_click_44_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(45, "span", 23);
    \u0275\u0275element(46, "i", 26);
    \u0275\u0275text(47, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_9_0;
    let tmp_12_0;
    let tmp_13_0;
    let tmp_14_0;
    let tmp_17_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Payroll Component " : "Edit Payroll Component ");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.payrollItemForm);
    \u0275\u0275advance(4);
    \u0275\u0275property("data", ctx_r1.payroll)("dataDisplay", "payroll");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_6_0 = ctx_r1.payrollItemForm.get("payroll")) == null ? null : tmp_6_0.hasError("required")) ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", ctx_r1.employees)("dataDisplay", "name");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_9_0 = ctx_r1.payrollItemForm.get("employee")) == null ? null : tmp_9_0.hasError("required")) ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", ctx_r1.payComponents)("dataDisplay", "payComponent");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_12_0 = ctx_r1.payrollItemForm.get("payComponent")) == null ? null : tmp_12_0.hasError("required")) ? 16 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_13_0 = ctx_r1.payrollItemForm.get("quantity")) == null ? null : tmp_13_0.hasError("required")) ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_14_0 = ctx_r1.payrollItemForm.get("quantity")) == null ? null : tmp_14_0.hasError("min")) ? 23 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275property("value", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", false);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_17_0 = ctx_r1.payrollItemForm.get("isTaxable")) == null ? null : tmp_17_0.hasError("required")) ? 35 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.payrollItemForm.invalid);
  }
}
function PayrollItemComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, PayrollItemComponent_Conditional_3_Conditional_1_Template, 48, 17, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _PayrollItemComponent = class _PayrollItemComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.payrollItemService = inject(PayrollItemService);
    this.payrollPayrollService = inject(PayrollService);
    this.employeeService = inject(EmployeeService);
    this.componentService = inject(PayrollComponentService);
    this.payroll = [];
    this.employees = [];
    this.payComponents = [];
    this.tableColumnHeaders = [
      { header: "Payroll", value: "payroll.payrollDate" },
      { header: "Employee", value: "employee." },
      { header: "Pay Component", value: "payComponent" },
      { header: "Amount", value: "amount" },
      { header: "Quantity", value: "quantity" },
      { header: "Is Taxable", value: "isTaxable" },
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
        icon: "",
        color: "accent",
        function: (data) => {
          this.deactivatePayrollItem(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["name"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Payroll Item",
      icon: "add_circle",
      modalId: "CREATEPAYROLLITEM",
      function: () => {
        this.openModal();
      }
    }];
    this.payrollItemForm = this.formBuilder.group({
      payroll: ["", [Validators.required]],
      employee: ["", [Validators.required]],
      payComponent: ["", [Validators.required]],
      quantity: ["", [Validators.required, Validators.min(1)]],
      isTaxable: ["", [Validators.required]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadPayrollData();
    this.loadEmployeesData();
    this.loadPayComponentsData();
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
    this.payrollItemService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          amount: item.amount,
          quantity: item.quantity,
          isTaxable: item.isTaxable,
          payroll: item.payroll,
          payComponent: item.payComponent,
          // calculationValue: item.calculationValue,
          // isRecurring: item.isRecurring,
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
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  loadPayrollData() {
    console.log("jhj");
    this.payrollPayrollService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(
      // takeUntil(this.destroyRef),
      map((pageData) => {
        if (pageData && pageData.content) {
          this.totalElements = pageData.totalElements;
          this.pageSize = pageData.size;
          this.pageIndex = pageData.number;
          return pageData.content.filter((payroll) => payroll.active).map((payroll) => ({
            id: payroll.id,
            payroll: payroll.createdDate + "|" + payroll.payrollDate + "|" + payroll.payPeriod?.payDate
          }));
        } else {
          this.totalElements = 0;
          this.pageSize = 10;
          this.pageIndex = 0;
          return [];
        }
      })
    ).subscribe((data) => {
      this.payroll = data;
    });
  }
  loadEmployeesData() {
    this.employeeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(
      // takeUntil(this.destroyRef),
      map((pageData) => {
        if (pageData && pageData.content) {
          this.totalElements = pageData.totalElements;
          this.pageSize = pageData.size;
          this.pageIndex = pageData.number;
          return pageData.content.filter((employee) => employee.active).map((employee) => ({
            id: employee.id,
            name: employee.ecnumber + "|" + employee.firstname + " " + employee.lastname
          }));
        } else {
          this.totalElements = 0;
          this.pageSize = 10;
          this.pageIndex = 0;
          return [];
        }
      })
    ).subscribe((data) => {
      this.employees = data;
    });
  }
  loadPayComponentsData() {
    this.componentService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(
      // takeUntil(this.destroyRef),
      map((pageData) => {
        if (pageData && pageData.content) {
          this.totalElements = pageData.totalElements;
          this.pageSize = pageData.size;
          this.pageIndex = pageData.number;
          return pageData.content.filter((payComponent) => payComponent.active).map((payComponent) => ({
            id: payComponent.id,
            payComponent: payComponent.name + "|" + payComponent.componentType + "|" + payComponent.calculationType
          }));
        } else {
          this.totalElements = 0;
          this.pageSize = 10;
          this.pageIndex = 0;
          return [];
        }
      })
    ).subscribe((data) => {
      this.payComponents = data;
    });
  }
  createPayrollItem() {
    if (!this.payrollItemForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollItemService.create(this.payrollItemForm.value).subscribe({
      next: (payrollItem) => {
        if (payrollItem) {
          this.toastr.success(this.translateService.instant("Payroll deduction successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
        this.closeModal();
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
        this.deletePayrollItem(id);
      }
    });
  }
  deletePayrollItem(id) {
    this.payrollItemService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Payroll deduction successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivatePayrollItem(id, status) {
    this.payrollItemService.activateOrDeactivate(id, status).subscribe({
      next: (payrollItem) => {
        if (payrollItem) {
          this.toastr.success(this.translateService.instant("Payroll Item successfully " + (payrollItem.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobCategory.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating payroll deduction type: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating payroll deduction type: ${error.error.message}`;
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
    this.payrollItemForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.payrollItemForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_PayrollItemComponent.\u0275fac = function PayrollItemComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollItemComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_PayrollItemComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollItemComponent, selectors: [["app-payroll-item"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-6"], ["selectLabel", "Select Payroll", "formControlName", "payroll", 3, "data", "dataDisplay"], ["selectLabel", "Select Employee", "formControlName", "employee", 3, "data", "dataDisplay"], ["selectLabel", "Select Pay Component", "formControlName", "payComponent", 3, "data", "dataDisplay"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "type", "number", "step", ".01", "min", "0.00", "placeholder", "Item Quantity", "formControlName", "quantity"], ["formControlName", "isTaxable"], ["disabled", ""], [3, "value"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function PayrollItemComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function PayrollItemComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function PayrollItemComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function PayrollItemComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, PayrollItemComponent_Conditional_3_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Payroll Components ");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [MatCardFooter, MatFormField, MatLabel, MatError, MatCardContent, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, MatCardTitle, MatCardHeader, MatCard, DataGridComponent, BreadcrumbComponent, MatInput, FiltableSelectInputComponent, MatOption, MatSelect], encapsulation: 2 });
var PayrollItemComponent = _PayrollItemComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollItemComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-item", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Payroll Components '"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  </app-data-grid>

  @if (modalOpen) {
    <div class="modal">
      @if (modalOpen) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Payroll Component ' : 'Edit Payroll Component '}}</mat-card-title>
            </div>
          </mat-card-header>
          <form [formGroup]="payrollItemForm" (ngSubmit)="createPayrollItem()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <div class="row">
                <div class="col-sm-6">
                  <app-filtable-select-input
                    [data]="payroll"
                    [dataDisplay]="'payroll'"
                    selectLabel ="Select Payroll"
                    formControlName="payroll"
                    >
                  </app-filtable-select-input>
                  @if (payrollItemForm.get('payroll')?.hasError('required')) {
                    <mat-error>Please select payroll</mat-error>
                  }
                </div>
                <div class="col-sm-6">
                  <app-filtable-select-input
                    [data]="employees"
                    [dataDisplay]="'name'"
                    selectLabel ="Select Employee"
                    formControlName="employee"
                    >
                  </app-filtable-select-input>
                  @if (payrollItemForm.get('employee')?.hasError('required')) {
                    <mat-error>Please select employee</mat-error>
                  }
                </div>
                <div class="col-sm-6">
                  <app-filtable-select-input
                    [data]="payComponents"
                    [dataDisplay]="'payComponent'"
                    selectLabel ="Select Pay Component"
                    formControlName="payComponent"
                    >
                  </app-filtable-select-input>
                  @if (payrollItemForm.get('payComponent')?.hasError('required')) {
                    <mat-error>Please select pay component</mat-error>
                  }
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Item Quantity</mat-label>
                    <input matInput type="number" step=".01" min="0.00" placeholder="Item Quantity" formControlName="quantity" />
                    @if (payrollItemForm.get('quantity')?.hasError('required')) {
                      <mat-error>Quantity is required</mat-error>
                    }
                    @if (payrollItemForm.get('quantity')?.hasError('min')) {
                      <mat-error>Minimum Quantity is 1</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Is It Taxable</mat-label>
                    <mat-select formControlName="isTaxable">
                      <mat-option disabled>Please Select option</mat-option>
                      <mat-option [value]="true">Yes</mat-option>
                      <mat-option [value]="false">Not Taxable</mat-option>
                    </mat-select>
                    @if (payrollItemForm.get('isTaxable')?.hasError('required')) {
                      <mat-error>Select an option</mat-error>
                    }
                  </mat-form-field>
                </div>
              </div>
            </mat-card-content>
            <hr>
              <mat-card-footer>
                <div class="row justify-content-end">
                  <div class="col-sm-12">
                    <button type="submit" [disabled]="payrollItemForm.invalid" color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                      <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                    </button>
                    <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">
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
  </main>
` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollItemComponent, { className: "PayrollItemComponent", filePath: "app/modules/human-resource/payroll/payroll-item/payroll-item.component.ts", lineNumber: 24 });
})();

// src/app/modules/human-resource/payroll/enums/PayComponentType.ts
var PayComponentType;
(function(PayComponentType2) {
  PayComponentType2["BASE_SALARY"] = "BASE_SALARY";
  PayComponentType2["INCOME_TAX"] = "INCOME_TAX";
  PayComponentType2["SOCIAL_SECURITY_TAX"] = "SOCIAL_SECURITY_TAX";
  PayComponentType2["MEDICARE_TAX"] = "MEDICARE_TAX";
  PayComponentType2["GENERIC_EARNING"] = "GENERIC_EARNING";
  PayComponentType2["GENERIC_PRE_TAX_DEDUCTION"] = "GENERIC_PRE_TAX_DEDUCTION";
  PayComponentType2["GENERIC_POST_TAX_DEDUCTION"] = "GENERIC_POST_TAX_DEDUCTION";
  PayComponentType2["GENERIC_CONTRIBUTION"] = "GENERIC_CONTRIBUTION";
  PayComponentType2["OVERTIME_PAY"] = "OVERTIME_PAY";
  PayComponentType2["BONUS"] = "BONUS";
  PayComponentType2["COMMISSION"] = "COMMISSION";
  PayComponentType2["HAZARD_PAY"] = "HAZARD_PAY";
  PayComponentType2["HEALTH_INSURANCE"] = "HEALTH_INSURANCE";
  PayComponentType2["RETIREMENT_PLAN_CONTRIBUTION"] = "RETIREMENT_PLAN_CONTRIBUTION";
  PayComponentType2["UNION_DUES"] = "UNION_DUES";
  PayComponentType2["CHILD_SUPPORT"] = "CHILD_SUPPORT";
  PayComponentType2["LOAN_REPAYMENT"] = "LOAN_REPAYMENT";
  PayComponentType2["GIFT_CARD"] = "GIFT_CARD";
  PayComponentType2["REIMBURSEMENT"] = "REIMBURSEMENT";
  PayComponentType2["ALLOWANCE"] = "ALLOWANCE";
})(PayComponentType || (PayComponentType = {}));
function isCoreSystemComponent(type) {
  return [
    PayComponentType.BASE_SALARY,
    PayComponentType.INCOME_TAX
    // Add other taxes if your backend logic specifically looks for them by name
    // PayComponentType.SOCIAL_SECURITY_TAX,
    // PayComponentType.MEDICARE_TAX,
  ].includes(type);
}

// src/app/modules/human-resource/payroll/payroll-pay-component/payroll-pay-component.component.ts
function PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Component name is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayComponentComponent_Conditional_6_Conditional_1_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "titlecase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r3 = ctx.$implicit;
    \u0275\u0275property("value", type_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, type_r3));
  }
}
function PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Component type is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Select an option");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Calculation value is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayComponentComponent_Conditional_6_Conditional_1_For_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const calculationType_r4 = ctx.$implicit;
    \u0275\u0275property("value", calculationType_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(calculationType_r4);
  }
}
function PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Calculation type is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Calculation value is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayComponentComponent_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function PayrollPayComponentComponent_Conditional_6_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createPayrollComponent());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11)(9, "mat-form-field", 12)(10, "mat-label");
    \u0275\u0275text(11, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 13);
    \u0275\u0275conditionalCreate(13, PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_13_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 11)(15, "mat-form-field", 12)(16, "mat-label");
    \u0275\u0275text(17, "Component Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-select", 14);
    \u0275\u0275repeaterCreate(19, PayrollPayComponentComponent_Conditional_6_Conditional_1_For_20_Template, 3, 4, "mat-option", 15, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_21_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 11)(23, "mat-form-field", 12)(24, "mat-label");
    \u0275\u0275text(25, "System Identifier");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 16);
    \u0275\u0275elementStart(27, "mat-icon", 17);
    \u0275\u0275text(28, "vpn_key");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "mat-hint");
    \u0275\u0275text(30, "The functional type for system calculations. Set automatically.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 11)(32, "mat-form-field", 12)(33, "mat-label");
    \u0275\u0275text(34, "Is It Recurring");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "mat-select", 18)(36, "mat-option", 15);
    \u0275\u0275text(37, "Yes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "mat-option", 15);
    \u0275\u0275text(39, "Not Recurring");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(40, PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_40_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 11)(42, "mat-form-field", 12)(43, "mat-label");
    \u0275\u0275text(44, "Calculation Value");
    \u0275\u0275elementEnd();
    \u0275\u0275element(45, "input", 19);
    \u0275\u0275conditionalCreate(46, PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_46_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "div", 11)(48, "mat-form-field", 12)(49, "mat-label");
    \u0275\u0275text(50, "Payroll Calculation Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "mat-select", 20);
    \u0275\u0275repeaterCreate(52, PayrollPayComponentComponent_Conditional_6_Conditional_1_For_53_Template, 2, 2, "mat-option", 15, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(54, PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_54_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 11)(56, "mat-form-field", 12)(57, "mat-label");
    \u0275\u0275text(58, "Processing Order");
    \u0275\u0275elementEnd();
    \u0275\u0275element(59, "input", 21);
    \u0275\u0275conditionalCreate(60, PayrollPayComponentComponent_Conditional_6_Conditional_1_Conditional_60_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(61, "hr");
    \u0275\u0275elementStart(62, "mat-card-footer")(63, "div", 22)(64, "div", 23)(65, "button", 24)(66, "span", 25);
    \u0275\u0275element(67, "i", 26);
    \u0275\u0275text(68, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(69, "button", 27);
    \u0275\u0275listener("click", function PayrollPayComponentComponent_Conditional_6_Conditional_1_Template_button_click_69_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(70, "span", 25);
    \u0275\u0275element(71, "i", 28);
    \u0275\u0275text(72, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_6_0;
    let tmp_9_0;
    let tmp_10_0;
    let tmp_12_0;
    let tmp_13_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Payroll Component " : "Edit Payroll Component ");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.payrollComponentForm);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.payrollComponentForm.get("name")) == null ? null : tmp_4_0.hasError("required")) ? 13 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.payComponentTypes);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_6_0 = ctx_r1.payrollComponentForm.get("componentType")) == null ? null : tmp_6_0.hasError("required")) ? 21 : -1);
    \u0275\u0275advance(15);
    \u0275\u0275property("value", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", false);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_9_0 = ctx_r1.payrollComponentForm.get("isRecurring")) == null ? null : tmp_9_0.hasError("required")) ? 40 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_10_0 = ctx_r1.payrollComponentForm.get("calculationValue")) == null ? null : tmp_10_0.hasError("required")) ? 46 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.calculationTypes);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_12_0 = ctx_r1.payrollComponentForm.get("calculationType")) == null ? null : tmp_12_0.hasError("required")) ? 54 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_13_0 = ctx_r1.payrollComponentForm.get("processingOrder")) == null ? null : tmp_13_0.hasError("required")) ? 60 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.payrollComponentForm.invalid);
  }
}
function PayrollPayComponentComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, PayrollPayComponentComponent_Conditional_6_Conditional_1_Template, 73, 11, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _PayrollPayComponentComponent = class _PayrollPayComponentComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog, router) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.router = router;
    this.payrollComponentService = inject(PayrollComponentService);
    this.calculationTypes = [];
    this.payComponentTypes = Object.values(PayComponentType);
    this.tableColumnHeaders = [
      { header: "Component Name", value: "name" },
      { header: "Component Type", value: "componentType" },
      { header: "Calculation Value", value: "calculationValue" },
      { header: "Processing Order", value: "processingOrder" },
      { header: "Is it Recurring", value: "isRecurring", dataType: "boolean" },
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
        label: "Manage Assignments",
        icon: "group_add",
        color: "accent",
        function: (data) => {
          this.manageAssignments(data["id"], data["name"]);
        }
      },
      {
        label: "Active",
        icon: "",
        color: "accent",
        function: (data) => {
          this.deactivatePayrollComponent(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["name"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Payroll Component",
      icon: "add_circle",
      modalId: "CREATEPAYROLLDEDUCTION",
      function: () => {
        this.openModal();
      }
    }];
    this.payrollComponentForm = this.formBuilder.group({
      id: [null],
      // Important for patching values on edit
      name: ["", [Validators.required]],
      componentType: ["", [Validators.required]],
      systemIdentifier: [{ value: null, disabled: true }, [Validators.required]],
      // Start as disabled
      isRecurring: [null, [Validators.required]],
      // Use null for initial value of booleans
      calculationValue: ["", [Validators.required, Validators.min(0)]],
      calculationType: ["", [Validators.required]],
      processingOrder: ["", [Validators.required, Validators.min(0)]],
      description: [""],
      // Add isPreTax if your backend model includes it
      isPreTax: [false]
    });
  }
  ngOnInit() {
    this.loadData();
    this.calculationTypes = Object.values(CalculationType).filter((key) => isNaN(Number(key)));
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
    this.payrollComponentForm.get("componentType")?.valueChanges.subscribe((value) => {
      const systemIdentifierControl = this.payrollComponentForm.get("systemIdentifier");
      if (value) {
        systemIdentifierControl?.setValue(value);
        if (isCoreSystemComponent(value)) {
        }
      } else {
        systemIdentifierControl?.setValue(null);
      }
    });
  }
  loadData() {
    this.payrollComponentService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          name: item.name,
          componentType: item.componentType,
          description: item.description,
          calculationType: item.calculationType,
          processingOrder: item.processingOrder,
          calculationValue: item.calculationValue,
          isRecurring: item.isRecurring,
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
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  createPayrollComponent() {
    if (!this.payrollComponentForm.valid) {
      console.log("Form is invalid. Raw value:", this.payrollComponentForm.getRawValue());
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    const formValue = this.payrollComponentForm.getRawValue();
    this.payrollComponentService.create(formValue).subscribe({
      next: (payrollComponent) => {
        if (payrollComponent) {
          this.toastr.success(this.translateService.instant("Payroll deduction successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
        this.closeModal();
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
        this.deletePayrollComponent(id);
      }
    });
  }
  deletePayrollComponent(id) {
    this.payrollComponentService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Payroll deduction successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivatePayrollComponent(id, status) {
    this.payrollComponentService.activateOrDeactivate(id, status).subscribe({
      next: (payrollComponent) => {
        if (payrollComponent) {
          this.toastr.success(this.translateService.instant("Payroll Component successfully " + (payrollComponent.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobCategory.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating payroll deduction type: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating payroll deduction type: ${error.error.message}`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  // openModal(data?: TableDataItemInterface) { // Use the specific interface for better type checking
  //   this.modalOpen = true;
  //   this.payrollComponentForm.reset({
  //     isRecurring: null, // Reset booleans to null
  //     isPreTax: false
  //   });
  //
  //   if (data) {
  //     this.modalMode = 'edit';
  //     this.payrollComponentForm.patchValue(data);
  //     // The valueChanges subscription will automatically handle showing/hiding the field
  //   } else {
  //     this.modalMode = 'create';
  //     this.showSystemIdentifierField = false; // Ensure it's hidden for new forms
  //   }
  // }
  openModal(data) {
    this.modalOpen = true;
    this.payrollComponentForm.reset({ isRecurring: null });
    if (data) {
      this.modalMode = "edit";
      this.payrollComponentForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  manageAssignments(payComponentId, componentName) {
    this.router.navigate(["/human-resource/payroll/payroll-contribution-deduction-management", payComponentId], {
      queryParams: { componentName }
    });
  }
};
_PayrollPayComponentComponent.\u0275fac = function PayrollPayComponentComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollPayComponentComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog), \u0275\u0275directiveInject(Router));
};
_PayrollPayComponentComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollPayComponentComponent, selectors: [["app-payroll-pay-component"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 7, vars: 12, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "The name of the pay component (e.g., 'Base Salary', 'Overtime', 'Federal Income Tax', '401k Deduction')", "formControlName", "name"], ["formControlName", "componentType"], [3, "value"], ["matInput", "", "formControlName", "systemIdentifier"], ["matSuffix", ""], ["formControlName", "isRecurring"], ["matInput", "", "type", "number", "step", ".00", "placeholder", "calculation value", "formControlName", "calculationValue"], ["formControlName", "calculationType"], ["matInput", "", "type", "number", "placeholder", "The order in which components are processed (e.g., 100 for Earnings, 200 for Pre-Tax Deductions, 300 for Taxes)", "formControlName", "processingOrder"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function PayrollPayComponentComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "main", 0);
    \u0275\u0275element(4, "app-breadcrumb", 1);
    \u0275\u0275elementStart(5, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function PayrollPayComponentComponent_Template_app_data_grid_openCreateModal_5_listener() {
      return ctx.openModal();
    })("pageChange", function PayrollPayComponentComponent_Template_app_data_grid_pageChange_5_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function PayrollPayComponentComponent_Template_app_data_grid_sortChange_5_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, PayrollPayComponentComponent_Conditional_6_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Testing the Pipe: ", \u0275\u0275pipeBind1(2, 10, "this is a test"));
    \u0275\u0275advance(3);
    \u0275\u0275property("name", "Payroll Components ");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 6 : -1);
  }
}, dependencies: [MatCardFooter, MatFormField, MatLabel, MatError, MatCardContent, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatCardTitle, MatCardHeader, MatCard, DataGridComponent, BreadcrumbComponent, MatInput, MatSuffix, MatOption, MatSelect, MatIcon, MatHint, TitleCasePipe], encapsulation: 2 });
var PayrollPayComponentComponent = _PayrollPayComponentComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollPayComponentComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-pay-component", standalone: false, template: `<h2>Testing the Pipe: {{ 'this is a test' | titlecase }}</h2>
<main class="pageWrapper">
  <app-breadcrumb [name]="'Payroll Components '"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  </app-data-grid>

  @if (modalOpen) {
    <div class="modal">
      @if (modalOpen) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Payroll Component ' : 'Edit Payroll Component '}}</mat-card-title>
            </div>
          </mat-card-header>
          <form [formGroup]="payrollComponentForm" (ngSubmit)="createPayrollComponent()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <div class="row">
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Name</mat-label>
                    <input matInput placeholder="The name of the pay component (e.g., 'Base Salary', 'Overtime', 'Federal Income Tax', '401k Deduction')" formControlName="name" />
                    @if (payrollComponentForm.get('name')?.hasError('required')) {
                      <mat-error>Component name is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Component Type</mat-label>
                    <mat-select formControlName="componentType">
                      @for (type of payComponentTypes; track type) {
                        <mat-option [value]="type">{{ type | titlecase}}</mat-option>
                      }
                    </mat-select>
                    @if (payrollComponentForm.get('componentType')?.hasError('required')) {
                      <mat-error>Component type is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>System Identifier</mat-label>
                    <!-- The field is disabled in the form group, so it will be read-only -->
                    <input matInput formControlName="systemIdentifier" />
                    <mat-icon matSuffix>vpn_key</mat-icon>
                    <mat-hint>The functional type for system calculations. Set automatically.</mat-hint>
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Is It Recurring</mat-label>
                    <mat-select formControlName="isRecurring">
                      <mat-option [value]="true">Yes</mat-option>
                      <mat-option [value]="false">Not Recurring</mat-option>
                    </mat-select>
                    @if (payrollComponentForm.get('isRecurring')?.hasError('required')) {
                      <mat-error>Select an option</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Calculation Value</mat-label>
                    <input matInput type="number" step=".00" placeholder="calculation value" formControlName="calculationValue" />
                    @if (payrollComponentForm.get('calculationValue')?.hasError('required')) {
                      <mat-error>Calculation value is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Payroll Calculation Type</mat-label>
                    <mat-select formControlName="calculationType">
                      @for (calculationType of calculationTypes; track calculationType) {
                        <mat-option [value]="calculationType">{{ calculationType }}</mat-option>
                      }
                    </mat-select>
                    @if (payrollComponentForm.get('calculationType')?.hasError('required')) {
                      <mat-error>Calculation type is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Processing Order</mat-label>
                    <input matInput type="number" placeholder="The order in which components are processed (e.g., 100 for Earnings, 200 for Pre-Tax Deductions, 300 for Taxes)" formControlName="processingOrder" />
                    @if (payrollComponentForm.get('processingOrder')?.hasError('required')) {
                      <mat-error>Calculation value is required</mat-error>
                    }
                  </mat-form-field>
                </div>
              </div>
            </mat-card-content>
            <hr>
              <mat-card-footer>
                <div class="row justify-content-end">
                  <div class="col-sm-12">
                    <button type="submit" [disabled]="payrollComponentForm.invalid" color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                      <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                    </button>
                    <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">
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
  </main>
` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollPayComponentComponent, { className: "PayrollPayComponentComponent", filePath: "app/modules/human-resource/payroll/payroll-pay-component/payroll-pay-component.component.ts", lineNumber: 27 });
})();

// src/app/modules/human-resource/payroll/payroll-pay-grade/payroll-pay-grade.component.ts
function PayrollPayGradeComponent_Conditional_5_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Please select grade");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayGradeComponent_Conditional_5_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Minimum Salary is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayGradeComponent_Conditional_5_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Minimum Salary is 00");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayGradeComponent_Conditional_5_Conditional_1_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Maximum Salary is required");
    \u0275\u0275elementEnd();
  }
}
function PayrollPayGradeComponent_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function PayrollPayGradeComponent_Conditional_5_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createPayrollPayGrade());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11);
    \u0275\u0275element(9, "app-filtable-select-input", 12);
    \u0275\u0275conditionalCreate(10, PayrollPayGradeComponent_Conditional_5_Conditional_1_Conditional_10_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 11)(12, "mat-form-field", 13)(13, "mat-label");
    \u0275\u0275text(14, "Minimum Salary");
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "input", 14);
    \u0275\u0275conditionalCreate(16, PayrollPayGradeComponent_Conditional_5_Conditional_1_Conditional_16_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(17, PayrollPayGradeComponent_Conditional_5_Conditional_1_Conditional_17_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 11)(19, "mat-form-field", 13)(20, "mat-label");
    \u0275\u0275text(21, "Maximum Salary");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 15);
    \u0275\u0275conditionalCreate(23, PayrollPayGradeComponent_Conditional_5_Conditional_1_Conditional_23_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(24, "hr");
    \u0275\u0275elementStart(25, "mat-card-footer")(26, "div", 16)(27, "div", 17)(28, "button", 18)(29, "span", 19);
    \u0275\u0275element(30, "i", 20);
    \u0275\u0275text(31, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "button", 21);
    \u0275\u0275listener("click", function PayrollPayGradeComponent_Conditional_5_Conditional_1_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(33, "span", 19);
    \u0275\u0275element(34, "i", 22);
    \u0275\u0275text(35, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_9_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Payroll Component " : "Edit Payroll Component ");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.payrollPayGradeForm);
    \u0275\u0275advance(4);
    \u0275\u0275property("data", ctx_r1.grades)("dataDisplay", "grade");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_6_0 = ctx_r1.payrollPayGradeForm.get("payGradeName")) == null ? null : tmp_6_0.hasError("required")) ? 10 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.payrollPayGradeForm.get("minimumSalary")) == null ? null : tmp_7_0.hasError("required")) ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.payrollPayGradeForm.get("minimumSalary")) == null ? null : tmp_8_0.hasError("min")) ? 17 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_9_0 = ctx_r1.payrollPayGradeForm.get("maximumSalary")) == null ? null : tmp_9_0.hasError("required")) ? 23 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.payrollPayGradeForm.invalid);
  }
}
function PayrollPayGradeComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, PayrollPayGradeComponent_Conditional_5_Conditional_1_Template, 36, 9, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _PayrollPayGradeComponent = class _PayrollPayGradeComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.payrollPayGradeService = inject(PayrollPayGradeService);
    this.gradeService = inject(GradeService);
    this.calculationTypes = [];
    this.grades = [];
    this.tableColumnHeaders = [
      { header: "Pay Grade Name", value: "payGradeName" },
      { header: "Minimum Salary", value: "minimumSalary" },
      { header: "Maximum Salary", value: "maximumSalary" },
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
        icon: "",
        color: "accent",
        function: (data) => {
          this.deactivatePayrollPayGrade(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["name"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Payroll Pay Grade",
      icon: "add_circle",
      modalId: "CREATEPAYROLLPAYGRADE",
      function: () => {
        this.openModal();
      }
    }];
    this.payrollPayGradeForm = this.formBuilder.group({
      payGradeName: ["", [Validators.required]],
      minimumSalary: ["", [Validators.required, Validators.min(0)]],
      maximumSalary: ["", [Validators.required, Validators.min(0)]]
    }, {
      validators: maxGreaterThanMinValidator("minimumSalary", "maximumSalary")
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadGradesData();
    this.calculationTypes = Object.values(CalculationType).filter((key) => isNaN(Number(key)));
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
    this.payrollPayGradeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          payGradeName: item.payGradeName?.grade,
          minimumSalary: item.minimumSalary,
          maximumSalary: item.maximumSalary,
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
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  loadGradesData() {
    this.gradeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(
      // takeUntil(this.destroyRef),
      map((pageData) => {
        if (pageData && pageData.content) {
          this.totalElements = pageData.totalElements;
          this.pageSize = pageData.size;
          this.pageIndex = pageData.number;
          return pageData.content.filter((grade) => grade.active).map((grade) => ({
            id: grade.id,
            grade: grade.grade
          }));
        } else {
          this.totalElements = 0;
          this.pageSize = 10;
          this.pageIndex = 0;
          return [];
        }
      })
    ).subscribe((data) => {
      this.grades = data;
    });
  }
  createPayrollPayGrade() {
    if (!this.payrollPayGradeForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollPayGradeService.create(this.payrollPayGradeForm.value).subscribe({
      next: (payrollPayGrade) => {
        if (payrollPayGrade) {
          this.toastr.success(this.translateService.instant("Payroll pay grade successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
        this.closeModal();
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
        this.deletePayrollPayGrade(id);
      }
    });
  }
  deletePayrollPayGrade(id) {
    this.payrollPayGradeService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Payroll pay grade successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivatePayrollPayGrade(id, status) {
    this.payrollPayGradeService.activateOrDeactivate(id, status).subscribe({
      next: (payrollPayGrade) => {
        if (payrollPayGrade) {
          this.toastr.success(this.translateService.instant("Payroll PayGrade successfully " + (payrollPayGrade.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobCategory.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating payroll pay grade type: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating payroll pay grade type: ${error.error.message}`;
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
    this.payrollPayGradeForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.payrollPayGradeForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_PayrollPayGradeComponent.\u0275fac = function PayrollPayGradeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollPayGradeComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_PayrollPayGradeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollPayGradeComponent, selectors: [["app-payroll-pay-grade"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 6, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-6"], ["selectLabel", "Pay Grade Name", "formControlName", "payGradeName", 3, "data", "dataDisplay"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "type", "number", "step", ".01", "min", "0.00", "placeholder", "Minimum Salary", "formControlName", "minimumSalary"], ["matInput", "", "type", "number", "step", ".01", "min", "0.00", "placeholder", "Maximum Salary", "formControlName", "maximumSalary"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function PayrollPayGradeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "payroll-pay-grade works!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "main", 0);
    \u0275\u0275element(3, "app-breadcrumb", 1);
    \u0275\u0275elementStart(4, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function PayrollPayGradeComponent_Template_app_data_grid_openCreateModal_4_listener() {
      return ctx.openModal();
    })("pageChange", function PayrollPayGradeComponent_Template_app_data_grid_pageChange_4_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function PayrollPayGradeComponent_Template_app_data_grid_sortChange_4_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, PayrollPayGradeComponent_Conditional_5_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275property("name", "Payroll Components ");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 5 : -1);
  }
}, dependencies: [MatCardFooter, MatFormField, MatLabel, MatError, MatCardContent, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, MatCardTitle, MatCardHeader, MatCard, DataGridComponent, BreadcrumbComponent, MatInput, FiltableSelectInputComponent], encapsulation: 2 });
var PayrollPayGradeComponent = _PayrollPayGradeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollPayGradeComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-pay-grade", standalone: false, template: `<p>payroll-pay-grade works!</p>
<main class="pageWrapper">
  <app-breadcrumb [name]="'Payroll Components '"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  </app-data-grid>

  @if (modalOpen) {
    <div class="modal">
      @if (modalOpen) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Payroll Component ' : 'Edit Payroll Component '}}</mat-card-title>
            </div>
          </mat-card-header>
          <form [formGroup]="payrollPayGradeForm" (ngSubmit)="createPayrollPayGrade()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <div class="row">
                <div class="col-sm-6">
                  <app-filtable-select-input
                    [data]="grades"
                    [dataDisplay]="'grade'"
                    selectLabel ="Pay Grade Name"
                    formControlName="payGradeName"
                    >
                  </app-filtable-select-input>
                  @if (payrollPayGradeForm.get('payGradeName')?.hasError('required')) {
                    <mat-error>Please select grade</mat-error>
                  }
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Minimum Salary</mat-label>
                    <input matInput type="number" step=".01" min="0.00" placeholder="Minimum Salary" formControlName="minimumSalary" />
                    @if (payrollPayGradeForm.get('minimumSalary')?.hasError('required')) {
                      <mat-error>Minimum Salary is required</mat-error>
                    }
                    @if (payrollPayGradeForm.get('minimumSalary')?.hasError('min')) {
                      <mat-error>Minimum Salary is 00</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Maximum Salary</mat-label>
                    <input matInput type="number" step=".01" min="0.00" placeholder="Maximum Salary" formControlName="maximumSalary" />
                    @if (payrollPayGradeForm.get('maximumSalary')?.hasError('required')) {
                      <mat-error>Maximum Salary is required</mat-error>
                    }
                  </mat-form-field>
                </div>
              </div>
            </mat-card-content>
            <hr>
              <mat-card-footer>
                <div class="row justify-content-end">
                  <div class="col-sm-12">
                    <button type="submit" [disabled]="payrollPayGradeForm.invalid" color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                      <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                    </button>
                    <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">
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
  </main>
` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollPayGradeComponent, { className: "PayrollPayGradeComponent", filePath: "app/modules/human-resource/payroll/payroll-pay-grade/payroll-pay-grade.component.ts", lineNumber: 26 });
})();

// src/app/modules/human-resource/payroll/payroll-management/payroll-management.component.ts
function PayrollManagementComponent_Conditional_5_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Please select grade");
    \u0275\u0275elementEnd();
  }
}
function PayrollManagementComponent_Conditional_5_Conditional_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Payroll Date is Required");
    \u0275\u0275elementEnd();
  }
}
function PayrollManagementComponent_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-form-card", 5)(1, "form", 6);
    \u0275\u0275listener("ngSubmit", function PayrollManagementComponent_Conditional_5_Conditional_1_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createPayroll());
    });
    \u0275\u0275elementStart(2, "app-form-section", 7)(3, "div", 8)(4, "div", 9);
    \u0275\u0275element(5, "app-filtable-select-input", 10);
    \u0275\u0275conditionalCreate(6, PayrollManagementComponent_Conditional_5_Conditional_1_Conditional_6_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 9)(8, "mat-form-field", 11)(9, "mat-label");
    \u0275\u0275text(10, "Payroll Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "input", 12)(12, "mat-datepicker-toggle", 13)(13, "mat-datepicker", null, 0);
    \u0275\u0275conditionalCreate(15, PayrollManagementComponent_Conditional_5_Conditional_1_Conditional_15_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(16, "div", 14)(17, "app-form-actions")(18, "button", 15);
    \u0275\u0275listener("click", function PayrollManagementComponent_Conditional_5_Conditional_1_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(19, "mat-icon");
    \u0275\u0275text(20, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275text(21, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 16);
    \u0275\u0275listener("click", function PayrollManagementComponent_Conditional_5_Conditional_1_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createPayroll());
    });
    \u0275\u0275elementStart(23, "mat-icon");
    \u0275\u0275text(24, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275text(25, " Save ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_7_0;
    let tmp_10_0;
    const payrollDatepicker_r3 = \u0275\u0275reference(14);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Payroll" : "Edit Payroll");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.payrollForm);
    \u0275\u0275advance(4);
    \u0275\u0275property("data", ctx_r1.payPeriods)("dataDisplay", "period");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.payrollForm.get("payGradeName")) == null ? null : tmp_7_0.hasError("required")) ? 6 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", payrollDatepicker_r3);
    \u0275\u0275advance();
    \u0275\u0275property("for", payrollDatepicker_r3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_10_0 = ctx_r1.payrollForm.get("payrollDate")) == null ? null : tmp_10_0.hasError("required")) ? 15 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx_r1.payrollForm.invalid);
  }
}
function PayrollManagementComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275conditionalCreate(1, PayrollManagementComponent_Conditional_5_Conditional_1_Template, 26, 9, "app-form-card", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _PayrollManagementComponent = class _PayrollManagementComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.payrollService = inject(PayrollService);
    this.payrollPayPeriodService = inject(PayrollPayPeriodService);
    this.payPeriods = [];
    this.tableColumnHeaders = [
      { header: "Created Date", value: "createdAt" },
      { header: "Payroll Date", value: "payrollDate" },
      { header: "Pay Period", value: "payPeriod" },
      { header: "Payroll Status", value: "status" },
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
        icon: "",
        color: "accent",
        function: (data) => {
          this.deactivatePayroll(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["name"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Payroll",
      icon: "add_circle",
      modalId: "CREATEPAYROLL",
      function: () => {
        this.openModal();
      }
    }];
    this.payrollForm = this.formBuilder.group({
      payPeriod: ["", [Validators.required]],
      payrollDate: ["", [Validators.required]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadPayrollPeriodData();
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
    this.payrollService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          createdAt: item.createdDate,
          payrollDate: item.payrollDate,
          payPeriod: item.payPeriod?.periodType,
          status: item.status,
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
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  loadPayrollPeriodData() {
    this.payrollPayPeriodService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(
      // takeUntil(this.destroyRef),
      map((pageData) => {
        if (pageData && pageData.content) {
          this.totalElements = pageData.totalElements;
          this.pageSize = pageData.size;
          this.pageIndex = pageData.number;
          return pageData.content.filter((period) => period.active).map((period) => ({
            id: period.id,
            period: "Start Date: " + period.startDate + "|End Date: " + period.endDate + "|Period Type: " + period.periodType
          }));
        } else {
          this.totalElements = 0;
          this.pageSize = 10;
          this.pageIndex = 0;
          return [];
        }
      })
    ).subscribe((data) => {
      this.payPeriods = data;
    });
  }
  createPayroll() {
    if (!this.payrollForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollService.create(this.payrollForm.value).subscribe({
      next: (payroll) => {
        if (payroll) {
          this.toastr.success(this.translateService.instant("Payroll successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
        this.closeModal();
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
        this.deletePayroll(id);
      }
    });
  }
  deletePayroll(id) {
    this.payrollService.softDelete(id).subscribe(() => {
      this.toastr.success(this.translateService.instant("Payroll  successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivatePayroll(id, status) {
  }
  openModal(data) {
    this.modalOpen = true;
    this.payrollForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.payrollForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_PayrollManagementComponent.\u0275fac = function PayrollManagementComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollManagementComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_PayrollManagementComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollManagementComponent, selectors: [["app-payroll-management"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 6, vars: 9, consts: [["payrollDatepicker", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], ["icon", "ti-wallet", "accent", "blue", 1, "payroll-form-card", 3, "title"], [3, "ngSubmit", "formGroup"], ["title", "Payroll Setup", "icon", "ti-settings", "description", "Period and payment date for this payroll run"], [1, "row"], [1, "col-sm-6"], ["selectLabel", "Payroll Periods", "formControlName", "payPeriod", 3, "data", "dataDisplay"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "Payroll Date", "formControlName", "payrollDate", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["actions", ""], ["type", "button", "mat-flat-button", "", "color", "warn", 3, "click"], ["type", "submit", "mat-flat-button", "", "color", "primary", 3, "click", "disabled"]], template: function PayrollManagementComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "payroll-pay-grade works!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "main", 1);
    \u0275\u0275element(3, "app-breadcrumb", 2);
    \u0275\u0275elementStart(4, "app-data-grid", 3);
    \u0275\u0275listener("openCreateModal", function PayrollManagementComponent_Template_app_data_grid_openCreateModal_4_listener() {
      return ctx.openModal();
    })("pageChange", function PayrollManagementComponent_Template_app_data_grid_pageChange_4_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function PayrollManagementComponent_Template_app_data_grid_sortChange_4_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, PayrollManagementComponent_Conditional_5_Template, 2, 1, "div", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275property("name", "Payroll Management ");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 5 : -1);
  }
}, dependencies: [MatFormField, MatDatepicker, MatDatepickerInput, MatLabel, MatError, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, DataGridComponent, BreadcrumbComponent, MatInput, FiltableSelectInputComponent, MatDatepickerToggle, MatSuffix, MatIcon, MatButton, FormCardComponent, FormSectionComponent, FormActionsComponent], styles: ["\n\n.payroll-form-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 640px;\n}\n.payroll-form-card[_ngcontent-%COMP%]   .fc-card[_ngcontent-%COMP%] {\n  max-height: 85vh;\n  overflow-y: auto;\n}\n/*# sourceMappingURL=payroll-management.component.css.map */"] });
var PayrollManagementComponent = _PayrollManagementComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollManagementComponent, [{
    type: Component,
    args: [{ selector: "app-payroll-management", standalone: false, template: `<p>payroll-pay-grade works!</p>
<main class="pageWrapper">
  <app-breadcrumb [name]="'Payroll Management '"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  </app-data-grid>

  @if (modalOpen) {
    <div class="modal">
      @if (modalOpen) {
        <app-form-card [title]="modalMode === 'create' ? 'Create Payroll' : 'Edit Payroll'" icon="ti-wallet"
          accent="blue" class="payroll-form-card">
          <form [formGroup]="payrollForm" (ngSubmit)="createPayroll()">
            <app-form-section title="Payroll Setup" icon="ti-settings"
              description="Period and payment date for this payroll run">
              <div class="row">
                <div class="col-sm-6">
                  <app-filtable-select-input
                    [data]="payPeriods"
                    [dataDisplay]="'period'"
                    selectLabel ="Payroll Periods"
                    formControlName="payPeriod"
                    >
                  </app-filtable-select-input>
                  @if (payrollForm.get('payGradeName')?.hasError('required')) {
                    <mat-error>Please select grade</mat-error>
                  }
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Payroll Date</mat-label>
                    <input matInput [matDatepicker]="payrollDatepicker" placeholder="Payroll Date" formControlName="payrollDate" />
                    <mat-datepicker-toggle matSuffix [for]="payrollDatepicker"></mat-datepicker-toggle>
                    <mat-datepicker #payrollDatepicker></mat-datepicker>
                    @if (payrollForm.get('payrollDate')?.hasError('required')) {
                      <mat-error>Payroll Date is Required</mat-error>
                    }
                  </mat-form-field>
                </div>
              </div>
            </app-form-section>
          </form>
          <div actions>
            <app-form-actions>
              <button type="button" (click)="closeModal()" mat-flat-button color="warn">
                <mat-icon>close</mat-icon> Cancel
              </button>
              <button type="submit" [disabled]="payrollForm.invalid" (click)="createPayroll()" mat-flat-button color="primary">
                <mat-icon>save</mat-icon> Save
              </button>
            </app-form-actions>
          </div>
        </app-form-card>
      }
    </div>
  }
</main>
`, styles: ["/* src/app/modules/human-resource/payroll/payroll-management/payroll-management.component.scss */\n.payroll-form-card {\n  width: 100%;\n  max-width: 640px;\n}\n.payroll-form-card .fc-card {\n  max-height: 85vh;\n  overflow-y: auto;\n}\n/*# sourceMappingURL=payroll-management.component.css.map */\n"] }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollManagementComponent, { className: "PayrollManagementComponent", filePath: "app/modules/human-resource/payroll/payroll-management/payroll-management.component.ts", lineNumber: 26 });
})();

// src/app/modules/human-resource/payroll/payroll-management.routes.ts
var payrollManagementRoutes = [
  { path: "", component: PayrollComponent },
  { path: "payroll-time-off-types", component: PayrollTimeOffTypeComponent },
  { path: "payroll-time-off-management", component: PayrollTimeOffComponent },
  { path: "payroll-pay-tax", component: PayrollPayTaxComponent },
  { path: "payroll-pay-rate", component: PayrollPayRateComponent },
  { path: "payroll-pay-grades", component: PayrollPayGradeComponent },
  { path: "payroll-component", component: PayrollPayComponentComponent },
  { path: "payroll-pay-item", component: PayrollItemComponent },
  { path: "payroll-pay-periods", component: PayrollPayPeriodComponent },
  // {path:"payroll-contribution-types", component:PayrollContributionTypeComponent},
  // {path:"payroll-deduction-types", component:PayrollDeductionTypeComponent},
  // {path:"payroll-deduction-management", component:PayrollDeductionManagementComponent},
  { path: "payroll-management", component: PayrollManagementComponent },
  { path: "payroll-contribution-deduction-management/:payComponentId", component: PayrollContributionDeductionManagementComponent }
];
var _PayrollManagementRoutes = class _PayrollManagementRoutes {
};
_PayrollManagementRoutes.\u0275fac = function PayrollManagementRoutes_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollManagementRoutes)();
};
_PayrollManagementRoutes.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _PayrollManagementRoutes });
_PayrollManagementRoutes.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(payrollManagementRoutes), RouterModule] });
var PayrollManagementRoutes = _PayrollManagementRoutes;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollManagementRoutes, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(payrollManagementRoutes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

export {
  PayrollComponent,
  PayrollTimeOffTypeComponent,
  PayrollPayTaxComponent,
  PayrollPayRateComponent,
  PayrollPayPeriodComponent,
  PayrollTimeOffComponent,
  PayrollContributionDeductionAddEmployeesComponent,
  PayrollContributionDeductionRemoveEmployeeComponent,
  PayrollContributionDeductionManagementComponent,
  PayrollItemComponent,
  PayrollPayComponentComponent,
  PayrollPayGradeComponent,
  PayrollManagementComponent,
  PayrollManagementRoutes
};
//# sourceMappingURL=chunk-R3AEWFHO.js.map
