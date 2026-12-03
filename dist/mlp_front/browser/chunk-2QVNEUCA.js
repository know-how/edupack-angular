import {
  StudentAccountService
} from "./chunk-LG2FHIJ6.js";
import {
  FormActionsComponent,
  FormCardComponent,
  FormSectionComponent
} from "./chunk-VZ7Z2SDX.js";
import "./chunk-346ISJSG.js";
import "./chunk-5X5FYKMZ.js";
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
import "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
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
import "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  Subject,
  debounceTime,
  distinctUntilChanged,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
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
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/billing/accounts/student-accounts.component.ts
function StudentAccountsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-form-card", 4)(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function StudentAccountsComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveAccount());
    });
    \u0275\u0275elementStart(3, "app-form-section", 6)(4, "div", 7)(5, "div", 8)(6, "mat-form-field", 9)(7, "mat-label");
    \u0275\u0275text(8, "Student ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 8)(11, "mat-form-field", 9)(12, "mat-label");
    \u0275\u0275text(13, "Campus ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 8)(16, "mat-form-field", 9)(17, "mat-label");
    \u0275\u0275text(18, "Currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-select", 12)(20, "mat-option", 13);
    \u0275\u0275text(21, "USD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-option", 14);
    \u0275\u0275text(23, "ZWL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "mat-option", 15);
    \u0275\u0275text(25, "ZAR");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(26, "div", 8)(27, "mat-form-field", 9)(28, "mat-label");
    \u0275\u0275text(29, "Credit Limit");
    \u0275\u0275elementEnd();
    \u0275\u0275element(30, "input", 16);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(31, "div", 17)(32, "app-form-actions")(33, "button", 18);
    \u0275\u0275listener("click", function StudentAccountsComponent_Conditional_3_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(34, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "button", 19);
    \u0275\u0275listener("click", function StudentAccountsComponent_Conditional_3_Template_button_click_35_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveAccount());
    });
    \u0275\u0275text(36, " Save ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.accountForm.value.id ? "Edit Student Account" : "Open Student Account");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.accountForm);
    \u0275\u0275advance(33);
    \u0275\u0275property("disabled", ctx_r1.accountForm.invalid || ctx_r1.isLoading);
  }
}
var _StudentAccountsComponent = class _StudentAccountsComponent {
  constructor(service, fb) {
    this.service = service;
    this.fb = fb;
    this.cdr = inject(ChangeDetectorRef);
    this.isModalOpen = false;
    this.accounts = [];
    this.isLoading = false;
    this.totalElements = 0;
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchQuery = "";
    this.currentSort = ["id", "asc"];
    this.searchSubject = new Subject();
    this.createButtonConfig = [
      { label: "Open Account", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "accountNumber", header: "Account No." },
      { value: "studentId", header: "Student ID" },
      { value: "currency", header: "Currency" },
      { value: "status", header: "Status", dataType: "status" },
      { value: "creditLimit", header: "Credit Limit" }
    ];
    this.filterFields = [
      { name: "accountNumber", label: "Account No.", type: "text", colSpan: "col-md-4" },
      { name: "status", label: "Status", type: "select", options: [
        { label: "Active", value: "ACTIVE" },
        { label: "Frozen", value: "FROZEN" },
        { label: "Closed", value: "CLOSED" }
      ], colSpan: "col-md-3" }
    ];
    this.tableActions = [
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteAccount(row) }
    ];
    this.accountForm = this.fb.group({
      id: [null],
      studentId: [null, Validators.required],
      campusId: [null],
      currency: ["USD"],
      creditLimit: [null]
    });
  }
  ngOnInit() {
    this.loadData();
    this.searchSubject.pipe(debounceTime(300), distinctUntilChanged()).subscribe((query) => {
      this.searchQuery = query;
      this.pageIndex = 0;
      this.loadData();
    });
  }
  loadData() {
    this.isLoading = true;
    this.service.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.accounts = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load student accounts", err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
  onPageChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }
  onSortChange(event) {
    this.currentSort = event.direction ? [event.active, event.direction] : ["id", "asc"];
    this.pageIndex = 0;
    this.loadData();
  }
  onSearchInput(query) {
    this.searchSubject.next(query);
  }
  openCreateModal() {
    this.accountForm.reset({ currency: "USD" });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  openEditModal(account) {
    this.accountForm.patchValue(account);
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }
  saveAccount() {
    if (this.accountForm.invalid)
      return;
    const value = this.accountForm.value;
    const request = value.id ? this.service.update(value.id, value) : this.service.create(value);
    request.subscribe({
      next: () => {
        this.loadData();
        this.closeModal();
      },
      error: (err) => console.error("Failed to save account", err)
    });
  }
  deleteAccount(account) {
    if (confirm(`Are you sure you want to delete account ${account.accountNumber}?`) && account.id) {
      this.service.delete(account.id).subscribe({
        next: () => this.loadData(),
        error: (err) => console.error("Failed to delete account", err)
      });
    }
  }
};
_StudentAccountsComponent.\u0275fac = function StudentAccountsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _StudentAccountsComponent)(\u0275\u0275directiveInject(StudentAccountService), \u0275\u0275directiveInject(FormBuilder));
};
_StudentAccountsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StudentAccountsComponent, selectors: [["app-student-accounts"]], decls: 4, vars: 14, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "complexSearch", "pageChange", "sortChange", "searchInput", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "contextMenuOnly", "totalElements", "pageSize", "pageIndex", "currentSort", "loading"], [1, "modal-overlay"], ["icon", "ti-id-badge", "accent", "blue", 3, "title"], [3, "ngSubmit", "formGroup"], ["title", "Account Information", "icon", "ti-id-badge", "description", "Student and account settings"], [1, "row", "g-3"], [1, "col-md-6"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "type", "number", "formControlName", "studentId", "placeholder", "Student id"], ["matInput", "", "type", "number", "formControlName", "campusId", "placeholder", "Campus id (optional)"], ["formControlName", "currency"], ["value", "USD"], ["value", "ZWL"], ["value", "ZAR"], ["matInput", "", "type", "number", "formControlName", "creditLimit", "placeholder", "Optional"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"]], template: function StudentAccountsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function StudentAccountsComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("complexSearch", function StudentAccountsComponent_Template_app_data_grid_complexSearch_2_listener() {
      return ctx.loadData();
    })("pageChange", function StudentAccountsComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function StudentAccountsComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function StudentAccountsComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearchInput($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, StudentAccountsComponent_Conditional_3_Template, 37, 3, "div", 3);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Student Accounts");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.accounts)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("contextMenuOnly", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("currentSort", ctx.currentSort)("loading", ctx.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isModalOpen ? 3 : -1);
  }
}, dependencies: [
  CommonModule,
  FormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NumberValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  FormGroupDirective,
  FormControlName,
  DataGridComponent,
  FormCardComponent,
  FormSectionComponent,
  FormActionsComponent,
  BreadcrumbComponent,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatInputModule,
  MatInput,
  MatButtonModule,
  MatButton,
  MatSelectModule,
  MatSelect,
  MatOption
], styles: ["\n\n.w-full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=student-accounts.component.css.map */"] });
var StudentAccountsComponent = _StudentAccountsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StudentAccountsComponent, [{
    type: Component,
    args: [{ selector: "app-student-accounts", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      DataGridComponent,
      FormCardComponent,
      FormSectionComponent,
      FormActionsComponent,
      BreadcrumbComponent,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatSelectModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Student Accounts'"></app-breadcrumb>
    <app-data-grid [data]="accounts" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (complexSearch)="loadData()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" [contextMenuOnly]="true"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex" [currentSort]="currentSort"
        [loading]="isLoading" (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
        (searchInput)="onSearchInput($event)">
    </app-data-grid>
</main>

@if (isModalOpen) {
<div class="modal-overlay">
    <app-form-card [title]="accountForm.value.id ? 'Edit Student Account' : 'Open Student Account'" icon="ti-id-badge" accent="blue">
        <form [formGroup]="accountForm" (ngSubmit)="saveAccount()">
            <app-form-section title="Account Information" icon="ti-id-badge" description="Student and account settings">
                <div class="row g-3">
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Student ID</mat-label>
                            <input matInput type="number" formControlName="studentId" placeholder="Student id">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Campus ID</mat-label>
                            <input matInput type="number" formControlName="campusId" placeholder="Campus id (optional)">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Currency</mat-label>
                            <mat-select formControlName="currency">
                                <mat-option value="USD">USD</mat-option>
                                <mat-option value="ZWL">ZWL</mat-option>
                                <mat-option value="ZAR">ZAR</mat-option>
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Credit Limit</mat-label>
                            <input matInput type="number" formControlName="creditLimit" placeholder="Optional">
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>
        </form>
        <div actions>
            <app-form-actions>
                <button mat-button type="button" (click)="closeModal()">Cancel</button>
                <button mat-flat-button color="primary" (click)="saveAccount()" [disabled]="accountForm.invalid || isLoading">
                    Save
                </button>
            </app-form-actions>
        </div>
    </app-form-card>
</div>
}
`, styles: ["/* src/app/modules/billing/accounts/student-accounts.component.scss */\n.w-full {\n  width: 100%;\n}\n/*# sourceMappingURL=student-accounts.component.css.map */\n"] }]
  }], () => [{ type: StudentAccountService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StudentAccountsComponent, { className: "StudentAccountsComponent", filePath: "app/modules/billing/accounts/student-accounts.component.ts", lineNumber: 34 });
})();
export {
  StudentAccountsComponent
};
//# sourceMappingURL=chunk-2QVNEUCA.js.map
