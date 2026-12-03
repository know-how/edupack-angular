import {
  ReceiptingService
} from "./chunk-7LNVJD45.js";
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  NotificationService
} from "./chunk-HM63VQUA.js";
import {
  StudentAccountService
} from "./chunk-LG2FHIJ6.js";
import "./chunk-346ISJSG.js";
import "./chunk-5X5FYKMZ.js";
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
import "./chunk-MIKBIBK7.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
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
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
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
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/receipting/payment-processing/payment-processing.component.ts
function PaymentProcessingComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "h5");
    \u0275\u0275text(2, "Student Account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h1");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 27)(6, "strong");
    \u0275\u0275text(7, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10, "Currency:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.account.accountNumber);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.account.status, " \xB7 ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.account.currency);
  }
}
var _PaymentProcessingComponent = class _PaymentProcessingComponent {
  constructor(fb, billingService, receiptingService, notificationService) {
    this.fb = fb;
    this.billingService = billingService;
    this.receiptingService = receiptingService;
    this.notificationService = notificationService;
    this.account = null;
    this.paymentForm = this.fb.group({
      amount: [0, [Validators.required, Validators.min(1)]],
      currency: ["USD", Validators.required],
      paymentMethod: ["CASH", Validators.required],
      reference: ["", Validators.required],
      description: ["Tuition Payment"]
    });
  }
  findStudent(studentId) {
    if (!studentId)
      return;
    this.billingService.byStudent(Number(studentId)).subscribe({
      next: (acc) => {
        this.account = acc;
        this.notificationService.showSuccess("Student Account Found");
      },
      error: () => this.notificationService.showError("Account not found")
    });
  }
  processPayment() {
    if (this.paymentForm.invalid || !this.account)
      return;
    const paymentData = {
      studentAccountId: this.account.id,
      receiptDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      currency: this.paymentForm.value.currency,
      totalAmount: this.paymentForm.value.amount,
      paymentMethod: this.paymentForm.value.paymentMethod,
      paymentReference: this.paymentForm.value.reference,
      remarks: this.paymentForm.value.description,
      payerName: this.account.accountNumber
    };
    this.receiptingService.capture(paymentData).subscribe({
      next: () => {
        this.notificationService.showSuccess("Payment Processed Successfully");
        this.paymentForm.reset({ currency: "USD", paymentMethod: "CASH" });
        this.findStudent(String(this.account?.studentId ?? ""));
      },
      error: () => this.notificationService.showError("Failed to process payment")
    });
  }
};
_PaymentProcessingComponent.\u0275fac = function PaymentProcessingComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PaymentProcessingComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(StudentAccountService), \u0275\u0275directiveInject(ReceiptingService), \u0275\u0275directiveInject(NotificationService));
};
_PaymentProcessingComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentProcessingComponent, selectors: [["app-payment-processing"]], decls: 64, vars: 3, consts: [["studentIdInput", ""], [1, "row"], [1, "col-md-5"], [1, "mb-3"], [1, "p-3"], [1, "d-flex"], ["appearance", "outline", 1, "w-100", "me-2"], ["matInput", ""], ["mat-raised-button", "", "color", "primary", 1, "h-100", "mt-1", 3, "click"], ["class", "mt-3 p-3 bg-light rounded text-center", 4, "ngIf"], [1, "col-md-7"], [3, "ngSubmit", "formGroup"], [1, "col-md-6"], ["appearance", "outline", 1, "w-100"], ["matInput", "", "type", "number", "formControlName", "amount"], ["formControlName", "currency"], ["value", "USD"], ["value", "ZWL"], ["formControlName", "paymentMethod"], ["value", "CASH"], ["value", "TRANSFER"], ["value", "ECOCASH"], ["matInput", "", "formControlName", "reference"], ["matInput", "", "formControlName", "description"], [1, "d-flex", "justify-content-end", "mt-2"], ["mat-raised-button", "", "color", "accent", "type", "submit", 3, "disabled"], [1, "mt-3", "p-3", "bg-light", "rounded", "text-center"], [1, "mb-0"]], template: function PaymentProcessingComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "mat-card", 3)(3, "mat-card-header")(4, "mat-card-title");
    \u0275\u0275text(5, "1. Find Student");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-card-content", 4)(7, "div", 5)(8, "mat-form-field", 6)(9, "mat-label");
    \u0275\u0275text(10, "Student ID / Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "input", 7, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 8);
    \u0275\u0275listener("click", function PaymentProcessingComponent_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      const studentIdInput_r2 = \u0275\u0275reference(12);
      return \u0275\u0275resetView(ctx.findStudent(studentIdInput_r2.value));
    });
    \u0275\u0275text(14, " Find ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(15, PaymentProcessingComponent_div_15_Template, 12, 3, "div", 9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 10)(17, "mat-card")(18, "mat-card-header")(19, "mat-card-title");
    \u0275\u0275text(20, "2. Process Payment");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "mat-card-content", 4)(22, "form", 11);
    \u0275\u0275listener("ngSubmit", function PaymentProcessingComponent_Template_form_ngSubmit_22_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.processPayment());
    });
    \u0275\u0275elementStart(23, "div", 1)(24, "div", 12)(25, "mat-form-field", 13)(26, "mat-label");
    \u0275\u0275text(27, "Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275element(28, "input", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 12)(30, "mat-form-field", 13)(31, "mat-label");
    \u0275\u0275text(32, "Currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "mat-select", 15)(34, "mat-option", 16);
    \u0275\u0275text(35, "USD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "mat-option", 17);
    \u0275\u0275text(37, "ZWL");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(38, "div", 1)(39, "div", 12)(40, "mat-form-field", 13)(41, "mat-label");
    \u0275\u0275text(42, "Payment Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "mat-select", 18)(44, "mat-option", 19);
    \u0275\u0275text(45, "Cash");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "mat-option", 20);
    \u0275\u0275text(47, "Bank Transfer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "mat-option", 21);
    \u0275\u0275text(49, "EcoCash");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(50, "div", 12)(51, "mat-form-field", 13)(52, "mat-label");
    \u0275\u0275text(53, "Reference / Receipt No.");
    \u0275\u0275elementEnd();
    \u0275\u0275element(54, "input", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(55, "mat-form-field", 13)(56, "mat-label");
    \u0275\u0275text(57, "Description / Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275element(58, "textarea", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 24)(60, "button", 25)(61, "mat-icon");
    \u0275\u0275text(62, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275text(63, " Process Payment ");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(15);
    \u0275\u0275property("ngIf", ctx.account);
    \u0275\u0275advance(7);
    \u0275\u0275property("formGroup", ctx.paymentForm);
    \u0275\u0275advance(38);
    \u0275\u0275property("disabled", ctx.paymentForm.invalid || !ctx.account);
  }
}, dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatCardModule, MatCard, MatCardContent, MatCardHeader, MatCardTitle, MatFormFieldModule, MatFormField, MatLabel, MatInputModule, MatInput, MatButtonModule, MatButton, MatSelectModule, MatSelect, MatOption, MatIconModule, MatIcon], encapsulation: 2 });
var PaymentProcessingComponent = _PaymentProcessingComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentProcessingComponent, [{
    type: Component,
    args: [{
      selector: "app-payment-processing",
      standalone: true,
      imports: [
        CommonModule,
        ReactiveFormsModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatIconModule
      ],
      template: `
    <div class="row">
      <!-- Student Search & Balance -->
      <div class="col-md-5">
        <mat-card class="mb-3">
          <mat-card-header>
            <mat-card-title>1. Find Student</mat-card-title>
          </mat-card-header>
          <mat-card-content class="p-3">
            <div class="d-flex">
              <mat-form-field appearance="outline" class="w-100 me-2">
                <mat-label>Student ID / Number</mat-label>
                <input matInput #studentIdInput>
              </mat-form-field>
              <button mat-raised-button color="primary" class="h-100 mt-1" 
                      (click)="findStudent(studentIdInput.value)">
                Find
              </button>
            </div>

            <div *ngIf="account" class="mt-3 p-3 bg-light rounded text-center">
              <h5>Student Account</h5>
              <h1>{{ account.accountNumber }}</h1>
              <p class="mb-0"><strong>Status:</strong> {{ account.status }} \xB7 <strong>Currency:</strong> {{ account.currency }}</p>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Payment Form -->
      <div class="col-md-7">
        <mat-card>
          <mat-card-header>
            <mat-card-title>2. Process Payment</mat-card-title>
          </mat-card-header>
          <mat-card-content class="p-3">
            <form [formGroup]="paymentForm" (ngSubmit)="processPayment()">
              
              <div class="row">
                <div class="col-md-6">
                  <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Amount</mat-label>
                    <input matInput type="number" formControlName="amount">
                  </mat-form-field>
                </div>
                <div class="col-md-6">
                  <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Currency</mat-label>
                    <mat-select formControlName="currency">
                      <mat-option value="USD">USD</mat-option>
                      <mat-option value="ZWL">ZWL</mat-option>
                    </mat-select>
                  </mat-form-field>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6">
                  <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Payment Method</mat-label>
                    <mat-select formControlName="paymentMethod">
                      <mat-option value="CASH">Cash</mat-option>
                      <mat-option value="TRANSFER">Bank Transfer</mat-option>
                      <mat-option value="ECOCASH">EcoCash</mat-option>
                    </mat-select>
                  </mat-form-field>
                </div>
                <div class="col-md-6">
                  <mat-form-field appearance="outline" class="w-100">
                    <mat-label>Reference / Receipt No.</mat-label>
                    <input matInput formControlName="reference">
                  </mat-form-field>
                </div>
              </div>

              <mat-form-field appearance="outline" class="w-100">
                <mat-label>Description / Notes</mat-label>
                <textarea matInput formControlName="description"></textarea>
              </mat-form-field>

              <div class="d-flex justify-content-end mt-2">
                <button mat-raised-button color="accent" type="submit" 
                        [disabled]="paymentForm.invalid || !account">
                  <mat-icon>save</mat-icon> Process Payment
                </button>
              </div>

            </form>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `
    }]
  }], () => [{ type: FormBuilder }, { type: StudentAccountService }, { type: ReceiptingService }, { type: NotificationService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentProcessingComponent, { className: "PaymentProcessingComponent", filePath: "app/modules/receipting/payment-processing/payment-processing.component.ts", lineNumber: 122 });
})();
export {
  PaymentProcessingComponent
};
//# sourceMappingURL=chunk-HW2WNA2G.js.map
