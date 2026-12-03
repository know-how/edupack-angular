import {
  VacancyApplicantService
} from "./chunk-C2EJ4WH2.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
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
  WindowInteractionService
} from "./chunk-3QIPOKS5.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import {
  Router
} from "./chunk-JQSNJEU4.js";
import {
  Component,
  ViewChild,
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
  ɵɵtext,
  ɵɵviewQuery
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/recruitment/all-applicants/all-applicants.component.ts
var _c0 = ["createGradeTemplate"];
function AllApplicantsComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4, "Applicant Details");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(5, "mat-card-content")(6, "hr");
    \u0275\u0275elementStart(7, "mat-card-footer")(8, "div", 8)(9, "div", 9)(10, "button", 10);
    \u0275\u0275listener("click", function AllApplicantsComponent_Conditional_3_Conditional_1_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(11, "span", 11);
    \u0275\u0275element(12, "i", 12);
    \u0275\u0275text(13, " Cancel");
    \u0275\u0275elementEnd()()()()()();
  }
}
function AllApplicantsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, AllApplicantsComponent_Conditional_3_Conditional_1_Template, 14, 0, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _AllApplicantsComponent = class _AllApplicantsComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.vacancyApplicantService = inject(VacancyApplicantService);
    this.router = inject(Router);
    this.windowInteractionService = inject(WindowInteractionService);
    this.approveModalOpen = false;
    this.historyModalOpen = false;
    this.tableColumnHeaders = [
      { header: "Date", value: "createdDate" },
      { header: "Firstname", value: "firstname" },
      { header: "Lastname", value: "lastname" },
      { header: "Gender", value: "gender" },
      { header: "Stage", value: "priority" },
      { header: "Status", value: "active" }
    ];
    this.tableActions = [
      {
        label: "Details",
        icon: "ti-layout-cta-btn-left",
        color: "accent",
        function: (data) => {
          this.navigateToDetails(data);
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
    this.createButton = [];
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.vacancyApplicantService.loadAllApplicants().pipe(map((applicants) => {
      console.log(applicants);
      if (applicants) {
        return applicants.map((applicant) => ({
          id: applicant.id,
          createdDate: applicant.createdDate,
          vacancies: applicant.vacancies,
          title: applicant.title,
          status: applicant.status,
          gender: applicant.gender,
          maritalStatus: applicant.maritalStatus,
          firstname: applicant.firstname,
          middlename: applicant.middlename,
          lastname: applicant.lastname,
          email: applicant.email,
          phoneNumber: applicant.phoneNumber,
          nationalId: applicant.nationalId,
          nationality: applicant.nationality,
          resume: applicant.resume,
          dateOfBirth: applicant.dateOfBirth,
          address: applicant.address,
          educations: applicant.educations,
          skills: applicant.skills,
          experiences: applicant.experiences,
          employmentStatus: applicant.employmentStatus
        }));
      } else {
        return [];
      }
    })).subscribe((data) => {
      this.tableData = data;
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
        this.deleteApplicant(id);
      }
    });
  }
  deleteApplicant(id) {
    this.vacancyApplicantService.deleteApplicant(id).subscribe((value) => {
      if (value) {
        this.toastr.success(this.translateService.instant("Recruitment approval stage successfully deleted"), void 0, {
          progressBar: true,
          positionClass: "toast-top-right"
        });
        this.loadData();
      }
    });
  }
  handleOpenModal(modalId) {
    if (modalId === "APPROVEAPPLICANT") {
      this.approveModal();
    } else if (modalId === "ADDPRIORITY") {
      this.historyModal();
    }
  }
  openModal(data) {
    this.modalOpen = true;
  }
  approveModal(data) {
    this.approveModalOpen = true;
  }
  historyModal(data) {
    this.historyModalOpen = true;
  }
  closeModal() {
    this.modalOpen = false;
    this.approveModalOpen = false;
    this.historyModalOpen = false;
    this.windowInteractionService.closeModal();
  }
  // Navigate to details component
  navigateToDetails(applicant) {
    this.router.navigate(["/human-resource/recruitment/applicant-details", { data: JSON.stringify(applicant) }]);
  }
};
_AllApplicantsComponent.\u0275fac = function AllApplicantsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AllApplicantsComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_AllApplicantsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AllApplicantsComponent, selectors: [["app-all-applicants"]], viewQuery: function AllApplicantsComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.createGradeTemplate = _t.first);
  }
}, standalone: false, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 9, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-lg"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "mdc-button__label"], [1, "ti-close"]], template: function AllApplicantsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function AllApplicantsComponent_Template_app_data_grid_openCreateModal_2_listener($event) {
      return ctx.handleOpenModal($event);
    })("pageChange", function AllApplicantsComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function AllApplicantsComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AllApplicantsComponent_Conditional_3_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Applicants Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen ? 3 : -1);
  }
}, dependencies: [BreadcrumbComponent, MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle, DataGridComponent], encapsulation: 2 });
var AllApplicantsComponent = _AllApplicantsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AllApplicantsComponent, [{
    type: Component,
    args: [{ selector: "app-all-applicants", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Applicants Management'"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="handleOpenModal($event)"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
    >
  </app-data-grid>

  @if (modalOpen) {
    <div class="modal" >
      @if (modalOpen) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-lg">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">Applicant Details</mat-card-title>
            </div>
          </mat-card-header>
          <mat-card-content></mat-card-content>
          <hr>
            <mat-card-footer>
              <div class="row justify-content-end">
                <div class="col-sm-12">
                  <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">
                    <span class="mdc-button__label"><i class="ti-close"></i> Cancel</span>
                  </button>
                </div>
              </div>
            </mat-card-footer>
          </mat-card>
        }
      </div>
    }

  </main>

` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], { createGradeTemplate: [{
    type: ViewChild,
    args: ["createGradeTemplate"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AllApplicantsComponent, { className: "AllApplicantsComponent", filePath: "app/modules/human-resource/recruitment/all-applicants/all-applicants.component.ts", lineNumber: 22 });
})();

export {
  AllApplicantsComponent
};
//# sourceMappingURL=chunk-XKCT6JMI.js.map
