import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-DR3MZTGW.js";
import {
  environment
} from "./chunk-KR6IUXAB.js";
import {
  WindowModalComponent
} from "./chunk-WCAPJGFD.js";
import {
  ConfirmationDialogComponent
} from "./chunk-XACAJJCE.js";
import {
  TranslateModule,
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  ToastrService
} from "./chunk-H7H2IUXH.js";
import {
  MatDialog,
  MatDialogModule
} from "./chunk-4TVPANBN.js";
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
  HttpClient,
  HttpParams
} from "./chunk-BJJCOLQ5.js";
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
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";

// src/app/modules/parameters/institute/services/legal-entity.service.ts
var _LegalEntityService = class _LegalEntityService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/v1/institute/legal-entities`;
  }
  findAll() {
    return this.http.get(`${this.apiUrl}/all`);
  }
  findAllPageable(page, size, searchQuery, sort) {
    let params = new HttpParams().set("page", page.toString()).set("size", size.toString()).set("searchQuery", searchQuery).set("sort", sort);
    return this.http.get(`${this.apiUrl}/active-pageable`, { params });
  }
  findById(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  create(legalEntity) {
    return this.http.post(this.apiUrl, legalEntity);
  }
  update(id, legalEntity) {
    return this.http.put(`${this.apiUrl}/${id}`, legalEntity);
  }
  delete(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
};
_LegalEntityService.\u0275fac = function LegalEntityService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LegalEntityService)(\u0275\u0275inject(HttpClient));
};
_LegalEntityService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LegalEntityService, factory: _LegalEntityService.\u0275fac, providedIn: "root" });
var LegalEntityService = _LegalEntityService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LegalEntityService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/modules/parameters/institute/components/legal-entities/legal-entities.component.ts
function LegalEntitiesComponent_app_window_modal_3_span_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function LegalEntitiesComponent_app_window_modal_3_mat_spinner_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 17);
  }
}
function LegalEntitiesComponent_app_window_modal_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-window-modal", 4);
    \u0275\u0275listener("closeModal", function LegalEntitiesComponent_app_window_modal_3_Template_app_window_modal_closeModal_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "form", 5);
    \u0275\u0275listener("ngSubmit", function LegalEntitiesComponent_app_window_modal_3_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275elementStart(2, "mat-form-field", 6)(3, "mat-label");
    \u0275\u0275text(4, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-form-field", 6)(7, "mat-label");
    \u0275\u0275text(8, "Registration Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 9)(11, "mat-form-field", 6)(12, "mat-label");
    \u0275\u0275text(13, "Tax ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-form-field", 6)(16, "mat-label");
    \u0275\u0275text(17, "Date Registered");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "div", 12)(20, "button", 13);
    \u0275\u0275listener("click", function LegalEntitiesComponent_app_window_modal_3_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(21, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 14);
    \u0275\u0275listener("click", function LegalEntitiesComponent_app_window_modal_3_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275template(23, LegalEntitiesComponent_app_window_modal_3_span_23_Template, 2, 0, "span", 15)(24, LegalEntitiesComponent_app_window_modal_3_mat_spinner_24_Template, 1, 0, "mat-spinner", 16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Entity" : "New Entity");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(21);
    \u0275\u0275property("disabled", ctx_r1.form.invalid || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
var _LegalEntitiesComponent = class _LegalEntitiesComponent {
  constructor(service, fb, dialog, translate, toastr) {
    this.service = service;
    this.fb = fb;
    this.dialog = dialog;
    this.translate = translate;
    this.toastr = toastr;
    this.isModalOpen = false;
    this.legalEntities = [];
    this.isEditing = false;
    this.isLoading = false;
    this.tableColumns = [
      { value: "name", header: "Name" },
      { value: "registrationNumber", header: "Reg. Number" },
      { value: "taxId", header: "Tax ID" },
      { value: "dateRegistered", header: "Date Reg." }
    ];
    this.tableActions = [
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.openDeleteConfirmationDialog(row) }
    ];
    this.createButton = [{
      label: "Add Entity",
      icon: "add",
      modalId: "CREATE_ENTITY",
      function: () => {
        this.openCreateModal();
      }
    }];
    this.form = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      registrationNumber: ["", Validators.required],
      taxId: [""],
      dateRegistered: [""],
      instituteId: [null]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.isLoading = true;
    this.service.findAll().subscribe({
      next: (data) => {
        this.legalEntities = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load legal entities", err);
        this.isLoading = false;
      }
    });
  }
  openCreateModal() {
    this.isEditing = false;
    this.form.reset();
    this.isModalOpen = true;
  }
  openEditModal(item) {
    this.isEditing = true;
    this.form.patchValue(item);
    this.isModalOpen = true;
  }
  closeModal() {
    this.isModalOpen = false;
  }
  save() {
    if (this.form.invalid || this.isLoading)
      return;
    this.isLoading = true;
    const item = this.form.value;
    const request = this.isEditing ? this.service.update(item.id, item) : this.service.create(item);
    request.subscribe({
      next: () => {
        this.toastr.success(this.translate.instant(this.isEditing ? "Updated Successfully" : "Created Successfully"));
        this.loadData();
        this.closeModal();
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to save legal entity", err);
        this.toastr.error(err.error?.message || "Failed to save");
        this.isLoading = false;
      }
    });
  }
  openDeleteConfirmationDialog(item) {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: "400px",
      data: {
        title: this.translate.instant("Are you sure?"),
        message: this.translate.instant(`Delete ${item.name}?`),
        confirmButtonText: this.translate.instant("Delete"),
        cancelButtonText: this.translate.instant("Cancel")
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.delete(item);
      }
    });
  }
  delete(item) {
    if (item.id) {
      this.service.delete(item.id).subscribe({
        next: () => this.loadData(),
        error: (err) => console.error("Failed to delete", err)
      });
    }
  }
};
_LegalEntitiesComponent.\u0275fac = function LegalEntitiesComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LegalEntitiesComponent)(\u0275\u0275directiveInject(LegalEntityService), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(MatDialog), \u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService));
};
_LegalEntitiesComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LegalEntitiesComponent, selectors: [["app-legal-entities"]], decls: 4, vars: 7, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "search", "pageChange", "data", "columnHeaders", "actions", "createButton", "totalElements"], [3, "title", "closeModal", 4, "ngIf"], [3, "closeModal", "title"], [1, "flex", "flex-col", "gap-4", "p-2", 3, "ngSubmit", "formGroup"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "name", "placeholder", "Entity Name"], ["matInput", "", "formControlName", "registrationNumber", "placeholder", "Reg. Number"], [1, "grid", "grid-cols-2", "gap-4"], ["matInput", "", "formControlName", "taxId", "placeholder", "Tax Identification"], ["matInput", "", "type", "date", "formControlName", "dateRegistered"], ["footer", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [4, "ngIf"], ["diameter", "20", 4, "ngIf"], ["diameter", "20"]], template: function LegalEntitiesComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function LegalEntitiesComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("search", function LegalEntitiesComponent_Template_app_data_grid_search_2_listener() {
      return ctx.loadData();
    })("pageChange", function LegalEntitiesComponent_Template_app_data_grid_pageChange_2_listener() {
      return ctx.loadData();
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(3, LegalEntitiesComponent_app_window_modal_3_Template, 25, 5, "app-window-modal", 3);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Legal Entities");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.legalEntities)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.legalEntities.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.isModalOpen);
  }
}, dependencies: [CommonModule, NgIf, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, ReactiveFormsModule, FormGroupDirective, FormControlName, DataGridComponent, WindowModalComponent, MatFormFieldModule, MatFormField, MatLabel, MatInputModule, MatInput, MatButtonModule, MatButton, BreadcrumbComponent, MatDialogModule, TranslateModule, MatProgressSpinnerModule, MatProgressSpinner], encapsulation: 2 });
var LegalEntitiesComponent = _LegalEntitiesComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LegalEntitiesComponent, [{
    type: Component,
    args: [{ selector: "app-legal-entities", standalone: true, imports: [CommonModule, FormsModule, ReactiveFormsModule, DataGridComponent, WindowModalComponent, MatFormFieldModule, MatInputModule, MatButtonModule, BreadcrumbComponent, MatDialogModule, TranslateModule, MatProgressSpinnerModule], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Legal Entities'"></app-breadcrumb>
    <app-data-grid [data]="legalEntities" [columnHeaders]="tableColumns" [actions]="tableActions"
        [createButton]="createButton" (openCreateModal)="openCreateModal()" (search)="loadData()"
        (pageChange)="loadData()" [totalElements]="legalEntities.length"></app-data-grid>
</main>

<app-window-modal *ngIf="isModalOpen" [title]="isEditing ? 'Edit Entity' : 'New Entity'" (closeModal)="closeModal()">
    <form [formGroup]="form" (ngSubmit)="save()" class="flex flex-col gap-4 p-2">
        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Name</mat-label>
            <input matInput formControlName="name" placeholder="Entity Name">
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Registration Number</mat-label>
            <input matInput formControlName="registrationNumber" placeholder="Reg. Number">
        </mat-form-field>

        <div class="grid grid-cols-2 gap-4">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Tax ID</mat-label>
                <input matInput formControlName="taxId" placeholder="Tax Identification">
            </mat-form-field>
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Date Registered</mat-label>
                <input matInput type="date" formControlName="dateRegistered">
            </mat-form-field>
        </div>

    </form>

    <div footer>
        <button mat-button type="button" (click)="closeModal()">Cancel</button>
        <button mat-flat-button color="primary" (click)="save()" [disabled]="form.invalid || isLoading">
            <span *ngIf="!isLoading">Save</span>
            <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
        </button>
    </div>
</app-window-modal>` }]
  }], () => [{ type: LegalEntityService }, { type: FormBuilder }, { type: MatDialog }, { type: TranslateService }, { type: ToastrService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LegalEntitiesComponent, { className: "LegalEntitiesComponent", filePath: "app/modules/parameters/institute/components/legal-entities/legal-entities.component.ts", lineNumber: 27 });
})();

export {
  LegalEntitiesComponent
};
//# sourceMappingURL=chunk-3ND3MG6N.js.map
