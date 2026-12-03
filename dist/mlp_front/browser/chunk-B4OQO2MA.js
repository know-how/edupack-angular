import {
  CurriculumGradingCriteriaService
} from "./chunk-3E2KPMAH.js";
import {
  WindowModalComponent
} from "./chunk-WCAPJGFD.js";
import {
  PaginationSearchAndSort
} from "./chunk-TQM7IRIG.js";
import {
  ConfirmationDialogComponent
} from "./chunk-XACAJJCE.js";
import {
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  ToastrService
} from "./chunk-H7H2IUXH.js";
import {
  MatDialog
} from "./chunk-4TVPANBN.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatInput
} from "./chunk-DNT53SXW.js";
import {
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  DefaultValueAccessor,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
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
  ɵɵtext
} from "./chunk-K6SHDSEK.js";

// src/app/modules/curriculum/curriculum-grading-criteria/curriculum-grading-criteria.component.ts
function CurriculumGradingCriteriaComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-window-modal", 4);
    \u0275\u0275listener("closeEvent", function CurriculumGradingCriteriaComponent_Conditional_4_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function CurriculumGradingCriteriaComponent_Conditional_4_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createGradingCriteria());
    });
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7)(5, "mat-form-field", 8)(6, "mat-label");
    \u0275\u0275text(7, "Criteria Title");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 7)(10, "mat-form-field", 8)(11, "mat-label");
    \u0275\u0275text(12, "Weight");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 11)(15, "mat-form-field", 8)(16, "mat-label");
    \u0275\u0275text(17, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "textarea", 12);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(19, "div", 13)(20, "div", 14)(21, "div", 15)(22, "button", 16);
    \u0275\u0275element(23, "i", 17);
    \u0275\u0275text(24, " Save ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 18);
    \u0275\u0275listener("click", function CurriculumGradingCriteriaComponent_Conditional_4_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275element(26, "i", 19);
    \u0275\u0275text(27, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create GradingCriteria" : "Edit GradingCriteria")("icon", "ti-pencil-alt");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.gradingCriteriaForm);
    \u0275\u0275advance(20);
    \u0275\u0275property("disabled", ctx_r1.gradingCriteriaForm.invalid);
  }
}
var _CurriculumGradingCriteriaComponent = class _CurriculumGradingCriteriaComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.gradingCriteriaService = inject(CurriculumGradingCriteriaService);
    this.destroyRef = inject(DestroyRef);
    this.tableColumnHeaders = [
      { header: "Grading Criteria", value: "title" },
      { header: "Weight", value: "weight" },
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
          this.deactivateGradingCriteria(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["grade"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add GradingCriteria",
      icon: "add_circle",
      modalId: "CREATEGRADINGCRITERIA",
      function: () => {
        this.openModal();
      }
    }];
    this.gradingCriteriaForm = this.formBuilder.group({
      title: ["", [Validators.required]],
      weight: ["", [Validators.required]],
      description: ["", [Validators.required]]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.gradingCriteriaService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((gradingCriterias) => {
      if (gradingCriterias && gradingCriterias.content) {
        this.totalElements = gradingCriterias.totalElements;
        this.pageSize = gradingCriterias.size;
        this.pageIndex = gradingCriterias.number;
        return gradingCriterias.content.map((gradingCriteria) => ({
          id: gradingCriteria.id,
          title: gradingCriteria.title,
          description: gradingCriteria.description,
          weight: gradingCriteria.weight,
          rubrics: gradingCriteria.rubrics,
          active: gradingCriteria.active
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
  createGradingCriteria() {
    if (!this.gradingCriteriaForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum grading-criteria data"));
      return;
    }
    const payload = this.gradingCriteriaForm.value;
    if (this.modalMode === "edit" && payload.id) {
      this.gradingCriteriaService.update(payload.id, payload).subscribe({
        next: (gradingCriteria) => this.handleSuccess(gradingCriteria, "updated"),
        error: (err) => this.handleError(err)
      });
    } else {
      this.gradingCriteriaService.create(payload).subscribe({
        next: (gradingCriteria) => this.handleSuccess(gradingCriteria, "created"),
        error: (err) => this.handleError(err)
      });
    }
  }
  handleSuccess(gradingCriteria, action) {
    if (gradingCriteria) {
      this.toastr.success(this.translateService.instant(`GradingCriteria successfully ${action}`), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.gradingCriteriaForm.reset();
      this.closeModal();
    }
    this.loadData();
  }
  handleError(error) {
    let errorMessage = this.translateService.instant(error.message);
    if (error.error && error.error.message) {
      errorMessage += `. ${error.error.message}`;
    }
    this.toastr.error(errorMessage, void 0, {
      progressBar: true,
      positionClass: "toast-bottom-right"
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
        this.deleteGradingCriteria(id);
      }
    });
  }
  deleteGradingCriteria(id) {
    this.gradingCriteriaService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("GradingCriteria successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateGradingCriteria(id, status) {
    this.gradingCriteriaService.activateOrDeactivate(id, status).subscribe({
      next: (gradingCriteria) => {
        if (gradingCriteria) {
          this.toastr.success(this.translateService.instant("GradingCriteria successfully activated " + (gradingCriteria.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("gradingCriteria.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating grading-criteria: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating grading-criteria`;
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
    this.gradingCriteriaForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.gradingCriteriaForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_CurriculumGradingCriteriaComponent.\u0275fac = function CurriculumGradingCriteriaComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumGradingCriteriaComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_CurriculumGradingCriteriaComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CurriculumGradingCriteriaComponent, selectors: [["app-curriculum-grading-criteria"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 5, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], [3, "closeEvent", "title", "icon"], ["id", "gradingCriteriaForm", 2, "padding", "16px", 3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-md-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Please enter grading criteria title", "formControlName", "title"], ["type", "number", "matInput", "", "placeholder", "Please enter grading criteria weight", "formControlName", "weight"], [1, "col-md-12"], ["matInput", "", "placeholder", "Please enter description", "formControlName", "description"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "gradingCriteriaForm", 2, "margin-right", "8px", 3, "disabled"], [1, "ti-save"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click"], [1, "ti-close"]], template: function CurriculumGradingCriteriaComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function CurriculumGradingCriteriaComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function CurriculumGradingCriteriaComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function CurriculumGradingCriteriaComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275text(3, " >");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, CurriculumGradingCriteriaComponent_Conditional_4_Template, 28, 4, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Grading Criteria Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.modalOpen ? 4 : -1);
  }
}, dependencies: [\u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, BreadcrumbComponent, MatFormField, MatInput, MatLabel, DataGridComponent, WindowModalComponent], styles: ["\n\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay[_ngcontent-%COMP%]   app-window-modal[_ngcontent-%COMP%] {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-grading-criteria.component.css.map */"] });
var CurriculumGradingCriteriaComponent = _CurriculumGradingCriteriaComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumGradingCriteriaComponent, [{
    type: Component,
    args: [{ selector: "app-curriculum-grading-criteria", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Grading Criteria Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
    ></app-data-grid>

  @if (modalOpen) {
  <div class="modal-overlay">
    <app-window-modal [title]="modalMode === 'create' ? 'Create GradingCriteria' : 'Edit GradingCriteria'"
      [icon]="'ti-pencil-alt'" (closeEvent)="closeModal()">
      <form [formGroup]="gradingCriteriaForm" id="gradingCriteriaForm" (ngSubmit)="createGradingCriteria()"
        style="padding: 16px;">
        <div class="row">
          <div class="col-md-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Criteria Title</mat-label>
              <input type="text" matInput placeholder="Please enter grading criteria title" formControlName="title" />
            </mat-form-field>
          </div>
          <div class="col-md-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Weight</mat-label>
              <input type="number" matInput placeholder="Please enter grading criteria weight"
                formControlName="weight" />
            </mat-form-field>
          </div>
          <div class="col-md-12">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Description</mat-label>
              <textarea matInput placeholder="Please enter description" formControlName="description"></textarea>
            </mat-form-field>
          </div>
        </div>
      </form>
      <div footer>
        <div class="row justify-content-end">
          <div class="col-sm-12 text-right">
            <button mat-raised-button color="primary" type="submit" form="gradingCriteriaForm"
              [disabled]="gradingCriteriaForm.invalid" style="margin-right: 8px;">
              <i class="ti-save"></i> Save
            </button>
            <button mat-stroked-button color="warn" type="button" (click)="closeModal()">
              <i class="ti-close"></i> Cancel
            </button>
          </div>
        </div>
      </div>
    </app-window-modal>
  </div>
  }

  <style>
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .modal-overlay app-window-modal {
      width: 600px;
      height: auto;
      max-height: 90vh;
      display: block;
    }
  </style>
</main>`, styles: ["/* angular:styles/component:css;9735d79a4539ce152e217e099ee20fbb2a781cf4d165b8eeeb3c5284127fe9b3;C:\\Users\\ze9167523\\IdeaProjects\\edupack\\edupack-angular\\src\\app\\modules\\curriculum\\curriculum-grading-criteria\\curriculum-grading-criteria.component.html */\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay app-window-modal {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-grading-criteria.component.css.map */\n"] }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CurriculumGradingCriteriaComponent, { className: "CurriculumGradingCriteriaComponent", filePath: "app/modules/curriculum/curriculum-grading-criteria/curriculum-grading-criteria.component.ts", lineNumber: 23 });
})();

export {
  CurriculumGradingCriteriaComponent
};
//# sourceMappingURL=chunk-B4OQO2MA.js.map
