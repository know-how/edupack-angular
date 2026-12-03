import {
  NotificationService
} from "./chunk-HM63VQUA.js";
import {
  CreditNoteService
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

// src/app/modules/billing/credit-notes/credit-notes.component.ts
function CreditNotesComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-form-card", 4)(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function CreditNotesComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveNote());
    });
    \u0275\u0275elementStart(3, "app-form-section", 6)(4, "div", 7)(5, "div", 8)(6, "mat-form-field", 9)(7, "mat-label");
    \u0275\u0275text(8, "Student Account ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 8)(11, "mat-form-field", 9)(12, "mat-label");
    \u0275\u0275text(13, "Invoice ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 8)(16, "mat-form-field", 9)(17, "mat-label");
    \u0275\u0275text(18, "Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-select", 12)(20, "mat-option", 13);
    \u0275\u0275text(21, "Overcharge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-option", 14);
    \u0275\u0275text(23, "Withdrawal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "mat-option", 15);
    \u0275\u0275text(25, "Discount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "mat-option", 16);
    \u0275\u0275text(27, "Correction");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(28, "div", 8)(29, "mat-form-field", 9)(30, "mat-label");
    \u0275\u0275text(31, "Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275element(32, "input", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 8)(34, "mat-form-field", 9)(35, "mat-label");
    \u0275\u0275text(36, "Note Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "input", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 8)(39, "mat-form-field", 9)(40, "mat-label");
    \u0275\u0275text(41, "Currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "mat-select", 19)(43, "mat-option", 20);
    \u0275\u0275text(44, "USD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "mat-option", 21);
    \u0275\u0275text(46, "ZWL");
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275elementStart(47, "div", 22)(48, "app-form-actions")(49, "button", 23);
    \u0275\u0275listener("click", function CreditNotesComponent_Conditional_3_Template_button_click_49_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(50, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "button", 24);
    \u0275\u0275listener("click", function CreditNotesComponent_Conditional_3_Template_button_click_51_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveNote());
    });
    \u0275\u0275text(52, " Create Draft ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r1.noteForm);
    \u0275\u0275advance(49);
    \u0275\u0275property("disabled", ctx_r1.noteForm.invalid || ctx_r1.isLoading);
  }
}
var _CreditNotesComponent = class _CreditNotesComponent {
  constructor(service, notificationService, fb) {
    this.service = service;
    this.notificationService = notificationService;
    this.fb = fb;
    this.cdr = inject(ChangeDetectorRef);
    this.isModalOpen = false;
    this.notes = [];
    this.isLoading = false;
    this.totalElements = 0;
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchQuery = "";
    this.currentSort = ["id", "asc"];
    this.searchSubject = new Subject();
    this.createButtonConfig = [
      { label: "Create Credit Note", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "creditNoteNumber", header: "Note No." },
      { value: "studentAccount.accountNumber", header: "Account" },
      { value: "reason", header: "Reason" },
      { value: "noteDate", header: "Date" },
      { value: "totalAmount", header: "Amount" },
      { value: "status", header: "Status", dataType: "status" }
    ];
    this.filterFields = [
      { name: "creditNoteNumber", label: "Note No.", type: "text", colSpan: "col-md-4" },
      { name: "status", label: "Status", type: "select", options: [
        { label: "Draft", value: "DRAFT" },
        { label: "Approved", value: "APPROVED" },
        { label: "Posted", value: "POSTED" }
      ], colSpan: "col-md-3" }
    ];
    this.tableActions = [
      { label: "Approve", icon: "thumb_up", color: "accent", function: (row) => this.approveNote(row) },
      { label: "Post", icon: "check", color: "primary", function: (row) => this.postNote(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteNote(row) }
    ];
    this.noteForm = this.fb.group({
      studentAccountId: [null, Validators.required],
      invoiceId: [null],
      reason: ["CORRECTION", Validators.required],
      noteDate: [(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)],
      currency: ["USD"],
      totalAmount: [null, Validators.required]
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
        this.notes = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load credit notes", err);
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
    this.noteForm.reset({
      reason: "CORRECTION",
      currency: "USD",
      noteDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }
  saveNote() {
    if (this.noteForm.invalid)
      return;
    this.service.create(this.noteForm.value).subscribe({
      next: () => {
        this.notificationService.showSuccess("Credit note created as DRAFT");
        this.loadData();
        this.closeModal();
      },
      error: (err) => {
        console.error("Failed to create credit note", err);
        this.notificationService.showError("Could not create credit note");
      }
    });
  }
  approveNote(note) {
    if (!note.id)
      return;
    this.service.approve(note.id).subscribe({
      next: () => {
        this.notificationService.showSuccess(`Credit note ${note.creditNoteNumber} approved`);
        this.loadData();
      },
      error: (err) => {
        console.error("Failed to approve credit note", err);
        this.notificationService.showError("Could not approve credit note");
      }
    });
  }
  postNote(note) {
    if (!note.id)
      return;
    if (confirm(`Post credit note ${note.creditNoteNumber}? This posts its journal (DR revenue, CR AR).`)) {
      this.service.post(note.id).subscribe({
        next: () => {
          this.notificationService.showSuccess(`Credit note ${note.creditNoteNumber} posted`);
          this.loadData();
        },
        error: (err) => {
          console.error("Failed to post credit note", err);
          this.notificationService.showError("Could not post credit note");
        }
      });
    }
  }
  deleteNote(note) {
    if (confirm(`Are you sure you want to delete credit note ${note.creditNoteNumber}?`) && note.id) {
      this.service.delete(note.id).subscribe({
        next: () => this.loadData(),
        error: (err) => console.error("Failed to delete credit note", err)
      });
    }
  }
};
_CreditNotesComponent.\u0275fac = function CreditNotesComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CreditNotesComponent)(\u0275\u0275directiveInject(CreditNoteService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(FormBuilder));
};
_CreditNotesComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CreditNotesComponent, selectors: [["app-credit-notes"]], decls: 4, vars: 14, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "complexSearch", "pageChange", "sortChange", "searchInput", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "contextMenuOnly", "totalElements", "pageSize", "pageIndex", "currentSort", "loading"], [1, "modal-overlay"], ["title", "Create Credit Note", "icon", "ti-arrow-down-circle", "accent", "blue"], [3, "ngSubmit", "formGroup"], ["title", "Credit Note", "icon", "ti-arrow-down-circle", "description", "Credit against a student account"], [1, "row", "g-3"], [1, "col-md-6"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "type", "number", "formControlName", "studentAccountId", "placeholder", "Account id"], ["matInput", "", "type", "number", "formControlName", "invoiceId", "placeholder", "Optional"], ["formControlName", "reason"], ["value", "OVERCHARGE"], ["value", "WITHDRAWAL"], ["value", "DISCOUNT"], ["value", "CORRECTION"], ["matInput", "", "type", "number", "formControlName", "totalAmount", "placeholder", "0.00"], ["matInput", "", "type", "date", "formControlName", "noteDate"], ["formControlName", "currency"], ["value", "USD"], ["value", "ZWL"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"]], template: function CreditNotesComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function CreditNotesComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("complexSearch", function CreditNotesComponent_Template_app_data_grid_complexSearch_2_listener() {
      return ctx.loadData();
    })("pageChange", function CreditNotesComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function CreditNotesComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function CreditNotesComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearchInput($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, CreditNotesComponent_Conditional_3_Template, 53, 2, "div", 3);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Credit Notes");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.notes)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("contextMenuOnly", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("currentSort", ctx.currentSort)("loading", ctx.isLoading);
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
], styles: ["\n\n.w-full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=credit-notes.component.css.map */"] });
var CreditNotesComponent = _CreditNotesComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CreditNotesComponent, [{
    type: Component,
    args: [{ selector: "app-credit-notes", standalone: true, imports: [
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
    <app-breadcrumb [name]="'Credit Notes'"></app-breadcrumb>
    <app-data-grid [data]="notes" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (complexSearch)="loadData()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" [contextMenuOnly]="true"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex" [currentSort]="currentSort"
        [loading]="isLoading" (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
        (searchInput)="onSearchInput($event)">
    </app-data-grid>
</main>

@if (isModalOpen) {
<div class="modal-overlay">
    <app-form-card title="Create Credit Note" icon="ti-arrow-down-circle" accent="blue">
        <form [formGroup]="noteForm" (ngSubmit)="saveNote()">
            <app-form-section title="Credit Note" icon="ti-arrow-down-circle" description="Credit against a student account">
                <div class="row g-3">
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Student Account ID</mat-label>
                            <input matInput type="number" formControlName="studentAccountId" placeholder="Account id">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Invoice ID</mat-label>
                            <input matInput type="number" formControlName="invoiceId" placeholder="Optional">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Reason</mat-label>
                            <mat-select formControlName="reason">
                                <mat-option value="OVERCHARGE">Overcharge</mat-option>
                                <mat-option value="WITHDRAWAL">Withdrawal</mat-option>
                                <mat-option value="DISCOUNT">Discount</mat-option>
                                <mat-option value="CORRECTION">Correction</mat-option>
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Amount</mat-label>
                            <input matInput type="number" formControlName="totalAmount" placeholder="0.00">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Note Date</mat-label>
                            <input matInput type="date" formControlName="noteDate">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Currency</mat-label>
                            <mat-select formControlName="currency">
                                <mat-option value="USD">USD</mat-option>
                                <mat-option value="ZWL">ZWL</mat-option>
                            </mat-select>
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>
        </form>
        <div actions>
            <app-form-actions>
                <button mat-button type="button" (click)="closeModal()">Cancel</button>
                <button mat-flat-button color="primary" (click)="saveNote()" [disabled]="noteForm.invalid || isLoading">
                    Create Draft
                </button>
            </app-form-actions>
        </div>
    </app-form-card>
</div>
}
`, styles: ["/* src/app/modules/billing/credit-notes/credit-notes.component.scss */\n.w-full {\n  width: 100%;\n}\n/*# sourceMappingURL=credit-notes.component.css.map */\n"] }]
  }], () => [{ type: CreditNoteService }, { type: NotificationService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CreditNotesComponent, { className: "CreditNotesComponent", filePath: "app/modules/billing/credit-notes/credit-notes.component.ts", lineNumber: 35 });
})();
export {
  CreditNotesComponent
};
//# sourceMappingURL=chunk-CQEG4CH2.js.map
