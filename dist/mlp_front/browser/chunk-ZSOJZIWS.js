import {
  TranslateModule,
  TranslatePipe,
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle
} from "./chunk-4TVPANBN.js";
import {
  MatButton,
  MatIconButton
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon
} from "./chunk-O6HBRCDL.js";
import {
  Component,
  Inject,
  Input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import {
  __objRest,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/utilities/components/confirmation-modal/confirmation-modal.component.ts
var _ConfirmationModalComponent = class _ConfirmationModalComponent {
  constructor(translateSvc, data) {
    this.translateSvc = translateSvc;
    this.data = data;
  }
  ngOnInit() {
    this.header = this.data?.header || this.translateSvc.instant("modal.logoutConfirm");
    this.message = this.data?.message;
  }
};
_ConfirmationModalComponent.\u0275fac = function ConfirmationModalComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ConfirmationModalComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(MAT_DIALOG_DATA));
};
_ConfirmationModalComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConfirmationModalComponent, selectors: [["app-confirmation-modal"]], decls: 17, vars: 13, consts: [["fxLayout", "row", "fxLayoutAlign", "space-between center", "fxLayoutGap", "1rem"], ["mat-dialog-title", ""], ["mat-icon-button", "", "aria-label", "Icon for close dialog", "type", "button", "mat-dialog-close", ""], [1, "md-18"], [2, "white-space", "pre-line"], ["align", "end"], ["mat-button", "", "mat-dialog-close", ""], ["mat-raised-button", "", "color", "primary", 3, "mat-dialog-close"]], template: function ConfirmationModalComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 2)(5, "mat-icon", 3);
    \u0275\u0275text(6, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "mat-dialog-content", 4);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-dialog-actions", 5)(11, "button", 6);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 7);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 5, ctx.header));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 7, ctx.message));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 9, "modal.no"));
    \u0275\u0275advance(2);
    \u0275\u0275property("mat-dialog-close", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 11, "modal.yes"));
  }
}, dependencies: [
  TranslateModule,
  MatDialogTitle,
  MatIconButton,
  MatIcon,
  MatDialogContent,
  MatDialogActions,
  MatButton,
  MatDialogClose,
  TranslatePipe
], encapsulation: 2 });
var ConfirmationModalComponent = _ConfirmationModalComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConfirmationModalComponent, [{
    type: Component,
    args: [{ selector: "app-confirmation-modal", imports: [
      TranslateModule,
      MatDialogTitle,
      MatIconButton,
      MatIcon,
      MatDialogContent,
      MatDialogActions,
      MatButton,
      MatDialogClose
    ], template: `<div fxLayout="row" fxLayoutAlign="space-between center" fxLayoutGap="1rem">
  <h2 mat-dialog-title>{{ header | translate }}</h2>
  <button mat-icon-button aria-label="Icon for close dialog" type="button" mat-dialog-close>
    <mat-icon class="md-18">close</mat-icon>
  </button>
</div>

<mat-dialog-content style="white-space: pre-line">{{ message | translate }}</mat-dialog-content>

<mat-dialog-actions align="end">
  <button mat-button mat-dialog-close>{{ 'modal.no' | translate }}</button>

  <button mat-raised-button color="primary" [mat-dialog-close]="true">{{ 'modal.yes' | translate }}</button>
</mat-dialog-actions>
` }]
  }], () => [{ type: TranslateService }, { type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConfirmationModalComponent, { className: "ConfirmationModalComponent", filePath: "app/utilities/components/confirmation-modal/confirmation-modal.component.ts", lineNumber: 28 });
})();

// src/app/utilities/components/aproval-modal/aproval-modal.component.ts
var _AprovalModalComponent = class _AprovalModalComponent {
  constructor() {
    this.columnHeaders = [];
  }
};
_AprovalModalComponent.\u0275fac = function AprovalModalComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AprovalModalComponent)();
};
_AprovalModalComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AprovalModalComponent, selectors: [["app-aproval-modal"]], inputs: { columnHeaders: "columnHeaders" }, decls: 2, vars: 0, template: function AprovalModalComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p");
    \u0275\u0275text(1, "aproval-modal works!");
    \u0275\u0275domElementEnd();
  }
}, encapsulation: 2 });
var AprovalModalComponent = _AprovalModalComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AprovalModalComponent, [{
    type: Component,
    args: [{ selector: "app-aproval-modal", imports: [], template: "<p>aproval-modal works!</p>\r\n" }]
  }], null, { columnHeaders: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AprovalModalComponent, { className: "AprovalModalComponent", filePath: "app/utilities/components/aproval-modal/aproval-modal.component.ts", lineNumber: 10 });
})();

// src/app/utilities/components/aproval-stage-history-modal/aproval-stage-history-modal.component.ts
var _AprovalStageHistoryModalComponent = class _AprovalStageHistoryModalComponent {
  constructor() {
    this.columnHeaders = [];
  }
};
_AprovalStageHistoryModalComponent.\u0275fac = function AprovalStageHistoryModalComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AprovalStageHistoryModalComponent)();
};
_AprovalStageHistoryModalComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AprovalStageHistoryModalComponent, selectors: [["app-aproval-stage-history-modal"]], inputs: { columnHeaders: "columnHeaders" }, decls: 2, vars: 0, template: function AprovalStageHistoryModalComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p");
    \u0275\u0275text(1, "aproval-stage-history-modal works!");
    \u0275\u0275domElementEnd();
  }
}, encapsulation: 2 });
var AprovalStageHistoryModalComponent = _AprovalStageHistoryModalComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AprovalStageHistoryModalComponent, [{
    type: Component,
    args: [{ selector: "app-aproval-stage-history-modal", imports: [], template: "<p>aproval-stage-history-modal works!</p>\r\n" }]
  }], null, { columnHeaders: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AprovalStageHistoryModalComponent, { className: "AprovalStageHistoryModalComponent", filePath: "app/utilities/components/aproval-stage-history-modal/aproval-stage-history-modal.component.ts", lineNumber: 10 });
})();

// src/app/utilities/validator/Validators.ts
function greaterThanZeroValidator() {
  return (control) => {
    const value = control.value;
    if (value === null || value === void 0 || value === "") {
      return null;
    }
    return Number(value) > 0 ? null : { notGreaterThanZero: true };
  };
}
function maxGreaterThanMinValidator(minControlName, maxControlName) {
  return (group) => {
    const minControl = group.get(minControlName);
    const maxControl = group.get(maxControlName);
    if (!minControl || !maxControl || !minControl.value || !maxControl.value) {
      return null;
    }
    const minValue = Number(minControl.value);
    const maxValue = Number(maxControl.value);
    if (isNaN(minValue) || isNaN(maxValue)) {
      return null;
    }
    if (maxValue <= minValue) {
      maxControl.setErrors({ maxNotGreaterThanMin: true });
      return { maxNotGreaterThanMin: true };
    } else {
      if (maxControl.hasError("maxNotGreaterThanMin")) {
        const _a = maxControl.errors, { maxNotGreaterThanMin } = _a, otherErrors = __objRest(_a, ["maxNotGreaterThanMin"]);
        maxControl.setErrors(Object.keys(otherErrors).length > 0 ? otherErrors : null);
      }
      return null;
    }
  };
}
function endDateGreaterThanStartDateValidator(startDateControlName, endDateControlName) {
  return (group) => {
    const startDateControl = group.get(startDateControlName);
    const endDateControl = group.get(endDateControlName);
    if (!startDateControl || !endDateControl || startDateControl.value === null || startDateControl.value === void 0 || endDateControl.value === null || endDateControl.value === void 0) {
      return null;
    }
    const startDate = new Date(startDateControl.value);
    const endDate = new Date(endDateControl.value);
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      return null;
    }
    if (endDate <= startDate) {
      endDateControl.setErrors(__spreadValues({ endDateNotGreaterThanStartDate: true }, endDateControl.errors));
      return { endDateNotGreaterThanStartDate: true };
    } else {
      if (endDateControl.hasError("endDateNotGreaterThanStartDate")) {
        const _a = endDateControl.errors, { endDateNotGreaterThanStartDate } = _a, otherErrors = __objRest(_a, ["endDateNotGreaterThanStartDate"]);
        endDateControl.setErrors(Object.keys(otherErrors).length > 0 ? otherErrors : null);
      }
      return null;
    }
  };
}

export {
  greaterThanZeroValidator,
  maxGreaterThanMinValidator,
  endDateGreaterThanStartDateValidator
};
//# sourceMappingURL=chunk-ZSOJZIWS.js.map
