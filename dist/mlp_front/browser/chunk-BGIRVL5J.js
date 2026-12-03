import {
  SurveyQuestionService
} from "./chunk-FF4FPQ67.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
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
  MatSelect,
  MatSelectModule
} from "./chunk-44SH5TOH.js";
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
  MatOption
} from "./chunk-L5HFXBT4.js";
import {
  CommonModule,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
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
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/engagement-and-satisfaction/survey-question-bank/survey-question-bank.component.ts
function SurveyQuestionBankComponent_Conditional_3_Conditional_1_mat_error_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Question text is required ");
    \u0275\u0275elementEnd();
  }
}
function SurveyQuestionBankComponent_Conditional_3_Conditional_1_mat_error_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Question type is required ");
    \u0275\u0275elementEnd();
  }
}
function SurveyQuestionBankComponent_Conditional_3_Conditional_1_mat_error_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, " Section is required ");
    \u0275\u0275elementEnd();
  }
}
function SurveyQuestionBankComponent_Conditional_3_Conditional_1_div_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "p", 30);
    \u0275\u0275text(2, "Answer Categories selection pending implementation.");
    \u0275\u0275elementEnd()();
  }
}
function SurveyQuestionBankComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function SurveyQuestionBankComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createQuestion());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11)(9, "mat-form-field", 12)(10, "mat-label");
    \u0275\u0275text(11, "Question Text");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "textarea", 13);
    \u0275\u0275template(13, SurveyQuestionBankComponent_Conditional_3_Conditional_1_mat_error_13_Template, 2, 0, "mat-error", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 15)(15, "mat-form-field", 12)(16, "mat-label");
    \u0275\u0275text(17, "Question Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-select", 16)(19, "mat-option", 17);
    \u0275\u0275text(20, "Text");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "mat-option", 18);
    \u0275\u0275text(22, "Rating");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "mat-option", 19);
    \u0275\u0275text(24, "Multiple Choice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-option", 20);
    \u0275\u0275text(26, "Yes/No");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(27, SurveyQuestionBankComponent_Conditional_3_Conditional_1_mat_error_27_Template, 2, 0, "mat-error", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 15)(29, "mat-form-field", 12)(30, "mat-label");
    \u0275\u0275text(31, "Section");
    \u0275\u0275elementEnd();
    \u0275\u0275element(32, "input", 21);
    \u0275\u0275template(33, SurveyQuestionBankComponent_Conditional_3_Conditional_1_mat_error_33_Template, 2, 0, "mat-error", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(34, SurveyQuestionBankComponent_Conditional_3_Conditional_1_div_34_Template, 3, 0, "div", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(35, "hr");
    \u0275\u0275elementStart(36, "mat-card-footer")(37, "div", 23)(38, "div", 24)(39, "button", 25)(40, "span", 26);
    \u0275\u0275element(41, "i", 27);
    \u0275\u0275text(42, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "button", 28);
    \u0275\u0275listener("click", function SurveyQuestionBankComponent_Conditional_3_Conditional_1_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(44, "span", 26);
    \u0275\u0275element(45, "i", 29);
    \u0275\u0275text(46, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Answer Category" : "Edit Answer Category");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.questionForm);
    \u0275\u0275advance(8);
    \u0275\u0275property("ngIf", (tmp_4_0 = ctx_r1.questionForm.get("question")) == null ? null : tmp_4_0.hasError("required"));
    \u0275\u0275advance(14);
    \u0275\u0275property("ngIf", (tmp_5_0 = ctx_r1.questionForm.get("type")) == null ? null : tmp_5_0.hasError("required"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", (tmp_6_0 = ctx_r1.questionForm.get("section")) == null ? null : tmp_6_0.hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_7_0 = ctx_r1.questionForm.get("type")) == null ? null : tmp_7_0.value) === "MULTIPLE_CHOICE");
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.questionForm.invalid);
  }
}
function SurveyQuestionBankComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, SurveyQuestionBankComponent_Conditional_3_Conditional_1_Template, 47, 7, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _SurveyQuestionBankComponent = class _SurveyQuestionBankComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.questionService = inject(SurveyQuestionService);
    this.tableColumnHeaders = [
      { header: "Question", value: "question" },
      { header: "Type", value: "type" },
      { header: "Section", value: "section" },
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
          this.deactivateQuestion(data["id"], data["active"]);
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
      label: "Add Question",
      icon: "add_circle",
      modalId: "CREATEQUESTION",
      function: () => {
        this.openModal();
      }
    }];
    this.questionForm = this.formBuilder.group({
      type: ["", [Validators.required]],
      question: ["", [Validators.required]],
      section: ["", [Validators.required]],
      answerCategory: [[]]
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
    this.questionService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      console.log(pageData);
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          question: item.question,
          type: item.type,
          section: item.section,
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
  createQuestion() {
    console.log(this.questionForm.value);
    if (!this.questionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.questionService.create(this.questionForm.value).subscribe({
      next: (leaveType) => {
        if (leaveType) {
          this.toastr.success(this.translateService.instant("Question successfully created"), void 0, {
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
        this.deleteQuestion(id);
      }
    });
  }
  deleteQuestion(id) {
    this.questionService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Question successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateQuestion(id, status) {
    this.questionService.activateOrDeactivate(id, status).subscribe({
      next: (leaveType) => {
        if (leaveType) {
          this.toastr.success(this.translateService.instant("Question successfully " + (leaveType.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("question.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating question: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating question`;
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
    this.questionForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.questionForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_SurveyQuestionBankComponent.\u0275fac = function SurveyQuestionBankComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SurveyQuestionBankComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_SurveyQuestionBankComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SurveyQuestionBankComponent, selectors: [["app-survey-question-bank"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "Enter question text", "formControlName", "question", "rows", "3"], [4, "ngIf"], [1, "col-sm-6"], ["formControlName", "type"], ["value", "TEXT"], ["value", "RATING"], ["value", "MULTIPLE_CHOICE"], ["value", "BOOLEAN"], ["matInput", "", "placeholder", "Section", "formControlName", "section"], ["class", "col-sm-6", 4, "ngIf"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"], [1, "text-muted"]], template: function SurveyQuestionBankComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function SurveyQuestionBankComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function SurveyQuestionBankComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function SurveyQuestionBankComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, SurveyQuestionBankComponent_Conditional_3_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "QUestion Bank Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [
  CommonModule,
  NgIf,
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
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatError,
  MatInputModule,
  MatInput,
  MatButtonModule,
  MatSelectModule,
  MatSelect,
  MatOption
], encapsulation: 2 });
var SurveyQuestionBankComponent = _SurveyQuestionBankComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SurveyQuestionBankComponent, [{
    type: Component,
    args: [{ selector: "app-survey-question-bank", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      TranslateModule,
      DataGridComponent,
      BreadcrumbComponent,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatInputModule,
      MatButtonModule,
      MatSelectModule
    ], template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'QUestion Bank Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
  </app-data-grid>

  @if (modalOpen) {
  <div class="modal">
    @if (modalOpen) {
    <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
      <mat-card-header class="mat-mdc-card-header">
        <div class="mat-mdc-card-header-text">
          <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Answer Category' : 'Edit
            Answer Category'}}</mat-card-title>
        </div>
      </mat-card-header>
      <form [formGroup]="questionForm" (ngSubmit)="createQuestion()">
        <mat-card-content class="mat-mdc-card-content b-t-1">
          <div class="row">
            <div class="col-sm-12">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Question Text</mat-label>
                <textarea matInput placeholder="Enter question text" formControlName="question" rows="3"></textarea>
                <mat-error *ngIf="questionForm.get('question')?.hasError('required')">
                  Question text is required
                </mat-error>
              </mat-form-field>
            </div>

            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Question Type</mat-label>
                <mat-select formControlName="type">
                  <mat-option value="TEXT">Text</mat-option>
                  <mat-option value="RATING">Rating</mat-option>
                  <mat-option value="MULTIPLE_CHOICE">Multiple Choice</mat-option>
                  <mat-option value="BOOLEAN">Yes/No</mat-option>
                </mat-select>
                <mat-error *ngIf="questionForm.get('type')?.hasError('required')">
                  Question type is required
                </mat-error>
              </mat-form-field>
            </div>

            <div class="col-sm-6">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Section</mat-label>
                <!-- Ideally this should be a dropdown fetching Sections -->
                <input matInput placeholder="Section" formControlName="section">
                <mat-error *ngIf="questionForm.get('section')?.hasError('required')">
                  Section is required
                </mat-error>
              </mat-form-field>
            </div>

            <!-- Answer Category (Optional/Advanced) -->
            <div class="col-sm-6" *ngIf="questionForm.get('type')?.value === 'MULTIPLE_CHOICE'">
              <!-- Placeholder for Answer Category logic -->
              <p class="text-muted">Answer Categories selection pending implementation.</p>
            </div>

          </div>
        </mat-card-content>
        <hr>
        <mat-card-footer>
          <div class="row m-t-16">
            <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
              <button type="submit" [disabled]="questionForm.invalid" color="primary"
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
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SurveyQuestionBankComponent, { className: "SurveyQuestionBankComponent", filePath: "app/modules/human-resource/engagement-and-satisfaction/survey-question-bank/survey-question-bank.component.ts", lineNumber: 49 });
})();

export {
  SurveyQuestionBankComponent
};
//# sourceMappingURL=chunk-BGIRVL5J.js.map
