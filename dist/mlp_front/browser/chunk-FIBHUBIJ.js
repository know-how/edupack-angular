import {
  NotificationService
} from "./chunk-HM63VQUA.js";
import {
  PaymentAllocationService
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
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/billing/allocations/payment-allocations.component.ts
function PaymentAllocationsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-form-card", 4)(2, "form", 5);
    \u0275\u0275listener("ngSubmit", function PaymentAllocationsComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.allocatePayment());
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
    \u0275\u0275text(18, "Payment Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-select", 12)(20, "mat-option", 13);
    \u0275\u0275text(21, "Cash");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-option", 14);
    \u0275\u0275text(23, "Bank Transfer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "mat-option", 15);
    \u0275\u0275text(25, "POS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "mat-option", 16);
    \u0275\u0275text(27, "Card");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "mat-option", 17);
    \u0275\u0275text(29, "EcoCash");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-option", 18);
    \u0275\u0275text(31, "OneMoney");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "mat-option", 19);
    \u0275\u0275text(33, "ZipIt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "mat-option", 20);
    \u0275\u0275text(35, "PayNow");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "mat-option", 21);
    \u0275\u0275text(37, "Mukuru");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "mat-option", 22);
    \u0275\u0275text(39, "Other");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(40, "div", 8)(41, "mat-form-field", 9)(42, "mat-label");
    \u0275\u0275text(43, "Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275element(44, "input", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 8)(46, "mat-form-field", 9)(47, "mat-label");
    \u0275\u0275text(48, "Payment Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(49, "input", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 8)(51, "mat-form-field", 9)(52, "mat-label");
    \u0275\u0275text(53, "Currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "mat-select", 25)(55, "mat-option", 26);
    \u0275\u0275text(56, "USD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "mat-option", 27);
    \u0275\u0275text(58, "ZWL");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(59, "div", 8)(60, "mat-form-field", 9)(61, "mat-label");
    \u0275\u0275text(62, "Source Document Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "mat-select", 28)(64, "mat-option", 29);
    \u0275\u0275text(65, "None");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "mat-option", 30);
    \u0275\u0275text(67, "Receipt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "mat-option", 31);
    \u0275\u0275text(69, "Payment Gateway");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(70, "div", 8)(71, "mat-form-field", 9)(72, "mat-label");
    \u0275\u0275text(73, "Source Document ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(74, "input", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "div", 33)(76, "mat-form-field", 9)(77, "mat-label");
    \u0275\u0275text(78, "Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275element(79, "textarea", 34);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(80, "div", 35)(81, "app-form-actions")(82, "button", 36);
    \u0275\u0275listener("click", function PaymentAllocationsComponent_Conditional_3_Template_button_click_82_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(83, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "button", 37);
    \u0275\u0275listener("click", function PaymentAllocationsComponent_Conditional_3_Template_button_click_84_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.allocatePayment());
    });
    \u0275\u0275text(85, " Allocate & Post ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r1.allocationForm);
    \u0275\u0275advance(62);
    \u0275\u0275property("value", null);
    \u0275\u0275advance(20);
    \u0275\u0275property("disabled", ctx_r1.allocationForm.invalid || ctx_r1.isLoading);
  }
}
var _PaymentAllocationsComponent = class _PaymentAllocationsComponent {
  constructor(service, notificationService, fb) {
    this.service = service;
    this.notificationService = notificationService;
    this.fb = fb;
    this.cdr = inject(ChangeDetectorRef);
    this.isModalOpen = false;
    this.allocations = [];
    this.isLoading = false;
    this.totalElements = 0;
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchQuery = "";
    this.currentSort = ["id", "asc"];
    this.searchSubject = new Subject();
    this.createButtonConfig = [
      { label: "Allocate Payment", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "allocationNumber", header: "Allocation No." },
      { value: "studentAccount.accountNumber", header: "Account" },
      { value: "paymentMethod", header: "Method" },
      { value: "paymentDate", header: "Date" },
      { value: "amount", header: "Amount" },
      { value: "journalEntryId", header: "Journal" }
    ];
    this.filterFields = [
      { name: "allocationNumber", label: "Allocation No.", type: "text", colSpan: "col-md-4" },
      { name: "paymentMethod", label: "Method", type: "select", options: [
        { label: "Cash", value: "CASH" },
        { label: "Bank Transfer", value: "BANK_TRANSFER" },
        { label: "POS", value: "POS" },
        { label: "EcoCash", value: "ECOCASH" }
      ], colSpan: "col-md-3" }
    ];
    this.tableActions = [
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteAllocation(row) }
    ];
    this.allocationForm = this.fb.group({
      studentAccountId: [null, Validators.required],
      invoiceId: [null],
      paymentMethod: ["CASH", Validators.required],
      paymentDate: [(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)],
      currency: ["USD"],
      amount: [null, Validators.required],
      sourceDocumentType: [null],
      sourceDocumentId: [null],
      notes: [""]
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
        this.allocations = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load payment allocations", err);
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
    this.allocationForm.reset({
      paymentMethod: "CASH",
      currency: "USD",
      paymentDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }
  allocatePayment() {
    if (this.allocationForm.invalid)
      return;
    const value = this.allocationForm.value;
    this.service.create(__spreadProps(__spreadValues({}, value), {
      sourceDocumentType: value.sourceDocumentType || null,
      sourceDocumentId: value.sourceDocumentId || null
    })).subscribe({
      next: () => {
        this.notificationService.showSuccess("Payment allocated and journal posted");
        this.loadData();
        this.closeModal();
      },
      error: (err) => {
        console.error("Failed to allocate payment", err);
        this.notificationService.showError("Could not allocate payment");
      }
    });
  }
  deleteAllocation(allocation) {
    if (confirm(`Are you sure you want to delete allocation ${allocation.allocationNumber}?`) && allocation.id) {
      this.service.delete(allocation.id).subscribe({
        next: () => this.loadData(),
        error: (err) => console.error("Failed to delete allocation", err)
      });
    }
  }
};
_PaymentAllocationsComponent.\u0275fac = function PaymentAllocationsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PaymentAllocationsComponent)(\u0275\u0275directiveInject(PaymentAllocationService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(FormBuilder));
};
_PaymentAllocationsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentAllocationsComponent, selectors: [["app-payment-allocations"]], decls: 4, vars: 14, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "complexSearch", "pageChange", "sortChange", "searchInput", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "contextMenuOnly", "totalElements", "pageSize", "pageIndex", "currentSort", "loading"], [1, "modal-overlay"], ["title", "Allocate Payment", "icon", "ti-wallet", "accent", "blue"], [3, "ngSubmit", "formGroup"], ["title", "Payment Allocation", "icon", "ti-wallet", "description", "Allocates a payment \u2014 posts its journal (DR Bank, CR AR) and applies it to the invoice"], [1, "row", "g-3"], [1, "col-md-6"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "type", "number", "formControlName", "studentAccountId", "placeholder", "Account id"], ["matInput", "", "type", "number", "formControlName", "invoiceId", "placeholder", "Optional"], ["formControlName", "paymentMethod"], ["value", "CASH"], ["value", "BANK_TRANSFER"], ["value", "POS"], ["value", "CARD"], ["value", "ECOCASH"], ["value", "ONEMONEY"], ["value", "ZIPIT"], ["value", "PAYNOW"], ["value", "MUKURU"], ["value", "OTHER"], ["matInput", "", "type", "number", "formControlName", "amount", "placeholder", "0.00"], ["matInput", "", "type", "date", "formControlName", "paymentDate"], ["formControlName", "currency"], ["value", "USD"], ["value", "ZWL"], ["formControlName", "sourceDocumentType"], [3, "value"], ["value", "RECEIPT"], ["value", "PAYMENT_GATEWAY"], ["matInput", "", "type", "number", "formControlName", "sourceDocumentId", "placeholder", "Optional"], [1, "col-12"], ["matInput", "", "rows", "2", "formControlName", "notes"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"]], template: function PaymentAllocationsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function PaymentAllocationsComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("complexSearch", function PaymentAllocationsComponent_Template_app_data_grid_complexSearch_2_listener() {
      return ctx.loadData();
    })("pageChange", function PaymentAllocationsComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function PaymentAllocationsComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function PaymentAllocationsComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearchInput($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, PaymentAllocationsComponent_Conditional_3_Template, 86, 3, "div", 3);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Payment Allocations");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.allocations)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("contextMenuOnly", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("currentSort", ctx.currentSort)("loading", ctx.isLoading);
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
], styles: ["\n\n.w-full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=payment-allocations.component.css.map */"] });
var PaymentAllocationsComponent = _PaymentAllocationsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentAllocationsComponent, [{
    type: Component,
    args: [{ selector: "app-payment-allocations", standalone: true, imports: [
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
    <app-breadcrumb [name]="'Payment Allocations'"></app-breadcrumb>
    <app-data-grid [data]="allocations" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (complexSearch)="loadData()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" [contextMenuOnly]="true"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex" [currentSort]="currentSort"
        [loading]="isLoading" (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
        (searchInput)="onSearchInput($event)">
    </app-data-grid>
</main>

@if (isModalOpen) {
<div class="modal-overlay">
    <app-form-card title="Allocate Payment" icon="ti-wallet" accent="blue">
        <form [formGroup]="allocationForm" (ngSubmit)="allocatePayment()">
            <app-form-section title="Payment Allocation" icon="ti-wallet"
                description="Allocates a payment \u2014 posts its journal (DR Bank, CR AR) and applies it to the invoice">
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
                            <mat-label>Payment Method</mat-label>
                            <mat-select formControlName="paymentMethod">
                                <mat-option value="CASH">Cash</mat-option>
                                <mat-option value="BANK_TRANSFER">Bank Transfer</mat-option>
                                <mat-option value="POS">POS</mat-option>
                                <mat-option value="CARD">Card</mat-option>
                                <mat-option value="ECOCASH">EcoCash</mat-option>
                                <mat-option value="ONEMONEY">OneMoney</mat-option>
                                <mat-option value="ZIPIT">ZipIt</mat-option>
                                <mat-option value="PAYNOW">PayNow</mat-option>
                                <mat-option value="MUKURU">Mukuru</mat-option>
                                <mat-option value="OTHER">Other</mat-option>
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Amount</mat-label>
                            <input matInput type="number" formControlName="amount" placeholder="0.00">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Payment Date</mat-label>
                            <input matInput type="date" formControlName="paymentDate">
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
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Source Document Type</mat-label>
                            <mat-select formControlName="sourceDocumentType">
                                <mat-option [value]="null">None</mat-option>
                                <mat-option value="RECEIPT">Receipt</mat-option>
                                <mat-option value="PAYMENT_GATEWAY">Payment Gateway</mat-option>
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Source Document ID</mat-label>
                            <input matInput type="number" formControlName="sourceDocumentId" placeholder="Optional">
                        </mat-form-field>
                    </div>
                    <div class="col-12">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Notes</mat-label>
                            <textarea matInput rows="2" formControlName="notes"></textarea>
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>
        </form>
        <div actions>
            <app-form-actions>
                <button mat-button type="button" (click)="closeModal()">Cancel</button>
                <button mat-flat-button color="primary" (click)="allocatePayment()"
                    [disabled]="allocationForm.invalid || isLoading">
                    Allocate &amp; Post
                </button>
            </app-form-actions>
        </div>
    </app-form-card>
</div>
}
`, styles: ["/* src/app/modules/billing/allocations/payment-allocations.component.scss */\n.w-full {\n  width: 100%;\n}\n/*# sourceMappingURL=payment-allocations.component.css.map */\n"] }]
  }], () => [{ type: PaymentAllocationService }, { type: NotificationService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentAllocationsComponent, { className: "PaymentAllocationsComponent", filePath: "app/modules/billing/allocations/payment-allocations.component.ts", lineNumber: 35 });
})();
export {
  PaymentAllocationsComponent
};
//# sourceMappingURL=chunk-FIBHUBIJ.js.map
