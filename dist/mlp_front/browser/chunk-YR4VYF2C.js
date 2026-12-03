import {
  AdmissionsService
} from "./chunk-NJZ4TUZ3.js";
import "./chunk-KR6IUXAB.js";
import {
  WindowModalComponent
} from "./chunk-WCAPJGFD.js";
import {
  PaginationSearchAndSort
} from "./chunk-TQM7IRIG.js";
import "./chunk-YBI4R5O5.js";
import "./chunk-346ISJSG.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import {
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
  MatLabel,
  MatSuffix
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import "./chunk-GYIHY3GY.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import {
  MatNativeDateModule
} from "./chunk-IIT4VSA5.js";
import "./chunk-DGLLQEAK.js";
import {
  MatOptionModule
} from "./chunk-L5HFXBT4.js";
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
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import {
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/admission/processing/interview-management/interview-management.component.ts
function InterviewManagementComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "app-window-modal", 5);
    \u0275\u0275listener("closeEvent", function InterviewManagementComponent_Conditional_3_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 6);
    \u0275\u0275listener("ngSubmit", function InterviewManagementComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveSchedule());
    });
    \u0275\u0275elementStart(3, "div", 7)(4, "div", 8)(5, "mat-form-field", 9)(6, "mat-label");
    \u0275\u0275text(7, "Applicant ID / Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 11)(10, "mat-form-field", 9)(11, "mat-label");
    \u0275\u0275text(12, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 12)(14, "mat-datepicker-toggle", 13)(15, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 11)(18, "mat-form-field", 9)(19, "mat-label");
    \u0275\u0275text(20, "Interviewer");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 8)(23, "mat-form-field", 9)(24, "mat-label");
    \u0275\u0275text(25, "Location / Link");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 15);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(27, "div", 16)(28, "div", 17)(29, "div", 18)(30, "button", 19);
    \u0275\u0275element(31, "i", 20);
    \u0275\u0275text(32, " Schedule ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 21);
    \u0275\u0275listener("click", function InterviewManagementComponent_Conditional_3_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275element(34, "i", 22);
    \u0275\u0275text(35, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const picker_r3 = \u0275\u0275reference(16);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", "Schedule Interview")("icon", "ti-calendar");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.interviewForm);
    \u0275\u0275advance(11);
    \u0275\u0275property("matDatepicker", picker_r3);
    \u0275\u0275advance();
    \u0275\u0275property("for", picker_r3);
    \u0275\u0275advance(16);
    \u0275\u0275property("disabled", ctx_r1.interviewForm.invalid);
  }
}
function InterviewManagementComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "app-window-modal", 5);
    \u0275\u0275listener("closeEvent", function InterviewManagementComponent_Conditional_4_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "form", 23);
    \u0275\u0275listener("ngSubmit", function InterviewManagementComponent_Conditional_4_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveScore());
    });
    \u0275\u0275elementStart(3, "div", 7)(4, "div", 8)(5, "mat-form-field", 9)(6, "mat-label");
    \u0275\u0275text(7, "Score (0-100)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 8)(10, "mat-form-field", 9)(11, "mat-label");
    \u0275\u0275text(12, "Comments");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "textarea", 25);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(14, "div", 16)(15, "div", 17)(16, "div", 18)(17, "button", 26);
    \u0275\u0275element(18, "i", 27);
    \u0275\u0275text(19, " Submit Score ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 21);
    \u0275\u0275listener("click", function InterviewManagementComponent_Conditional_4_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275element(21, "i", 22);
    \u0275\u0275text(22, " Cancel ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", "Score Interview for " + ctx_r1.selectedInterview.applicantName)("icon", "ti-star");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.scoreForm);
    \u0275\u0275advance(15);
    \u0275\u0275property("disabled", ctx_r1.scoreForm.invalid);
  }
}
var _InterviewManagementComponent = class _InterviewManagementComponent extends PaginationSearchAndSort {
  constructor() {
    super();
    this.service = inject(AdmissionsService);
    this.fb = inject(FormBuilder);
    this.scoreModalOpen = false;
    this.selectedInterview = null;
    this.tableColumnHeaders = [
      { header: "Applicant", value: "applicantName" },
      { header: "Program", value: "programName" },
      { header: "Date", value: "date" },
      { header: "Interviewer", value: "interviewer" },
      { header: "Score", value: "score" },
      { header: "Status", value: "status" }
    ];
    this.createButton = [{
      label: "Schedule Interview",
      icon: "add_circle",
      modalId: "SCHEDULE_INTERVIEW",
      function: () => {
        this.openScheduleModal();
      }
    }];
    this.tableActions = [
      {
        label: "Score",
        icon: "star",
        color: "accent",
        function: (data) => {
          this.openScoreModal(data);
        }
      }
    ];
    this.interviewForm = this.fb.group({
      applicantId: ["", Validators.required],
      date: ["", Validators.required],
      interviewer: ["", Validators.required],
      location: ["Online"]
    });
    this.scoreForm = this.fb.group({
      score: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      comments: [""]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.service.getInterviews().subscribe((data) => {
      this.tableData = data.map((i) => __spreadValues({}, i));
      this.totalElements = data.length;
    });
  }
  // Schedule Modal
  openScheduleModal() {
    this.modalOpen = true;
    this.modalMode = "create";
    this.interviewForm.reset();
  }
  saveSchedule() {
    if (this.interviewForm.invalid)
      return;
    this.service.scheduleInterview(this.interviewForm.value).subscribe(() => {
      this.closeModal();
      this.loadData();
    });
  }
  closeModal() {
    this.modalOpen = false;
    this.scoreModalOpen = false;
  }
  // Score Modal
  openScoreModal(interview) {
    this.selectedInterview = interview;
    this.scoreModalOpen = true;
    this.scoreForm.reset();
    if (interview.score) {
      this.scoreForm.patchValue({ score: interview.score });
    }
  }
  saveScore() {
    if (this.scoreForm.invalid || !this.selectedInterview)
      return;
    this.service.saveInterviewScore(this.selectedInterview.id, this.scoreForm.get("score")?.value, this.scoreForm.get("comments")?.value).subscribe(() => {
      this.closeModal();
      this.loadData();
    });
  }
};
_InterviewManagementComponent.\u0275fac = function InterviewManagementComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _InterviewManagementComponent)();
};
_InterviewManagementComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InterviewManagementComponent, selectors: [["app-interview-management"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 5, vars: 10, consts: [["picker", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal-overlay"], [3, "closeEvent", "title", "icon"], ["id", "interviewForm", 1, "p-3", 3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-md-12"], ["appearance", "outline", 1, "w-100"], ["matInput", "", "formControlName", "applicantId", "placeholder", "Search applicant..."], [1, "col-md-6"], ["matInput", "", "formControlName", "date", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "formControlName", "interviewer"], ["matInput", "", "formControlName", "location"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "interviewForm", 2, "margin-right", "8px", 3, "disabled"], [1, "ti-save"], ["mat-stroked-button", "", "color", "warn", 3, "click"], [1, "ti-close"], ["id", "scoreForm", 1, "p-3", 3, "ngSubmit", "formGroup"], ["matInput", "", "type", "number", "formControlName", "score"], ["matInput", "", "formControlName", "comments", "rows", "3"], ["mat-raised-button", "", "color", "primary", "type", "submit", "form", "scoreForm", 2, "margin-right", "8px", 3, "disabled"], [1, "ti-check"]], template: function InterviewManagementComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 1);
    \u0275\u0275element(1, "app-breadcrumb", 2);
    \u0275\u0275elementStart(2, "app-data-grid", 3);
    \u0275\u0275listener("openCreateModal", function InterviewManagementComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openScheduleModal();
    })("pageChange", function InterviewManagementComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function InterviewManagementComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, InterviewManagementComponent_Conditional_3_Template, 36, 6, "div", 4);
    \u0275\u0275conditionalCreate(4, InterviewManagementComponent_Conditional_4_Template, 23, 4, "div", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Interviews & Assessments");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.scoreModalOpen && ctx.selectedInterview ? 4 : -1);
  }
}, dependencies: [
  CommonModule,
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NumberValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  FormGroupDirective,
  FormControlName,
  BreadcrumbComponent,
  DataGridComponent,
  WindowModalComponent,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatSuffix,
  MatInputModule,
  MatInput,
  MatButtonModule,
  MatButton,
  MatSelectModule,
  MatOptionModule,
  MatDatepickerModule,
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
  MatNativeDateModule
], encapsulation: 2 });
var InterviewManagementComponent = _InterviewManagementComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InterviewManagementComponent, [{
    type: Component,
    args: [{ selector: "app-interview-management", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      BreadcrumbComponent,
      DataGridComponent,
      WindowModalComponent,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatSelectModule,
      MatOptionModule,
      MatDatepickerModule,
      MatNativeDateModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Interviews & Assessments'"></app-breadcrumb>

    <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
        [createButton]="createButton" (openCreateModal)="openScheduleModal()"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
        (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)">
    </app-data-grid>

    <!-- Schedule Modal -->
    @if (modalOpen) {
    <div class="modal-overlay">
        <app-window-modal [title]="'Schedule Interview'" [icon]="'ti-calendar'" (closeEvent)="closeModal()">
            <form [formGroup]="interviewForm" id="interviewForm" (ngSubmit)="saveSchedule()" class="p-3">
                <div class="row">
                    <div class="col-md-12">
                        <mat-form-field appearance="outline" class="w-100">
                            <mat-label>Applicant ID / Name</mat-label>
                            <input matInput formControlName="applicantId" placeholder="Search applicant...">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-100">
                            <mat-label>Date</mat-label>
                            <input matInput [matDatepicker]="picker" formControlName="date">
                            <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
                            <mat-datepicker #picker></mat-datepicker>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-100">
                            <mat-label>Interviewer</mat-label>
                            <input matInput formControlName="interviewer">
                        </mat-form-field>
                    </div>
                    <div class="col-md-12">
                        <mat-form-field appearance="outline" class="w-100">
                            <mat-label>Location / Link</mat-label>
                            <input matInput formControlName="location">
                        </mat-form-field>
                    </div>
                </div>
            </form>
            <div footer>
                <div class="row justify-content-end">
                    <div class="col-sm-12 text-right">
                        <button mat-raised-button color="primary" type="submit" form="interviewForm"
                            [disabled]="interviewForm.invalid" style="margin-right: 8px;">
                            <i class="ti-save"></i> Schedule
                        </button>
                        <button mat-stroked-button color="warn" (click)="closeModal()">
                            <i class="ti-close"></i> Cancel
                        </button>
                    </div>
                </div>
            </div>
        </app-window-modal>
    </div>
    }

    <!-- Score Modal -->
    @if (scoreModalOpen && selectedInterview) {
    <div class="modal-overlay">
        <app-window-modal [title]="'Score Interview for ' + selectedInterview!.applicantName" [icon]="'ti-star'"
            (closeEvent)="closeModal()">
            <form [formGroup]="scoreForm" id="scoreForm" (ngSubmit)="saveScore()" class="p-3">
                <div class="row">
                    <div class="col-md-12">
                        <mat-form-field appearance="outline" class="w-100">
                            <mat-label>Score (0-100)</mat-label>
                            <input matInput type="number" formControlName="score">
                        </mat-form-field>
                    </div>
                    <div class="col-md-12">
                        <mat-form-field appearance="outline" class="w-100">
                            <mat-label>Comments</mat-label>
                            <textarea matInput formControlName="comments" rows="3"></textarea>
                        </mat-form-field>
                    </div>
                </div>
            </form>
            <div footer>
                <div class="row justify-content-end">
                    <div class="col-sm-12 text-right">
                        <button mat-raised-button color="primary" type="submit" form="scoreForm"
                            [disabled]="scoreForm.invalid" style="margin-right: 8px;">
                            <i class="ti-check"></i> Submit Score
                        </button>
                        <button mat-stroked-button color="warn" (click)="closeModal()">
                            <i class="ti-close"></i> Cancel
                        </button>
                    </div>
                </div>
            </div>
        </app-window-modal>
    </div>
    }

</main>` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InterviewManagementComponent, { className: "InterviewManagementComponent", filePath: "app/modules/admission/processing/interview-management/interview-management.component.ts", lineNumber: 42 });
})();
export {
  InterviewManagementComponent
};
//# sourceMappingURL=chunk-YR4VYF2C.js.map
