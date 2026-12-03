import {
  DrawerComponent
} from "./chunk-GXEYFNPP.js";
import {
  NotificationService
} from "./chunk-HM63VQUA.js";
import {
  InvoiceService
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
  MatButtonModule,
  MatIconButton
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
  CurrencyPipe,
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
  ɵɵtextInterpolate2
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/billing/invoices/invoices.component.ts
function InvoicesComponent_Conditional_3_div_82_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 45)(1, "span", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 47);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 48);
    \u0275\u0275listener("click", function InvoicesComponent_Conditional_3_div_82_div_1_Template_button_click_6_listener() {
      const i_r4 = \u0275\u0275restoreView(_r3).index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeLine(i_r4));
    });
    \u0275\u0275elementStart(7, "mat-icon");
    \u0275\u0275text(8, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const line_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", line_r5.lineType, " \u2014 ", line_r5.description);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 3, line_r5.unitAmount * line_r5.quantity, ctx_r1.invoiceForm.value.currency));
  }
}
function InvoicesComponent_Conditional_3_div_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, InvoicesComponent_Conditional_3_div_82_div_1_Template, 9, 6, "div", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.lines);
  }
}
function InvoicesComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-form-card", 7)(2, "form", 8);
    \u0275\u0275listener("ngSubmit", function InvoicesComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveInvoice());
    });
    \u0275\u0275elementStart(3, "app-form-section", 9)(4, "div", 10)(5, "div", 11)(6, "mat-form-field", 12)(7, "mat-label");
    \u0275\u0275text(8, "Student Account ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 11)(11, "mat-form-field", 12)(12, "mat-label");
    \u0275\u0275text(13, "Fiscal Year ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 11)(16, "mat-form-field", 12)(17, "mat-label");
    \u0275\u0275text(18, "Invoice Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "input", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 11)(21, "mat-form-field", 12)(22, "mat-label");
    \u0275\u0275text(23, "Due Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "input", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 17)(26, "mat-form-field", 12)(27, "mat-label");
    \u0275\u0275text(28, "Currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "mat-select", 18)(30, "mat-option", 19);
    \u0275\u0275text(31, "USD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "mat-option", 20);
    \u0275\u0275text(33, "ZWL");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(34, "div", 17)(35, "mat-form-field", 12)(36, "mat-label");
    \u0275\u0275text(37, "Billing Run ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(38, "input", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 17)(40, "mat-form-field", 12)(41, "mat-label");
    \u0275\u0275text(42, "Tax Total");
    \u0275\u0275elementEnd();
    \u0275\u0275element(43, "input", 22);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(44, "app-form-section", 23)(45, "div", 24)(46, "div", 25)(47, "mat-form-field", 12)(48, "mat-label");
    \u0275\u0275text(49, "Line Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "mat-select", 26)(51, "mat-option", 27);
    \u0275\u0275text(52, "Tuition");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "mat-option", 28);
    \u0275\u0275text(54, "Hostel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "mat-option", 29);
    \u0275\u0275text(56, "Registration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "mat-option", 30);
    \u0275\u0275text(58, "Library");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "mat-option", 31);
    \u0275\u0275text(60, "Lab");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "mat-option", 32);
    \u0275\u0275text(62, "Other");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(63, "div", 17)(64, "mat-form-field", 12)(65, "mat-label");
    \u0275\u0275text(66, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(67, "input", 33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 34)(69, "mat-form-field", 12)(70, "mat-label");
    \u0275\u0275text(71, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275element(72, "input", 35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(73, "div", 34)(74, "mat-form-field", 12)(75, "mat-label");
    \u0275\u0275text(76, "Unit Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275element(77, "input", 36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(78, "div", 37)(79, "button", 38);
    \u0275\u0275listener("click", function InvoicesComponent_Conditional_3_Template_button_click_79_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addLine());
    });
    \u0275\u0275elementStart(80, "mat-icon");
    \u0275\u0275text(81, "add");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(82, InvoicesComponent_Conditional_3_div_82_Template, 2, 1, "div", 39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "div", 40)(84, "app-form-actions")(85, "button", 41);
    \u0275\u0275listener("click", function InvoicesComponent_Conditional_3_Template_button_click_85_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(86, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "button", 42);
    \u0275\u0275listener("click", function InvoicesComponent_Conditional_3_Template_button_click_87_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveInvoice());
    });
    \u0275\u0275text(88, " Create Draft ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r1.invoiceForm);
    \u0275\u0275advance(80);
    \u0275\u0275property("ngIf", ctx_r1.lines.length > 0);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.invoiceForm.invalid || ctx_r1.lines.length === 0 || ctx_r1.isLoading);
  }
}
function InvoicesComponent_Conditional_5_div_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45)(1, "span", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 47);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const line_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", line_r6.lineType, " \xB7 ", line_r6.description);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 3, line_r6.lineAmount, "1.2-2"));
  }
}
function InvoicesComponent_Conditional_5_div_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275text(1, "Loading lines\u2026");
    \u0275\u0275elementEnd();
  }
}
function InvoicesComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 49)(2, "h4", 50);
    \u0275\u0275element(3, "i", 51);
    \u0275\u0275text(4, " Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 52)(6, "span", 53);
    \u0275\u0275text(7, "Invoice No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 54);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 52)(11, "span", 53);
    \u0275\u0275text(12, "Account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 54);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 52)(16, "span", 53);
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 55);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 52)(21, "span", 53);
    \u0275\u0275text(22, "Invoice Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 54);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 52)(26, "span", 53);
    \u0275\u0275text(27, "Due Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 54);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 49)(31, "h4", 50);
    \u0275\u0275element(32, "i", 56);
    \u0275\u0275text(33, " Totals");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 52)(35, "span", 53);
    \u0275\u0275text(36, "Subtotal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span", 54);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 52)(41, "span", 53);
    \u0275\u0275text(42, "Tax");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span", 54);
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 52)(47, "span", 53);
    \u0275\u0275text(48, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "span", 57);
    \u0275\u0275text(50);
    \u0275\u0275pipe(51, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 52)(53, "span", 53);
    \u0275\u0275text(54, "Paid");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span", 54);
    \u0275\u0275text(56);
    \u0275\u0275pipe(57, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 52)(59, "span", 53);
    \u0275\u0275text(60, "Credited");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "span", 54);
    \u0275\u0275text(62);
    \u0275\u0275pipe(63, "number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(64, "div", 49)(65, "h4", 50);
    \u0275\u0275element(66, "i", 58);
    \u0275\u0275text(67, " Lines");
    \u0275\u0275elementEnd();
    \u0275\u0275template(68, InvoicesComponent_Conditional_5_div_68_Template, 6, 6, "div", 44)(69, InvoicesComponent_Conditional_5_div_69_Template, 2, 0, "div", 59);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.selectedInvoice.invoiceNumber);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedInvoice.studentAccount.accountNumber);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedInvoice.status);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedInvoice.invoiceDate);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedInvoice.dueDate);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(39, 12, ctx_r1.selectedInvoice.subtotal, "1.2-2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(45, 15, ctx_r1.selectedInvoice.taxTotal, "1.2-2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(51, 18, ctx_r1.selectedInvoice.totalAmount, "1.2-2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(57, 21, ctx_r1.selectedInvoice.totalPaid, "1.2-2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(63, 24, ctx_r1.selectedInvoice.totalCredited, "1.2-2"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.invoiceLines);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.invoiceLines.length === 0);
  }
}
function InvoicesComponent_Conditional_6_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 62);
    \u0275\u0275listener("click", function InvoicesComponent_Conditional_6_button_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.issueInvoice(ctx_r1.selectedInvoice));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Issue & Post ");
    \u0275\u0275elementEnd();
  }
}
function InvoicesComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "button", 41);
    \u0275\u0275listener("click", function InvoicesComponent_Conditional_6_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetailsDrawer());
    });
    \u0275\u0275text(2, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, InvoicesComponent_Conditional_6_button_3_Template, 4, 0, "button", 61);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.selectedInvoice.status === "DRAFT");
  }
}
var _InvoicesComponent = class _InvoicesComponent {
  constructor(service, notificationService, fb) {
    this.service = service;
    this.notificationService = notificationService;
    this.fb = fb;
    this.cdr = inject(ChangeDetectorRef);
    this.isModalOpen = false;
    this.drawerOpen = false;
    this.invoices = [];
    this.invoiceLines = [];
    this.selectedInvoice = null;
    this.lines = [];
    this.isLoading = false;
    this.totalElements = 0;
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchQuery = "";
    this.currentSort = ["id", "asc"];
    this.searchSubject = new Subject();
    this.createButtonConfig = [
      { label: "Create Invoice", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "invoiceNumber", header: "Invoice No." },
      { value: "studentAccount.accountNumber", header: "Account" },
      { value: "invoiceDate", header: "Date" },
      { value: "dueDate", header: "Due" },
      { value: "totalAmount", header: "Total" },
      { value: "totalPaid", header: "Paid" },
      { value: "status", header: "Status", dataType: "status" }
    ];
    this.filterFields = [
      { name: "invoiceNumber", label: "Invoice No.", type: "text", colSpan: "col-md-4" },
      { name: "status", label: "Status", type: "select", options: [
        { label: "Draft", value: "DRAFT" },
        { label: "Issued", value: "ISSUED" },
        { label: "Partially Paid", value: "PARTIALLY_PAID" },
        { label: "Paid", value: "PAID" },
        { label: "Credited", value: "CREDITED" }
      ], colSpan: "col-md-3" }
    ];
    this.tableActions = [
      { label: "Details", icon: "visibility", color: "accent", function: (row) => this.openDetailsDrawer(row) },
      { label: "Issue & Post", icon: "check", color: "primary", function: (row) => this.issueInvoice(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteInvoice(row) }
    ];
    this.invoiceForm = this.fb.group({
      studentAccountId: [null, Validators.required],
      billingRunId: [null],
      fiscalYearId: [null, Validators.required],
      invoiceDate: [(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)],
      dueDate: [""],
      currency: ["USD"],
      taxTotal: [0],
      lineType: ["TUITION"],
      lineDescription: [""],
      quantity: [1],
      unitAmount: [null]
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
        this.invoices = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load invoices", err);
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
    this.invoiceForm.reset({
      currency: "USD",
      taxTotal: 0,
      quantity: 1,
      lineType: "TUITION",
      invoiceDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
    });
    this.lines = [];
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }
  addLine() {
    const f = this.invoiceForm.value;
    if (!f.lineDescription || f.unitAmount == null)
      return;
    this.lines.push({
      lineType: f.lineType,
      description: f.lineDescription,
      quantity: f.quantity || 1,
      unitAmount: f.unitAmount
    });
    this.invoiceForm.patchValue({ lineDescription: "", unitAmount: null, quantity: 1 });
  }
  removeLine(index) {
    this.lines.splice(index, 1);
  }
  saveInvoice() {
    if (this.invoiceForm.invalid || this.lines.length === 0)
      return;
    const f = this.invoiceForm.value;
    const payload = {
      studentAccountId: f.studentAccountId,
      billingRunId: f.billingRunId,
      fiscalYearId: f.fiscalYearId,
      invoiceDate: f.invoiceDate,
      dueDate: f.dueDate,
      currency: f.currency,
      taxTotal: f.taxTotal,
      lines: this.lines.map((l) => ({
        lineType: l.lineType,
        description: l.description,
        quantity: l.quantity,
        unitAmount: l.unitAmount
      }))
    };
    this.service.create(payload).subscribe({
      next: () => {
        this.notificationService.showSuccess("Invoice created as DRAFT");
        this.loadData();
        this.closeModal();
      },
      error: (err) => {
        console.error("Failed to create invoice", err);
        this.notificationService.showError("Could not create invoice");
      }
    });
  }
  openDetailsDrawer(invoice) {
    this.selectedInvoice = invoice;
    this.drawerOpen = true;
    this.invoiceLines = [];
    this.cdr.markForCheck();
    if (invoice?.id) {
      this.service.lines(invoice.id).subscribe({
        next: (lines) => {
          this.invoiceLines = lines;
          this.cdr.markForCheck();
        },
        error: () => {
          this.invoiceLines = [];
        }
      });
    }
  }
  closeDetailsDrawer() {
    this.drawerOpen = false;
    this.selectedInvoice = null;
    this.invoiceLines = [];
  }
  issueInvoice(invoice) {
    if (!invoice.id)
      return;
    if (confirm(`Issue and post invoice ${invoice.invoiceNumber}? This posts its journal (DR AR, CR revenue).`)) {
      this.service.issue(invoice.id).subscribe({
        next: () => {
          this.notificationService.showSuccess(`Invoice ${invoice.invoiceNumber} issued & posted`);
          this.loadData();
          this.closeDetailsDrawer();
        },
        error: (err) => {
          console.error("Failed to issue invoice", err);
          this.notificationService.showError("Could not issue invoice");
        }
      });
    }
  }
  deleteInvoice(invoice) {
    if (confirm(`Are you sure you want to delete invoice ${invoice.invoiceNumber}?`) && invoice.id) {
      this.service.delete(invoice.id).subscribe({
        next: () => this.loadData(),
        error: (err) => console.error("Failed to delete invoice", err)
      });
    }
  }
};
_InvoicesComponent.\u0275fac = function InvoicesComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _InvoicesComponent)(\u0275\u0275directiveInject(InvoiceService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(FormBuilder));
};
_InvoicesComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InvoicesComponent, selectors: [["app-invoices"]], decls: 7, vars: 19, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "complexSearch", "pageChange", "sortChange", "searchInput", "rowClick", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "contextMenuOnly", "totalElements", "pageSize", "pageIndex", "currentSort", "loading"], [1, "modal-overlay"], ["title", "Invoice Details", "icon", "ti-receipt", 3, "closed", "open", "subtitle", "width"], [1, "invoice-details"], ["footer", ""], ["title", "Create Invoice", "icon", "ti-receipt", "accent", "blue"], [3, "ngSubmit", "formGroup"], ["title", "Invoice Details", "icon", "ti-receipt", "description", "Student, fiscal year and dates"], [1, "row", "g-3"], [1, "col-md-6"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "type", "number", "formControlName", "studentAccountId", "placeholder", "Account id"], ["matInput", "", "type", "number", "formControlName", "fiscalYearId", "placeholder", "Fiscal year id"], ["matInput", "", "type", "date", "formControlName", "invoiceDate"], ["matInput", "", "type", "date", "formControlName", "dueDate"], [1, "col-md-4"], ["formControlName", "currency"], ["value", "USD"], ["value", "ZWL"], ["matInput", "", "type", "number", "formControlName", "billingRunId", "placeholder", "Optional"], ["matInput", "", "type", "number", "formControlName", "taxTotal", "placeholder", "0.00"], ["title", "Invoice Lines", "icon", "ti-list", "description", "Add at least one charge line"], [1, "row", "g-3", "align-items-center"], [1, "col-md-3"], ["formControlName", "lineType"], ["value", "TUITION"], ["value", "HOSTEL"], ["value", "REGISTRATION"], ["value", "LIBRARY"], ["value", "LAB"], ["value", "OTHER"], ["matInput", "", "formControlName", "lineDescription", "placeholder", "e.g. Semester 1 tuition"], [1, "col-md-2"], ["matInput", "", "type", "number", "formControlName", "quantity", "value", "1"], ["matInput", "", "type", "number", "formControlName", "unitAmount"], [1, "col-md-1"], ["mat-icon-button", "", "color", "primary", "title", "Add line", 3, "click"], ["class", "line-summary mt-2", 4, "ngIf"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [1, "line-summary", "mt-2"], ["class", "line-row", 4, "ngFor", "ngForOf"], [1, "line-row"], [1, "line-label"], [1, "line-amount"], ["mat-icon-button", "", "color", "warn", 3, "click"], [1, "details-section"], [1, "details-title"], [1, "ti-id-badge"], [1, "detail-row"], [1, "detail-label"], [1, "detail-value"], [1, "detail-value", "status-chip"], [1, "ti-wallet"], [1, "detail-value", "detail-strong"], [1, "ti-list"], ["class", "text-muted", 4, "ngIf"], [1, "text-muted"], ["mat-flat-button", "", "color", "primary", 3, "click", 4, "ngIf"], ["mat-flat-button", "", "color", "primary", 3, "click"]], template: function InvoicesComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function InvoicesComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("complexSearch", function InvoicesComponent_Template_app_data_grid_complexSearch_2_listener() {
      return ctx.loadData();
    })("pageChange", function InvoicesComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function InvoicesComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function InvoicesComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearchInput($event);
    })("rowClick", function InvoicesComponent_Template_app_data_grid_rowClick_2_listener($event) {
      return ctx.openDetailsDrawer($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, InvoicesComponent_Conditional_3_Template, 89, 3, "div", 3);
    \u0275\u0275elementStart(4, "app-drawer", 4);
    \u0275\u0275listener("closed", function InvoicesComponent_Template_app_drawer_closed_4_listener() {
      return ctx.closeDetailsDrawer();
    });
    \u0275\u0275conditionalCreate(5, InvoicesComponent_Conditional_5_Template, 70, 27, "div", 5);
    \u0275\u0275conditionalCreate(6, InvoicesComponent_Conditional_6_Template, 4, 1, "div", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Invoices");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.invoices)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("contextMenuOnly", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("currentSort", ctx.currentSort)("loading", ctx.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isModalOpen ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("open", ctx.drawerOpen)("subtitle", (ctx.selectedInvoice == null ? null : ctx.selectedInvoice.invoiceNumber) ?? "")("width", 480);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedInvoice ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedInvoice ? 6 : -1);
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
  MatIconButton,
  MatIconModule,
  MatIcon,
  MatSelectModule,
  MatSelect,
  MatOption,
  DecimalPipe,
  CurrencyPipe
], styles: ["\n\n.w-full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.line-summary[_ngcontent-%COMP%] {\n  border-top: 1px solid rgba(127, 127, 127, 0.2);\n}\n.line-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 6px 2px;\n  border-bottom: 1px solid rgba(127, 127, 127, 0.12);\n}\n.line-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  opacity: 0.85;\n}\n.line-amount[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 13px;\n}\n.details-section[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n}\n.details-title[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  opacity: 0.6;\n  margin-bottom: 10px;\n}\n.detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 5px 0;\n  font-size: 13px;\n}\n.detail-label[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.detail-value[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.detail-strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.status-chip[_ngcontent-%COMP%] {\n  color: #0f62fe;\n}\n/*# sourceMappingURL=invoices.component.css.map */"] });
var InvoicesComponent = _InvoicesComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InvoicesComponent, [{
    type: Component,
    args: [{ selector: "app-invoices", standalone: true, imports: [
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
      MatIconModule,
      MatSelectModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Invoices'"></app-breadcrumb>
    <app-data-grid [data]="invoices" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (complexSearch)="loadData()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" [contextMenuOnly]="true"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex" [currentSort]="currentSort"
        [loading]="isLoading" (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
        (searchInput)="onSearchInput($event)" (rowClick)="openDetailsDrawer($event)">
    </app-data-grid>
</main>

@if (isModalOpen) {
<div class="modal-overlay">
    <app-form-card title="Create Invoice" icon="ti-receipt" accent="blue">
        <form [formGroup]="invoiceForm" (ngSubmit)="saveInvoice()">
            <app-form-section title="Invoice Details" icon="ti-receipt" description="Student, fiscal year and dates">
                <div class="row g-3">
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Student Account ID</mat-label>
                            <input matInput type="number" formControlName="studentAccountId" placeholder="Account id">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Fiscal Year ID</mat-label>
                            <input matInput type="number" formControlName="fiscalYearId" placeholder="Fiscal year id">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Invoice Date</mat-label>
                            <input matInput type="date" formControlName="invoiceDate">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Due Date</mat-label>
                            <input matInput type="date" formControlName="dueDate">
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Currency</mat-label>
                            <mat-select formControlName="currency">
                                <mat-option value="USD">USD</mat-option>
                                <mat-option value="ZWL">ZWL</mat-option>
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Billing Run ID</mat-label>
                            <input matInput type="number" formControlName="billingRunId" placeholder="Optional">
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Tax Total</mat-label>
                            <input matInput type="number" formControlName="taxTotal" placeholder="0.00">
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>

            <app-form-section title="Invoice Lines" icon="ti-list" description="Add at least one charge line">
                <div class="row g-3 align-items-center">
                    <div class="col-md-3">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Line Type</mat-label>
                            <mat-select formControlName="lineType">
                                <mat-option value="TUITION">Tuition</mat-option>
                                <mat-option value="HOSTEL">Hostel</mat-option>
                                <mat-option value="REGISTRATION">Registration</mat-option>
                                <mat-option value="LIBRARY">Library</mat-option>
                                <mat-option value="LAB">Lab</mat-option>
                                <mat-option value="OTHER">Other</mat-option>
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Description</mat-label>
                            <input matInput formControlName="lineDescription" placeholder="e.g. Semester 1 tuition">
                        </mat-form-field>
                    </div>
                    <div class="col-md-2">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Qty</mat-label>
                            <input matInput type="number" formControlName="quantity" value="1">
                        </mat-form-field>
                    </div>
                    <div class="col-md-2">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Unit Amount</mat-label>
                            <input matInput type="number" formControlName="unitAmount">
                        </mat-form-field>
                    </div>
                    <div class="col-md-1">
                        <button mat-icon-button color="primary" (click)="addLine()" title="Add line">
                            <mat-icon>add</mat-icon>
                        </button>
                    </div>
                </div>

                <div class="line-summary mt-2" *ngIf="lines.length > 0">
                    <div class="line-row" *ngFor="let line of lines; let i = index">
                        <span class="line-label">{{ line.lineType }} \u2014 {{ line.description }}</span>
                        <span class="line-amount">{{ line.unitAmount * line.quantity | currency:invoiceForm.value.currency }}</span>
                        <button mat-icon-button color="warn" (click)="removeLine(i)"><mat-icon>close</mat-icon></button>
                    </div>
                </div>
            </app-form-section>
        </form>
        <div actions>
            <app-form-actions>
                <button mat-button type="button" (click)="closeModal()">Cancel</button>
                <button mat-flat-button color="primary" (click)="saveInvoice()"
                    [disabled]="invoiceForm.invalid || lines.length === 0 || isLoading">
                    Create Draft
                </button>
            </app-form-actions>
        </div>
    </app-form-card>
</div>
}

<app-drawer [open]="drawerOpen" title="Invoice Details" icon="ti-receipt"
    [subtitle]="selectedInvoice?.invoiceNumber ?? ''" (closed)="closeDetailsDrawer()" [width]="480">
    @if (selectedInvoice) {
    <div class="invoice-details">
        <div class="details-section">
            <h4 class="details-title"><i class="ti-id-badge"></i> Summary</h4>
            <div class="detail-row"><span class="detail-label">Invoice No.</span><span class="detail-value">{{ selectedInvoice.invoiceNumber }}</span></div>
            <div class="detail-row"><span class="detail-label">Account</span><span class="detail-value">{{ selectedInvoice.studentAccount.accountNumber }}</span></div>
            <div class="detail-row"><span class="detail-label">Status</span><span class="detail-value status-chip">{{ selectedInvoice.status }}</span></div>
            <div class="detail-row"><span class="detail-label">Invoice Date</span><span class="detail-value">{{ selectedInvoice.invoiceDate }}</span></div>
            <div class="detail-row"><span class="detail-label">Due Date</span><span class="detail-value">{{ selectedInvoice.dueDate }}</span></div>
        </div>
        <div class="details-section">
            <h4 class="details-title"><i class="ti-wallet"></i> Totals</h4>
            <div class="detail-row"><span class="detail-label">Subtotal</span><span class="detail-value">{{ selectedInvoice.subtotal | number:'1.2-2' }}</span></div>
            <div class="detail-row"><span class="detail-label">Tax</span><span class="detail-value">{{ selectedInvoice.taxTotal | number:'1.2-2' }}</span></div>
            <div class="detail-row"><span class="detail-label">Total</span><span class="detail-value detail-strong">{{ selectedInvoice.totalAmount | number:'1.2-2' }}</span></div>
            <div class="detail-row"><span class="detail-label">Paid</span><span class="detail-value">{{ selectedInvoice.totalPaid | number:'1.2-2' }}</span></div>
            <div class="detail-row"><span class="detail-label">Credited</span><span class="detail-value">{{ selectedInvoice.totalCredited | number:'1.2-2' }}</span></div>
        </div>
        <div class="details-section">
            <h4 class="details-title"><i class="ti-list"></i> Lines</h4>
            <div class="line-row" *ngFor="let line of invoiceLines">
                <span class="line-label">{{ line.lineType }} \xB7 {{ line.description }}</span>
                <span class="line-amount">{{ line.lineAmount | number:'1.2-2' }}</span>
            </div>
            <div *ngIf="invoiceLines.length === 0" class="text-muted">Loading lines\u2026</div>
        </div>
    </div>
    }

    @if (selectedInvoice) {
    <div footer>
        <button mat-button type="button" (click)="closeDetailsDrawer()">Close</button>
        <button mat-flat-button color="primary" *ngIf="selectedInvoice.status === 'DRAFT'"
            (click)="issueInvoice(selectedInvoice)">
            <mat-icon>check</mat-icon> Issue &amp; Post
        </button>
    </div>
    }
</app-drawer>
`, styles: ["/* src/app/modules/billing/invoices/invoices.component.scss */\n.w-full {\n  width: 100%;\n}\n.line-summary {\n  border-top: 1px solid rgba(127, 127, 127, 0.2);\n}\n.line-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 6px 2px;\n  border-bottom: 1px solid rgba(127, 127, 127, 0.12);\n}\n.line-label {\n  font-size: 13px;\n  opacity: 0.85;\n}\n.line-amount {\n  font-weight: 600;\n  font-size: 13px;\n}\n.details-section {\n  margin-bottom: 18px;\n}\n.details-title {\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  opacity: 0.6;\n  margin-bottom: 10px;\n}\n.detail-row {\n  display: flex;\n  justify-content: space-between;\n  padding: 5px 0;\n  font-size: 13px;\n}\n.detail-label {\n  opacity: 0.6;\n}\n.detail-value {\n  font-weight: 500;\n}\n.detail-strong {\n  font-weight: 700;\n}\n.status-chip {\n  color: #0f62fe;\n}\n/*# sourceMappingURL=invoices.component.css.map */\n"] }]
  }], () => [{ type: InvoiceService }, { type: NotificationService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InvoicesComponent, { className: "InvoicesComponent", filePath: "app/modules/billing/invoices/invoices.component.ts", lineNumber: 39 });
})();
export {
  InvoicesComponent
};
//# sourceMappingURL=chunk-BWXLARCP.js.map
