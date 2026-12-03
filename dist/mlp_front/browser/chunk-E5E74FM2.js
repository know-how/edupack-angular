import {
  GradeService
} from "./chunk-XRSVWNGA.js";
import {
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
  ViewChild,
  inject,
  map,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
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
import "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/hr/grade/grade.component.ts
var _c0 = ["createGradeTemplate"];
function GradeComponent_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 4);
    \u0275\u0275listener("ngSubmit", function GradeComponent_ng_template_4_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.createGrade());
    });
    \u0275\u0275elementStart(1, "div", 5)(2, "div", 6)(3, "mat-form-field", 7)(4, "mat-label");
    \u0275\u0275text(5, "Grade Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "input", 8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 9)(8, "div", 10)(9, "button", 11)(10, "span", 12);
    \u0275\u0275element(11, "i", 13);
    \u0275\u0275text(12, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 14);
    \u0275\u0275listener("click", function GradeComponent_ng_template_4_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(14, "span", 12);
    \u0275\u0275element(15, "i", 15);
    \u0275\u0275text(16, " Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r2.gradeForm);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r2.gradeForm.invalid);
  }
}
var _GradeComponent = class _GradeComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.gradeService = inject(GradeService);
    this.destroyRef = inject(DestroyRef);
    this.windowInteractionService = inject(WindowInteractionService);
    this.tableColumnHeaders = [
      { header: "Grade", value: "grade" },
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
          this.deactivateGrade(data["id"], data["active"]);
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
      label: "Add Grade",
      icon: "add_circle",
      modalId: "CREATEGRADE",
      function: () => {
        this.openModal();
      }
    }];
    this.gradeForm = this.formBuilder.group({
      grade: ["", [
        Validators.required
        /*, Validators.email*/
      ]]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.gradeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((grade) => ({
          id: grade.id,
          grade: grade.grade,
          active: grade.active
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
  createGrade() {
    if (!this.gradeForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate group data"));
      return;
    }
    this.gradeService.create(this.gradeForm.value).subscribe({
      next: (grade) => {
        if (grade) {
          console.log("Grade created", grade);
          this.toastr.success(this.translateService.instant("Grade successfully created"), void 0, {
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
        this.deleteGrade(id);
      }
    });
  }
  deleteGrade(id) {
    this.gradeService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Grade successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateGrade(id, status) {
    this.gradeService.activateOrDeactivate(id, status).subscribe({
      next: (grade) => {
        if (grade) {
          this.toastr.success(this.translateService.instant("Grade successfully activated"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("grade.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating grade: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating grade`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  openModal(data) {
    this.gradeForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.gradeForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
    this.windowInteractionService.openModal({
      title: this.modalMode === "create" ? "Create Grade" : "Edit Grade",
      template: this.createGradeTemplate
    });
  }
  closeModal() {
    this.windowInteractionService.closeModal();
  }
};
_GradeComponent.\u0275fac = function GradeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _GradeComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_GradeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GradeComponent, selectors: [["app-grade"]], viewQuery: function GradeComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.createGradeTemplate = _t.first);
  }
}, features: [\u0275\u0275InheritDefinitionFeature], decls: 6, vars: 8, consts: [["createGradeTemplate", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Please enter grade name", "formControlName", "grade"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["type", "button", "color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function GradeComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 1);
    \u0275\u0275element(1, "app-breadcrumb", 2);
    \u0275\u0275elementStart(2, "app-data-grid", 3);
    \u0275\u0275listener("openCreateModal", function GradeComponent_Template_app_data_grid_openCreateModal_2_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.openModal());
    })("pageChange", function GradeComponent_Template_app_data_grid_pageChange_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onPageChange($event));
    })("sortChange", function GradeComponent_Template_app_data_grid_sortChange_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onSortChange($event));
    });
    \u0275\u0275text(3, " >");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, GradeComponent_ng_template_4_Template, 17, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Grades Management");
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
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatInputModule,
  MatInput,
  MatButtonModule
], encapsulation: 2 });
var GradeComponent = _GradeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GradeComponent, [{
    type: Component,
    args: [{ selector: "app-grade", standalone: true, imports: [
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
  <app-breadcrumb [name]="'Grades Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
    ></app-data-grid>

  <ng-template #createGradeTemplate>
    <form [formGroup]="gradeForm" (ngSubmit)="createGrade()">
      <div class="row">
        <div class="col-sm-12">
          <mat-form-field appearance="outline" class="w-100" color="primary">
            <mat-label>Grade Name</mat-label>
            <input type="text" matInput placeholder="Please enter grade name" formControlName="grade" />
          </mat-form-field>
        </div>
      </div>

      <div class="row m-t-16">
        <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
          <button type="submit" [disabled]="gradeForm.invalid" color="primary"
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
    </form>
  </ng-template>
</main>` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], { createGradeTemplate: [{
    type: ViewChild,
    args: ["createGradeTemplate"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GradeComponent, { className: "GradeComponent", filePath: "app/modules/human-resource/hr/grade/grade.component.ts", lineNumber: 45 });
})();
export {
  GradeComponent
};
//# sourceMappingURL=chunk-E5E74FM2.js.map
