import {
  SectionService
} from "./chunk-ZTNQFICB.js";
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

// src/app/modules/human-resource/hr/section/section.component.ts
function SectionComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function SectionComponent_Conditional_4_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createSection());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "mat-form-field", 11)(9, "mat-label");
    \u0275\u0275text(10, "Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "input", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-form-field", 11)(13, "mat-label");
    \u0275\u0275text(14, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "input", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "app-filtable-select-input", 14);
    \u0275\u0275elementStart(17, "mat-form-field", 11)(18, "mat-label");
    \u0275\u0275text(19, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "textarea", 15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(21, "hr");
    \u0275\u0275elementStart(22, "mat-card-footer")(23, "div", 16)(24, "div", 17)(25, "button", 18)(26, "span", 19);
    \u0275\u0275element(27, "i", 20);
    \u0275\u0275text(28, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "button", 21);
    \u0275\u0275listener("click", function SectionComponent_Conditional_4_Conditional_1_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(30, "span", 19);
    \u0275\u0275element(31, "i", 22);
    \u0275\u0275text(32, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Section" : "Edit Section");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.sectionForm);
    \u0275\u0275advance(11);
    \u0275\u0275property("data", ctx_r1.subDepartments)("dataDisplay", "name")("value", ctx_r1.selectedSectionId);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r1.sectionForm.invalid);
  }
}
function SectionComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, SectionComponent_Conditional_4_Conditional_1_Template, 33, 6, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _SectionComponent = class _SectionComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.sectionService = inject(SectionService);
    this.subDepartmentService = inject(SubDepartmentService);
    this.destroyRef = inject(DestroyRef);
    this.subDepartments = [];
    this.selectedSectionId = null;
    this.tableColumnHeaders = [
      { header: "Code", value: "code" },
      { header: "Name", value: "name" },
      { header: "Sub Department", value: "subDepartment.name" },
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
          this.deactivateSection(data["id"], data["active"]);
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
      label: "Add Section",
      icon: "add_circle",
      modalId: "CREATESECTION",
      function: () => {
        this.openModal();
      }
    }];
    this.sectionForm = this.formBuilder.group({
      code: ["", [
        Validators.required
        /*, Validators.email*/
      ]],
      name: ["", [
        Validators.required
        /*, Validators.email*/
      ]],
      subDepartment: ["", [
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
    this.loadSubDeparmentsData();
  }
  loadData() {
    this.sectionService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((sections) => {
      if (sections && sections.content) {
        this.totalElements = sections.totalElements;
        this.pageSize = sections.size;
        this.pageIndex = sections.number;
        return sections.content.map((section) => ({
          id: section.id,
          name: section.name,
          code: section.code,
          subDepartment: section.subDepartment,
          active: section.active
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
  loadSubDeparmentsData() {
    this.subDepartmentService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((subDepartments) => {
      if (subDepartments && subDepartments.content) {
        this.totalElements = subDepartments.totalElements;
        this.pageSize = subDepartments.size;
        this.pageIndex = subDepartments.number;
        return subDepartments.content.filter((item) => item.active).map((subDepartment) => ({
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
      this.subDepartments = data;
    });
  }
  createSection() {
    if (!this.sectionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    if (this.modalMode === "create") {
      this.sectionService.create(this.sectionForm.value).subscribe({
        next: (section) => {
          if (section) {
            this.toastr.success(this.translateService.instant("Section successfully created."), void 0, {
              progressBar: true,
              positionClass: "toast-top-right"
            });
          }
          this.loadData();
          this.closeModal();
        },
        error: (error) => {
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
    } else {
      if (this.selectedSectionId) {
        this.sectionService.update(this.selectedSectionId, this.sectionForm.value).subscribe({
          next: (section) => {
            if (section) {
              this.toastr.success(this.translateService.instant("Section successfully updated."), void 0, {
                progressBar: true,
                positionClass: "toast-top-right"
              });
            }
            this.loadData();
            this.closeModal();
          },
          error: (error) => {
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
    }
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
        this.deleteSection(id);
      }
    });
  }
  deleteSection(id) {
    this.sectionService.softDelete(id).subscribe(() => {
      this.toastr.success(this.translateService.instant("Section successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateSection(id, status) {
    this.sectionService.activateOrDeactivate(id, status).subscribe({
      next: (section) => {
        if (section) {
          this.toastr.success(this.translateService.instant("Section successfully " + (section.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("section.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating section: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating section`;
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
    this.sectionForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.selectedSectionId = data["id"];
      this.sectionForm.patchValue(data);
    } else {
      this.modalMode = "create";
      this.selectedSectionId = null;
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_SectionComponent.\u0275fac = function SectionComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SectionComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_SectionComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SectionComponent, selectors: [["app-section"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 5, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "section code", "formControlName", "code"], ["type", "text", "matInput", "", "placeholder", "Section name", "formControlName", "name"], ["selectLabel", "Section", "formControlName", "subDepartment", 3, "data", "dataDisplay", "value"], ["matInput", "", "formControlName", "description"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function SectionComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function SectionComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function SectionComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function SectionComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275text(3, " >");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, SectionComponent_Conditional_4_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Section Management");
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
var SectionComponent = _SectionComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SectionComponent, [{
    type: Component,
    args: [{ selector: "app-section", standalone: true, imports: [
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
  <app-breadcrumb [name]="'Section Management'"></app-breadcrumb>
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
          <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Section' : 'Edit
            Section'}}</mat-card-title>
        </div>
      </mat-card-header>
      <form [formGroup]="sectionForm" (ngSubmit)="createSection()">
        <mat-card-content class="mat-mdc-card-content b-t-1">
          <div class="row">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Code</mat-label>
              <input type="text" matInput placeholder="section code" formControlName="code" />
            </mat-form-field>
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Name</mat-label>
              <input type="text" matInput placeholder="Section name" formControlName="name" />
            </mat-form-field>
            <app-filtable-select-input [data]="subDepartments" [dataDisplay]="'name'" [value]="selectedSectionId"
              selectLabel="Section" formControlName="subDepartment"></app-filtable-select-input>
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Description</mat-label>
              <textarea matInput formControlName="description"></textarea>
            </mat-form-field>
          </div>
        </mat-card-content>
        <hr>
        <mat-card-footer>
          <div class="row m-t-16">
            <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
              <button type="submit" [disabled]="sectionForm.invalid" color="primary"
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SectionComponent, { className: "SectionComponent", filePath: "app/modules/human-resource/hr/section/section.component.ts", lineNumber: 49 });
})();
export {
  SectionComponent
};
//# sourceMappingURL=chunk-UAHUF32B.js.map
