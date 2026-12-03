import {
  SurveyService
} from "./chunk-FF4FPQ67.js";
import "./chunk-BXTCRGU5.js";
import "./chunk-UV7JQ2ML.js";
import "./chunk-I5LE6UUF.js";
import "./chunk-C2EJ4WH2.js";
import "./chunk-ZSOJZIWS.js";
import "./chunk-D2MLZFPM.js";
import "./chunk-7SSXCBFM.js";
import "./chunk-KCD35LAD.js";
import "./chunk-LF6DGVR4.js";
import "./chunk-XRSVWNGA.js";
import "./chunk-SUWHPCMW.js";
import "./chunk-DWVVVYDE.js";
import "./chunk-ZTNQFICB.js";
import "./chunk-FREN7R2N.js";
import "./chunk-TJQGLHDT.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import "./chunk-UJYT5WS7.js";
import "./chunk-SN2LTH5A.js";
import "./chunk-BK7EXWTL.js";
import {
  PaginationSearchAndSort
} from "./chunk-TQM7IRIG.js";
import {
  ConfirmationDialogComponent
} from "./chunk-XACAJJCE.js";
import "./chunk-YBI4R5O5.js";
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
  MatError,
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
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/engagement-and-satisfaction/survey-management/survey-management.component.ts
function SurveyManagementComponent_Conditional_3_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Survey Title is required");
    \u0275\u0275elementEnd();
  }
}
function SurveyManagementComponent_Conditional_3_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Type is required");
    \u0275\u0275elementEnd();
  }
}
function SurveyManagementComponent_Conditional_3_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Section is required");
    \u0275\u0275elementEnd();
  }
}
function SurveyManagementComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "mat-card", 4)(2, "mat-card-header", 5)(3, "div", 6)(4, "mat-card-title", 7);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "form", 8);
    \u0275\u0275listener("ngSubmit", function SurveyManagementComponent_Conditional_3_Template_form_ngSubmit_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createSurvey());
    });
    \u0275\u0275elementStart(7, "mat-card-content", 9)(8, "div", 10)(9, "div", 11)(10, "mat-form-field", 12)(11, "mat-label");
    \u0275\u0275text(12, "Survey Title");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 13);
    \u0275\u0275conditionalCreate(14, SurveyManagementComponent_Conditional_3_Conditional_14_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-form-field", 12)(16, "mat-label");
    \u0275\u0275text(17, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 14);
    \u0275\u0275conditionalCreate(19, SurveyManagementComponent_Conditional_3_Conditional_19_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "mat-form-field", 12)(21, "mat-label");
    \u0275\u0275text(22, "Section");
    \u0275\u0275elementEnd();
    \u0275\u0275element(23, "input", 15);
    \u0275\u0275conditionalCreate(24, SurveyManagementComponent_Conditional_3_Conditional_24_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(25, "hr");
    \u0275\u0275elementStart(26, "mat-card-footer")(27, "div", 16)(28, "div", 17)(29, "button", 18)(30, "span", 19);
    \u0275\u0275element(31, "i", 20);
    \u0275\u0275text(32, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "button", 21);
    \u0275\u0275listener("click", function SurveyManagementComponent_Conditional_3_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(34, "span", 19);
    \u0275\u0275element(35, "i", 22);
    \u0275\u0275text(36, " Cancel");
    \u0275\u0275elementEnd()()()()()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Survey" : "Edit Survey");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.surveyForm);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_3_0 = ctx_r1.surveyForm.get("survey")) == null ? null : tmp_3_0.hasError("required")) ? 14 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.surveyForm.get("type")) == null ? null : tmp_4_0.hasError("required")) ? 19 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(((tmp_5_0 = ctx_r1.surveyForm.get("section")) == null ? null : tmp_5_0.hasError("required")) ? 24 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.surveyForm.invalid);
  }
}
var _SurveyManagementComponent = class _SurveyManagementComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.surveyService = inject(SurveyService);
    this.tableColumnHeaders = [
      { header: " Title", value: "title" },
      { header: " Type", value: "type" },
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
        label: "Add Sections",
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
          this.deactivateSurvey(data["id"], data["active"]);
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
      label: "Add Survey",
      icon: "add_circle",
      modalId: "CREATESURVEY",
      function: () => {
        this.openModal();
      }
    }];
    this.surveyForm = this.formBuilder.group({
      type: ["", [Validators.required]],
      survey: ["", [Validators.required]],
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
    this.surveyService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      console.log(pageData);
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          title: item.title,
          type: item.type,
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
  createSurvey() {
    console.log(this.surveyForm.value);
    if (!this.surveyForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.surveyService.create(this.surveyForm.value).subscribe({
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
        this.deleteSurvey(id);
      }
    });
  }
  deleteSurvey(id) {
    this.surveyService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Survey successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateSurvey(id, status) {
    this.surveyService.activateOrDeactivate(id, status).subscribe({
      next: (survey) => {
        if (survey) {
          this.toastr.success(this.translateService.instant("Survey successfully " + (survey.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("survey.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating survey: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating survey`;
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
    this.surveyForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.surveyForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_SurveyManagementComponent.\u0275fac = function SurveyManagementComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SurveyManagementComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_SurveyManagementComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SurveyManagementComponent, selectors: [["app-survey-management"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "formControlName", "survey", "placeholder", "Survey Title"], ["matInput", "", "formControlName", "type", "placeholder", "Survey Type"], ["matInput", "", "formControlName", "section", "placeholder", "Section"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function SurveyManagementComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function SurveyManagementComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function SurveyManagementComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function SurveyManagementComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, SurveyManagementComponent_Conditional_3_Template, 37, 6, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Survey Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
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
  MatButtonModule
], encapsulation: 2 });
var SurveyManagementComponent = _SurveyManagementComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SurveyManagementComponent, [{
    type: Component,
    args: [{ selector: "app-survey-management", standalone: true, imports: [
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
    <app-breadcrumb [name]="'Survey Management'"></app-breadcrumb>
    <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
        [createButton]="createButton" (openCreateModal)="openModal()"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
        (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
    </app-data-grid>

    @if (modalOpen) {
    <div class="modal">
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content">
            <mat-card-header class="mat-mdc-card-header">
                <div class="mat-mdc-card-header-text">
                    <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Survey' : 'Edit
                        Survey'}}</mat-card-title>
                </div>
            </mat-card-header>
            <form [formGroup]="surveyForm" (ngSubmit)="createSurvey()">
                <mat-card-content class="mat-mdc-card-content b-t-1">
                    <div class="row">
                        <div class="col-sm-12">
                            <mat-form-field appearance="outline" class="w-100" color="primary">
                                <mat-label>Survey Title</mat-label>
                                <input matInput formControlName="survey" placeholder="Survey Title">
                                @if (surveyForm.get('survey')?.hasError('required')) {
                                <mat-error>Survey Title is required</mat-error>
                                }
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-100" color="primary">
                                <mat-label>Type</mat-label>
                                <input matInput formControlName="type" placeholder="Survey Type">
                                @if (surveyForm.get('type')?.hasError('required')) {
                                <mat-error>Type is required</mat-error>
                                }
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-100" color="primary">
                                <mat-label>Section</mat-label>
                                <input matInput formControlName="section" placeholder="Section">
                                @if (surveyForm.get('section')?.hasError('required')) {
                                <mat-error>Section is required</mat-error>
                                }
                            </mat-form-field>
                        </div>
                    </div>
                </mat-card-content>
                <hr>
                <mat-card-footer>
                    <div class="row m-t-16">
                        <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
                            <button type="submit" [disabled]="surveyForm.invalid" color="primary"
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
    </div>
    }
</main>` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SurveyManagementComponent, { className: "SurveyManagementComponent", filePath: "app/modules/human-resource/engagement-and-satisfaction/survey-management/survey-management.component.ts", lineNumber: 45 });
})();
export {
  SurveyManagementComponent
};
//# sourceMappingURL=chunk-POZZNB6T.js.map
