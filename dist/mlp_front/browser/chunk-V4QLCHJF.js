import {
  CurriculumGradingCriteriaService
} from "./chunk-3E2KPMAH.js";
import {
  CurriculumCategoryService
} from "./chunk-M3GSYQVM.js";
import {
  CurriculumOutcomeService
} from "./chunk-QTHQGS77.js";
import {
  FiltableSelectInputComponent
} from "./chunk-BK7EXWTL.js";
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

// src/app/modules/curriculum/curriculum-outcome/curriculum-outcome.component.ts
function CurriculumOutcomeComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-window-modal", 4);
    \u0275\u0275listener("closeEvent", function CurriculumOutcomeComponent_Conditional_4_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function CurriculumOutcomeComponent_Conditional_4_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createOutcome());
    });
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7)(5, "mat-form-field", 8)(6, "mat-label");
    \u0275\u0275text(7, "Title");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 7)(10, "mat-form-field", 8)(11, "mat-label");
    \u0275\u0275text(12, "Level");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 7);
    \u0275\u0275element(15, "app-filtable-select-input", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 7);
    \u0275\u0275element(17, "app-filtable-select-input", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 7)(19, "mat-form-field", 8)(20, "mat-label");
    \u0275\u0275text(21, "Assessment Method");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 14)(24, "mat-form-field", 8)(25, "mat-label");
    \u0275\u0275text(26, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(27, "textarea", 15);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(28, "div", 16)(29, "div", 17)(30, "div", 18)(31, "button", 19);
    \u0275\u0275element(32, "i", 20);
    \u0275\u0275text(33, " Save ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "button", 21);
    \u0275\u0275listener("click", function CurriculumOutcomeComponent_Conditional_4_Template_button_click_34_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275element(35, "i", 22);
    \u0275\u0275text(36, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_9_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Outcome" : "Edit Outcome")("icon", "ti-pencil-alt");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.outcomeForm);
    \u0275\u0275advance(13);
    \u0275\u0275property("data", ctx_r1.categories)("dataDisplay", "category")("value", (tmp_6_0 = ctx_r1.outcomeForm.get("category")) == null ? null : tmp_6_0.value);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", ctx_r1.gradingCriterias)("dataDisplay", "title")("value", (tmp_9_0 = ctx_r1.outcomeForm.get("gradingCriteria")) == null ? null : tmp_9_0.value);
    \u0275\u0275advance(14);
    \u0275\u0275property("disabled", ctx_r1.outcomeForm.invalid);
  }
}
var _CurriculumOutcomeComponent = class _CurriculumOutcomeComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.outcomeService = inject(CurriculumOutcomeService);
    this.categoryService = inject(CurriculumCategoryService);
    this.gradingCriteriaService = inject(CurriculumGradingCriteriaService);
    this.destroyRef = inject(DestroyRef);
    this.categories = [];
    this.gradingCriterias = [];
    this.selectedOptionId = null;
    this.tableColumnHeaders = [
      { header: "Title", value: "title" },
      { header: "Level", value: "level" },
      { header: "Assessment Method", value: "assessmentMethod" },
      { header: "Category", value: "category.category" },
      { header: "Grading Criteria", value: "category.gradingCriterias" },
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
          this.deactivateOutcome(data["id"], data["active"]);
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
      label: "Add Outcome",
      icon: "add_circle",
      modalId: "CREATECATEGORY",
      function: () => {
        this.openModal();
      }
    }];
    this.outcomeForm = this.formBuilder.group({
      title: ["", [Validators.required]],
      level: ["", [Validators.required]],
      category: ["", [Validators.required]],
      gradingCriteria: ["", [Validators.required]],
      assessmentMethod: ["", [Validators.required]],
      description: ["", [Validators.required]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadCategories();
    this.loadGradingCriterias();
  }
  loadData() {
    this.outcomeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((outcomes) => {
      if (outcomes && outcomes.content) {
        this.totalElements = outcomes.totalElements;
        this.pageSize = outcomes.size;
        this.pageIndex = outcomes.number;
        return outcomes.content.map((outcome) => ({
          id: outcome.id,
          title: outcome.title,
          level: outcome.level,
          description: outcome.description,
          assessmentMethod: outcome.assessmentMethod,
          category: outcome.category,
          active: outcome.active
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
  loadCategories() {
    this.categoryService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((categories) => {
      if (categories && categories.content) {
        this.totalElements = categories.totalElements;
        this.pageSize = categories.size;
        this.pageIndex = categories.number;
        return categories.content.filter((category) => category.active).map((category) => ({
          id: category.id,
          category: category.category,
          description: category.description,
          active: category.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe((data) => {
      this.categories = data;
    });
  }
  loadGradingCriterias() {
    this.gradingCriteriaService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((gradingCriterias) => {
      if (gradingCriterias && gradingCriterias.content) {
        this.totalElements = gradingCriterias.totalElements;
        this.pageSize = gradingCriterias.size;
        this.pageIndex = gradingCriterias.number;
        return gradingCriterias.content.filter((gradingCriteria) => gradingCriteria.active).map((gradingCriteria) => ({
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
      this.gradingCriterias = data;
    });
  }
  createOutcome() {
    if (!this.outcomeForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum outcome data"));
      return;
    }
    this.outcomeService.create(this.outcomeForm.value).subscribe({
      next: (outcome) => {
        if (outcome) {
          this.toastr.success(this.translateService.instant("Outcome successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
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
        this.deleteOutcome(id);
      }
    });
  }
  deleteOutcome(id) {
    this.outcomeService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Outcome successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateOutcome(id, status) {
    this.outcomeService.activateOrDeactivate(id, status).subscribe({
      next: (outcome) => {
        if (outcome) {
          this.toastr.success(this.translateService.instant("Outcome successfully activated " + (outcome.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("outcome.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating outcome: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating outcome`;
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
    this.outcomeForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.outcomeForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_CurriculumOutcomeComponent.\u0275fac = function CurriculumOutcomeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumOutcomeComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_CurriculumOutcomeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CurriculumOutcomeComponent, selectors: [["app-curriculum-outcome"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 5, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], [3, "closeEvent", "title", "icon"], ["id", "outcomeForm", 2, "padding", "16px", 3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-md-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Please enter title name", "formControlName", "title"], ["type", "text", "matInput", "", "placeholder", "Please enter level", "formControlName", "level"], ["selectLabel", "Category", "formControlName", "category", 3, "data", "dataDisplay", "value"], ["selectLabel", "Grading Criteria", "formControlName", "gradingCriteria", 3, "data", "dataDisplay", "value"], ["type", "text", "matInput", "", "placeholder", "Please enter assessment method", "formControlName", "assessmentMethod"], [1, "col-md-12"], ["matInput", "", "placeholder", "Please enter description", "formControlName", "description"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "outcomeForm", 2, "margin-right", "8px", 3, "disabled"], [1, "ti-save"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click"], [1, "ti-close"]], template: function CurriculumOutcomeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function CurriculumOutcomeComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function CurriculumOutcomeComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function CurriculumOutcomeComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275text(3, " >");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, CurriculumOutcomeComponent_Conditional_4_Template, 37, 10, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Curriculum Outcomes Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.modalOpen ? 4 : -1);
  }
}, dependencies: [\u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, BreadcrumbComponent, MatFormField, MatInput, MatLabel, DataGridComponent, FiltableSelectInputComponent, WindowModalComponent], styles: ["\n\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay[_ngcontent-%COMP%]   app-window-modal[_ngcontent-%COMP%] {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-outcome.component.css.map */"] });
var CurriculumOutcomeComponent = _CurriculumOutcomeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumOutcomeComponent, [{
    type: Component,
    args: [{ selector: "app-curriculum-outcome", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Curriculum Outcomes Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
    ></app-data-grid>

  @if (modalOpen) {
  <div class="modal-overlay">
    <app-window-modal [title]="modalMode === 'create' ? 'Create Outcome' : 'Edit Outcome'" [icon]="'ti-pencil-alt'"
      (closeEvent)="closeModal()">
      <form [formGroup]="outcomeForm" id="outcomeForm" (ngSubmit)="createOutcome()" style="padding: 16px;">
        <div class="row">
          <div class="col-md-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Title</mat-label>
              <input type="text" matInput placeholder="Please enter title name" formControlName="title" />
            </mat-form-field>
          </div>
          <div class="col-md-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Level</mat-label>
              <input type="text" matInput placeholder="Please enter level" formControlName="level" />
            </mat-form-field>
          </div>
          <div class="col-md-6">
            <app-filtable-select-input [data]="categories" [dataDisplay]="'category'"
              [value]="outcomeForm.get('category')?.value" selectLabel="Category"
              formControlName="category"></app-filtable-select-input>
          </div>
          <div class="col-md-6">
            <app-filtable-select-input [data]="gradingCriterias" [dataDisplay]="'title'"
              [value]="outcomeForm.get('gradingCriteria')?.value" selectLabel="Grading Criteria"
              formControlName="gradingCriteria"></app-filtable-select-input>
          </div>
          <div class="col-md-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Assessment Method</mat-label>
              <input type="text" matInput placeholder="Please enter assessment method"
                formControlName="assessmentMethod" />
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
            <button mat-raised-button color="primary" type="submit" form="outcomeForm" [disabled]="outcomeForm.invalid"
              style="margin-right: 8px;">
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
</main>`, styles: ["/* angular:styles/component:css;9735d79a4539ce152e217e099ee20fbb2a781cf4d165b8eeeb3c5284127fe9b3;C:\\Users\\ze9167523\\IdeaProjects\\edupack\\edupack-angular\\src\\app\\modules\\curriculum\\curriculum-outcome\\curriculum-outcome.component.html */\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay app-window-modal {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-outcome.component.css.map */\n"] }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CurriculumOutcomeComponent, { className: "CurriculumOutcomeComponent", filePath: "app/modules/curriculum/curriculum-outcome/curriculum-outcome.component.ts", lineNumber: 27 });
})();

export {
  CurriculumOutcomeComponent
};
//# sourceMappingURL=chunk-V4QLCHJF.js.map
