import {
  StudyMode
} from "./chunk-UJYT5WS7.js";
import {
  SubDepartmentService
} from "./chunk-SN2LTH5A.js";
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
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatSelect
} from "./chunk-44SH5TOH.js";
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
  MatOption
} from "./chunk-L5HFXBT4.js";
import {
  Router
} from "./chunk-JQSNJEU4.js";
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/modules/curriculum/curriculum-program/curriculum-program.component.ts
function CurriculumProgramComponent_Conditional_3_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("value", item_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3);
  }
}
function CurriculumProgramComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-window-modal", 4);
    \u0275\u0275listener("closeEvent", function CurriculumProgramComponent_Conditional_3_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function CurriculumProgramComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createProgram());
    });
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7)(5, "mat-form-field", 8)(6, "mat-label");
    \u0275\u0275text(7, "Program Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 7)(10, "mat-form-field", 8)(11, "mat-label");
    \u0275\u0275text(12, "Program Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 7)(15, "mat-form-field", 8)(16, "mat-label");
    \u0275\u0275text(17, "Duration");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 7)(20, "mat-form-field", 8)(21, "mat-label");
    \u0275\u0275text(22, "Select Study Mode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "mat-select", 12);
    \u0275\u0275repeaterCreate(24, CurriculumProgramComponent_Conditional_3_For_25_Template, 2, 2, "mat-option", 13, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 7);
    \u0275\u0275element(27, "app-filtable-select-input", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 7);
    \u0275\u0275element(29, "app-filtable-select-input", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 16)(31, "mat-form-field", 8)(32, "mat-label");
    \u0275\u0275text(33, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(34, "textarea", 17);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(35, "div", 18)(36, "div", 19)(37, "div", 20)(38, "button", 21);
    \u0275\u0275element(39, "i", 22);
    \u0275\u0275text(40, " Save ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "button", 23);
    \u0275\u0275listener("click", function CurriculumProgramComponent_Conditional_3_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275element(42, "i", 24);
    \u0275\u0275text(43, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_7_0;
    let tmp_10_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Program" : "Edit Program")("icon", "ti-pencil-alt");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.programForm);
    \u0275\u0275advance(22);
    \u0275\u0275repeater(ctx_r1.studyMode);
    \u0275\u0275advance(3);
    \u0275\u0275property("data", ctx_r1.outcomes)("dataDisplay", "title")("value", (tmp_7_0 = ctx_r1.programForm.get("curriculumOutcome")) == null ? null : tmp_7_0.value);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", ctx_r1.subDepartments)("dataDisplay", "name")("value", (tmp_10_0 = ctx_r1.programForm.get("subDepertment")) == null ? null : tmp_10_0.value);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r1.programForm.invalid);
  }
}
var _CurriculumProgramComponent = class _CurriculumProgramComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog, router) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.router = router;
    this.programService = inject(CurriculumProgramService);
    this.outcomeService = inject(CurriculumOutcomeService);
    this.subDepartmentService = inject(SubDepartmentService);
    this.destroyRef = inject(DestroyRef);
    this.outcomes = [];
    this.subDepartments = [];
    this.studyMode = [];
    this.tableColumnHeaders = [
      { header: "Code", value: "code" },
      { header: "Name", value: "name" },
      { header: "Duration", value: "duration" },
      { header: "Study Mode", value: "studyMode" },
      { header: "Sub Department", value: "name" },
      { header: "Curriculum Outcome", value: "title" },
      { header: "Description", value: "description" },
      { header: "Status", value: "active" }
    ];
    this.tableActions = [
      {
        label: "Manage Structure",
        icon: "account_tree",
        color: "primary",
        function: (data) => {
          this.router.navigate(["/curriculum/programs/detail", data["id"]]);
        }
      },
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
          this.deactivateProgram(data["id"], data["active"]);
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
      label: "Add Program",
      icon: "add_circle",
      modalId: "CREATEPROGRAM",
      function: () => {
        this.openModal();
      }
    }];
    this.programForm = this.formBuilder.group({
      code: ["", [Validators.required]],
      name: ["", [Validators.required]],
      duration: ["", [Validators.required]],
      studyMode: ["", [Validators.required]],
      curriculumOutcome: ["", [Validators.required]],
      subDepartment: ["", [Validators.required]],
      description: ["", [Validators.required]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadCategories();
    this.loadSubDepartments();
    this.studyMode.push(StudyMode[0]);
    this.studyMode.push(StudyMode[1]);
    this.studyMode.push(StudyMode[2]);
  }
  loadData() {
    this.programService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((programs) => {
      if (programs && programs.content) {
        this.totalElements = programs.totalElements;
        this.pageSize = programs.size;
        this.pageIndex = programs.number;
        return programs.content.map((program) => ({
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
      this.tableData = data;
    });
  }
  loadCategories() {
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
  loadSubDepartments() {
    this.subDepartmentService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((subDepartments) => {
      if (subDepartments && subDepartments.content) {
        this.totalElements = subDepartments.totalElements;
        this.pageSize = subDepartments.size;
        this.pageIndex = subDepartments.number;
        return subDepartments.content.filter((subDepartment) => subDepartment.active).map((subDepartment) => ({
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
  createProgram() {
    if (!this.programForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum program data"));
      return;
    }
    this.programService.create(this.programForm.value).subscribe({
      next: (program) => {
        if (program) {
          this.toastr.success(this.translateService.instant("Program successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.programForm.reset();
          this.closeModal();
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
        this.deleteProgram(id);
      }
    });
  }
  deleteProgram(id) {
    this.programService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Program successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateProgram(id, status) {
    this.programService.activateOrDeactivate(id, status).subscribe({
      next: (program) => {
        if (program) {
          this.toastr.success(this.translateService.instant("Program successfully activated " + (program.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("program.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating program: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating program`;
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
    this.programForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.programForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  closeWindow() {
    this.router.navigate(["/curriculum"]);
  }
};
_CurriculumProgramComponent.\u0275fac = function CurriculumProgramComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumProgramComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog), \u0275\u0275directiveInject(Router));
};
_CurriculumProgramComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CurriculumProgramComponent, selectors: [["app-curriculum-program"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], ["subtitle", "Curriculum \xB7 Programs", 3, "closeEvent", "title", "icon"], ["id", "programForm", 2, "padding", "16px", 3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-md-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Please enter program code", "formControlName", "code"], ["type", "text", "matInput", "", "placeholder", "Please enter program name", "formControlName", "name"], ["type", "text", "matInput", "", "placeholder", "Please enter program duration", "formControlName", "duration"], ["formControlName", "studyMode"], [3, "value"], ["selectLabel", "Curricum Outcome", "formControlName", "curriculumOutcome", 3, "data", "dataDisplay", "value"], ["selectLabel", "Curricum Sub Department", "formControlName", "subDepartment", 3, "data", "dataDisplay", "value"], [1, "col-md-12"], ["matInput", "", "placeholder", "Please enter description", "formControlName", "description"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "programForm", 2, "margin-right", "8px", 3, "disabled"], [1, "ti-save"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click"], [1, "ti-close"]], template: function CurriculumProgramComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function CurriculumProgramComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function CurriculumProgramComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function CurriculumProgramComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, CurriculumProgramComponent_Conditional_3_Template, 44, 10, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Program Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [\u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, BreadcrumbComponent, MatFormField, MatInput, MatLabel, DataGridComponent, FiltableSelectInputComponent, MatOption, MatSelect, WindowModalComponent], styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n\n\n.pageWrapper[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 24px;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: modalFadeIn 0.2s ease-out;\n}\n.modal-overlay[_ngcontent-%COMP%]     app-window-modal {\n  max-width: 800px;\n  width: 100%;\n}\n/*# sourceMappingURL=curriculum-program.component.css.map */', "\n\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay[_ngcontent-%COMP%]   app-window-modal[_ngcontent-%COMP%] {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-program.component.css.map */"] });
var CurriculumProgramComponent = _CurriculumProgramComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumProgramComponent, [{
    type: Component,
    args: [{ selector: "app-curriculum-program", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Program Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"></app-data-grid>

  @if (modalOpen) {
  <div class="modal-overlay"> <!-- Changed class name to be more specific if needed -->
    <app-window-modal [title]="modalMode === 'create' ? 'Create Program' : 'Edit Program'" [icon]="'ti-pencil-alt'"
            subtitle="Curriculum \xB7 Programs"
      (closeEvent)="closeModal()">
      <form [formGroup]="programForm" id="programForm" (ngSubmit)="createProgram()" style="padding: 16px;">
        <div class="row">
          <div class="col-md-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Program Code</mat-label>
              <input type="text" matInput placeholder="Please enter program code" formControlName="code" />
            </mat-form-field>
          </div>
          <div class="col-md-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Program Name</mat-label>
              <input type="text" matInput placeholder="Please enter program name" formControlName="name" />
            </mat-form-field>
          </div>
          <div class="col-md-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Duration</mat-label>
              <input type="text" matInput placeholder="Please enter program duration" formControlName="duration" />
            </mat-form-field>
          </div>
          <div class="col-md-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Select Study Mode</mat-label>
              <mat-select formControlName="studyMode">
                @for (item of studyMode; track item) {
                <mat-option [value]="item">{{ item }}</mat-option>
                }
              </mat-select>
            </mat-form-field>
          </div>
          <div class="col-md-6">
            <app-filtable-select-input [data]="outcomes" [dataDisplay]="'title'"
              [value]="programForm.get('curriculumOutcome')?.value" selectLabel="Curricum Outcome"
              formControlName="curriculumOutcome"></app-filtable-select-input>
          </div>
          <div class="col-md-6">
            <app-filtable-select-input [data]="subDepartments" [dataDisplay]="'name'"
              [value]="programForm.get('subDepertment')?.value" selectLabel="Curricum Sub Department"
              formControlName="subDepartment"></app-filtable-select-input>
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
            <button mat-raised-button color="primary" type="submit" form="programForm" [disabled]="programForm.invalid"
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
</main>


<!-- Style for the nested modal overlay -->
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
</style>`, styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n/* src/app/modules/curriculum/curriculum-program/curriculum-program.component.scss */\n.pageWrapper {\n  position: relative;\n  padding: 24px;\n}\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: modalFadeIn 0.2s ease-out;\n}\n.modal-overlay ::ng-deep app-window-modal {\n  max-width: 800px;\n  width: 100%;\n}\n/*# sourceMappingURL=curriculum-program.component.css.map */\n', "/* angular:styles/component:css;aa13cc1e4a1c305988929015b7e60bc3711f880a697fe21fd82deed00e369eb0;C:\\Users\\ze9167523\\IdeaProjects\\edupack\\edupack-angular\\src\\app\\modules\\curriculum\\curriculum-program\\curriculum-program.component.html */\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay app-window-modal {\n  width: 600px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-program.component.css.map */\n"] }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CurriculumProgramComponent, { className: "CurriculumProgramComponent", filePath: "app/modules/curriculum/curriculum-program/curriculum-program.component.ts", lineNumber: 29 });
})();

export {
  CurriculumProgramComponent
};
//# sourceMappingURL=chunk-KSDFQBHL.js.map
