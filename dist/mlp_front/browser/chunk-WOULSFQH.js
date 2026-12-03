import {
  MatTab,
  MatTabGroup,
  MatTabsModule
} from "./chunk-RGTOVOM2.js";
import {
  CurriculumCourseService
} from "./chunk-U4XYUYKX.js";
import {
  WindowModalComponent
} from "./chunk-WCAPJGFD.js";
import "./chunk-YBI4R5O5.js";
import "./chunk-346ISJSG.js";
import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-44SH5TOH.js";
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
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormBuilder,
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
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import "./chunk-QQQI3IT2.js";
import "./chunk-KTWYMEMV.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  Injectable,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/curriculum/services/curriculum-course/curriculum-course-resource.service.ts
var _CurriculumCourseResourceService = class _CurriculumCourseResourceService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/v1/curriculum/courses/resources";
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
_CurriculumCourseResourceService.\u0275fac = function CurriculumCourseResourceService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumCourseResourceService)();
};
_CurriculumCourseResourceService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurriculumCourseResourceService, factory: _CurriculumCourseResourceService.\u0275fac, providedIn: "root" });
var CurriculumCourseResourceService = _CurriculumCourseResourceService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumCourseResourceService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/curriculum/curriculum-course/detail/curriculum-course-detail.component.ts
function CurriculumCourseDetailComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "app-window-modal", 17);
    \u0275\u0275listener("closeEvent", function CurriculumCourseDetailComponent_Conditional_34_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 18);
    \u0275\u0275listener("ngSubmit", function CurriculumCourseDetailComponent_Conditional_34_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveResource());
    });
    \u0275\u0275elementStart(3, "div", 8)(4, "div", 19)(5, "mat-form-field", 20)(6, "mat-label");
    \u0275\u0275text(7, "Resource Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 22)(10, "mat-form-field", 20)(11, "mat-label");
    \u0275\u0275text(12, "Resource Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-select", 23)(14, "mat-option", 24);
    \u0275\u0275text(15, "PDF Document");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "mat-option", 25);
    \u0275\u0275text(17, "Video Link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-option", 26);
    \u0275\u0275text(19, "External Link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "mat-option", 27);
    \u0275\u0275text(21, "General File");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(22, "div", 22)(23, "mat-form-field", 20)(24, "mat-label");
    \u0275\u0275text(25, "URL / Link");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 28);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(27, "div", 29)(28, "div", 30)(29, "div", 31)(30, "button", 32);
    \u0275\u0275element(31, "i", 33);
    \u0275\u0275text(32, " Save ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 34);
    \u0275\u0275listener("click", function CurriculumCourseDetailComponent_Conditional_34_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275element(34, "i", 35);
    \u0275\u0275text(35, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.modalMode === "create" ? "Add Resource" : "Edit Resource")("icon", "ti-pencil-alt");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.resourceForm);
    \u0275\u0275advance(28);
    \u0275\u0275property("disabled", ctx_r1.resourceForm.invalid);
  }
}
var _CurriculumCourseDetailComponent = class _CurriculumCourseDetailComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.courseService = inject(CurriculumCourseService);
    this.resourceService = inject(CurriculumCourseResourceService);
    this.courseId = null;
    this.course = null;
    this.resourceTableData = [];
    this.resourceTableColumnHeaders = [
      { header: "Resource Name", value: "name" },
      { header: "Type", value: "type" },
      { header: "URL/Link", value: "url" },
      { header: "Status", value: "active" }
    ];
    this.resourceTableActions = [
      {
        label: "Edit",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.openResourceModal(data);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.deleteResource(data["id"]);
        }
      }
    ];
    this.resourceCreateButton = [{
      label: "Add Resource",
      icon: "add_circle",
      modalId: "CREATERESOURCE",
      function: () => {
        this.openResourceModal();
      }
    }];
    this.modalOpen = false;
    this.modalMode = "create";
    this.currentResourceId = null;
    this.fb = inject(FormBuilder);
    this.resourceForm = this.fb.group({
      name: ["", [Validators.required]],
      type: ["", [Validators.required]],
      url: ["", [Validators.required]],
      active: [true]
    });
  }
  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get("id");
      if (id) {
        this.courseId = +id;
        this.loadCourse(this.courseId);
        this.loadResources(this.courseId);
      }
    });
  }
  loadCourse(id) {
    this.courseService.findById(id).subscribe((data) => this.course = data);
  }
  loadResources(id) {
    this.resourceService.findAll().subscribe((resources) => {
      if (resources) {
        this.resourceTableData = resources.filter((r) => r.courseId === id || !r.courseId);
      }
    });
  }
  openResourceModal(data) {
    this.modalOpen = true;
    this.resourceForm.reset({ active: true });
    this.currentResourceId = data ? data.id : null;
    if (data) {
      this.modalMode = "edit";
      this.resourceForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  saveResource() {
    if (this.resourceForm.invalid)
      return;
    const payload = __spreadProps(__spreadValues({}, this.resourceForm.value), { courseId: this.courseId });
    if (this.modalMode === "edit" && this.currentResourceId) {
      this.resourceService.update(this.currentResourceId, payload).subscribe(() => this.handleSuccess());
    } else {
      this.resourceService.create(payload).subscribe(() => this.handleSuccess());
    }
  }
  handleSuccess() {
    this.closeModal();
    if (this.courseId)
      this.loadResources(this.courseId);
  }
  deleteResource(id) {
    this.resourceService.softDelete(id).subscribe(() => {
      if (this.courseId)
        this.loadResources(this.courseId);
    });
  }
  goBack() {
    this.router.navigate(["/curriculum/courses"]);
  }
};
_CurriculumCourseDetailComponent.\u0275fac = function CurriculumCourseDetailComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumCourseDetailComponent)();
};
_CurriculumCourseDetailComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CurriculumCourseDetailComponent, selectors: [["app-curriculum-course-detail"]], decls: 35, vars: 11, consts: [[1, "pageWrapper"], [3, "name"], [1, "header-actions"], ["mat-stroked-button", "", 3, "click"], [1, "detail-container", "card", "shadow-sm", "mt-3"], ["color", "primary"], ["label", "Overview"], [1, "overview-content", "p-4"], [1, "row"], [1, "col-md-6", "mb-3"], [1, "font-bold"], [1, "col-12", "mb-3"], [1, "syllabus-box", "bg-light", "p-3", "rounded", 3, "innerHTML"], ["label", "Resources"], [1, "resources-content", "p-4"], [3, "openCreateModal", "columnHeaders", "data", "actions", "createButton", "totalElements"], [1, "modal-overlay"], [3, "closeEvent", "title", "icon"], ["id", "resourceForm", 2, "padding", "16px", 3, "ngSubmit", "formGroup"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Please enter resource name", "formControlName", "name"], [1, "col-sm-6"], ["formControlName", "type"], ["value", "PDF"], ["value", "VIDEO"], ["value", "LINK"], ["value", "FILE"], ["type", "text", "matInput", "", "placeholder", "Please enter URL", "formControlName", "url"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "resourceForm", 2, "margin-right", "8px", 3, "disabled"], [1, "ti-save"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click"], [1, "ti-close"]], template: function CurriculumCourseDetailComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "button", 3);
    \u0275\u0275listener("click", function CurriculumCourseDetailComponent_Template_button_click_3_listener() {
      return ctx.goBack();
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Back to List ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 4)(8, "mat-tab-group", 5)(9, "mat-tab", 6)(10, "div", 7)(11, "div", 8)(12, "div", 9)(13, "label", 10);
    \u0275\u0275text(14, "Course Code:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 9)(18, "label", 10);
    \u0275\u0275text(19, "Course Title:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 11)(23, "label", 10);
    \u0275\u0275text(24, "Description:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 11)(28, "label", 10);
    \u0275\u0275text(29, "Syllabus:");
    \u0275\u0275elementEnd();
    \u0275\u0275element(30, "div", 12);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(31, "mat-tab", 13)(32, "div", 14)(33, "app-data-grid", 15);
    \u0275\u0275listener("openCreateModal", function CurriculumCourseDetailComponent_Template_app_data_grid_openCreateModal_33_listener() {
      return ctx.openResourceModal();
    });
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275conditionalCreate(34, CurriculumCourseDetailComponent_Conditional_34_Template, 36, 4, "div", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Course Detail: " + ((ctx.course == null ? null : ctx.course.title) || "Loading..."));
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate(ctx.course == null ? null : ctx.course.code);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.course == null ? null : ctx.course.title);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.course == null ? null : ctx.course.description);
    \u0275\u0275advance(4);
    \u0275\u0275property("innerHTML", ctx.course == null ? null : ctx.course.syllabus, \u0275\u0275sanitizeHtml);
    \u0275\u0275advance(3);
    \u0275\u0275property("columnHeaders", ctx.resourceTableColumnHeaders)("data", ctx.resourceTableData)("actions", ctx.resourceTableActions)("createButton", ctx.resourceCreateButton)("totalElements", ctx.resourceTableData.length);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 34 : -1);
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
  MatButtonModule,
  MatButton,
  MatIconModule,
  MatIcon,
  MatTabsModule,
  MatTab,
  MatTabGroup,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatInputModule,
  MatInput,
  MatSelectModule,
  MatSelect,
  MatOption,
  BreadcrumbComponent,
  DataGridComponent,
  WindowModalComponent
], styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n\n\n.pageWrapper[_ngcontent-%COMP%] {\n  padding: 16px;\n}\n.header-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  margin-bottom: 16px;\n}\n.detail-container[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  overflow: hidden;\n}\n.detail-container[_ngcontent-%COMP%]     .mat-mdc-tab-body-wrapper {\n  background: white;\n}\n.overview-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n  color: #333;\n}\n.font-bold[_ngcontent-%COMP%] {\n  font-weight: 600;\n  display: block;\n  margin-bottom: 4px;\n  font-size: 0.9rem;\n  color: #666;\n}\np[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n  font-size: 1rem;\n  color: #333;\n}\n.syllabus-box[_ngcontent-%COMP%] {\n  border: 1px solid rgba(0, 0, 0, 0.1);\n  background-color: #fcfcfc;\n}\n/*# sourceMappingURL=curriculum-course-detail.component.css.map */', "\n\n.header-actions[_ngcontent-%COMP%] {\n  display: flex;\n  padding: 8px 0;\n}\n.font-bold[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #555;\n}\n.syllabus-box[_ngcontent-%COMP%] {\n  border: 1px solid #eee;\n  min-height: 100px;\n}\n.detail-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 8px;\n}\n/*# sourceMappingURL=curriculum-course-detail.component.css.map */"] });
var CurriculumCourseDetailComponent = _CurriculumCourseDetailComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumCourseDetailComponent, [{
    type: Component,
    args: [{ selector: "app-curriculum-course-detail", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatButtonModule,
      MatIconModule,
      MatTabsModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      BreadcrumbComponent,
      DataGridComponent,
      WindowModalComponent
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Course Detail: ' + (course?.title || 'Loading...')"></app-breadcrumb>

    <div class="header-actions">
        <button mat-stroked-button (click)="goBack()">
            <mat-icon>arrow_back</mat-icon> Back to List
        </button>
    </div>

    <div class="detail-container card shadow-sm mt-3">
        <mat-tab-group color="primary">
            <mat-tab label="Overview">
                <div class="overview-content p-4">
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label class="font-bold">Course Code:</label>
                            <p>{{course?.code}}</p>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label class="font-bold">Course Title:</label>
                            <p>{{course?.title}}</p>
                        </div>
                        <div class="col-12 mb-3">
                            <label class="font-bold">Description:</label>
                            <p>{{course?.description}}</p>
                        </div>
                        <div class="col-12 mb-3">
                            <label class="font-bold">Syllabus:</label>
                            <div class="syllabus-box bg-light p-3 rounded" [innerHTML]="course?.syllabus"></div>
                        </div>
                    </div>
                </div>
            </mat-tab>
            <mat-tab label="Resources">
                <div class="resources-content p-4">
                    <app-data-grid [columnHeaders]="resourceTableColumnHeaders" [data]="resourceTableData"
                        [actions]="resourceTableActions" [createButton]="resourceCreateButton"
                        [totalElements]="resourceTableData.length"
                        (openCreateModal)="openResourceModal()">
                    </app-data-grid>
                </div>
            </mat-tab>
        </mat-tab-group>
    </div>

    @if (modalOpen) {
    <div class="modal-overlay">
        <app-window-modal [title]="modalMode === 'create' ? 'Add Resource' : 'Edit Resource'" [icon]="'ti-pencil-alt'"
            (closeEvent)="closeModal()">
            <form [formGroup]="resourceForm" id="resourceForm" (ngSubmit)="saveResource()" style="padding: 16px;">
                <div class="row">
                    <div class="col-sm-12">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Resource Name</mat-label>
                            <input type="text" matInput placeholder="Please enter resource name"
                                formControlName="name" />
                        </mat-form-field>
                    </div>
                    <div class="col-sm-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>Resource Type</mat-label>
                            <mat-select formControlName="type">
                                <mat-option value="PDF">PDF Document</mat-option>
                                <mat-option value="VIDEO">Video Link</mat-option>
                                <mat-option value="LINK">External Link</mat-option>
                                <mat-option value="FILE">General File</mat-option>
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-sm-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                            <mat-label>URL / Link</mat-label>
                            <input type="text" matInput placeholder="Please enter URL" formControlName="url" />
                        </mat-form-field>
                    </div>
                </div>
            </form>
            <div footer>
                <div class="row justify-content-end">
                    <div class="col-sm-12 text-right">
                        <button mat-raised-button color="primary" type="submit" form="resourceForm"
                            [disabled]="resourceForm.invalid" style="margin-right: 8px;">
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
    .header-actions {
        display: flex;
        padding: 8px 0;
    }

    .font-bold {
        font-weight: 600;
        color: #555;
    }

    .syllabus-box {
        border: 1px solid #eee;
        min-height: 100px;
    }

    .detail-container {
        background: white;
        border-radius: 8px;
    }
</style>`, styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n/* src/app/modules/curriculum/curriculum-course/detail/curriculum-course-detail.component.scss */\n.pageWrapper {\n  padding: 16px;\n}\n.header-actions {\n  display: flex;\n  align-items: center;\n  margin-bottom: 16px;\n}\n.detail-container {\n  border-radius: 8px;\n  overflow: hidden;\n}\n.detail-container ::ng-deep .mat-mdc-tab-body-wrapper {\n  background: white;\n}\n.overview-content h3 {\n  margin-bottom: 24px;\n  color: #333;\n}\n.font-bold {\n  font-weight: 600;\n  display: block;\n  margin-bottom: 4px;\n  font-size: 0.9rem;\n  color: #666;\n}\np {\n  margin-bottom: 0;\n  font-size: 1rem;\n  color: #333;\n}\n.syllabus-box {\n  border: 1px solid rgba(0, 0, 0, 0.1);\n  background-color: #fcfcfc;\n}\n/*# sourceMappingURL=curriculum-course-detail.component.css.map */\n', "/* angular:styles/component:css;e4446f628f4e51571647e81427273e65faf2d99b6a29c1658cccc873a8cb57fe;C:\\Users\\ze9167523\\IdeaProjects\\edupack\\edupack-angular\\src\\app\\modules\\curriculum\\curriculum-course\\detail\\curriculum-course-detail.component.html */\n.header-actions {\n  display: flex;\n  padding: 8px 0;\n}\n.font-bold {\n  font-weight: 600;\n  color: #555;\n}\n.syllabus-box {\n  border: 1px solid #eee;\n  min-height: 100px;\n}\n.detail-container {\n  background: white;\n  border-radius: 8px;\n}\n/*# sourceMappingURL=curriculum-course-detail.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CurriculumCourseDetailComponent, { className: "CurriculumCourseDetailComponent", filePath: "app/modules/curriculum/curriculum-course/detail/curriculum-course-detail.component.ts", lineNumber: 38 });
})();
export {
  CurriculumCourseDetailComponent
};
//# sourceMappingURL=chunk-WOULSFQH.js.map
