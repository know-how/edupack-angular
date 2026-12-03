import {
  CurrencyService
} from "./chunk-FKWSKNU2.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-DR3MZTGW.js";
import {
  WindowModalComponent
} from "./chunk-WCAPJGFD.js";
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
  MaxLengthValidator,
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

// src/app/modules/parameters/services/bank.service.ts
var _BankService = class _BankService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/settings/bank";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      getPage: "banks-pagination",
      findAll: "get-all-banks",
      findById: "v1/banks",
      create: "v1/banks",
      update: "v1/banks",
      delete: "v1/banks"
    });
  }
};
_BankService.\u0275fac = function BankService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BankService)();
};
_BankService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BankService, factory: _BankService.\u0275fac, providedIn: "root" });
var BankService = _BankService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BankService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/parameters/banks/banks.component.ts
function BanksComponent_app_window_modal_3_mat_option_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currency_r3 = ctx.$implicit;
    \u0275\u0275property("value", currency_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", currency_r3.code, " - ", currency_r3.name, " ");
  }
}
function BanksComponent_app_window_modal_3_span_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function BanksComponent_app_window_modal_3_mat_spinner_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 25);
  }
}
function BanksComponent_app_window_modal_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-window-modal", 4);
    \u0275\u0275listener("closeModal", function BanksComponent_app_window_modal_3_Template_app_window_modal_closeModal_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "form", 5)(2, "mat-form-field", 6)(3, "mat-label");
    \u0275\u0275text(4, "Bank Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 8)(7, "mat-form-field", 6)(8, "mat-label");
    \u0275\u0275text(9, "Short Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-form-field", 6)(12, "mat-label");
    \u0275\u0275text(13, "SWIFT / BIC");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 8)(16, "mat-form-field", 6)(17, "mat-label");
    \u0275\u0275text(18, "Branch");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "input", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "mat-form-field", 6)(21, "mat-label");
    \u0275\u0275text(22, "Account Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(23, "input", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "mat-form-field", 6)(25, "mat-label");
    \u0275\u0275text(26, "Currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "mat-select", 13);
    \u0275\u0275template(28, BanksComponent_app_window_modal_3_mat_option_28_Template, 2, 3, "mat-option", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "mat-form-field", 6)(30, "mat-label");
    \u0275\u0275text(31, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(32, "textarea", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "mat-form-field", 6)(34, "mat-label");
    \u0275\u0275text(35, "Contact Details");
    \u0275\u0275elementEnd();
    \u0275\u0275element(36, "textarea", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 17)(38, "mat-checkbox", 18);
    \u0275\u0275text(39, "Active");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 19)(41, "button", 20);
    \u0275\u0275listener("click", function BanksComponent_app_window_modal_3_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(42, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "button", 21);
    \u0275\u0275listener("click", function BanksComponent_app_window_modal_3_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveBank());
    });
    \u0275\u0275template(44, BanksComponent_app_window_modal_3_span_44_Template, 2, 0, "span", 22)(45, BanksComponent_app_window_modal_3_mat_spinner_45_Template, 1, 0, "mat-spinner", 23);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Bank" : "Add Bank");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.bankForm);
    \u0275\u0275advance(27);
    \u0275\u0275property("ngForOf", ctx_r1.currencies);
    \u0275\u0275advance(15);
    \u0275\u0275property("disabled", ctx_r1.bankForm.invalid || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
var _BanksComponent = class _BanksComponent {
  constructor(bankService, currencyService, fb) {
    this.bankService = bankService;
    this.currencyService = currencyService;
    this.fb = fb;
    this.isModalOpen = false;
    this.banks = [];
    this.currencies = [];
    this.isEditing = false;
    this.isLoading = false;
    this.createButtonConfig = [
      { label: "Add Bank", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "name", header: "Bank Name" },
      { value: "code", header: "Short Code" },
      { value: "swiftCode", header: "SWIFT" },
      { value: "branch", header: "Branch" },
      { value: "accountNumber", header: "Account No." },
      { value: "active", header: "Active" }
    ];
    this.tableActions = [
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteBank(row) }
    ];
    this.bankForm = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      code: ["", Validators.required],
      swiftCode: ["", [Validators.required, Validators.minLength(8), Validators.maxLength(11)]],
      headOfficeAddress: [""],
      contactDetails: [""],
      branch: [""],
      accountNumber: [""],
      currencyId: [null, Validators.required],
      active: [true]
    });
  }
  ngOnInit() {
    this.loadBanks();
    this.loadCurrencies();
  }
  loadBanks() {
    this.isLoading = true;
    this.bankService.findAll().subscribe({
      next: (data) => {
        this.banks = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load banks", err);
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
    this.bankForm.reset({ active: true });
    this.isModalOpen = true;
  }
  openEditModal(bank) {
    this.isEditing = true;
    const formData = __spreadValues({}, bank);
    if (bank.currency && bank.currency.id) {
      formData.currencyId = bank.currency.id;
    }
    this.bankForm.patchValue(formData);
    this.isModalOpen = true;
  }
  closeModal() {
    this.isModalOpen = false;
  }
  saveBank() {
    if (this.bankForm.invalid)
      return;
    const bank = this.bankForm.value;
    const request = this.isEditing ? this.bankService.update(bank.id, bank) : this.bankService.create(bank);
    request.subscribe({
      next: () => {
        this.loadBanks();
        this.closeModal();
      },
      error: (err) => console.error("Failed to save bank", err)
    });
  }
  deleteBank(bank) {
    if (confirm(`Are you sure you want to delete ${bank.name}?`) && bank.id) {
      this.bankService.delete(bank.id).subscribe({
        next: () => this.loadBanks(),
        error: (err) => console.error("Failed to delete bank", err)
      });
    }
  }
};
_BanksComponent.\u0275fac = function BanksComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BanksComponent)(\u0275\u0275directiveInject(BankService), \u0275\u0275directiveInject(CurrencyService), \u0275\u0275directiveInject(FormBuilder));
};
_BanksComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BanksComponent, selectors: [["app-banks"]], decls: 4, vars: 7, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "search", "data", "columnHeaders", "actions", "createButton", "totalElements"], ["width", "500px", 3, "title", "closeModal", 4, "ngIf"], ["width", "500px", 3, "closeModal", "title"], [1, "flex", "flex-col", "gap-4", "p-6", 3, "formGroup"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "name", "placeholder", "Name"], [1, "grid", "grid-cols-2", "gap-4"], ["matInput", "", "formControlName", "code", "placeholder", "Code"], ["matInput", "", "formControlName", "swiftCode", "placeholder", "SWIFT Code", "maxlength", "11"], ["matInput", "", "formControlName", "branch", "placeholder", "Branch Name"], ["matInput", "", "formControlName", "accountNumber", "placeholder", "Account Number"], ["formControlName", "currencyId"], [3, "value", 4, "ngFor", "ngForOf"], ["matInput", "", "formControlName", "headOfficeAddress", "rows", "2"], ["matInput", "", "formControlName", "contactDetails", "rows", "2"], [1, "flex", "flex-col", "justify-start", "gap-2"], ["formControlName", "active"], ["footer", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [4, "ngIf"], ["diameter", "20", 4, "ngIf"], [3, "value"], ["diameter", "20"]], template: function BanksComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function BanksComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("search", function BanksComponent_Template_app_data_grid_search_2_listener() {
      return ctx.loadBanks();
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(3, BanksComponent_app_window_modal_3_Template, 46, 6, "app-window-modal", 3);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Banks");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.banks)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("totalElements", ctx.banks.length);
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
  NgControlStatus,
  NgControlStatusGroup,
  MaxLengthValidator,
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
  MatProgressSpinnerModule,
  MatProgressSpinner,
  MatCheckboxModule,
  MatCheckbox,
  MatSelectModule,
  MatSelect,
  MatOption
], styles: ["\n\n.component-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  background: #f9fafb;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.component-container[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.component-container[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 600;\n  color: #111827;\n  margin: 0;\n}\n.component-container[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: #3b82f6;\n  color: white;\n  border: none;\n  padding: 8px 16px;\n  border-radius: 6px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.component-container[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  background: #2563eb;\n}\n.component-container[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 16px 0;\n}\n.form-grid[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.form-grid[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: #374151;\n}\n.form-grid[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n  border: 1px solid #d1d5db;\n  border-radius: 6px;\n  font-size: 14px;\n  outline: none;\n  transition: border-color 0.2s;\n}\n.form-grid[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: #3b82f6;\n  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);\n}\n.form-grid[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 16px;\n  padding-top: 16px;\n  border-top: 1px solid #e5e7eb;\n}\n.form-grid[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  border-radius: 6px;\n  font-weight: 500;\n  cursor: pointer;\n  border: none;\n}\n.form-grid[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  color: #374151;\n}\n.form-grid[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background: #e5e7eb;\n}\n.form-grid[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: #3b82f6;\n  color: white;\n}\n.form-grid[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  background: #2563eb;\n}\n.form-grid[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:disabled {\n  background: #9ca3af;\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=banks.component.css.map */"] });
var BanksComponent = _BanksComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BanksComponent, [{
    type: Component,
    args: [{ selector: "app-banks", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      DataGridComponent,
      WindowModalComponent,
      BreadcrumbComponent,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatProgressSpinnerModule,
      MatCheckboxModule,
      MatSelectModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Banks'"></app-breadcrumb>
    <app-data-grid [data]="banks" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (search)="loadBanks()" [createButton]="createButtonConfig"
        [totalElements]="banks.length">
    </app-data-grid>
</main>

<app-window-modal *ngIf="isModalOpen" (closeModal)="closeModal()" [title]="isEditing ? 'Edit Bank' : 'Add Bank'"
    width="500px">

    <form [formGroup]="bankForm" class="flex flex-col gap-4 p-6">
        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Bank Name</mat-label>
            <input matInput formControlName="name" placeholder="Name">
        </mat-form-field>

        <div class="grid grid-cols-2 gap-4">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Short Code</mat-label>
                <input matInput formControlName="code" placeholder="Code">
            </mat-form-field>
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>SWIFT / BIC</mat-label>
                <input matInput formControlName="swiftCode" placeholder="SWIFT Code" maxlength="11">
            </mat-form-field>
        </div>

        <div class="grid grid-cols-2 gap-4">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Branch</mat-label>
                <input matInput formControlName="branch" placeholder="Branch Name">
            </mat-form-field>
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Account Number</mat-label>
                <input matInput formControlName="accountNumber" placeholder="Account Number">
            </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Currency</mat-label>
            <mat-select formControlName="currencyId">
                <mat-option *ngFor="let currency of currencies" [value]="currency.id">
                    {{ currency.code }} - {{ currency.name }}
                </mat-option>
            </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Address</mat-label>
            <textarea matInput formControlName="headOfficeAddress" rows="2"></textarea>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Contact Details</mat-label>
            <textarea matInput formControlName="contactDetails" rows="2"></textarea>
        </mat-form-field>

        <div class="flex flex-col justify-start gap-2">
            <mat-checkbox formControlName="active">Active</mat-checkbox>
        </div>
    </form>

    <div footer>
        <button mat-button type="button" (click)="closeModal()">Cancel</button>
        <button mat-flat-button color="primary" (click)="saveBank()" [disabled]="bankForm.invalid || isLoading">
            <span *ngIf="!isLoading">Save</span>
            <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
        </button>
    </div>
</app-window-modal>`, styles: ["/* src/app/modules/parameters/banks/banks.component.scss */\n.component-container {\n  padding: 24px;\n  background: #f9fafb;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.component-container .header-actions {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.component-container .header-actions h1 {\n  font-size: 24px;\n  font-weight: 600;\n  color: #111827;\n  margin: 0;\n}\n.component-container .header-actions .btn-primary {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: #3b82f6;\n  color: white;\n  border: none;\n  padding: 8px 16px;\n  border-radius: 6px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.component-container .header-actions .btn-primary:hover {\n  background: #2563eb;\n}\n.component-container .header-actions .btn-primary i {\n  font-size: 20px;\n}\n.form-grid {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 16px 0;\n}\n.form-grid .form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.form-grid .form-group label {\n  font-size: 14px;\n  font-weight: 500;\n  color: #374151;\n}\n.form-grid .form-group input {\n  padding: 8px 12px;\n  border: 1px solid #d1d5db;\n  border-radius: 6px;\n  font-size: 14px;\n  outline: none;\n  transition: border-color 0.2s;\n}\n.form-grid .form-group input:focus {\n  border-color: #3b82f6;\n  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);\n}\n.form-grid .form-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 16px;\n  padding-top: 16px;\n  border-top: 1px solid #e5e7eb;\n}\n.form-grid .form-actions button {\n  padding: 8px 16px;\n  border-radius: 6px;\n  font-weight: 500;\n  cursor: pointer;\n  border: none;\n}\n.form-grid .form-actions .btn-secondary {\n  background: #f3f4f6;\n  color: #374151;\n}\n.form-grid .form-actions .btn-secondary:hover {\n  background: #e5e7eb;\n}\n.form-grid .form-actions .btn-primary {\n  background: #3b82f6;\n  color: white;\n}\n.form-grid .form-actions .btn-primary:hover {\n  background: #2563eb;\n}\n.form-grid .form-actions .btn-primary:disabled {\n  background: #9ca3af;\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=banks.component.css.map */\n"] }]
  }], () => [{ type: BankService }, { type: CurrencyService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BanksComponent, { className: "BanksComponent", filePath: "app/modules/parameters/banks/banks.component.ts", lineNumber: 39 });
})();

export {
  BanksComponent
};
//# sourceMappingURL=chunk-DYZUDAEL.js.map
