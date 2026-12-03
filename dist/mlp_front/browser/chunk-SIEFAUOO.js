import {
  ReceiptingService
} from "./chunk-7LNVJD45.js";
import {
  DrawerComponent
} from "./chunk-GXEYFNPP.js";
import {
  NotificationService
} from "./chunk-HM63VQUA.js";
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
  CommonModule,
  DecimalPipe,
  NgForOf,
  NgIf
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
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/receipting/receipts/receipts.component.ts
function ReceiptsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-form-card", 7)(2, "form", 8);
    \u0275\u0275listener("ngSubmit", function ReceiptsComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.captureReceipt());
    });
    \u0275\u0275elementStart(3, "app-form-section", 9)(4, "div", 10)(5, "div", 11)(6, "mat-form-field", 12)(7, "mat-label");
    \u0275\u0275text(8, "Student Account ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 11)(11, "mat-form-field", 12)(12, "mat-label");
    \u0275\u0275text(13, "Invoice ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 11)(16, "mat-form-field", 12)(17, "mat-label");
    \u0275\u0275text(18, "Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "input", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 11)(21, "mat-form-field", 12)(22, "mat-label");
    \u0275\u0275text(23, "Payment Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "mat-select", 16)(25, "mat-option", 17);
    \u0275\u0275text(26, "Cash");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "mat-option", 18);
    \u0275\u0275text(28, "Bank Transfer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "mat-option", 19);
    \u0275\u0275text(30, "POS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "mat-option", 20);
    \u0275\u0275text(32, "Card");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "mat-option", 21);
    \u0275\u0275text(34, "EcoCash");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "mat-option", 22);
    \u0275\u0275text(36, "OneMoney");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "mat-option", 23);
    \u0275\u0275text(38, "ZipIt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "mat-option", 24);
    \u0275\u0275text(40, "PayNow");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "mat-option", 25);
    \u0275\u0275text(42, "Mukuru");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "mat-option", 26);
    \u0275\u0275text(44, "Other");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(45, "div", 11)(46, "mat-form-field", 12)(47, "mat-label");
    \u0275\u0275text(48, "Receipt Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(49, "input", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 11)(51, "mat-form-field", 12)(52, "mat-label");
    \u0275\u0275text(53, "Currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "mat-select", 28)(55, "mat-option", 29);
    \u0275\u0275text(56, "USD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "mat-option", 30);
    \u0275\u0275text(58, "ZWL");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(59, "div", 11)(60, "mat-form-field", 12)(61, "mat-label");
    \u0275\u0275text(62, "Payer Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(63, "input", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "div", 11)(65, "mat-form-field", 12)(66, "mat-label");
    \u0275\u0275text(67, "Payment Reference");
    \u0275\u0275elementEnd();
    \u0275\u0275element(68, "input", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(69, "div", 11)(70, "mat-form-field", 12)(71, "mat-label");
    \u0275\u0275text(72, "Bank Deposit Account");
    \u0275\u0275elementEnd();
    \u0275\u0275element(73, "input", 33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(74, "div", 34)(75, "mat-form-field", 12)(76, "mat-label");
    \u0275\u0275text(77, "Remarks");
    \u0275\u0275elementEnd();
    \u0275\u0275element(78, "textarea", 35);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(79, "div", 36)(80, "app-form-actions")(81, "button", 37);
    \u0275\u0275listener("click", function ReceiptsComponent_Conditional_3_Template_button_click_81_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(82, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "button", 38);
    \u0275\u0275listener("click", function ReceiptsComponent_Conditional_3_Template_button_click_83_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.captureReceipt());
    });
    \u0275\u0275text(84, " Capture & Post ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r1.receiptForm);
    \u0275\u0275advance(81);
    \u0275\u0275property("disabled", ctx_r1.receiptForm.invalid || ctx_r1.isLoading);
  }
}
function ReceiptsComponent_Conditional_5_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "span", 51);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 52);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const alloc_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Invoice ", (alloc_r3.invoice == null ? null : alloc_r3.invoice.invoiceNumber) ?? "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 2, alloc_r3.amount, "1.2-2"));
  }
}
function ReceiptsComponent_Conditional_5_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275text(1, "Loading allocations\u2026");
    \u0275\u0275elementEnd();
  }
}
function ReceiptsComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 39)(2, "h4", 40);
    \u0275\u0275element(3, "i", 41);
    \u0275\u0275text(4, " Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 42)(6, "span", 43);
    \u0275\u0275text(7, "Receipt No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 44);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 42)(11, "span", 43);
    \u0275\u0275text(12, "Student Account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 44);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 42)(16, "span", 43);
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 45);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 42)(21, "span", 43);
    \u0275\u0275text(22, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 44);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 42)(26, "span", 43);
    \u0275\u0275text(27, "Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 44);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 42)(31, "span", 43);
    \u0275\u0275text(32, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 46);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 42)(37, "span", 43);
    \u0275\u0275text(38, "Journal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span", 44);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 39)(42, "h4", 40);
    \u0275\u0275element(43, "i", 47);
    \u0275\u0275text(44, " Allocations");
    \u0275\u0275elementEnd();
    \u0275\u0275template(45, ReceiptsComponent_Conditional_5_div_45_Template, 6, 5, "div", 48)(46, ReceiptsComponent_Conditional_5_div_46_Template, 2, 0, "div", 49);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.selectedReceipt.receiptNumber);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedReceipt.studentAccountId);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedReceipt.status);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedReceipt.receiptDate);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedReceipt.paymentMethod);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", ctx_r1.selectedReceipt.currency, " ", \u0275\u0275pipeBind2(35, 10, ctx_r1.selectedReceipt.totalAmount, "1.2-2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.selectedReceipt.journalEntryId ?? "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r1.allocations);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.allocations.length === 0);
  }
}
function ReceiptsComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "button", 37);
    \u0275\u0275listener("click", function ReceiptsComponent_Conditional_6_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetailsDrawer());
    });
    \u0275\u0275text(2, "Close");
    \u0275\u0275elementEnd()();
  }
}
var _ReceiptsComponent = class _ReceiptsComponent {
  constructor(service, notificationService, fb) {
    this.service = service;
    this.notificationService = notificationService;
    this.fb = fb;
    this.cdr = inject(ChangeDetectorRef);
    this.isModalOpen = false;
    this.drawerOpen = false;
    this.receipts = [];
    this.allocations = [];
    this.selectedReceipt = null;
    this.isLoading = false;
    this.totalElements = 0;
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchQuery = "";
    this.currentSort = ["id", "asc"];
    this.searchSubject = new Subject();
    this.createButtonConfig = [
      { label: "Capture Receipt", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "receiptNumber", header: "Receipt No." },
      { value: "studentAccountId", header: "Account" },
      { value: "receiptDate", header: "Date" },
      { value: "paymentMethod", header: "Method" },
      { value: "totalAmount", header: "Amount" },
      { value: "status", header: "Status", dataType: "status" }
    ];
    this.filterFields = [
      { name: "receiptNumber", label: "Receipt No.", type: "text", colSpan: "col-md-4" },
      { name: "status", label: "Status", type: "select", options: [
        { label: "Posted", value: "POSTED" },
        { label: "Cancelled", value: "CANCELLED" }
      ], colSpan: "col-md-3" }
    ];
    this.tableActions = [
      { label: "Details", icon: "visibility", color: "accent", function: (row) => this.openDetailsDrawer(row) },
      { label: "Cancel", icon: "close", color: "warn", function: (row) => this.cancelReceipt(row) }
    ];
    this.receiptForm = this.fb.group({
      studentAccountId: [null, Validators.required],
      invoiceId: [null],
      payerName: [""],
      receiptDate: [(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)],
      currency: ["USD"],
      totalAmount: [null, Validators.required],
      paymentMethod: ["CASH", Validators.required],
      paymentReference: [""],
      bankDepositAccount: [""],
      remarks: [""]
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
        this.receipts = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load receipts", err);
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
  openCaptureModal() {
    this.receiptForm.reset({
      currency: "USD",
      paymentMethod: "CASH",
      receiptDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }
  captureReceipt() {
    if (this.receiptForm.invalid)
      return;
    const value = this.receiptForm.value;
    this.service.capture({
      studentAccountId: value.studentAccountId,
      invoiceId: value.invoiceId || null,
      payerName: value.payerName || null,
      receiptDate: value.receiptDate,
      currency: value.currency,
      totalAmount: value.totalAmount,
      paymentMethod: value.paymentMethod,
      paymentReference: value.paymentReference || null,
      bankDepositAccount: value.bankDepositAccount || null,
      remarks: value.remarks || null
    }).subscribe({
      next: (receipt) => {
        this.notificationService.showSuccess(`Receipt ${receipt.receiptNumber} captured & journal posted`);
        this.loadData();
        this.closeModal();
      },
      error: (err) => {
        console.error("Failed to capture receipt", err);
        this.notificationService.showError("Could not capture receipt");
      }
    });
  }
  openDetailsDrawer(receipt) {
    this.selectedReceipt = receipt;
    this.drawerOpen = true;
    this.allocations = [];
    this.cdr.markForCheck();
    if (receipt?.id) {
      this.service.allocations(receipt.id).subscribe({
        next: (allocs) => {
          this.allocations = allocs;
          this.cdr.markForCheck();
        },
        error: () => {
          this.allocations = [];
        }
      });
    }
  }
  closeDetailsDrawer() {
    this.drawerOpen = false;
    this.selectedReceipt = null;
    this.allocations = [];
  }
  cancelReceipt(receipt) {
    if (receipt.status === "POSTED") {
      this.notificationService.showWarning("Posted receipts cannot be cancelled");
      return;
    }
    if (confirm(`Cancel receipt ${receipt.receiptNumber}?`) && receipt.id) {
      this.service.cancel(receipt.id).subscribe({
        next: () => {
          this.notificationService.showSuccess(`Receipt ${receipt.receiptNumber} cancelled`);
          this.loadData();
        },
        error: (err) => {
          console.error("Failed to cancel receipt", err);
          this.notificationService.showError("Could not cancel receipt");
        }
      });
    }
  }
};
_ReceiptsComponent.\u0275fac = function ReceiptsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ReceiptsComponent)(\u0275\u0275directiveInject(ReceiptingService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(FormBuilder));
};
_ReceiptsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReceiptsComponent, selectors: [["app-receipts"]], decls: 7, vars: 19, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "complexSearch", "pageChange", "sortChange", "searchInput", "rowClick", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "contextMenuOnly", "totalElements", "pageSize", "pageIndex", "currentSort", "loading"], [1, "modal-overlay"], ["title", "Receipt Details", "icon", "ti-receipt", 3, "closed", "open", "subtitle", "width"], [1, "receipt-details"], ["footer", ""], ["title", "Capture Receipt", "icon", "ti-receipt", "accent", "green"], [3, "ngSubmit", "formGroup"], ["title", "Payment", "icon", "ti-wallet", "description", "Payment details and allocation target"], [1, "row", "g-3"], [1, "col-md-6"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "type", "number", "formControlName", "studentAccountId", "placeholder", "Account id"], ["matInput", "", "type", "number", "formControlName", "invoiceId", "placeholder", "Optional \u2014 waterfalls if blank"], ["matInput", "", "type", "number", "formControlName", "totalAmount", "placeholder", "0.00"], ["formControlName", "paymentMethod"], ["value", "CASH"], ["value", "BANK_TRANSFER"], ["value", "POS"], ["value", "CARD"], ["value", "ECOCASH"], ["value", "ONEMONEY"], ["value", "ZIPIT"], ["value", "PAYNOW"], ["value", "MUKURU"], ["value", "OTHER"], ["matInput", "", "type", "date", "formControlName", "receiptDate"], ["formControlName", "currency"], ["value", "USD"], ["value", "ZWL"], ["matInput", "", "formControlName", "payerName", "placeholder", "Optional"], ["matInput", "", "formControlName", "paymentReference", "placeholder", "Cheque / transaction id"], ["matInput", "", "formControlName", "bankDepositAccount", "placeholder", "Optional"], [1, "col-12"], ["matInput", "", "rows", "2", "formControlName", "remarks"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [1, "details-section"], [1, "details-title"], [1, "ti-id-badge"], [1, "detail-row"], [1, "detail-label"], [1, "detail-value"], [1, "detail-value", "status-chip"], [1, "detail-value", "detail-strong"], [1, "ti-list"], ["class", "line-row", 4, "ngFor", "ngForOf"], ["class", "text-muted", 4, "ngIf"], [1, "line-row"], [1, "line-label"], [1, "line-amount"], [1, "text-muted"]], template: function ReceiptsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function ReceiptsComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCaptureModal();
    })("complexSearch", function ReceiptsComponent_Template_app_data_grid_complexSearch_2_listener() {
      return ctx.loadData();
    })("pageChange", function ReceiptsComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function ReceiptsComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function ReceiptsComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearchInput($event);
    })("rowClick", function ReceiptsComponent_Template_app_data_grid_rowClick_2_listener($event) {
      return ctx.openDetailsDrawer($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, ReceiptsComponent_Conditional_3_Template, 85, 2, "div", 3);
    \u0275\u0275elementStart(4, "app-drawer", 4);
    \u0275\u0275listener("closed", function ReceiptsComponent_Template_app_drawer_closed_4_listener() {
      return ctx.closeDetailsDrawer();
    });
    \u0275\u0275conditionalCreate(5, ReceiptsComponent_Conditional_5_Template, 47, 13, "div", 5);
    \u0275\u0275conditionalCreate(6, ReceiptsComponent_Conditional_6_Template, 3, 0, "div", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Receipts");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.receipts)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("contextMenuOnly", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("currentSort", ctx.currentSort)("loading", ctx.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isModalOpen ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("open", ctx.drawerOpen)("subtitle", (ctx.selectedReceipt == null ? null : ctx.selectedReceipt.receiptNumber) ?? "")("width", 460);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedReceipt ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedReceipt ? 6 : -1);
  }
}, dependencies: [
  CommonModule,
  NgForOf,
  NgIf,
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
  DrawerComponent,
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
  MatOption,
  DecimalPipe
], styles: ["\n\n.w-full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.details-section[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n}\n.details-title[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  opacity: 0.6;\n  margin-bottom: 10px;\n}\n.detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 5px 0;\n  font-size: 13px;\n}\n.detail-label[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.detail-value[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.detail-strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.status-chip[_ngcontent-%COMP%] {\n  color: #14b8a6;\n}\n.line-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 6px 2px;\n  border-bottom: 1px solid rgba(127, 127, 127, 0.12);\n}\n.line-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  opacity: 0.85;\n}\n.line-amount[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 13px;\n}\n/*# sourceMappingURL=receipts.component.css.map */"] });
var ReceiptsComponent = _ReceiptsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReceiptsComponent, [{
    type: Component,
    args: [{ selector: "app-receipts", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      DataGridComponent,
      FormCardComponent,
      FormSectionComponent,
      FormActionsComponent,
      DrawerComponent,
      BreadcrumbComponent,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatSelectModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Receipts'"></app-breadcrumb>
    <app-data-grid [data]="receipts" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCaptureModal()" (complexSearch)="loadData()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" [contextMenuOnly]="true"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex" [currentSort]="currentSort"
        [loading]="isLoading" (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
        (searchInput)="onSearchInput($event)" (rowClick)="openDetailsDrawer($event)">
    </app-data-grid>
</main>

@if (isModalOpen) {
<div class="modal-overlay">
    <app-form-card title="Capture Receipt" icon="ti-receipt" accent="green">
        <form [formGroup]="receiptForm" (ngSubmit)="captureReceipt()">
            <app-form-section title="Payment" icon="ti-wallet" description="Payment details and allocation target">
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
                            <input matInput type="number" formControlName="invoiceId" placeholder="Optional \u2014 waterfalls if blank">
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
                            <mat-label>Receipt Date</mat-label>
                            <input matInput type="date" formControlName="receiptDate">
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
                            <mat-label>Payer Name</mat-label>
                            <input matInput formControlName="payerName" placeholder="Optional">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Payment Reference</mat-label>
                            <input matInput formControlName="paymentReference" placeholder="Cheque / transaction id">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Bank Deposit Account</mat-label>
                            <input matInput formControlName="bankDepositAccount" placeholder="Optional">
                        </mat-form-field>
                    </div>
                    <div class="col-12">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Remarks</mat-label>
                            <textarea matInput rows="2" formControlName="remarks"></textarea>
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>
        </form>
        <div actions>
            <app-form-actions>
                <button mat-button type="button" (click)="closeModal()">Cancel</button>
                <button mat-flat-button color="primary" (click)="captureReceipt()"
                    [disabled]="receiptForm.invalid || isLoading">
                    Capture &amp; Post
                </button>
            </app-form-actions>
        </div>
    </app-form-card>
</div>
}

<app-drawer [open]="drawerOpen" title="Receipt Details" icon="ti-receipt"
    [subtitle]="selectedReceipt?.receiptNumber ?? ''" (closed)="closeDetailsDrawer()" [width]="460">
    @if (selectedReceipt) {
    <div class="receipt-details">
        <div class="details-section">
            <h4 class="details-title"><i class="ti-id-badge"></i> Summary</h4>
            <div class="detail-row"><span class="detail-label">Receipt No.</span><span class="detail-value">{{ selectedReceipt.receiptNumber }}</span></div>
            <div class="detail-row"><span class="detail-label">Student Account</span><span class="detail-value">{{ selectedReceipt.studentAccountId }}</span></div>
            <div class="detail-row"><span class="detail-label">Status</span><span class="detail-value status-chip">{{ selectedReceipt.status }}</span></div>
            <div class="detail-row"><span class="detail-label">Date</span><span class="detail-value">{{ selectedReceipt.receiptDate }}</span></div>
            <div class="detail-row"><span class="detail-label">Method</span><span class="detail-value">{{ selectedReceipt.paymentMethod }}</span></div>
            <div class="detail-row"><span class="detail-label">Total</span><span class="detail-value detail-strong">{{ selectedReceipt.currency }} {{ selectedReceipt.totalAmount | number:'1.2-2' }}</span></div>
            <div class="detail-row"><span class="detail-label">Journal</span><span class="detail-value">{{ selectedReceipt.journalEntryId ?? '\u2014' }}</span></div>
        </div>
        <div class="details-section">
            <h4 class="details-title"><i class="ti-list"></i> Allocations</h4>
            <div class="line-row" *ngFor="let alloc of allocations">
                <span class="line-label">Invoice {{ alloc.invoice?.invoiceNumber ?? '\u2014' }}</span>
                <span class="line-amount">{{ alloc.amount | number:'1.2-2' }}</span>
            </div>
            <div *ngIf="allocations.length === 0" class="text-muted">Loading allocations\u2026</div>
        </div>
    </div>
    }

    @if (selectedReceipt) {
    <div footer>
        <button mat-button type="button" (click)="closeDetailsDrawer()">Close</button>
    </div>
    }
</app-drawer>
`, styles: ["/* src/app/modules/receipting/receipts/receipts.component.scss */\n.w-full {\n  width: 100%;\n}\n.details-section {\n  margin-bottom: 18px;\n}\n.details-title {\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  opacity: 0.6;\n  margin-bottom: 10px;\n}\n.detail-row {\n  display: flex;\n  justify-content: space-between;\n  padding: 5px 0;\n  font-size: 13px;\n}\n.detail-label {\n  opacity: 0.6;\n}\n.detail-value {\n  font-weight: 500;\n}\n.detail-strong {\n  font-weight: 700;\n}\n.status-chip {\n  color: #14b8a6;\n}\n.line-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 6px 2px;\n  border-bottom: 1px solid rgba(127, 127, 127, 0.12);\n}\n.line-label {\n  font-size: 13px;\n  opacity: 0.85;\n}\n.line-amount {\n  font-weight: 600;\n  font-size: 13px;\n}\n/*# sourceMappingURL=receipts.component.css.map */\n"] }]
  }], () => [{ type: ReceiptingService }, { type: NotificationService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReceiptsComponent, { className: "ReceiptsComponent", filePath: "app/modules/receipting/receipts/receipts.component.ts", lineNumber: 36 });
})();
export {
  ReceiptsComponent
};
//# sourceMappingURL=chunk-SIEFAUOO.js.map
