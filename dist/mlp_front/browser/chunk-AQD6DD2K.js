import {
  CurriculumProgramService
} from "./chunk-SYEHYPII.js";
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

// src/app/modules/curriculum/services/curriculum-section/curriculum-course-section.service.ts
var _CurriculumCourseSectionService = class _CurriculumCourseSectionService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/v1/curriculum/courses/sections";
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
_CurriculumCourseSectionService.\u0275fac = function CurriculumCourseSectionService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumCourseSectionService)();
};
_CurriculumCourseSectionService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurriculumCourseSectionService, factory: _CurriculumCourseSectionService.\u0275fac, providedIn: "root" });
var CurriculumCourseSectionService = _CurriculumCourseSectionService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumCourseSectionService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/curriculum/curriculum-section/curriculum-section.component.ts
function CurriculumSectionComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-window-modal", 4);
    \u0275\u0275listener("closeEvent", function CurriculumSectionComponent_Conditional_3_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function CurriculumSectionComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createSection());
    });
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7)(5, "mat-form-field", 8)(6, "mat-label");
    \u0275\u0275text(7, "Section Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 7)(10, "mat-form-field", 8)(11, "mat-label");
    \u0275\u0275text(12, "Section Title");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 7);
    \u0275\u0275element(15, "app-filtable-select-input", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 7);
    \u0275\u0275element(17, "app-filtable-select-input", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 13)(19, "mat-form-field", 8)(20, "mat-label");
    \u0275\u0275text(21, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "textarea", 14);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(23, "div", 15)(24, "div", 16)(25, "div", 17)(26, "button", 18);
    \u0275\u0275element(27, "i", 19);
    \u0275\u0275text(28, " Save ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 20);
    \u0275\u0275listener("click", function CurriculumSectionComponent_Conditional_3_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275element(30, "i", 21);
    \u0275\u0275text(31, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_9_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Section" : "Edit Section")("icon", "ti-pencil-alt");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.sectionForm);
    \u0275\u0275advance(13);
    \u0275\u0275property("data", ctx_r1.programs)("dataDisplay", "name")("value", (tmp_6_0 = ctx_r1.sectionForm.get("curriculumProgram")) == null ? null : tmp_6_0.value);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", ctx_r1.outcomes)("dataDisplay", "title")("value", (tmp_9_0 = ctx_r1.sectionForm.get("curriculumOutcome")) == null ? null : tmp_9_0.value);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r1.sectionForm.invalid);
  }
}
var _CurriculumSectionComponent = class _CurriculumSectionComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.sectionService = inject(CurriculumCourseSectionService);
    this.programService = inject(CurriculumProgramService);
    this.outcomeService = inject(CurriculumOutcomeService);
    this.destroyRef = inject(DestroyRef);
    this.programs = [];
    this.outcomes = [];
    this.tableColumnHeaders = [
      { header: "Code", value: "code" },
      { header: "Title", value: "title" },
      { header: "Program", value: "code" },
      { header: "Outcome", value: "title" },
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
          this.openDeleteConfirmationDialog(data["id"], data["grade"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Section",
      icon: "add_circle",
      modalId: "CREATECATEGORY",
      function: () => {
        this.openModal();
      }
    }];
    this.sectionForm = this.formBuilder.group({
      title: ["", [Validators.required]],
      code: ["", [Validators.required]],
      curriculumOutcome: ["", [Validators.required]],
      curriculumProgram: ["", [Validators.required]],
      description: ["", [Validators.required]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadOutcomes();
    this.loadPrograms();
  }
  loadData() {
    this.sectionService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((sections) => {
      if (sections && sections.content) {
        this.totalElements = sections.totalElements;
        this.pageSize = sections.size;
        this.pageIndex = sections.number;
        return sections.content.map((section) => ({
          id: section.id,
          title: section.title,
          code: section.code,
          curriculumProgram: section.curriculumProgram,
          curriculumOutcome: section.curriculumOutcome,
          employees: section.employees,
          active: section.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe((data) => {
      console.log(data);
      this.tableData = data;
    });
  }
  loadPrograms() {
    this.programService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((programs) => {
      if (programs && programs.content) {
        this.totalElements = programs.totalElements;
        this.pageSize = programs.size;
        this.pageIndex = programs.number;
        return programs.content.filter((program) => program.active).map((program) => ({
          id: program.id,
          code: program.code,
          name: program.name,
          duration: program.duration,
          studyMode: program.studyMode,
          curriculumOutcome: program.curriculumOutcome,
          description: program.description,
          subDepartment: program.subDepartment,
          active: program.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe((data) => {
      this.programs = data;
    });
  }
  loadOutcomes() {
    this.outcomeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((outcomes) => {
      if (outcomes && outcomes.content) {
        this.totalElements = outcomes.totalElements;
        this.pageSize = outcomes.size;
        this.pageIndex = outcomes.number;
        return outcomes.content.filter((outcome) => outcome.active).map((outcome) => ({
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
      this.outcomes = data;
    });
  }
  createSection() {
    if (!this.sectionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum section data"));
      return;
    }
    this.sectionService.create(this.sectionForm.value).subscribe({
      next: (section) => {
        if (section) {
          this.toastr.success(this.translateService.instant("Section successfully created"), void 0, {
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
        this.deleteSection(id);
      }
    });
  }
  deleteSection(id) {
    this.sectionService.softDelete(id).subscribe((value) => {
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
          this.toastr.success(this.translateService.instant("Section successfully activated " + (section.active ? "activated" : "deactivated")), void 0, {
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
      this.sectionForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_CurriculumSectionComponent.\u0275fac = function CurriculumSectionComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumSectionComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_CurriculumSectionComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CurriculumSectionComponent, selectors: [["app-curriculum-section"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], [3, "closeEvent", "title", "icon"], ["id", "sectionForm", 2, "padding", "16px", 3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-sm-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Please enter section code", "formControlName", "code"], ["type", "text", "matInput", "", "placeholder", "Please enter section title", "formControlName", "title"], ["selectLabel", "Curriculum Program", "formControlName", "curriculumProgram", 3, "data", "dataDisplay", "value"], ["selectLabel", "Curriculum Section Outcome", "formControlName", "curriculumOutcome", 3, "data", "dataDisplay", "value"], [1, "col-sm-12"], ["matInput", "", "placeholder", "Please enter description", "formControlName", "description"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "sectionForm", 2, "margin-right", "8px", 3, "disabled"], [1, "ti-save"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click"], [1, "ti-close"]], template: function CurriculumSectionComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function CurriculumSectionComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function CurriculumSectionComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function CurriculumSectionComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, CurriculumSectionComponent_Conditional_3_Template, 32, 10, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Sections Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [\u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, BreadcrumbComponent, MatFormField, MatInput, MatLabel, DataGridComponent, FiltableSelectInputComponent, WindowModalComponent], styles: ["\n\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay[_ngcontent-%COMP%]   app-window-modal[_ngcontent-%COMP%] {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-section.component.css.map */"] });
var CurriculumSectionComponent = _CurriculumSectionComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumSectionComponent, [{
    type: Component,
    args: [{ selector: "app-curriculum-section", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Sections Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"></app-data-grid>

  @if (modalOpen) {
  <div class="modal-overlay">
    <app-window-modal [title]="modalMode === 'create' ? 'Create Section' : 'Edit Section'" [icon]="'ti-pencil-alt'"
      (closeEvent)="closeModal()">
      <form [formGroup]="sectionForm" id="sectionForm" (ngSubmit)="createSection()" style="padding: 16px;">
        <div class="row">
          <div class="col-sm-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Section Code</mat-label>
              <input type="text" matInput placeholder="Please enter section code" formControlName="code" />
            </mat-form-field>
          </div>
          <div class="col-sm-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Section Title</mat-label>
              <input type="text" matInput placeholder="Please enter section title" formControlName="title" />
            </mat-form-field>
          </div>
          <div class="col-sm-6">
            <app-filtable-select-input [data]="programs" [dataDisplay]="'name'"
              [value]="sectionForm.get('curriculumProgram')?.value" selectLabel="Curriculum Program"
              formControlName="curriculumProgram"></app-filtable-select-input>
          </div>
          <div class="col-sm-6">
            <app-filtable-select-input [data]="outcomes" [dataDisplay]="'title'"
              [value]="sectionForm.get('curriculumOutcome')?.value" selectLabel="Curriculum Section Outcome"
              formControlName="curriculumOutcome"></app-filtable-select-input>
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
            <button mat-raised-button color="primary" type="submit" form="sectionForm" [disabled]="sectionForm.invalid"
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
</main>`, styles: ["/* angular:styles/component:css;9735d79a4539ce152e217e099ee20fbb2a781cf4d165b8eeeb3c5284127fe9b3;C:\\Users\\ze9167523\\IdeaProjects\\edupack\\edupack-angular\\src\\app\\modules\\curriculum\\curriculum-section\\curriculum-section.component.html */\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay app-window-modal {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-section.component.css.map */\n"] }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CurriculumSectionComponent, { className: "CurriculumSectionComponent", filePath: "app/modules/curriculum/curriculum-section/curriculum-section.component.ts", lineNumber: 26 });
})();

export {
  CurriculumSectionComponent
};
//# sourceMappingURL=chunk-AQD6DD2K.js.map
