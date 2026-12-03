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
  ToastrService
} from "./chunk-H7H2IUXH.js";
import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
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
  MatLabel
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
  MatOption
} from "./chunk-L5HFXBT4.js";
import {
  CommonModule,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  Injectable,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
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
  ɵɵtext,
  ɵɵtextInterpolate2
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/parameters/services/payment-method.service.ts
var _PaymentMethodService = class _PaymentMethodService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/settings/payment-method";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      getPage: "all-payment-methods-pageable",
      findAll: "all-payment-method",
      findById: "get-payment-method-by-id",
      create: "create-payment-method",
      update: "update-payment-method",
      activate: "activate-payment-method",
      delete: "delete-payment-method",
      softDelete: "soft-delete-payment-method"
    });
  }
};
_PaymentMethodService.\u0275fac = function PaymentMethodService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PaymentMethodService)();
};
_PaymentMethodService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PaymentMethodService, factory: _PaymentMethodService.\u0275fac, providedIn: "root" });
var PaymentMethodService = _PaymentMethodService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentMethodService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/parameters/payment-methods/payment-methods.component.ts
function PaymentMethodsComponent_app_window_modal_3_mat_option_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const curr_r3 = ctx.$implicit;
    \u0275\u0275property("value", curr_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", curr_r3.name, " (", curr_r3.code, ") ");
  }
}
function PaymentMethodsComponent_app_window_modal_3_span_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function PaymentMethodsComponent_app_window_modal_3_mat_spinner_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 31);
  }
}
function PaymentMethodsComponent_app_window_modal_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-window-modal", 4);
    \u0275\u0275listener("closeModal", function PaymentMethodsComponent_app_window_modal_3_Template_app_window_modal_closeModal_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "form", 5)(2, "mat-form-field", 6)(3, "mat-label");
    \u0275\u0275text(4, "Method Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-form-field", 6)(7, "mat-label");
    \u0275\u0275text(8, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "textarea", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 9)(11, "mat-form-field", 6)(12, "mat-label");
    \u0275\u0275text(13, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-select", 10)(15, "mat-option", 11);
    \u0275\u0275text(16, "Offline (Cash/Cheque)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-option", 12);
    \u0275\u0275text(18, "Online Gateway");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "mat-form-field", 6)(20, "mat-label");
    \u0275\u0275text(21, "Ledger Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "mat-form-field", 6)(24, "mat-label");
    \u0275\u0275text(25, "Currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "mat-select", 14)(27, "mat-option", 15);
    \u0275\u0275text(28, "Select Currency");
    \u0275\u0275elementEnd();
    \u0275\u0275template(29, PaymentMethodsComponent_app_window_modal_3_mat_option_29_Template, 2, 3, "mat-option", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 17)(31, "mat-checkbox", 18);
    \u0275\u0275text(32, "Requires Referral/Reference No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "mat-checkbox", 19);
    \u0275\u0275text(34, "Requires Proof of Payment Upload");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(35, "mat-divider");
    \u0275\u0275elementStart(36, "h3", 20);
    \u0275\u0275text(37, "Transaction Fees");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 9)(39, "mat-form-field", 6)(40, "mat-label");
    \u0275\u0275text(41, "Fee Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "mat-select", 21)(43, "mat-option", 22);
    \u0275\u0275text(44, "None");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "mat-option", 23);
    \u0275\u0275text(46, "Fixed Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "mat-option", 24);
    \u0275\u0275text(48, "Percentage (%)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "mat-form-field", 6)(50, "mat-label");
    \u0275\u0275text(51, "Fee Value");
    \u0275\u0275elementEnd();
    \u0275\u0275element(52, "input", 25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(53, "div", 26)(54, "button", 27);
    \u0275\u0275listener("click", function PaymentMethodsComponent_app_window_modal_3_Template_button_click_54_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(55, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "button", 28);
    \u0275\u0275listener("click", function PaymentMethodsComponent_app_window_modal_3_Template_button_click_56_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.savePaymentMethod());
    });
    \u0275\u0275template(57, PaymentMethodsComponent_app_window_modal_3_span_57_Template, 2, 0, "span", 29)(58, PaymentMethodsComponent_app_window_modal_3_mat_spinner_58_Template, 1, 0, "mat-spinner", 30);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Method" : "Add Method");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.paymentMethodForm);
    \u0275\u0275advance(26);
    \u0275\u0275property("value", null);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.currencies);
    \u0275\u0275advance(27);
    \u0275\u0275property("disabled", ctx_r1.paymentMethodForm.invalid || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
var _PaymentMethodsComponent = class _PaymentMethodsComponent {
  constructor(paymentMethodService, currencyService, fb, toastr) {
    this.paymentMethodService = paymentMethodService;
    this.currencyService = currencyService;
    this.fb = fb;
    this.toastr = toastr;
    this.isModalOpen = false;
    this.paymentMethods = [];
    this.currencies = [];
    this.isEditing = false;
    this.isLoading = false;
    this.createButtonConfig = [
      { label: "Add Method", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "name", header: "Method Name" },
      { value: "type", header: "Type" },
      { value: "ledgerCode", header: "GL Code" },
      { value: "transactionFeeValue", header: "Fee" }
    ];
    this.tableActions = [
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deletePaymentMethod(row) }
    ];
    this.paymentMethodForm = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      description: [""],
      type: ["OFFLINE", Validators.required],
      ledgerCode: [""],
      requiresReference: [false],
      requiresUpload: [false],
      transactionFeeType: ["NONE"],
      transactionFeeValue: [0],
      currency: [null, Validators.required]
    });
  }
  ngOnInit() {
    this.loadPaymentMethods();
    this.loadCurrencies();
  }
  loadPaymentMethods() {
    this.isLoading = true;
    this.paymentMethodService.findAll().subscribe({
      next: (data) => {
        this.paymentMethods = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load payment methods", err);
        this.isLoading = false;
      }
    });
  }
  loadCurrencies() {
    this.currencyService.findAll().subscribe({
      next: (data) => {
        this.currencies = data;
      },
      error: (err) => {
        console.error("Failed to load currencies", err);
      }
    });
  }
  openCreateModal() {
    this.isEditing = false;
    this.paymentMethodForm.reset();
    this.isModalOpen = true;
  }
  openEditModal(method) {
    this.isEditing = true;
    this.paymentMethodForm.patchValue(__spreadProps(__spreadValues({}, method), {
      currency: method.systemCurrency ? method.systemCurrency.id : null
    }));
    this.isModalOpen = true;
  }
  closeModal() {
    this.isModalOpen = false;
  }
  savePaymentMethod() {
    if (this.paymentMethodForm.invalid)
      return;
    const method = this.paymentMethodForm.value;
    const request = this.isEditing ? this.paymentMethodService.update(method.id, method) : this.paymentMethodService.create(method);
    request.subscribe({
      next: () => {
        this.toastr.success(this.isEditing ? "Payment Method Updated" : "Payment Method Created");
        this.loadPaymentMethods();
        this.closeModal();
      },
      error: (err) => {
        console.error("Failed to save payment method", err);
        this.toastr.error(err.error?.message || "Failed to save payment method");
      }
    });
  }
  deletePaymentMethod(method) {
    if (confirm(`Are you sure you want to delete ${method.name}?`) && method.id) {
      this.paymentMethodService.delete(method.id).subscribe({
        next: () => this.loadPaymentMethods(),
        error: (err) => console.error("Failed to delete payment method", err)
      });
    }
  }
};
_PaymentMethodsComponent.\u0275fac = function PaymentMethodsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PaymentMethodsComponent)(\u0275\u0275directiveInject(PaymentMethodService), \u0275\u0275directiveInject(CurrencyService), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(ToastrService));
};
_PaymentMethodsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentMethodsComponent, selectors: [["app-payment-methods"]], decls: 4, vars: 7, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "search", "data", "columnHeaders", "actions", "createButton", "totalElements"], ["subtitle", "Parameters \xB7 Payment Methods", "width", "500px", 3, "title", "closeModal", 4, "ngIf"], ["subtitle", "Parameters \xB7 Payment Methods", "width", "500px", 3, "closeModal", "title"], [1, "flex", "flex-col", "gap-4", "p-6", 3, "formGroup"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "name", "placeholder", "e.g. Visa Card"], ["matInput", "", "formControlName", "description", "rows", "2"], [1, "grid", "grid-cols-2", "gap-4"], ["formControlName", "type"], ["value", "OFFLINE"], ["value", "ONLINE"], ["matInput", "", "formControlName", "ledgerCode", "placeholder", "e.g. GL-1002"], ["formControlName", "currency"], [3, "value"], [3, "value", 4, "ngFor", "ngForOf"], [1, "flex", "flex-col", "gap-2"], ["formControlName", "requiresReference"], ["formControlName", "requiresUpload"], [1, "text-sm", "font-semibold", "text-gray-500"], ["formControlName", "transactionFeeType"], ["value", "NONE"], ["value", "FIXED"], ["value", "PERCENTAGE"], ["matInput", "", "type", "number", "formControlName", "transactionFeeValue", "min", "0"], ["footer", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [4, "ngIf"], ["diameter", "20", 4, "ngIf"], ["diameter", "20"]], template: function PaymentMethodsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function PaymentMethodsComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("search", function PaymentMethodsComponent_Template_app_data_grid_search_2_listener() {
      return ctx.loadPaymentMethods();
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(3, PaymentMethodsComponent_app_window_modal_3_Template, 59, 7, "app-window-modal", 3);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Payment Methods");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.paymentMethods)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("totalElements", ctx.paymentMethods.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.isModalOpen);
  }
}, dependencies: [
  CommonModule,
  NgForOf,
  NgIf,
  FormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NumberValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  MinValidator,
  ReactiveFormsModule,
  FormGroupDirective,
  FormControlName,
  DataGridComponent,
  WindowModalComponent,
  BreadcrumbComponent,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatInputModule,
  MatInput,
  MatButtonModule,
  MatButton,
  MatSelectModule,
  MatSelect,
  MatOption,
  MatCheckboxModule,
  MatCheckbox,
  MatDividerModule,
  MatDivider,
  MatProgressSpinnerModule,
  MatProgressSpinner
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n/*# sourceMappingURL=payment-methods.component.css.map */"] });
var PaymentMethodsComponent = _PaymentMethodsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentMethodsComponent, [{
    type: Component,
    args: [{ selector: "app-payment-methods", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      DataGridComponent,
      WindowModalComponent,
      BreadcrumbComponent,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatSelectModule,
      MatCheckboxModule,
      MatDividerModule,
      MatProgressSpinnerModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Payment Methods'"></app-breadcrumb>
    <app-data-grid [data]="paymentMethods" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (search)="loadPaymentMethods()" [createButton]="createButtonConfig"
        [totalElements]="paymentMethods.length">
    </app-data-grid>
</main>

<app-window-modal *ngIf="isModalOpen" (closeModal)="closeModal()" [title]="isEditing ? 'Edit Method' : 'Add Method'"
    subtitle="Parameters \xB7 Payment Methods" width="500px">
    <form [formGroup]="paymentMethodForm" class="flex flex-col gap-4 p-6">
        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Method Name</mat-label>
            <input matInput formControlName="name" placeholder="e.g. Visa Card">
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Description</mat-label>
            <textarea matInput formControlName="description" rows="2"></textarea>
        </mat-form-field>

        <div class="grid grid-cols-2 gap-4">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Type</mat-label>
                <mat-select formControlName="type">
                    <mat-option value="OFFLINE">Offline (Cash/Cheque)</mat-option>
                    <mat-option value="ONLINE">Online Gateway</mat-option>
                </mat-select>
            </mat-form-field>
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Ledger Code</mat-label>
                <input matInput formControlName="ledgerCode" placeholder="e.g. GL-1002">
            </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Currency</mat-label>
            <mat-select formControlName="currency">
                <mat-option [value]="null">Select Currency</mat-option>
                <mat-option *ngFor="let curr of currencies" [value]="curr.id">
                    {{ curr.name }} ({{ curr.code }})
                </mat-option>
            </mat-select>
        </mat-form-field>

        <div class="flex flex-col gap-2">
            <mat-checkbox formControlName="requiresReference">Requires Referral/Reference No.</mat-checkbox>
            <mat-checkbox formControlName="requiresUpload">Requires Proof of Payment Upload</mat-checkbox>
        </div>

        <mat-divider></mat-divider>
        <h3 class="text-sm font-semibold text-gray-500">Transaction Fees</h3>

        <div class="grid grid-cols-2 gap-4">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Fee Type</mat-label>
                <mat-select formControlName="transactionFeeType">
                    <mat-option value="NONE">None</mat-option>
                    <mat-option value="FIXED">Fixed Amount</mat-option>
                    <mat-option value="PERCENTAGE">Percentage (%)</mat-option>
                </mat-select>
            </mat-form-field>
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Fee Value</mat-label>
                <input matInput type="number" formControlName="transactionFeeValue" min="0">
            </mat-form-field>
        </div>
    </form>

    <div footer>
        <button mat-button type="button" (click)="closeModal()">Cancel</button>
        <button mat-flat-button color="primary" (click)="savePaymentMethod()"
            [disabled]="paymentMethodForm.invalid || isLoading">
            <span *ngIf="!isLoading">Save</span>
            <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
        </button>
    </div>
</app-window-modal>`, styles: ["/* src/app/modules/parameters/payment-methods/payment-methods.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n/*# sourceMappingURL=payment-methods.component.css.map */\n"] }]
  }], () => [{ type: PaymentMethodService }, { type: CurrencyService }, { type: FormBuilder }, { type: ToastrService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentMethodsComponent, { className: "PaymentMethodsComponent", filePath: "app/modules/parameters/payment-methods/payment-methods.component.ts", lineNumber: 42 });
})();

export {
  PaymentMethodsComponent
};
//# sourceMappingURL=chunk-DWP3H4K3.js.map
