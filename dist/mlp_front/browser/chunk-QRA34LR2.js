import {
  DepartmentService
} from "./chunk-DWVVVYDE.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  SubDepartmentService
} from "./chunk-SN2LTH5A.js";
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
  TranslateModule,
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  ToastrService
} from "./chunk-H7H2IUXH.js";
import "./chunk-K7D4WMGP.js";
import {
  MatDialog
} from "./chunk-4TVPANBN.js";
import "./chunk-346ISJSG.js";
import "./chunk-5X5FYKMZ.js";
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
import "./chunk-MIKBIBK7.js";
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
  DestroyRef,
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
import "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/hr/sub-department/sub-department.component.ts
function SubDepartmentComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function SubDepartmentComponent_Conditional_4_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createSubDepartment());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11)(9, "mat-form-field", 12)(10, "mat-label");
    \u0275\u0275text(11, "Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-form-field", 12)(14, "mat-label");
    \u0275\u0275text(15, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "app-filtable-select-input", 15);
    \u0275\u0275elementStart(18, "mat-form-field", 12)(19, "mat-label");
    \u0275\u0275text(20, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "textarea", 16);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(22, "hr");
    \u0275\u0275elementStart(23, "mat-card-footer")(24, "div", 17)(25, "div", 18)(26, "button", 19)(27, "span", 20);
    \u0275\u0275element(28, "i", 21);
    \u0275\u0275text(29, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "button", 22);
    \u0275\u0275listener("click", function SubDepartmentComponent_Conditional_4_Conditional_1_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(31, "span", 20);
    \u0275\u0275element(32, "i", 23);
    \u0275\u0275text(33, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Sub Department" : "Edit Sub Department");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.subDepartmentForm);
    \u0275\u0275advance(12);
    \u0275\u0275property("data", ctx_r1.departments)("dataDisplay", "name")("value", ctx_r1.selectedOptionId)("selectLabel", "Department");
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r1.subDepartmentForm.invalid);
  }
}
function SubDepartmentComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, SubDepartmentComponent_Conditional_4_Conditional_1_Template, 34, 7, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _SubDepartmentComponent = class _SubDepartmentComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.subDepartmentService = inject(SubDepartmentService);
    this.departmentService = inject(DepartmentService);
    this.destroyRef = inject(DestroyRef);
    this.departments = [];
    this.selectedOptionId = null;
    this.tableColumnHeaders = [
      { header: "Code", value: "code" },
      { header: "Name", value: "name" },
      { header: "Department Name", value: "department.name" },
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
          this.deactivateSubDepartment(data["id"], data["active"]);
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
      label: "Add SubDepartment",
      icon: "add_circle",
      modalId: "CREATESUBDEPARMRNT",
      function: () => {
        this.openModal();
      }
    }];
    this.subDepartmentForm = this.formBuilder.group({
      name: ["", [
        Validators.required
        /*, Validators.email*/
      ]],
      code: ["", [
        Validators.required
        /*, Validators.email*/
      ]],
      department: ["", [
        Validators.required
        /*, Validators.email*/
      ]],
      description: ["", [
        Validators.required
        /*, Validators.email*/
      ]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadDeparmentsData();
  }
  loadData() {
    this.subDepartmentService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((subDepartment) => ({
          id: subDepartment.id,
          name: subDepartment.name,
          code: subDepartment.code,
          description: subDepartment.description,
          department: subDepartment.department,
          active: subDepartment.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe((data) => {
      this.tableData = data;
    });
  }
  loadDeparmentsData() {
    this.departmentService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((departments) => {
      if (departments && departments.content) {
        this.totalElements = departments.totalElements;
        this.pageSize = departments.size;
        this.pageIndex = departments.number;
        return departments.content.filter((department) => department.active).map((department) => ({
          id: department.id,
          code: department.code,
          name: department.name,
          description: department.description,
          active: department.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe((data) => {
      console.log(data);
      this.departments = data;
    });
  }
  createSubDepartment() {
    if (!this.subDepartmentForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.subDepartmentService.create(this.subDepartmentForm.value).subscribe({
      next: (subDepartment) => {
        if (subDepartment) {
          console.log("SubDepartment created", subDepartment);
          this.toastr.success(this.translateService.instant("Successfully created sub department"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
      },
      error: (error) => {
        console.error("API error", error);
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
        this.deleteSubDepartment(id);
      }
    });
  }
  deleteSubDepartment(id) {
    console.log(id);
    this.subDepartmentService.softDelete(id).subscribe(() => {
      this.toastr.success(this.translateService.instant("Sub department successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateSubDepartment(id, status) {
    this.subDepartmentService.activateOrDeactivate(id, status).subscribe({
      next: (subDepartment) => {
        if (subDepartment) {
          this.toastr.success(this.translateService.instant("Sub department successfully " + (subDepartment.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("subDepartment.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating subDepartment: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating subDepartment`;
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
    this.subDepartmentForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.selectedOptionId = data["id"];
      this.subDepartmentForm.patchValue(data);
    } else {
      this.modalMode = "create";
      this.selectedOptionId = null;
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_SubDepartmentComponent.\u0275fac = function SubDepartmentComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SubDepartmentComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_SubDepartmentComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SubDepartmentComponent, selectors: [["app-sub-department"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 5, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "sub department code", "formControlName", "code"], ["type", "text", "matInput", "", "placeholder", "Sub department name", "formControlName", "name"], ["formControlName", "department", 3, "data", "dataDisplay", "value", "selectLabel"], ["matInput", "", "formControlName", "description"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function SubDepartmentComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function SubDepartmentComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function SubDepartmentComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function SubDepartmentComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275text(3, " >");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, SubDepartmentComponent_Conditional_4_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Sub Department Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.modalOpen ? 4 : -1);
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
  TranslateModule,
  DataGridComponent,
  BreadcrumbComponent,
  FiltableSelectInputComponent,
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
var SubDepartmentComponent = _SubDepartmentComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SubDepartmentComponent, [{
    type: Component,
    args: [{ selector: "app-sub-department", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      TranslateModule,
      DataGridComponent,
      BreadcrumbComponent,
      FiltableSelectInputComponent,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule
    ], template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Sub Department Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
    ></app-data-grid>

  @if (modalOpen) {
  <div class="modal">
    @if (modalOpen) {
    <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content">
      <mat-card-header class="mat-mdc-card-header">
        <div class="mat-mdc-card-header-text">
          <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Sub Department' : 'Edit
            Sub Department'}}</mat-card-title>
        </div>
      </mat-card-header>
      <form [formGroup]="subDepartmentForm" (ngSubmit)="createSubDepartment()">
        <mat-card-content class="mat-mdc-card-content b-t-1">
          <div class="row">
            <div class="col-sm-12">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Code</mat-label>
                <input type="text" matInput placeholder="sub department code" formControlName="code" />
              </mat-form-field>
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Name</mat-label>
                <input type="text" matInput placeholder="Sub department name" formControlName="name" />
              </mat-form-field>
              <app-filtable-select-input [data]="departments" [dataDisplay]="'name'" [value]="selectedOptionId"
                [selectLabel]="'Department'" formControlName="department"></app-filtable-select-input>
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Description</mat-label>
                <textarea matInput formControlName="description"></textarea>
              </mat-form-field>
            </div>
          </div>
        </mat-card-content>
        <hr>
        <mat-card-footer>
          <div class="row m-t-16">
            <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
              <button type="submit" [disabled]="subDepartmentForm.invalid" color="primary"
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
</main>` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SubDepartmentComponent, { className: "SubDepartmentComponent", filePath: "app/modules/human-resource/hr/sub-department/sub-department.component.ts", lineNumber: 49 });
})();
export {
  SubDepartmentComponent
};
//# sourceMappingURL=chunk-QRA34LR2.js.map
