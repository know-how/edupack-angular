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
  CommonModule,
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
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/parameters/services/country.service.ts
var _CountryService = class _CountryService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/settings/countries";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      getPage: "",
      // No specific path, just base URL + params
      findAll: "all",
      findById: "",
      // Base URL + ID
      create: "",
      // Base URL
      update: "",
      // Base URL + ID
      activate: "activate-country",
      delete: "delete-country"
    });
  }
};
_CountryService.\u0275fac = function CountryService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CountryService)();
};
_CountryService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CountryService, factory: _CountryService.\u0275fac, providedIn: "root" });
var CountryService = _CountryService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CountryService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/parameters/country/country.component.ts
function CountryComponent_app_window_modal_3_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function CountryComponent_app_window_modal_3_mat_spinner_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 17);
  }
}
function CountryComponent_app_window_modal_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-window-modal", 4);
    \u0275\u0275listener("closeModal", function CountryComponent_app_window_modal_3_Template_app_window_modal_closeModal_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "form", 5)(2, "div", 6)(3, "div", 7)(4, "mat-form-field", 8)(5, "mat-label");
    \u0275\u0275text(6, "Country Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "input", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 10)(9, "mat-form-field", 8)(10, "mat-label");
    \u0275\u0275text(11, "ISO Code (2-char)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 11);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(13, "div", 12)(14, "button", 13);
    \u0275\u0275listener("click", function CountryComponent_app_window_modal_3_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(15, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 14);
    \u0275\u0275listener("click", function CountryComponent_app_window_modal_3_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCountry());
    });
    \u0275\u0275template(17, CountryComponent_app_window_modal_3_span_17_Template, 2, 0, "span", 15)(18, CountryComponent_app_window_modal_3_mat_spinner_18_Template, 1, 0, "mat-spinner", 16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Country" : "Add Country");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.countryForm);
    \u0275\u0275advance(15);
    \u0275\u0275property("disabled", ctx_r1.countryForm.invalid || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
var _CountryComponent = class _CountryComponent {
  constructor(countryService, fb) {
    this.countryService = countryService;
    this.fb = fb;
    this.isModalOpen = false;
    this.countries = [];
    this.isEditing = false;
    this.isLoading = false;
    this.createButtonConfig = [
      { label: "Add Country", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "name", header: "Country Name" },
      { value: "code", header: "ISO Code" }
    ];
    this.filterFields = [
      { name: "name", label: "Country Name", type: "text", colSpan: "col-md-9" },
      { name: "code", label: "ISO Code", type: "text", colSpan: "col-md-3" }
    ];
    this.tableActions = [
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteCountry(row) }
    ];
    this.countryForm = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      code: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(2)]]
    });
  }
  ngOnInit() {
    this.loadCountries();
  }
  loadCountries() {
    this.isLoading = true;
    this.countryService.findAll().subscribe({
      next: (data) => {
        this.countries = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load countries", err);
        this.isLoading = false;
      }
    });
  }
  openCreateModal() {
    this.isEditing = false;
    this.countryForm.reset();
    this.isModalOpen = true;
  }
  openEditModal(country) {
    this.isEditing = true;
    this.countryForm.patchValue(country);
    this.isModalOpen = true;
  }
  closeModal() {
    this.isModalOpen = false;
  }
  saveCountry() {
    if (this.countryForm.invalid)
      return;
    const country = this.countryForm.value;
    const request = this.isEditing ? this.countryService.update(country.id, country) : this.countryService.create(country);
    request.subscribe({
      next: () => {
        this.loadCountries();
        this.closeModal();
      },
      error: (err) => console.error("Failed to save country", err)
    });
  }
  handleBatchAction(event) {
    if (event.action === "modify") {
      this.openEditModal(event.data[0]);
    } else if (event.action === "delete") {
      if (confirm(`Are you sure you want to delete ${event.data.length} countries?`)) {
        event.data.forEach((item) => this.countryService.delete(item.id).subscribe());
        setTimeout(() => this.loadCountries(), 500);
      }
    }
  }
  deleteCountry(country) {
    if (confirm(`Are you sure you want to delete ${country.name}?`) && country.id) {
      this.countryService.delete(country.id).subscribe({
        next: () => this.loadCountries(),
        error: (err) => console.error("Failed to delete country", err)
      });
    }
  }
};
_CountryComponent.\u0275fac = function CountryComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CountryComponent)(\u0275\u0275directiveInject(CountryService), \u0275\u0275directiveInject(FormBuilder));
};
_CountryComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CountryComponent, selectors: [["app-country"]], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "search", "batchAction", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "totalElements"], ["width", "400px", 3, "title", "closeModal", 4, "ngIf"], ["width", "400px", 3, "closeModal", "title"], [1, "p-6", 3, "formGroup"], [1, "row", "g-3"], [1, "col-md-8"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "name", "placeholder", "Name"], [1, "col-md-4"], ["matInput", "", "formControlName", "code", "maxlength", "2", "placeholder", "e.g. US"], ["footer", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [4, "ngIf"], ["diameter", "20", 4, "ngIf"], ["diameter", "20"]], template: function CountryComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function CountryComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("search", function CountryComponent_Template_app_data_grid_search_2_listener() {
      return ctx.loadCountries();
    })("batchAction", function CountryComponent_Template_app_data_grid_batchAction_2_listener($event) {
      return ctx.handleBatchAction($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(3, CountryComponent_app_window_modal_3_Template, 19, 5, "app-window-modal", 3);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Countries");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.countries)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("totalElements", ctx.countries.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.isModalOpen);
  }
}, dependencies: [
  CommonModule,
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
  MatProgressSpinner
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n/*# sourceMappingURL=country.component.css.map */"] });
var CountryComponent = _CountryComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CountryComponent, [{
    type: Component,
    args: [{ selector: "app-country", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      DataGridComponent,
      WindowModalComponent,
      BreadcrumbComponent,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatProgressSpinnerModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Countries'"></app-breadcrumb>
    <app-data-grid [data]="countries" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (search)="loadCountries()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" (batchAction)="handleBatchAction($event)"
        [totalElements]="countries.length">
    </app-data-grid>
</main>

<app-window-modal *ngIf="isModalOpen" (closeModal)="closeModal()" [title]="isEditing ? 'Edit Country' : 'Add Country'"
    width="400px">

    <form [formGroup]="countryForm" class="p-6">
        <div class="row g-3">
            <div class="col-md-8">
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Country Name</mat-label>
                    <input matInput formControlName="name" placeholder="Name">
                </mat-form-field>
            </div>

            <div class="col-md-4">
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>ISO Code (2-char)</mat-label>
                    <input matInput formControlName="code" maxlength="2" placeholder="e.g. US">
                </mat-form-field>
            </div>
        </div>
    </form>

    <div footer>
        <button mat-button type="button" (click)="closeModal()">Cancel</button>
        <button mat-flat-button color="primary" (click)="saveCountry()" [disabled]="countryForm.invalid || isLoading">
            <span *ngIf="!isLoading">Save</span>
            <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
        </button>
    </div>
</app-window-modal>`, styles: ["/* src/app/modules/parameters/country/country.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n/*# sourceMappingURL=country.component.css.map */\n"] }]
  }], () => [{ type: CountryService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CountryComponent, { className: "CountryComponent", filePath: "app/modules/parameters/country/country.component.ts", lineNumber: 35 });
})();

export {
  CountryComponent
};
//# sourceMappingURL=chunk-7UYX5C6L.js.map
