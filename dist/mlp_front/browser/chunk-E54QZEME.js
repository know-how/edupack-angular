import {
  CurriculumCourseService
} from "./chunk-U4XYUYKX.js";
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
  ɵɵtextInterpolate2
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/curriculum/curriculum-course/curriculum-course.component.ts
function CurriculumCourseComponent_Conditional_3_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const course_r3 = ctx.$implicit;
    \u0275\u0275property("value", course_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", course_r3["title"], " (", course_r3["code"], ")");
  }
}
function CurriculumCourseComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-window-modal", 4);
    \u0275\u0275listener("closeEvent", function CurriculumCourseComponent_Conditional_3_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function CurriculumCourseComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCourse());
    });
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7)(5, "mat-form-field", 8)(6, "mat-label");
    \u0275\u0275text(7, "Course Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 7)(10, "mat-form-field", 8)(11, "mat-label");
    \u0275\u0275text(12, "Course Title");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 7)(15, "mat-form-field", 8)(16, "mat-label");
    \u0275\u0275text(17, "Syllabus");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 7);
    \u0275\u0275element(20, "app-filtable-select-input", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 7);
    \u0275\u0275element(22, "app-filtable-select-input", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 7)(24, "mat-form-field", 8)(25, "mat-label");
    \u0275\u0275text(26, "Prerequisites");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "mat-select", 14);
    \u0275\u0275repeaterCreate(28, CurriculumCourseComponent_Conditional_3_For_29_Template, 2, 3, "mat-option", 15, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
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
    \u0275\u0275listener("click", function CurriculumCourseComponent_Conditional_3_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275element(42, "i", 24);
    \u0275\u0275text(43, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_9_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Create Course" : "Edit Course")("icon", "ti-pencil-alt");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.courseForm);
    \u0275\u0275advance(18);
    \u0275\u0275property("data", ctx_r1.curriculumPrograms)("dataDisplay", "name")("value", (tmp_6_0 = ctx_r1.courseForm.get("curriculumProgram")) == null ? null : tmp_6_0.value);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", ctx_r1.curriculumOutcomes)("dataDisplay", "title")("value", (tmp_9_0 = ctx_r1.courseForm.get("curriculumOutcome")) == null ? null : tmp_9_0.value);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.availablePrerequisites);
    \u0275\u0275advance(10);
    \u0275\u0275property("disabled", ctx_r1.courseForm.invalid);
  }
}
var _CurriculumCourseComponent = class _CurriculumCourseComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog, router) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.router = router;
    this.courseService = inject(CurriculumCourseService);
    this.programService = inject(CurriculumProgramService);
    this.outcomeService = inject(CurriculumOutcomeService);
    this.destroyRef = inject(DestroyRef);
    this.curriculumPrograms = [];
    this.curriculumOutcomes = [];
    this.instructors = [];
    this.tableColumnHeaders = [
      { header: "Code", value: "code" },
      { header: "Title", value: "title" },
      { header: "Syllabus", value: "syllabus" },
      { header: "Curriculum Program", value: "name" },
      { header: "Curriculum Outcome", value: "title" },
      { header: "Curriculum Instructor", value: "name" },
      { header: "Description", value: "description" },
      { header: "Status", value: "active" }
    ];
    this.tableActions = [
      {
        label: "Manage Structure",
        icon: "account_tree",
        color: "primary",
        function: (data) => {
          this.router.navigate(["/curriculum/courses/detail", data["id"]]);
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
          this.deactivateCourse(data["id"], data["active"]);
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
      label: "Add Course",
      icon: "add_circle",
      modalId: "CREATECOURSE",
      function: () => {
        this.openModal();
      }
    }];
    this.currentCourseId = null;
    this.courseForm = this.formBuilder.group({
      code: ["", [Validators.required]],
      title: ["", [Validators.required]],
      syllabus: ["", [Validators.required]],
      curriculumProgram: ["", [Validators.required]],
      curriculumOutcome: ["", [Validators.required]],
      description: ["", [Validators.required]],
      prerequisites: [[]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.loadPrograms();
    this.loadOutcomes();
  }
  loadData() {
    this.courseService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((courses) => {
      if (courses && courses.content) {
        this.totalElements = courses.totalElements;
        this.pageSize = courses.size;
        this.pageIndex = courses.number;
        return courses.content.map((course) => ({
          id: course.id,
          title: course.title,
          code: course.code,
          syllabus: course.syllabus,
          instructor: course.instructor,
          curriculumOutcome: course.curriculumOutcome,
          curriculumProgram: course.curriculumProgram,
          description: course.description,
          active: course.active
        }));
      } else {
        return [];
      }
    })).subscribe((data) => {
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
        return [];
      }
    })).subscribe((data) => {
      this.curriculumPrograms = data;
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
        return [];
      }
    })).subscribe((data) => {
      this.curriculumOutcomes = data;
    });
  }
  saveCourse() {
    if (!this.courseForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum course data"));
      return;
    }
    const formValue = this.courseForm.value;
    const payload = __spreadProps(__spreadValues({}, formValue), {
      prerequisiteIds: formValue.prerequisites ? formValue.prerequisites.map((p) => p.id) : []
    });
    if (this.modalMode === "edit" && this.currentCourseId) {
      payload.id = this.currentCourseId;
      this.courseService.update(this.currentCourseId, payload).subscribe({
        next: (course) => this.handleSuccess(course, "updated"),
        error: (err) => this.handleError(err)
      });
    } else {
      this.courseService.create(payload).subscribe({
        next: (course) => this.handleSuccess(course, "created"),
        error: (err) => this.handleError(err)
      });
    }
  }
  handleSuccess(course, action) {
    if (course) {
      this.toastr.success(this.translateService.instant(`Course successfully ${action}`), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.courseForm.reset();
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
        this.deleteCourse(id);
      }
    });
  }
  deleteCourse(id) {
    this.courseService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Course successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateCourse(id, status) {
    this.courseService.activateOrDeactivate(id, status).subscribe({
      next: (course) => {
        if (course) {
          this.toastr.success(this.translateService.instant("Course successfully activated " + (course.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("course.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating course: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating course`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  get availablePrerequisites() {
    const currentId = this.courseForm.get("id")?.value;
    return this.tableData.filter((c) => c["id"] !== this.currentCourseId);
  }
  openModal(data) {
    this.modalOpen = true;
    this.courseForm.reset();
    this.currentCourseId = data ? data["id"] : null;
    if (data) {
      this.modalMode = "edit";
      this.courseForm.patchValue(data);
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
_CurriculumCourseComponent.\u0275fac = function CurriculumCourseComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumCourseComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog), \u0275\u0275directiveInject(Router));
};
_CurriculumCourseComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CurriculumCourseComponent, selectors: [["app-curriculum-course"]], standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], [3, "closeEvent", "title", "icon"], ["id", "courseForm", 2, "padding", "16px", 3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-sm-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Please enter course code", "formControlName", "code"], ["type", "text", "matInput", "", "placeholder", "Please enter course title", "formControlName", "title"], ["type", "text", "matInput", "", "placeholder", "Please enter course syllabus", "formControlName", "syllabus"], ["selectLabel", "Curricum program", "formControlName", "curriculumProgram", 3, "data", "dataDisplay", "value"], ["selectLabel", "Curricum Outcome", "formControlName", "curriculumOutcome", 3, "data", "dataDisplay", "value"], ["formControlName", "prerequisites", "multiple", ""], [3, "value"], [1, "col-12"], ["matInput", "", "placeholder", "Please enter description", "formControlName", "description"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "courseForm", 2, "margin-right", "8px", 3, "disabled"], [1, "ti-save"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click"], [1, "ti-close"]], template: function CurriculumCourseComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function CurriculumCourseComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function CurriculumCourseComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function CurriculumCourseComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, CurriculumCourseComponent_Conditional_3_Template, 44, 10, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Course Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [\u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, BreadcrumbComponent, MatFormField, MatInput, MatLabel, DataGridComponent, FiltableSelectInputComponent, MatOption, MatSelect, WindowModalComponent], styles: ["\n\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay[_ngcontent-%COMP%]   app-window-modal[_ngcontent-%COMP%] {\n  width: 800px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-course.component.css.map */"] });
var CurriculumCourseComponent = _CurriculumCourseComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumCourseComponent, [{
    type: Component,
    args: [{ selector: "app-curriculum-course", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Course Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"></app-data-grid>

  @if (modalOpen) {
  <div class="modal-overlay">
    <app-window-modal [title]="modalMode === 'create' ? 'Create Course' : 'Edit Course'" [icon]="'ti-pencil-alt'"
      (closeEvent)="closeModal()">
      <form [formGroup]="courseForm" id="courseForm" (ngSubmit)="saveCourse()" style="padding: 16px;">
        <div class="row">
          <div class="col-sm-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Course Code</mat-label>
              <input type="text" matInput placeholder="Please enter course code" formControlName="code" />
            </mat-form-field>
          </div>
          <div class="col-sm-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Course Title</mat-label>
              <input type="text" matInput placeholder="Please enter course title" formControlName="title" />
            </mat-form-field>
          </div>
          <div class="col-sm-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Syllabus</mat-label>
              <input type="text" matInput placeholder="Please enter course syllabus" formControlName="syllabus" />
            </mat-form-field>
          </div>
          <div class="col-sm-6">
            <app-filtable-select-input [data]="curriculumPrograms" [dataDisplay]="'name'"
              [value]="courseForm.get('curriculumProgram')?.value" selectLabel="Curricum program"
              formControlName="curriculumProgram"></app-filtable-select-input>
          </div>
          <div class="col-sm-6">
            <app-filtable-select-input [data]="curriculumOutcomes" [dataDisplay]="'title'"
              [value]="courseForm.get('curriculumOutcome')?.value" selectLabel="Curricum Outcome"
              formControlName="curriculumOutcome"></app-filtable-select-input>
          </div>
          <div class="col-sm-6">
            <mat-form-field appearance="outline" class="w-100" color="primary">
              <mat-label>Prerequisites</mat-label>
              <mat-select formControlName="prerequisites" multiple>
                @for (course of availablePrerequisites; track course) {
                <mat-option [value]="course">{{ course['title'] }} ({{ course['code'] }})</mat-option>
                }
              </mat-select>
            </mat-form-field>
          </div>
          <div class="col-12">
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
            <button mat-raised-button color="primary" type="submit" form="courseForm" [disabled]="courseForm.invalid"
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
    width: 800px;
    /* Slightly wider for courses */
    height: auto;
    max-height: 90vh;
    display: block;
  }
</style>`, styles: ["/* angular:styles/component:css;b47ea11dd153cad199b50a5382ff19d74f609a9ead4a02246911d0a2e51f87a1;C:\\Users\\ze9167523\\IdeaProjects\\edupack\\edupack-angular\\src\\app\\modules\\curriculum\\curriculum-course\\curriculum-course.component.html */\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay app-window-modal {\n  width: 800px;\n  height: auto;\n  max-height: 90vh;\n  display: block;\n}\n/*# sourceMappingURL=curriculum-course.component.css.map */\n"] }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CurriculumCourseComponent, { className: "CurriculumCourseComponent", filePath: "app/modules/curriculum/curriculum-course/curriculum-course.component.ts", lineNumber: 29 });
})();

export {
  CurriculumCourseComponent
};
//# sourceMappingURL=chunk-E54QZEME.js.map
