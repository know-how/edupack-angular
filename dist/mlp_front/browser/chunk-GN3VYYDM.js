import {
  FinancialCurrencyService
} from "./chunk-JPDOF2VW.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  WorkflowRegistryService
} from "./chunk-DGZWDG4A.js";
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
  MatError,
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  DefaultValueAccessor,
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

// src/app/modules/financials/financial-currency/financial-currency.component.ts
function FinancialCurrencyComponent_Conditional_3_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Currency name is required");
    \u0275\u0275elementEnd();
  }
}
function FinancialCurrencyComponent_Conditional_3_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Currency Code is required");
    \u0275\u0275elementEnd();
  }
}
function FinancialCurrencyComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function FinancialCurrencyComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createFinancialCurrency());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11)(9, "mat-form-field", 12)(10, "mat-label");
    \u0275\u0275text(11, "Currency Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 13);
    \u0275\u0275conditionalCreate(13, FinancialCurrencyComponent_Conditional_3_Conditional_1_Conditional_13_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 11)(15, "mat-form-field", 12)(16, "mat-label");
    \u0275\u0275text(17, "Currency Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 14);
    \u0275\u0275conditionalCreate(19, FinancialCurrencyComponent_Conditional_3_Conditional_1_Conditional_19_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(20, "hr");
    \u0275\u0275elementStart(21, "mat-card-footer")(22, "div", 15)(23, "div", 16)(24, "button", 17)(25, "span", 18);
    \u0275\u0275element(26, "i", 19);
    \u0275\u0275text(27, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "button", 20);
    \u0275\u0275listener("click", function FinancialCurrencyComponent_Conditional_3_Conditional_1_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(29, "span", 18);
    \u0275\u0275element(30, "i", 21);
    \u0275\u0275text(31, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Pay Tax Bracket" : "Edit Pay Tax Bracket");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.financialCurrencyForm);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.financialCurrencyForm.get("name")) == null ? null : tmp_4_0.hasError("required")) ? 13 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.financialCurrencyForm.get("code")) == null ? null : tmp_5_0.hasError("required")) ? 19 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.financialCurrencyForm.invalid);
  }
}
function FinancialCurrencyComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, FinancialCurrencyComponent_Conditional_3_Conditional_1_Template, 32, 5, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _FinancialCurrencyComponent = class _FinancialCurrencyComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.financialCurrencyService = inject(FinancialCurrencyService);
    this.workflows = inject(WorkflowRegistryService);
    this.tableColumnHeaders = [
      { header: "Code", value: "code" },
      { header: "Name", value: "name" },
      { header: "Default Currency", value: "defaultCurrency", dataType: "boolean" },
      { header: "Status", value: "active" }
    ];
    this.tableActions = [
      {
        label: "Set As Default",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.openModal(data);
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
          this.deactivateFinancialCurrency(data["id"], data["active"]);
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
      label: "Add Financial Currency",
      icon: "add_circle",
      modalId: "CREATEFINANCIALCURRENCY",
      function: () => {
        this.openModal();
      }
    }];
    this.financialCurrencyForm = this.formBuilder.group({
      name: ["", [Validators.required]],
      code: ["", [Validators.required]]
      // defaultCurrency: ['', [Validators.required]]
    });
  }
  ngOnInit() {
    this.registerWorkflows();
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
  registerWorkflows() {
    this.workflows.register("financial-management", [
      {
        id: "fin-open",
        label: "Open Financials",
        icon: "account_balance_wallet",
        run: () => this.workflows.openModule("/financial-management")
      },
      {
        id: "fin-currency",
        label: "System Currencies",
        icon: "currency_bitcoin",
        run: () => this.workflows.openModule("/financial-management", "/financial-management/system-currencies")
      }
    ]);
  }
  loadData() {
    this.financialCurrencyService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          name: item.name,
          code: item.code,
          defaultCurrency: item.defaultCurrency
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
  createFinancialCurrency() {
    console.log(this.financialCurrencyForm.value);
    if (!this.financialCurrencyForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.financialCurrencyService.create(this.financialCurrencyForm.value).subscribe({
      next: (financialCurrency) => {
        if (financialCurrency) {
          this.toastr.success(this.translateService.instant("Payroll pay rate successfully created"), void 0, {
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
        this.deleteFinancialCurrency(id);
      }
    });
  }
  deleteFinancialCurrency(id) {
    this.financialCurrencyService.softDelete(id).subscribe(() => {
      this.toastr.success(this.translateService.instant("Payroll Pay Tax successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateFinancialCurrency(id, status) {
    this.financialCurrencyService.activateOrDeactivate(id, status).subscribe({
      next: (financialCurrency) => {
        if (financialCurrency) {
          this.toastr.success(this.translateService.instant("Manage currency " + (financialCurrency.active ? "activated" : "deactivated")), void 0, {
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
    this.financialCurrencyForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.financialCurrencyForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_FinancialCurrencyComponent.\u0275fac = function FinancialCurrencyComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FinancialCurrencyComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_FinancialCurrencyComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FinancialCurrencyComponent, selectors: [["app-financial-currency"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "Currency Name", "formControlName", "name"], ["matInput", "", "placeholder", "Currency Code", "formControlName", "code"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function FinancialCurrencyComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function FinancialCurrencyComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function FinancialCurrencyComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function FinancialCurrencyComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, FinancialCurrencyComponent_Conditional_3_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Financial Currencies Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  FormGroupDirective,
  FormControlName,
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle,
  MatFormField,
  MatLabel,
  MatError,
  MatInput,
  DataGridComponent,
  BreadcrumbComponent
], encapsulation: 2 });
var FinancialCurrencyComponent = _FinancialCurrencyComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FinancialCurrencyComponent, [{
    type: Component,
    args: [{ selector: "app-financial-currency", standalone: true, imports: [
      ReactiveFormsModule,
      MatCard,
      MatCardContent,
      MatCardFooter,
      MatCardHeader,
      MatCardTitle,
      MatFormField,
      MatLabel,
      MatError,
      MatInput,
      DataGridComponent,
      BreadcrumbComponent
    ], template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Financial Currencies Management'"></app-breadcrumb>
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
          <form [formGroup]="financialCurrencyForm" (ngSubmit)="createFinancialCurrency()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <div class="row">
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Currency Name</mat-label>
                    <input matInput placeholder="Currency Name" formControlName="name" />
                    @if (financialCurrencyForm.get('name')?.hasError('required')) {
                      <mat-error>Currency name is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="col-sm-6">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <mat-label>Currency Code</mat-label>
                    <input matInput placeholder="Currency Code" formControlName="code" />
                    @if (financialCurrencyForm.get('code')?.hasError('required')) {
                      <mat-error>Currency Code is required</mat-error>
                    }
                  </mat-form-field>
                </div>
              </div>
            </mat-card-content>
            <hr>
              <mat-card-footer>
                <div class="row justify-content-end">
                  <div class="col-sm-12">
                    <button type="submit" [disabled]="financialCurrencyForm.invalid"  color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FinancialCurrencyComponent, { className: "FinancialCurrencyComponent", filePath: "app/modules/financials/financial-currency/financial-currency.component.ts", lineNumber: 44 });
})();

export {
  FinancialCurrencyComponent
};
//# sourceMappingURL=chunk-GN3VYYDM.js.map
