import {
  DepartmentService
} from "./chunk-DWVVVYDE.js";
import {
  FormActionsComponent,
  FormCardComponent,
  FormSectionComponent
} from "./chunk-VZ7Z2SDX.js";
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
  MatButton,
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
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/hr/department/department.component.ts
function DepartmentComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-form-card", 4)(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function DepartmentComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.modalMode === "edit" ? ctx_r1.updateDepartment() : ctx_r1.createDepartment());
    });
    \u0275\u0275elementStart(3, "app-form-section", 6)(4, "div", 7)(5, "div", 8)(6, "mat-form-field", 9)(7, "mat-label");
    \u0275\u0275text(8, "Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 11)(11, "mat-form-field", 9)(12, "mat-label");
    \u0275\u0275text(13, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 13)(16, "mat-form-field", 9)(17, "mat-label");
    \u0275\u0275text(18, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "textarea", 14);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(20, "div", 15)(21, "app-form-actions")(22, "button", 16);
    \u0275\u0275listener("click", function DepartmentComponent_Conditional_3_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(23, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 17);
    \u0275\u0275element(25, "i", 18);
    \u0275\u0275text(26, " Save ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Department" : "Edit Department");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.departmentForm);
    \u0275\u0275advance(22);
    \u0275\u0275property("disabled", ctx_r1.departmentForm.invalid);
  }
}
var _DepartmentComponent = class _DepartmentComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.departmentService = inject(DepartmentService);
    this.tableColumnHeaders = [
      { header: "Code", value: "code" },
      { header: "Name", value: "name" },
      { header: "Status", value: "active" }
    ];
    this.filterFields = [
      { name: "code", label: "Code", type: "text", colSpan: "col-md-3" },
      { name: "name", label: "Name", type: "text", colSpan: "col-md-6" },
      {
        name: "active",
        label: "Status",
        type: "select",
        colSpan: "col-md-3",
        options: [
          { label: "Active", value: true },
          { label: "Inactive", value: false }
        ]
      }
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
          this.deactivateDepartment(data["id"], data["active"]);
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
      label: "Add Department",
      icon: "add_circle",
      modalId: "CREATEDEPARTMENT",
      function: () => {
        this.openModal();
      }
    }];
    this.departmentForm = this.formBuilder.group({
      name: ["", [
        Validators.required
        /*, Validators.email*/
      ]],
      code: ["", [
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
  }
  loadData() {
    this.departmentService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((departments) => {
      if (departments && departments.content) {
        this.totalElements = departments.totalElements ?? departments.content.length;
        return departments.content.map((department) => ({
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
      this.tableData = data;
    });
  }
  createDepartment() {
    if (!this.departmentForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.departmentService.create(this.departmentForm.value).subscribe({
      next: (department) => {
        if (department) {
          this.toastr.success(this.translateService.instant("Department successfully created"), void 0, {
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
  updateDepartment() {
    if (!this.departmentForm.valid) {
      this.toastr.error(this.translateService.instant("department.formInvalid"));
      return;
    }
    this.departmentService.update(this.departmentForm.value.id, this.departmentForm.value).subscribe({
      next: (department) => {
        if (department) {
          this.toastr.success(this.translateService.instant("department.createSuccessMessage"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
      },
      error: (error) => {
        console.error("API error", error);
        let errorMessage = this.translateService.instant("department.createFailed");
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
        this.deleteDepartment(id);
      }
    });
  }
  deleteDepartment(id) {
    this.departmentService.softDelete(id).subscribe(() => {
      this.toastr.success(this.translateService.instant("Department successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateDepartment(id, status) {
    this.departmentService.activateOrDeactivate(id, status).subscribe({
      next: (department) => {
        if (department) {
          this.toastr.success(this.translateService.instant("Department successfully " + (department.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("department.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating department: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating department`;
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
    this.departmentForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.departmentForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  handleBatchAction(event) {
    if (event.action === "modify") {
      this.openModal(event.data[0]);
    } else if (event.action === "delete") {
      if (confirm(`Are you sure you want to delete ${event.data.length} departments?`)) {
        event.data.forEach((item) => this.departmentService.softDelete(item.id).subscribe());
        setTimeout(() => this.loadData(), 500);
      }
    }
  }
};
_DepartmentComponent.\u0275fac = function DepartmentComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DepartmentComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_DepartmentComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DepartmentComponent, selectors: [["app-department"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 11, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "batchAction", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "filterFields", "selectable", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], ["icon", "ti-id-badge", "accent", "blue", 3, "title"], [3, "ngSubmit", "formGroup"], ["title", "Department Details", "icon", "ti-briefcase", "description", "Core department information"], [1, "row", "g-3"], [1, "col-md-4"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Department code", "formControlName", "code"], [1, "col-md-8"], ["type", "text", "matInput", "", "placeholder", "Please enter name", "formControlName", "name"], [1, "col-12"], ["matInput", "", "placeholder", "Please enter description", "formControlName", "description", "rows", "3"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "submit", 3, "disabled"], [1, "ti-save"]], template: function DepartmentComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function DepartmentComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("batchAction", function DepartmentComponent_Template_app_data_grid_batchAction_2_listener($event) {
      return ctx.handleBatchAction($event);
    })("pageChange", function DepartmentComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function DepartmentComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, DepartmentComponent_Conditional_3_Template, 27, 3, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Department Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("filterFields", ctx.filterFields)("selectable", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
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
  TranslateModule,
  DataGridComponent,
  FormCardComponent,
  FormSectionComponent,
  FormActionsComponent,
  BreadcrumbComponent,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatInputModule,
  MatInput,
  MatButtonModule,
  MatButton
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  animation: modalFadeIn 0.2s ease-out;\n}\n.modal-overlay[_ngcontent-%COMP%]   app-form-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 640px;\n  max-height: 90vh;\n  overflow: auto;\n}\n/*# sourceMappingURL=department.component.css.map */"] });
var DepartmentComponent = _DepartmentComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DepartmentComponent, [{
    type: Component,
    args: [{ selector: "app-department", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      TranslateModule,
      DataGridComponent,
      FormCardComponent,
      FormSectionComponent,
      FormActionsComponent,
      BreadcrumbComponent,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule
    ], template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Department Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()" [filterFields]="filterFields" [selectable]="true"
    (batchAction)="handleBatchAction($event)"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
  </app-data-grid>

  @if (modalOpen) {
  <div class="modal-overlay">
    <app-form-card [title]="modalMode === 'create' ? 'Create Department' : 'Edit Department'" icon="ti-id-badge"
      accent="blue">
      <form [formGroup]="departmentForm" (ngSubmit)="modalMode === 'edit' ? updateDepartment() : createDepartment()">
        <app-form-section title="Department Details" icon="ti-briefcase" description="Core department information">
          <div class="row g-3">
            <div class="col-md-4">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Code</mat-label>
                <input type="text" matInput placeholder="Department code" formControlName="code" />
              </mat-form-field>
            </div>
            <div class="col-md-8">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Name</mat-label>
                <input type="text" matInput placeholder="Please enter name" formControlName="name" />
              </mat-form-field>
            </div>
            <div class="col-12">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Description</mat-label>
                <textarea matInput placeholder="Please enter description" formControlName="description"
                  rows="3"></textarea>
              </mat-form-field>
            </div>
          </div>
        </app-form-section>
      </form>

      <div actions>
        <app-form-actions>
          <button mat-button type="button" (click)="closeModal()">Cancel</button>
          <button mat-flat-button color="primary" type="submit" [disabled]="departmentForm.invalid">
            <i class="ti-save"></i> Save
          </button>
        </app-form-actions>
      </div>
    </app-form-card>
  </div>
  }
</main>`, styles: ["/* src/app/modules/human-resource/hr/department/department.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  animation: modalFadeIn 0.2s ease-out;\n}\n.modal-overlay app-form-card {\n  width: 100%;\n  max-width: 640px;\n  max-height: 90vh;\n  overflow: auto;\n}\n/*# sourceMappingURL=department.component.css.map */\n"] }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DepartmentComponent, { className: "DepartmentComponent", filePath: "app/modules/human-resource/hr/department/department.component.ts", lineNumber: 49 });
})();
export {
  DepartmentComponent
};
//# sourceMappingURL=chunk-4GJ37QSC.js.map
