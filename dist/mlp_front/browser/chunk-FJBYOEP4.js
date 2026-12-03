import {
  SurveyAnswerCategoryService
} from "./chunk-BXTCRGU5.js";
import {
  MatCardFooter,
  MatCardModule
} from "./chunk-ZWF4WI2E.js";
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
import {
  MatDialog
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
  MatError,
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  WindowInteractionService
} from "./chunk-3QIPOKS5.js";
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
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  ViewChild,
  debounceTime,
  distinctUntilChanged,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵviewQuery
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/engagement-and-satisfaction/survey-answer-category/survey-answer-category.component.ts
var _c0 = ["createAnswerCategoryTemplate"];
function SurveyAnswerCategoryComponent_ng_template_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Category is required");
    \u0275\u0275elementEnd();
  }
}
function SurveyAnswerCategoryComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 4);
    \u0275\u0275listener("ngSubmit", function SurveyAnswerCategoryComponent_ng_template_3_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.createAnswerCategory());
    });
    \u0275\u0275elementStart(1, "div", 5)(2, "div", 6)(3, "mat-form-field", 7)(4, "mat-label");
    \u0275\u0275text(5, "Category Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "input", 8);
    \u0275\u0275conditionalCreate(7, SurveyAnswerCategoryComponent_ng_template_3_Conditional_7_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(8, "hr");
    \u0275\u0275elementStart(9, "mat-card-footer")(10, "div", 9)(11, "div", 10)(12, "button", 11)(13, "span", 12);
    \u0275\u0275element(14, "i", 13);
    \u0275\u0275text(15, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 14);
    \u0275\u0275listener("click", function SurveyAnswerCategoryComponent_ng_template_3_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(17, "span", 12);
    \u0275\u0275element(18, "i", 15);
    \u0275\u0275text(19, " Cancel");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r2.answerCategoryForm);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_3_0 = ctx_r2.answerCategoryForm.get("category")) == null ? null : tmp_3_0.hasError("required")) ? 7 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r2.answerCategoryForm.invalid);
  }
}
var _SurveyAnswerCategoryComponent = class _SurveyAnswerCategoryComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.answerCategoryService = inject(SurveyAnswerCategoryService);
    this.windowInteractionService = inject(WindowInteractionService);
    this.tableColumnHeaders = [
      { header: "Category", value: "category" },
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
        label: "Options",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
        }
      },
      {
        label: "Active",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.deactivateAnswerCategory(data["id"], data["active"]);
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
      label: "Add Answer Category",
      icon: "add_circle",
      modalId: "CREATEANSWERCATEGORY",
      function: () => {
        this.openModal();
      }
    }];
    this.answerCategoryForm = this.formBuilder.group({
      category: ["", [Validators.required]],
      options: [[]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.searchSubject.pipe(
      debounceTime(300),
      // Wait for 300ms after the last keystroke
      distinctUntilChanged()
      // Only emit if the current value is different from the last
    ).subscribe((searchText) => {
      this.searchQuery = searchText;
      this.pageIndex = 0;
      this.loadData();
    });
  }
  loadData() {
    this.answerCategoryService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      console.log(pageData);
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          category: item.category,
          active: item.active
        }));
      } else if (Array.isArray(pageData)) {
        this.totalElements = pageData.length;
        this.pageSize = pageData.length;
        this.pageIndex = 0;
        return pageData.map((item) => ({
          id: item.id,
          category: item.category,
          active: item.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe({
      next: (data) => {
        this.tableData = data;
      },
      error: (error) => {
        console.error("Error loading data:", error);
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  createAnswerCategory() {
    console.log(this.answerCategoryForm.value);
    if (!this.answerCategoryForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.answerCategoryService.create(this.answerCategoryForm.value).subscribe({
      next: (survey) => {
        if (survey) {
          this.toastr.success(this.translateService.instant("Survey successfully created"), void 0, {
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
        this.deleteAnswerCategory(id);
      }
    });
  }
  deleteAnswerCategory(id) {
    this.answerCategoryService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Answer Category successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateAnswerCategory(id, status) {
    this.answerCategoryService.activateOrDeactivate(id, status).subscribe({
      next: (survey) => {
        if (survey) {
          this.toastr.success(this.translateService.instant("Leave Type successfully " + (survey.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("jobCategory.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating leave type: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating leave type`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  openModal(data) {
    this.answerCategoryForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.answerCategoryForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
    this.windowInteractionService.openModal({
      title: this.modalMode === "create" ? "Create Answer Category" : "Edit Answer Category",
      template: this.createAnswerCategoryTemplate
    });
  }
  closeModal() {
    this.windowInteractionService.closeModal();
  }
};
_SurveyAnswerCategoryComponent.\u0275fac = function SurveyAnswerCategoryComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SurveyAnswerCategoryComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_SurveyAnswerCategoryComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SurveyAnswerCategoryComponent, selectors: [["app-survey-answer-category"]], viewQuery: function SurveyAnswerCategoryComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.createAnswerCategoryTemplate = _t.first);
  }
}, features: [\u0275\u0275InheritDefinitionFeature], decls: 5, vars: 8, consts: [["createAnswerCategoryTemplate", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "Category", "formControlName", "category"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["type", "button", "color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function SurveyAnswerCategoryComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 1);
    \u0275\u0275element(1, "app-breadcrumb", 2);
    \u0275\u0275elementStart(2, "app-data-grid", 3);
    \u0275\u0275listener("openCreateModal", function SurveyAnswerCategoryComponent_Template_app_data_grid_openCreateModal_2_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.openModal());
    })("pageChange", function SurveyAnswerCategoryComponent_Template_app_data_grid_pageChange_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onPageChange($event));
    })("sortChange", function SurveyAnswerCategoryComponent_Template_app_data_grid_sortChange_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onSortChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, SurveyAnswerCategoryComponent_ng_template_3_Template, 20, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Answer Categories Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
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
  MatCardModule,
  MatCardFooter,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatError,
  MatInputModule,
  MatInput,
  MatButtonModule
], encapsulation: 2 });
var SurveyAnswerCategoryComponent = _SurveyAnswerCategoryComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SurveyAnswerCategoryComponent, [{
    type: Component,
    args: [{ selector: "app-survey-answer-category", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      TranslateModule,
      DataGridComponent,
      BreadcrumbComponent,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule
    ], template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Answer Categories Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
  </app-data-grid>

  <ng-template #createAnswerCategoryTemplate>
    <form [formGroup]="answerCategoryForm" (ngSubmit)="createAnswerCategory()">
      <div class="row">
        <!--                <div class="col-sm-6">-->
        <!--                  <mat-form-field appearance="outline" class="w-100" color="primary">-->
        <!--                    <mat-label>Name</mat-label>-->
        <!--                    <input matInput placeholder="Name" formControlName="name" />-->
        <!--                    @if (answerCategoryForm.get('name')?.hasError('required')) {-->
        <!--                      <mat-error>Name is required</mat-error>-->
        <!--                    }-->
        <!--                  </mat-form-field>-->
        <!--                </div>-->
        <div class="col-sm-12">
          <mat-form-field appearance="outline" class="w-100" color="primary">
            <mat-label>Category Name</mat-label>
            <input matInput placeholder="Category" formControlName="category" />
            @if (answerCategoryForm.get('category')?.hasError('required')) {
            <mat-error>Category is required</mat-error>
            }
          </mat-form-field>
        </div>
      </div>
      <hr>
      <mat-card-footer>
        <div class="row m-t-16">
          <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
            <button type="submit" [disabled]="answerCategoryForm.invalid" color="primary"
              mat-ripple-loader-class-name="mat-mdc-button-ripple"
              class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
              <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
            </button>
            <button (click)="closeModal()" type="button" color="warn"
              class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base"
              mat-ripple-loader-class-name="mat-mdc-button-ripple">
              <span class="mdc-button__label"><i class="ti-close"></i> Cancel</span>
            </button>
          </div>
        </div>
      </mat-card-footer>
    </form>
  </ng-template>
</main>` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], { createAnswerCategoryTemplate: [{
    type: ViewChild,
    args: ["createAnswerCategoryTemplate"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SurveyAnswerCategoryComponent, { className: "SurveyAnswerCategoryComponent", filePath: "app/modules/human-resource/engagement-and-satisfaction/survey-answer-category/survey-answer-category.component.ts", lineNumber: 48 });
})();

export {
  SurveyAnswerCategoryComponent
};
//# sourceMappingURL=chunk-FJBYOEP4.js.map
