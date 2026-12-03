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

// src/app/modules/parameters/institute/services/institute-value.service.ts
var _InstituteValueService = class _InstituteValueService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/v1/institute/values`;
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
  create(instituteValue) {
    return this.http.post(this.apiUrl, instituteValue);
  }
  update(id, instituteValue) {
    return this.http.put(`${this.apiUrl}/${id}`, instituteValue);
  }
  delete(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
};
_InstituteValueService.\u0275fac = function InstituteValueService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _InstituteValueService)(\u0275\u0275inject(HttpClient));
};
_InstituteValueService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _InstituteValueService, factory: _InstituteValueService.\u0275fac, providedIn: "root" });
var InstituteValueService = _InstituteValueService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InstituteValueService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/modules/parameters/institute/components/institute-values/institute-values.component.ts
function InstituteValuesComponent_app_window_modal_3_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function InstituteValuesComponent_app_window_modal_3_mat_spinner_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 14);
  }
}
function InstituteValuesComponent_app_window_modal_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-window-modal", 4);
    \u0275\u0275listener("closeModal", function InstituteValuesComponent_app_window_modal_3_Template_app_window_modal_closeModal_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "form", 5);
    \u0275\u0275listener("ngSubmit", function InstituteValuesComponent_app_window_modal_3_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275elementStart(2, "mat-form-field", 6)(3, "mat-label");
    \u0275\u0275text(4, "Title");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-form-field", 6)(7, "mat-label");
    \u0275\u0275text(8, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "textarea", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 9)(11, "button", 10);
    \u0275\u0275listener("click", function InstituteValuesComponent_app_window_modal_3_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(12, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 11);
    \u0275\u0275listener("click", function InstituteValuesComponent_app_window_modal_3_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275template(14, InstituteValuesComponent_app_window_modal_3_span_14_Template, 2, 0, "span", 12)(15, InstituteValuesComponent_app_window_modal_3_mat_spinner_15_Template, 1, 0, "mat-spinner", 13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Value" : "New Value");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(12);
    \u0275\u0275property("disabled", ctx_r1.form.invalid || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
var _InstituteValuesComponent = class _InstituteValuesComponent {
  constructor(service, fb, dialog, translate, toastr) {
    this.service = service;
    this.fb = fb;
    this.dialog = dialog;
    this.translate = translate;
    this.toastr = toastr;
    this.isModalOpen = false;
    this.values = [];
    this.isEditing = false;
    this.isLoading = false;
    this.tableColumns = [
      { value: "title", header: "Title" },
      { value: "description", header: "Description" }
    ];
    this.tableActions = [
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.openDeleteConfirmationDialog(row) }
    ];
    this.createButton = [
      { label: "Add Value", icon: "add", function: () => this.openCreateModal() }
    ];
    this.form = this.fb.group({
      id: [null],
      title: ["", Validators.required],
      description: ["", Validators.required],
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
        this.values = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load institute values", err);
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
        console.error("Failed to save value", err);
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
        message: this.translate.instant(`Delete ${item.title}?`),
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
_InstituteValuesComponent.\u0275fac = function InstituteValuesComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _InstituteValuesComponent)(\u0275\u0275directiveInject(InstituteValueService), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(MatDialog), \u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService));
};
_InstituteValuesComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InstituteValuesComponent, selectors: [["app-institute-values"]], decls: 4, vars: 7, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "search", "pageChange", "data", "columnHeaders", "actions", "createButton", "totalElements"], [3, "title", "closeModal", 4, "ngIf"], [3, "closeModal", "title"], [1, "flex", "flex-col", "gap-4", "p-2", 3, "ngSubmit", "formGroup"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "title", "placeholder", "Value Title"], ["matInput", "", "formControlName", "description", "rows", "4", 1, "resize-none"], ["footer", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [4, "ngIf"], ["diameter", "20", 4, "ngIf"], ["diameter", "20"]], template: function InstituteValuesComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function InstituteValuesComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("search", function InstituteValuesComponent_Template_app_data_grid_search_2_listener() {
      return ctx.loadData();
    })("pageChange", function InstituteValuesComponent_Template_app_data_grid_pageChange_2_listener() {
      return ctx.loadData();
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(3, InstituteValuesComponent_app_window_modal_3_Template, 16, 5, "app-window-modal", 3);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Institute Values");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.values)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.values.length);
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
  ReactiveFormsModule,
  FormGroupDirective,
  FormControlName,
  DataGridComponent,
  WindowModalComponent,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatInputModule,
  MatInput,
  MatButtonModule,
  MatButton,
  BreadcrumbComponent,
  MatDialogModule,
  TranslateModule,
  MatProgressSpinnerModule,
  MatProgressSpinner
], encapsulation: 2 });
var InstituteValuesComponent = _InstituteValuesComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InstituteValuesComponent, [{
    type: Component,
    args: [{ selector: "app-institute-values", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      DataGridComponent,
      WindowModalComponent,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      BreadcrumbComponent,
      MatDialogModule,
      TranslateModule,
      MatProgressSpinnerModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Institute Values'"></app-breadcrumb>
    <app-data-grid [data]="values" [columnHeaders]="tableColumns" [actions]="tableActions"
        [createButton]="createButton" (openCreateModal)="openCreateModal()" (search)="loadData()"
        (pageChange)="loadData()" [totalElements]="values.length"></app-data-grid>
</main>

<app-window-modal *ngIf="isModalOpen" [title]="isEditing ? 'Edit Value' : 'New Value'" (closeModal)="closeModal()">
    <form [formGroup]="form" (ngSubmit)="save()" class="flex flex-col gap-4 p-2">
        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Title</mat-label>
            <input matInput formControlName="title" placeholder="Value Title">
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Description</mat-label>
            <textarea matInput formControlName="description" rows="4" class="resize-none"></textarea>
        </mat-form-field>

    </form>

    <div footer>
        <button mat-button type="button" (click)="closeModal()">Cancel</button>
        <button mat-flat-button color="primary" (click)="save()" [disabled]="form.invalid || isLoading">
            <span *ngIf="!isLoading">Save</span>
            <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
        </button>
    </div>
</app-window-modal>` }]
  }], () => [{ type: InstituteValueService }, { type: FormBuilder }, { type: MatDialog }, { type: TranslateService }, { type: ToastrService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InstituteValuesComponent, { className: "InstituteValuesComponent", filePath: "app/modules/parameters/institute/components/institute-values/institute-values.component.ts", lineNumber: 40 });
})();

export {
  InstituteValuesComponent
};
//# sourceMappingURL=chunk-WSB3UNRG.js.map
