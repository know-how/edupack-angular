import {
  CurrencyService
} from "./chunk-FKWSKNU2.js";
import {
  MatDivider,
  MatDividerModule
} from "./chunk-45SO3N2N.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-DR3MZTGW.js";
import {
  WindowModalComponent
} from "./chunk-WCAPJGFD.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from "./chunk-E5DGDBPR.js";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-44SH5TOH.js";
import {
  MatCheckbox,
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
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MaxValidator,
  MinValidator,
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
  MatNativeDateModule
} from "./chunk-IIT4VSA5.js";
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import {
  CommonModule,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";

// src/app/modules/parameters/currency/currency.component.ts
function CurrencyComponent_app_window_modal_3_ng_container_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 13)(2, "mat-form-field", 9)(3, "mat-label");
    \u0275\u0275text(4, "Exchange Rate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 28);
    \u0275\u0275elementStart(6, "mat-hint");
    \u0275\u0275text(7, "Relative to Base Currency");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 13)(9, "mat-form-field", 9)(10, "mat-label");
    \u0275\u0275text(11, "Effective Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 29)(13, "mat-datepicker-toggle", 30)(14, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const picker_r3 = \u0275\u0275reference(15);
    \u0275\u0275advance(12);
    \u0275\u0275property("matDatepicker", picker_r3);
    \u0275\u0275advance();
    \u0275\u0275property("for", picker_r3);
  }
}
function CurrencyComponent_app_window_modal_3_span_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function CurrencyComponent_app_window_modal_3_mat_spinner_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 31);
  }
}
function CurrencyComponent_app_window_modal_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-window-modal", 5);
    \u0275\u0275listener("closeModal", function CurrencyComponent_app_window_modal_3_Template_app_window_modal_closeModal_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "form", 6)(2, "div", 7)(3, "div", 8)(4, "mat-form-field", 9)(5, "mat-label");
    \u0275\u0275text(6, "Currency Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 11)(9, "mat-form-field", 9)(10, "mat-label");
    \u0275\u0275text(11, "Code (ISO)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 13)(14, "mat-form-field", 9)(15, "mat-label");
    \u0275\u0275text(16, "Symbol");
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "input", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 13)(19, "mat-form-field", 9)(20, "mat-label");
    \u0275\u0275text(21, "Symbol Position");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-select", 15)(23, "mat-option", 16);
    \u0275\u0275text(24, "Before Amount ($10)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-option", 17);
    \u0275\u0275text(26, "After Amount (10$)");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(27, "div", 13)(28, "mat-form-field", 9)(29, "mat-label");
    \u0275\u0275text(30, "Decimal Precision");
    \u0275\u0275elementEnd();
    \u0275\u0275element(31, "input", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 13)(33, "mat-form-field", 9)(34, "mat-label");
    \u0275\u0275text(35, "Sub-Unit Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(36, "input", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 20);
    \u0275\u0275element(38, "mat-divider");
    \u0275\u0275elementStart(39, "h3", 21);
    \u0275\u0275text(40, "Exchange Rate Management");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 20)(42, "mat-checkbox", 22);
    \u0275\u0275text(43, "Is Base Currency (Default)");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(44, CurrencyComponent_app_window_modal_3_ng_container_44_Template, 16, 2, "ng-container", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 24)(46, "button", 25);
    \u0275\u0275listener("click", function CurrencyComponent_app_window_modal_3_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(47, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "button", 26);
    \u0275\u0275listener("click", function CurrencyComponent_app_window_modal_3_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCurrency());
    });
    \u0275\u0275template(49, CurrencyComponent_app_window_modal_3_span_49_Template, 2, 0, "span", 23)(50, CurrencyComponent_app_window_modal_3_mat_spinner_50_Template, 1, 0, "mat-spinner", 27);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Currency" : "Add Currency");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.currencyForm);
    \u0275\u0275advance(43);
    \u0275\u0275property("ngIf", !((tmp_3_0 = ctx_r1.currencyForm.get("defaultCurrency")) == null ? null : tmp_3_0.value));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.currencyForm.invalid || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
var _CurrencyComponent = class _CurrencyComponent {
  constructor(currencyService, fb) {
    this.currencyService = currencyService;
    this.fb = fb;
    this.isModalOpen = false;
    this.currencies = [];
    this.isEditing = false;
    this.isLoading = false;
    this.createButtonConfig = [
      { label: "Add Currency", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "name", header: "Name" },
      { value: "code", header: "Code" },
      { value: "symbol", header: "Symbol" },
      { value: "exchangeRate", header: "Rate" },
      { value: "defaultCurrency", header: "Base" }
    ];
    this.filterFields = [
      { name: "name", label: "Name", type: "text", colSpan: "col-md-5" },
      { name: "code", label: "Code", type: "text", colSpan: "col-md-3" },
      {
        name: "defaultCurrency",
        label: "Base",
        type: "select",
        colSpan: "col-md-4",
        options: [
          { label: "Yes", value: true },
          { label: "No", value: false }
        ]
      }
    ];
    this.tableActions = [
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteCurrency(row) }
    ];
    this.currencyForm = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      code: ["", [Validators.required, Validators.maxLength(3)]],
      symbol: ["", Validators.required],
      symbolPosition: ["BEFORE", Validators.required],
      decimalPrecision: [2, [Validators.min(0), Validators.max(4)]],
      subUnitName: [""],
      defaultCurrency: [false],
      exchangeRate: [1],
      effectiveDate: [/* @__PURE__ */ new Date()],
      active: [true]
    });
  }
  ngOnInit() {
    this.loadCurrencies();
  }
  loadCurrencies() {
    this.isLoading = true;
    this.currencyService.findAll().subscribe({
      next: (data) => {
        this.currencies = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load currencies", err);
        this.isLoading = false;
      }
    });
  }
  openCreateModal() {
    this.isEditing = false;
    this.currencyForm.reset({ defaultCurrency: false });
    this.isModalOpen = true;
  }
  openEditModal(currency) {
    this.isEditing = true;
    this.currencyForm.patchValue(currency);
    this.isModalOpen = true;
  }
  closeModal() {
    this.isModalOpen = false;
  }
  saveCurrency() {
    if (this.currencyForm.invalid)
      return;
    if (this.currencyForm.get("defaultCurrency")?.value) {
      this.currencyForm.patchValue({ exchangeRate: 1 });
    }
    const currency = this.currencyForm.value;
    const request = this.isEditing ? this.currencyService.update(currency.id, currency) : this.currencyService.create(currency);
    request.subscribe({
      next: () => {
        this.loadCurrencies();
        this.closeModal();
      },
      error: (err) => console.error("Failed to save currency", err)
    });
  }
  handleBatchAction(event) {
    if (event.action === "modify") {
      this.openEditModal(event.data[0]);
    } else if (event.action === "delete") {
      if (confirm(`Are you sure you want to delete ${event.data.length} currencies?`)) {
        event.data.forEach((item) => this.currencyService.delete(item.id).subscribe());
        setTimeout(() => this.loadCurrencies(), 500);
      }
    }
  }
  deleteCurrency(currency) {
    if (confirm(`Are you sure you want to delete ${currency.name}?`) && currency.id) {
      this.currencyService.delete(currency.id).subscribe({
        next: () => this.loadCurrencies(),
        error: (err) => console.error("Failed to delete currency", err)
      });
    }
  }
};
_CurrencyComponent.\u0275fac = function CurrencyComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurrencyComponent)(\u0275\u0275directiveInject(CurrencyService), \u0275\u0275directiveInject(FormBuilder));
};
_CurrencyComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CurrencyComponent, selectors: [["app-currency"]], decls: 4, vars: 9, consts: [["picker", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "search", "batchAction", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "totalElements"], ["subtitle", "Parameters \xB7 Currencies", 3, "title", "closeModal", 4, "ngIf"], ["subtitle", "Parameters \xB7 Currencies", 3, "closeModal", "title"], [1, "p-6", 3, "formGroup"], [1, "row", "g-3"], [1, "col-md-8"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "name", "placeholder", "e.g. US Dollar"], [1, "col-md-4"], ["matInput", "", "formControlName", "code", "placeholder", "e.g. USD"], [1, "col-md-6"], ["matInput", "", "formControlName", "symbol", "placeholder", "e.g. $"], ["formControlName", "symbolPosition"], ["value", "BEFORE"], ["value", "AFTER"], ["matInput", "", "type", "number", "formControlName", "decimalPrecision", "min", "0", "max", "4"], ["matInput", "", "formControlName", "subUnitName", "placeholder", "e.g. Cents"], [1, "col-12"], [1, "text-sm", "font-semibold", "text-gray-500", "mt-3", "mb-1"], ["formControlName", "defaultCurrency"], [4, "ngIf"], ["footer", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], ["diameter", "20", 4, "ngIf"], ["matInput", "", "type", "number", "formControlName", "exchangeRate", "placeholder", "1.00"], ["matInput", "", "formControlName", "effectiveDate", 3, "matDatepicker"], ["matIconSuffix", "", 3, "for"], ["diameter", "20"]], template: function CurrencyComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 1);
    \u0275\u0275element(1, "app-breadcrumb", 2);
    \u0275\u0275elementStart(2, "app-data-grid", 3);
    \u0275\u0275listener("openCreateModal", function CurrencyComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("search", function CurrencyComponent_Template_app_data_grid_search_2_listener() {
      return ctx.loadCurrencies();
    })("batchAction", function CurrencyComponent_Template_app_data_grid_batchAction_2_listener($event) {
      return ctx.handleBatchAction($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(3, CurrencyComponent_app_window_modal_3_Template, 51, 6, "app-window-modal", 4);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Currencies");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.currencies)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("totalElements", ctx.currencies.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.isModalOpen);
  }
}, dependencies: [
  CommonModule,
  NgIf,
  FormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NumberValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  MinValidator,
  MaxValidator,
  ReactiveFormsModule,
  FormGroupDirective,
  FormControlName,
  DataGridComponent,
  WindowModalComponent,
  BreadcrumbComponent,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatHint,
  MatSuffix,
  MatInputModule,
  MatInput,
  MatButtonModule,
  MatButton,
  MatCheckboxModule,
  MatCheckbox,
  MatSelectModule,
  MatSelect,
  MatOption,
  MatDatepickerModule,
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
  MatNativeDateModule,
  MatDividerModule,
  MatDivider,
  MatProgressSpinnerModule,
  MatProgressSpinner
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n/*# sourceMappingURL=currency.component.css.map */"] });
var CurrencyComponent = _CurrencyComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurrencyComponent, [{
    type: Component,
    args: [{ selector: "app-currency", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      DataGridComponent,
      WindowModalComponent,
      BreadcrumbComponent,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatCheckboxModule,
      MatSelectModule,
      MatDatepickerModule,
      MatNativeDateModule,
      MatDividerModule,
      MatProgressSpinnerModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Currencies'"></app-breadcrumb>
    <app-data-grid [data]="currencies" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (search)="loadCurrencies()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" (batchAction)="handleBatchAction($event)"
        [totalElements]="currencies.length">
    </app-data-grid>
</main>

<app-window-modal *ngIf="isModalOpen" (closeModal)="closeModal()"
    [title]="isEditing ? 'Edit Currency' : 'Add Currency'" subtitle="Parameters \xB7 Currencies">
    <form [formGroup]="currencyForm" class="p-6">
        <div class="row g-3">
            <div class="col-md-8">
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Currency Name</mat-label>
                    <input matInput formControlName="name" placeholder="e.g. US Dollar">
                </mat-form-field>
            </div>

            <div class="col-md-4">
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Code (ISO)</mat-label>
                    <input matInput formControlName="code" placeholder="e.g. USD">
                </mat-form-field>
            </div>

            <div class="col-md-6">
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Symbol</mat-label>
                    <input matInput formControlName="symbol" placeholder="e.g. $">
                </mat-form-field>
            </div>

            <div class="col-md-6">
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Symbol Position</mat-label>
                    <mat-select formControlName="symbolPosition">
                        <mat-option value="BEFORE">Before Amount ($10)</mat-option>
                        <mat-option value="AFTER">After Amount (10$)</mat-option>
                    </mat-select>
                </mat-form-field>
            </div>

            <div class="col-md-6">
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Decimal Precision</mat-label>
                    <input matInput type="number" formControlName="decimalPrecision" min="0" max="4">
                </mat-form-field>
            </div>

            <div class="col-md-6">
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Sub-Unit Name</mat-label>
                    <input matInput formControlName="subUnitName" placeholder="e.g. Cents">
                </mat-form-field>
            </div>

            <div class="col-12">
                <mat-divider></mat-divider>
                <h3 class="text-sm font-semibold text-gray-500 mt-3 mb-1">Exchange Rate Management</h3>
            </div>

            <div class="col-12">
                <mat-checkbox formControlName="defaultCurrency">Is Base Currency (Default)</mat-checkbox>
            </div>

            <ng-container *ngIf="!currencyForm.get('defaultCurrency')?.value">
                <div class="col-md-6">
                    <mat-form-field appearance="outline" class="w-full">
                        <mat-label>Exchange Rate</mat-label>
                        <input matInput type="number" formControlName="exchangeRate" placeholder="1.00">
                        <mat-hint>Relative to Base Currency</mat-hint>
                    </mat-form-field>
                </div>

                <div class="col-md-6">
                    <mat-form-field appearance="outline" class="w-full">
                        <mat-label>Effective Date</mat-label>
                        <input matInput [matDatepicker]="picker" formControlName="effectiveDate">
                        <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
                        <mat-datepicker #picker></mat-datepicker>
                    </mat-form-field>
                </div>
            </ng-container>
        </div>
    </form>

    <div footer>
        <button mat-button type="button" (click)="closeModal()">Cancel</button>
        <button mat-flat-button color="primary" (click)="saveCurrency()" [disabled]="currencyForm.invalid || isLoading">
            <span *ngIf="!isLoading">Save</span>
            <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
        </button>
    </div>
</app-window-modal>`, styles: ["/* src/app/modules/parameters/currency/currency.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n/*# sourceMappingURL=currency.component.css.map */\n"] }]
  }], () => [{ type: CurrencyService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CurrencyComponent, { className: "CurrencyComponent", filePath: "app/modules/parameters/currency/currency.component.ts", lineNumber: 45 });
})();

export {
  CurrencyComponent
};
//# sourceMappingURL=chunk-CY75IIUM.js.map
