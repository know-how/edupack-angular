import {
  LeaveTypeAttachmentService
} from "./chunk-7WYOIEO7.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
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
  MatDialog,
  MatDialogModule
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
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIconModule
} from "./chunk-O6HBRCDL.js";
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
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  Subject,
  debounceTime,
  distinctUntilChanged,
  inject,
  map,
  setClassMetadata,
  ɵsetClassDebugInfo,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/leave/leave-attachment-type/leave-attachment-type.component.ts
function LeaveAttachmentTypeComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function LeaveAttachmentTypeComponent_Conditional_3_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.modalMode === "create" ? ctx_r1.createLeaveAttachmentType() : ctx_r1.updateLeaveAttachmentType());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11)(9, "mat-form-field", 12)(10, "mat-label");
    \u0275\u0275text(11, "Attachment Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-form-field", 12)(14, "mat-label");
    \u0275\u0275text(15, "Mandatory");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "mat-select", 14)(17, "mat-option", 15);
    \u0275\u0275text(18, "Mandatory");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-option", 15);
    \u0275\u0275text(20, "Not Mandatory");
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275element(21, "hr");
    \u0275\u0275elementStart(22, "mat-card-footer")(23, "div", 16)(24, "div", 17)(25, "button", 18)(26, "span", 19);
    \u0275\u0275element(27, "i", 20);
    \u0275\u0275text(28, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "button", 21);
    \u0275\u0275listener("click", function LeaveAttachmentTypeComponent_Conditional_3_Conditional_1_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(30, "span", 19);
    \u0275\u0275element(31, "i", 22);
    \u0275\u0275text(32, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modalMode === "create" ? "Create Leave Attachment Type" : "Edit Leave Attachment Type");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.leaveAttachmentTypeForm);
    \u0275\u0275advance(12);
    \u0275\u0275property("value", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", false);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", ctx_r1.leaveAttachmentTypeForm.invalid);
  }
}
function LeaveAttachmentTypeComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, LeaveAttachmentTypeComponent_Conditional_3_Conditional_1_Template, 33, 5, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _LeaveAttachmentTypeComponent = class _LeaveAttachmentTypeComponent {
  constructor() {
    this.leaveAttachmentTypeService = inject(LeaveTypeAttachmentService);
    this.formBuilder = inject(FormBuilder);
    this.translateService = inject(TranslateService);
    this.toastr = inject(ToastrService);
    this.dialog = inject(MatDialog);
    this.tableData = [];
    this.modalMode = "create";
    this.modalOpen = false;
    this.selectedItem = 0;
    this.totalElements = 0;
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchQuery = "";
    this.currentSort = ["id", "asc"];
    this.searchSubject = new Subject();
    this.tableColumnHeaders = [
      { header: "Document Name", value: "documentName" },
      { header: "Required", value: "required" },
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
          this.deactivateLeaveAttachmentType(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["documentName"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Required Attachment Type",
      icon: "add_circle",
      modalId: "CREATELEAVEATTACHMENTTYPE",
      function: () => {
        this.openModal();
      }
    }];
    this.leaveAttachmentTypeForm = this.formBuilder.group({
      documentName: ["", [Validators.required]],
      required: ["", [Validators.required, this.isBooleanValidator]]
      // Keep custom validator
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
    this.leaveAttachmentTypeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          documentName: item.documentName,
          required: item.required,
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
  createLeaveAttachmentType() {
    if (!this.leaveAttachmentTypeForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.leaveAttachmentTypeService.create(this.leaveAttachmentTypeForm.value).subscribe({
      next: (leaveAttachmentType) => {
        if (leaveAttachmentType) {
          this.toastr.success(this.translateService.instant("Leave attachment type successfully created"), void 0, {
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
  updateLeaveAttachmentType() {
    if (!this.leaveAttachmentTypeForm.valid) {
      this.toastr.error(this.translateService.instant("Invalid form data"));
      return;
    }
    this.leaveAttachmentTypeService.update(this.leaveAttachmentTypeForm.value, this.selectedItem).subscribe({
      next: (leaveAttachmentType) => {
        if (leaveAttachmentType) {
          this.toastr.success(this.translateService.instant("Successfully updated leave attachment type"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
        this.closeModal();
      },
      error: (error) => {
        console.error("API error", error);
        let errorMessage = this.translateService.instant("Failed to update leave attachment.");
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
        this.deleteLeaveAttachmentType(id);
      }
    });
  }
  deleteLeaveAttachmentType(id) {
    this.leaveAttachmentTypeService.delete(id).subscribe({
      next: (value) => {
        if (value == null) {
          this.toastr.success(this.translateService.instant("Leave Attachment type successfully deleted"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("Error deleting leave attachment type");
        if (error.error && error.error.message) {
          errorMessage = `Error deleting leave attachment type: ${error.error.message}`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  deactivateLeaveAttachmentType(id, status) {
    this.leaveAttachmentTypeService.activateOrDeactivate(id, status).subscribe({
      next: (leaveAttachmentType) => {
        if (leaveAttachmentType) {
          this.toastr.success(this.translateService.instant("Leave Attachment Type successfully " + (leaveAttachmentType.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage;
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating leave attachment type: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating leave attachment type`;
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
    this.leaveAttachmentTypeForm.reset();
    if (data) {
      this.selectedItem = data["id"];
      this.modalMode = "edit";
      this.leaveAttachmentTypeForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
  // Event handlers for DataGridComponent outputs
  onPageChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }
  onSortChange(sortState) {
    if (sortState.direction) {
      this.currentSort = [sortState.active, sortState.direction];
    } else {
      this.currentSort = ["id", "asc"];
    }
    this.pageIndex = 0;
    this.loadData();
  }
  onSearchInput(searchText) {
    this.searchSubject.next(searchText);
  }
  // Custom validator for boolean type (from previous conversation)
  isBooleanValidator(control) {
    if (control.value !== null && typeof control.value === "boolean") {
      return null;
    }
    return { "notBoolean": true };
  }
};
_LeaveAttachmentTypeComponent.\u0275fac = function LeaveAttachmentTypeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LeaveAttachmentTypeComponent)();
};
_LeaveAttachmentTypeComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveAttachmentTypeComponent, selectors: [["app-leave-attachment-type"]], decls: 4, vars: 10, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "sortChange", "searchInput", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex", "currentSort"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Attachment name", "formControlName", "documentName"], ["formControlName", "required"], [3, "value"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function LeaveAttachmentTypeComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function LeaveAttachmentTypeComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    })("pageChange", function LeaveAttachmentTypeComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function LeaveAttachmentTypeComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function LeaveAttachmentTypeComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearchInput($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, LeaveAttachmentTypeComponent_Conditional_3_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Leave Type Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("currentSort", ctx.currentSort);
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
  MatCardModule,
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatInputModule,
  MatInput,
  MatSelectModule,
  MatSelect,
  MatOption,
  MatButtonModule,
  MatIconModule,
  MatDialogModule,
  TranslateModule,
  BreadcrumbComponent,
  DataGridComponent
], encapsulation: 2 });
var LeaveAttachmentTypeComponent = _LeaveAttachmentTypeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveAttachmentTypeComponent, [{
    type: Component,
    args: [{ selector: "app-leave-attachment-type", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatButtonModule,
      MatIconModule,
      MatDialogModule,
      TranslateModule,
      BreadcrumbComponent,
      DataGridComponent
    ], template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Leave Type Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    [currentSort]="currentSort" (openCreateModal)="openModal()" (pageChange)="onPageChange($event)"
    (sortChange)="onSortChange($event)" (searchInput)="onSearchInput($event)">
  </app-data-grid>

  @if (modalOpen) {
  <div class="modal">
    @if (modalOpen) {
    <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content">
      <mat-card-header class="mat-mdc-card-header">
        <div class="mat-mdc-card-header-text">
          <mat-card-title class="mat-mdc-card-title m-b-0">{{modalMode === 'create' ? 'Create Leave Attachment Type' :
            'Edit Leave Attachment Type'}}</mat-card-title>
        </div>
      </mat-card-header>
      <form [formGroup]="leaveAttachmentTypeForm"
        (ngSubmit)="modalMode === 'create' ? createLeaveAttachmentType() : updateLeaveAttachmentType()">
        <mat-card-content class="mat-mdc-card-content b-t-1">
          <div class="row">
            <div class="col-sm-12">
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Attachment Name</mat-label>
                <input type="text" matInput placeholder="Attachment name" formControlName="documentName" />
              </mat-form-field>
              <mat-form-field appearance="outline" class="w-100" color="primary">
                <mat-label>Mandatory</mat-label>
                <mat-select formControlName="required">
                  <mat-option [value]="true">Mandatory</mat-option>
                  <mat-option [value]="false">Not Mandatory</mat-option> </mat-select>
              </mat-form-field>
            </div>
          </div>
        </mat-card-content>
        <hr>
        <mat-card-footer>
          <div class="row m-t-16">
            <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
              <button type="submit" [disabled]="leaveAttachmentTypeForm.invalid" color="primary"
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
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveAttachmentTypeComponent, { className: "LeaveAttachmentTypeComponent", filePath: "app/modules/human-resource/leave/leave-attachment-type/leave-attachment-type.component.ts", lineNumber: 56 });
})();

export {
  LeaveAttachmentTypeComponent
};
//# sourceMappingURL=chunk-LHHYUFH7.js.map
