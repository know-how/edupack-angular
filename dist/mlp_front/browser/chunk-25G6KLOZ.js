import {
  EmployeeService
} from "./chunk-FREN7R2N.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  PaginationSearchAndSort
} from "./chunk-TQM7IRIG.js";
import {
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  ToastrService
} from "./chunk-H7H2IUXH.js";
import "./chunk-K7D4WMGP.js";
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
  MatInput
} from "./chunk-DNT53SXW.js";
import "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import {
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import "./chunk-XWLJ6UHY.js";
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
import "./chunk-H3WRYBJM.js";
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

// src/app/modules/human-resource/hr/employee-database/employee-database.component.ts
function EmployeeDatabaseComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4, "Basic with Icons");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function EmployeeDatabaseComponent_Conditional_4_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createEmployee());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11)(9, "mat-label", 12);
    \u0275\u0275text(10, "Name");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 13)(12, "mat-form-field", 14);
    \u0275\u0275element(13, "input", 15);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(14, "hr");
    \u0275\u0275elementStart(15, "mat-card-footer")(16, "div", 16)(17, "div", 13)(18, "button", 17)(19, "span", 18);
    \u0275\u0275element(20, "i", 19);
    \u0275\u0275text(21, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 20);
    \u0275\u0275listener("click", function EmployeeDatabaseComponent_Conditional_4_Conditional_1_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(23, "span", 18);
    \u0275\u0275element(24, "i", 21);
    \u0275\u0275text(25, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.employeeForm);
    \u0275\u0275advance(13);
    \u0275\u0275property("disabled", ctx_r1.employeeForm.invalid);
  }
}
function EmployeeDatabaseComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, EmployeeDatabaseComponent_Conditional_4_Conditional_1_Template, 26, 2, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _EmployeeDatabaseComponent = class _EmployeeDatabaseComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.employeeService = inject(EmployeeService);
    this.tableColumnHeaders = [
      { header: "Employee Number", value: "ecnumber" },
      { header: "Firstname", value: "firstname" },
      { header: "Lastname", value: "lastname" },
      { header: "Gender", value: "gender" },
      { header: "Employee Status", value: "employmentStatus" },
      { header: "Status", value: "active" }
    ];
    this.tableActions = [
      {
        label: "Details",
        icon: "ti-id-badge",
        color: "accent",
        function: (data) => {
          console.log("edit", data);
        }
      },
      {
        label: "Active",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.deactivateEmployee(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.deleteEmployee(data["id"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Employee",
      icon: "add_circle",
      modalId: "CREATEEMPLOYEE",
      function: () => {
        this.openModal();
      }
    }];
    this.employeeForm = this.formBuilder.group({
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
    this.employeeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((employees) => {
      if (employees && employees.content) {
        return employees.content.map((employee) => ({
          id: employee.id,
          firstname: employee.firstname,
          lastname: employee.lastname,
          gender: employee.gender,
          ecnumber: employee.ecnumber,
          employmentStatus: employee.employmentStatus,
          active: employee.active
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
  createEmployee() {
    if (!this.employeeForm.valid) {
      this.toastr.error(this.translateService.instant("employee.formInvalid"));
      return;
    }
    this.employeeService.create(this.employeeForm.value).subscribe({
      next: (employee) => {
        if (employee) {
          console.log("Employee created", employee);
          this.toastr.success(this.translateService.instant("employee.createSuccessMessage"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
      },
      error: (error) => {
        console.error("API error", error);
        let errorMessage = this.translateService.instant("employee.createFailed");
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
  deleteEmployee(id) {
    this.employeeService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Employee successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateEmployee(id, status) {
    this.employeeService.activateOrDeactivate(id, status).subscribe({
      next: (employee) => {
        if (employee) {
          this.toastr.success(this.translateService.instant("employee.updateSuccessMessage"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("employee.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating employee: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating employee`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  openModal() {
    this.modalOpen = true;
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_EmployeeDatabaseComponent.\u0275fac = function EmployeeDatabaseComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _EmployeeDatabaseComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService));
};
_EmployeeDatabaseComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmployeeDatabaseComponent, selectors: [["app-employee-database"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 5, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-12", "d-flex", "align-items-center"], [1, "mat-subtitle-2", "f-w-600", "d-block", "m-b-16"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Username", "formControlName", "name"], [1, "row", "justify-content-end"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function EmployeeDatabaseComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function EmployeeDatabaseComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function EmployeeDatabaseComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function EmployeeDatabaseComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275text(3, " >");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, EmployeeDatabaseComponent_Conditional_4_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Empoloyee Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.modalOpen ? 4 : -1);
  }
}, dependencies: [
  BreadcrumbComponent,
  DataGridComponent,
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
  MatInput,
  MatLabel
], encapsulation: 2 });
var EmployeeDatabaseComponent = _EmployeeDatabaseComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmployeeDatabaseComponent, [{
    type: Component,
    args: [{ selector: "app-employee-database", standalone: true, imports: [
      BreadcrumbComponent,
      DataGridComponent,
      ReactiveFormsModule,
      MatCard,
      MatCardContent,
      MatCardFooter,
      MatCardHeader,
      MatCardTitle,
      MatFormField,
      MatInput,
      MatLabel
    ], template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Empoloyee Management'"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  ></app-data-grid>

  @if (modalOpen) {
    <div class="modal">
      @if (modalOpen) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">Basic with Icons</mat-card-title>
            </div>
          </mat-card-header>
          <form [formGroup]="employeeForm" (ngSubmit)="createEmployee()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <div class="row">
                <div class="col-sm-12 d-flex align-items-center">
                  <mat-label class="mat-subtitle-2 f-w-600 d-block m-b-16">Name</mat-label>
                </div>
                <div class="col-sm-12">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <input type="text" matInput placeholder="Username" formControlName="name"/>
                  </mat-form-field>
                </div>
              </div>
            </mat-card-content>
            <hr>
              <mat-card-footer>
                <div class="row justify-content-end">
                  <div class="col-sm-12">
                    <button type="submit" [disabled]="employeeForm.invalid" color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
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
  }], () => [{ type: TranslateService }, { type: ToastrService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmployeeDatabaseComponent, { className: "EmployeeDatabaseComponent", filePath: "app/modules/human-resource/hr/employee-database/employee-database.component.ts", lineNumber: 37 });
})();
export {
  EmployeeDatabaseComponent
};
//# sourceMappingURL=chunk-25G6KLOZ.js.map
