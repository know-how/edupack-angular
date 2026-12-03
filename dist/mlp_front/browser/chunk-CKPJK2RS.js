import {
  HostelService
} from "./chunk-Y4IZQPOA.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import "./chunk-KR6IUXAB.js";
import {
  PaginationSearchAndSort
} from "./chunk-TQM7IRIG.js";
import {
  ConfirmationDialogComponent
} from "./chunk-XACAJJCE.js";
import {
  ToastrService
} from "./chunk-H7H2IUXH.js";
import "./chunk-K7D4WMGP.js";
import {
  MatDialog
} from "./chunk-4TVPANBN.js";
import "./chunk-346ISJSG.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import "./chunk-44SH5TOH.js";
import "./chunk-EWTSTZMV.js";
import "./chunk-AOFB76G5.js";
import "./chunk-VF365AI7.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-DNT53SXW.js";
import {
  MatFormFieldModule
} from "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import {
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormBuilder,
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
import "./chunk-GYIHY3GY.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import "./chunk-IIT4VSA5.js";
import "./chunk-DGLLQEAK.js";
import "./chunk-L5HFXBT4.js";
import "./chunk-QQQI3IT2.js";
import "./chunk-KTWYMEMV.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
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
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/hostel-management/hostel-category/hostel-category.component.ts
var _c0 = () => ["Hostel Management", "Categories"];
function HostelCategoryComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "mat-card", 4)(2, "mat-card-header", 5)(3, "div", 6)(4, "mat-card-title", 7);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "form", 8);
    \u0275\u0275listener("ngSubmit", function HostelCategoryComponent_Conditional_3_Template_form_ngSubmit_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCategory());
    });
    \u0275\u0275elementStart(7, "mat-card-content", 9)(8, "div", 10)(9, "div", 11)(10, "mat-form-field", 12)(11, "mat-label");
    \u0275\u0275text(12, "Category Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 11)(15, "mat-form-field", 12)(16, "mat-label");
    \u0275\u0275text(17, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "textarea", 14);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(19, "hr");
    \u0275\u0275elementStart(20, "mat-card-footer")(21, "div", 15)(22, "div", 16)(23, "button", 17)(24, "span", 18);
    \u0275\u0275element(25, "i", 19);
    \u0275\u0275text(26, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 20);
    \u0275\u0275listener("click", function HostelCategoryComponent_Conditional_3_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(28, "span", 18);
    \u0275\u0275element(29, "i", 21);
    \u0275\u0275text(30, " Cancel");
    \u0275\u0275elementEnd()()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.modalMode === "create" ? "Create Category" : "Edit Category", " ");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.categoryForm);
    \u0275\u0275advance(17);
    \u0275\u0275property("disabled", ctx_r1.categoryForm.invalid);
  }
}
var _HostelCategoryComponent = class _HostelCategoryComponent extends PaginationSearchAndSort {
  constructor() {
    super();
    this.service = inject(HostelService);
    this.toastr = inject(ToastrService);
    this.dialog = inject(MatDialog);
    this.fb = inject(FormBuilder);
    this.tableColumnHeaders = [
      { header: "ID", value: "id" },
      { header: "Category Name", value: "category" },
      { header: "Description", value: "description" }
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
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["category"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Category",
      icon: "add_circle",
      modalId: "CREATECATEGORY",
      function: () => {
        this.openModal();
      }
    }];
    this.categoryForm = this.fb.group({
      id: [null],
      category: ["", [Validators.required]],
      description: ["", [Validators.required]]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.service.getCategoryPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((response) => {
      if (response && response.content) {
        this.totalElements = response.totalElements;
        return response.content;
      } else {
        this.totalElements = 0;
        return [];
      }
    })).subscribe((data) => {
      this.tableData = data;
    });
  }
  saveCategory() {
    if (this.categoryForm.invalid) {
      this.toastr.error("Please fill all required fields");
      return;
    }
    const data = this.categoryForm.value;
    const request = data.id ? this.service.updateCategory(data.id, data) : this.service.createCategory(data);
    request.subscribe({
      next: () => {
        this.toastr.success(`Category successfully ${data.id ? "updated" : "created"}`);
        this.closeModal();
        this.loadData();
      },
      error: (error) => {
        this.toastr.error(error.error?.message || "Operation failed");
      }
    });
  }
  openModal(data) {
    this.modalOpen = true;
    this.categoryForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.categoryForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  openDeleteConfirmationDialog(id, name) {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: "400px",
      data: {
        title: "Are you sure?",
        message: `Delete ${name}?`,
        confirmButtonText: "Delete",
        cancelButtonText: "Cancel"
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.service.softDeleteCategory(id).subscribe(() => {
          this.toastr.success("Category deleted");
          this.loadData();
        });
      }
    });
  }
  handleBatchAction(event) {
    if (event.action === "modify") {
      this.openModal(event.data[0]);
    } else if (event.action === "delete") {
      if (confirm(`Are you sure you want to delete ${event.data.length} categories?`)) {
        event.data.forEach((item) => this.service.softDeleteCategory(item.id).subscribe());
        setTimeout(() => this.loadData(), 500);
      }
    }
  }
};
_HostelCategoryComponent.\u0275fac = function HostelCategoryComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HostelCategoryComponent)();
};
_HostelCategoryComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HostelCategoryComponent, selectors: [["app-hostel-category"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 12, consts: [[1, "pageWrapper"], [3, "title", "breadcrumb"], [3, "openCreateModal", "batchAction", "pageChange", "sortChange", "searchInput", "columnHeaders", "data", "actions", "createButton", "selectable", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row", "g-3"], [1, "col-md-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Enter category name", "formControlName", "category"], ["matInput", "", "placeholder", "Enter description", "formControlName", "description", "rows", "3"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["type", "button", "color", "warn", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function HostelCategoryComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function HostelCategoryComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("batchAction", function HostelCategoryComponent_Template_app_data_grid_batchAction_2_listener($event) {
      return ctx.handleBatchAction($event);
    })("pageChange", function HostelCategoryComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function HostelCategoryComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function HostelCategoryComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearch($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, HostelCategoryComponent_Conditional_3_Template, 31, 3, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("title", "Room Categories")("breadcrumb", \u0275\u0275pureFunction0(11, _c0));
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("selectable", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [
  CommonModule,
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  FormGroupDirective,
  FormControlName,
  BreadcrumbComponent,
  DataGridComponent,
  MatCardModule,
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatInputModule,
  MatInput,
  MatButtonModule
], encapsulation: 2 });
var HostelCategoryComponent = _HostelCategoryComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HostelCategoryComponent, [{
    type: Component,
    args: [{ selector: "app-hostel-category", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      BreadcrumbComponent,
      DataGridComponent,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [title]="'Room Categories'" [breadcrumb]="['Hostel Management', 'Categories']"></app-breadcrumb>
    <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
        [createButton]="createButton" (openCreateModal)="openModal()" [selectable]="true"
        (batchAction)="handleBatchAction($event)" [totalElements]="totalElements" [pageSize]="pageSize"
        [pageIndex]="pageIndex" (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
        (searchInput)="onSearch($event)">
    </app-data-grid>

    @if (modalOpen) {
    <div class="modal">
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content">
            <mat-card-header class="mat-mdc-card-header">
                <div class="mat-mdc-card-header-text">
                    <mat-card-title class="mat-mdc-card-title m-b-0">
                        {{modalMode === 'create' ? 'Create Category' : 'Edit Category'}}
                    </mat-card-title>
                </div>
            </mat-card-header>
            <form [formGroup]="categoryForm" (ngSubmit)="saveCategory()">
                <mat-card-content class="mat-mdc-card-content b-t-1">
                    <div class="row g-3">
                        <div class="col-md-12">
                            <mat-form-field appearance="outline" class="w-100" color="primary">
                                <mat-label>Category Name</mat-label>
                                <input type="text" matInput placeholder="Enter category name"
                                    formControlName="category" />
                            </mat-form-field>
                        </div>
                        <div class="col-md-12">
                            <mat-form-field appearance="outline" class="w-100" color="primary">
                                <mat-label>Description</mat-label>
                                <textarea matInput placeholder="Enter description" formControlName="description"
                                    rows="3"></textarea>
                            </mat-form-field>
                        </div>
                    </div>
                </mat-card-content>
                <hr>
                <mat-card-footer>
                    <div class="row m-t-16">
                        <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
                            <button type="submit" [disabled]="categoryForm.invalid" color="primary"
                                class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                                <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                            </button>
                            <button type="button" (click)="closeModal()" color="warn"
                                class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base">
                                <span class="mdc-button__label"><i class="ti-close"></i> Cancel</span>
                            </button>
                        </div>
                    </div>
                </mat-card-footer>
            </form>
        </mat-card>
    </div>
    }
</main>` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HostelCategoryComponent, { className: "HostelCategoryComponent", filePath: "app/modules/hostel-management/hostel-category/hostel-category.component.ts", lineNumber: 36 });
})();
export {
  HostelCategoryComponent
};
//# sourceMappingURL=chunk-CKPJK2RS.js.map
