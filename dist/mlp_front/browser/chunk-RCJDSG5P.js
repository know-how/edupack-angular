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
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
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
  Injectable,
  inject,
  map,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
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
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/curriculum/services/curriculum-rubric/curriculum-rubric.service.ts
var _CurriculumRubricService = class _CurriculumRubricService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/v1/curriculum/setup/rubrics";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "",
      create: "",
      update: "",
      findById: "",
      findAll: "all",
      softDelete: "",
      delete: "hard",
      activate: "activate"
    });
  }
};
_CurriculumRubricService.\u0275fac = function CurriculumRubricService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumRubricService)();
};
_CurriculumRubricService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurriculumRubricService, factory: _CurriculumRubricService.\u0275fac, providedIn: "root" });
var CurriculumRubricService = _CurriculumRubricService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumRubricService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/curriculum/curriculum-rubric/curriculum-rubric.component.ts
function CurriculumRubricComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-window-modal", 4);
    \u0275\u0275listener("closeEvent", function CurriculumRubricComponent_Conditional_4_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function CurriculumRubricComponent_Conditional_4_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createRubric());
    });
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7)(5, "mat-form-field", 8)(6, "mat-label");
    \u0275\u0275text(7, "Rubric Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 7)(10, "mat-form-field", 8)(11, "mat-label");
    \u0275\u0275text(12, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "textarea", 10);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(14, "div", 11)(15, "div", 12)(16, "div", 13)(17, "button", 14);
    \u0275\u0275element(18, "i", 15);
    \u0275\u0275text(19, " Save ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 16);
    \u0275\u0275listener("click", function CurriculumRubricComponent_Conditional_4_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275element(21, "i", 17);
    \u0275\u0275text(22, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Curriculum Rubric" : "Edit Curriculum Rubric")("icon", "ti-pencil-alt");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.rubricForm);
    \u0275\u0275advance(15);
    \u0275\u0275property("disabled", ctx_r1.rubricForm.invalid);
  }
}
var _CurriculumRubricComponent = class _CurriculumRubricComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.rubricService = inject(CurriculumRubricService);
    this.destroyRef = inject(DestroyRef);
    this.tableColumnHeaders = [
      { header: "Rubric", value: "rubic" },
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
          this.deactivateRubric(data["id"], data["active"]);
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
      label: "Add Rubric",
      icon: "add_circle",
      modalId: "CREATECATEGORY",
      function: () => {
        this.openModal();
      }
    }];
    this.rubricForm = this.formBuilder.group({
      rubic: ["", [Validators.required]],
      description: ["", [Validators.required]]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.rubricService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((rubics) => {
      if (rubics && rubics.content) {
        this.totalElements = rubics.totalElements;
        this.pageSize = rubics.size;
        this.pageIndex = rubics.number;
        return rubics.content.map((rubric) => ({
          id: rubric.id,
          title: rubric.title,
          level: rubric.level,
          gradingCriteria: rubric.gradingCriteria,
          description: rubric.description,
          active: rubric.active
        }));
      } else {
        return [];
      }
    })).subscribe((data) => {
      this.tableData = data;
    });
  }
  createRubric() {
    if (!this.rubricForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum rubic data"));
      return;
    }
    const payload = this.rubricForm.value;
    if (this.modalMode === "edit" && payload.id) {
      this.rubricService.update(payload.id, payload).subscribe({
        next: (rubric) => this.handleSuccess(rubric, "updated"),
        error: (err) => this.handleError(err)
      });
    } else {
      this.rubricService.create(payload).subscribe({
        next: (rubric) => this.handleSuccess(rubric, "created"),
        error: (err) => this.handleError(err)
      });
    }
  }
  handleSuccess(rubric, action) {
    if (rubric) {
      this.toastr.success(this.translateService.instant(`Rubric successfully ${action}`), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.rubricForm.reset();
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
        this.deleteRubric(id);
      }
    });
  }
  deleteRubric(id) {
    this.rubricService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Rubric successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateRubric(id, status) {
    this.rubricService.activateOrDeactivate(id, status).subscribe({
      next: (rubic) => {
        if (rubic) {
          this.toastr.success(this.translateService.instant("Rubric successfully activated " + (rubic.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("rubic.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating rubic: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating rubic`;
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
    this.rubricForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.rubricForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_CurriculumRubricComponent.\u0275fac = function CurriculumRubricComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumRubricComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_CurriculumRubricComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CurriculumRubricComponent, selectors: [["app-curriculum-rubric"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 5, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], [3, "closeEvent", "title", "icon"], ["id", "rubricForm", 2, "padding", "16px", 3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Please enter rubric name", "formControlName", "rubric"], ["matInput", "", "placeholder", "Please enter description", "formControlName", "description"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "rubricForm", 2, "margin-right", "8px", 3, "disabled"], [1, "ti-save"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click"], [1, "ti-close"]], template: function CurriculumRubricComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function CurriculumRubricComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function CurriculumRubricComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function CurriculumRubricComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275text(3, " >");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, CurriculumRubricComponent_Conditional_4_Template, 23, 4, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Rubric Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.modalOpen ? 4 : -1);
  }
}, dependencies: [\u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, BreadcrumbComponent, MatFormField, MatInput, MatLabel, DataGridComponent, WindowModalComponent], styles: ["\n\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay[_ngcontent-%COMP%]   app-window-modal[_ngcontent-%COMP%] {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-rubric.component.css.map */"] });
var CurriculumRubricComponent = _CurriculumRubricComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumRubricComponent, [{
    type: Component,
    args: [{ selector: "app-curriculum-rubric", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Rubric Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
    ></app-data-grid>

  @if (modalOpen) {
  <div class="modal-overlay">
    <app-window-modal [title]="modalMode === 'create' ? 'Create Curriculum Rubric' : 'Edit Curriculum Rubric'"
      [icon]="'ti-pencil-alt'" (closeEvent)="closeModal()">
      <form [formGroup]="rubricForm" id="rubricForm" (ngSubmit)="createRubric()" style="padding: 16px;">
        <div class="row">
          <div class="col-sm-12">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Rubric Name</mat-label>
              <input type="text" matInput placeholder="Please enter rubric name" formControlName="rubric" />
            </mat-form-field>
          </div>
          <div class="col-sm-12">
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
            <button mat-raised-button color="primary" type="submit" form="rubricForm" [disabled]="rubricForm.invalid"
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
</main>`, styles: ["/* angular:styles/component:css;9735d79a4539ce152e217e099ee20fbb2a781cf4d165b8eeeb3c5284127fe9b3;C:\\Users\\ze9167523\\IdeaProjects\\edupack\\edupack-angular\\src\\app\\modules\\curriculum\\curriculum-rubric\\curriculum-rubric.component.html */\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay app-window-modal {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-rubric.component.css.map */\n"] }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CurriculumRubricComponent, { className: "CurriculumRubricComponent", filePath: "app/modules/curriculum/curriculum-rubric/curriculum-rubric.component.ts", lineNumber: 23 });
})();

export {
  CurriculumRubricComponent
};
//# sourceMappingURL=chunk-RCJDSG5P.js.map
