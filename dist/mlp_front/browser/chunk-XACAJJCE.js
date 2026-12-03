import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-4TVPANBN.js";
import {
  MatButton
} from "./chunk-XWLJ6UHY.js";
import {
  Component,
  Inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";

// src/app/utilities/components/confirmation-dialog/confirmation-dialog.component.ts
var _ConfirmationDialogComponent = class _ConfirmationDialogComponent {
  constructor(dialogRef, data) {
    this.dialogRef = dialogRef;
    this.data = data;
  }
  onConfirm() {
    this.dialogRef.close(true);
  }
  onCancel() {
    this.dialogRef.close(false);
  }
};
_ConfirmationDialogComponent.\u0275fac = function ConfirmationDialogComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ConfirmationDialogComponent)(\u0275\u0275directiveInject(MatDialogRef), \u0275\u0275directiveInject(MAT_DIALOG_DATA));
};
_ConfirmationDialogComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConfirmationDialogComponent, selectors: [["app-confirmation-dialog"]], decls: 13, vars: 4, consts: [["mat-dialog-title", ""], [1, "mat-typography"], ["align", "end"], ["mat-raised-button", "", "color", "primary", 3, "click"], [1, "delete"], ["mat-button", "", "mat-dialog-close", "", 3, "click"], [1, "ti-close"]], template: function ConfirmationDialogComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 0);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "hr");
    \u0275\u0275elementStart(3, "mat-dialog-content", 1)(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-dialog-actions", 2)(7, "button", 3);
    \u0275\u0275listener("click", function ConfirmationDialogComponent_Template_button_click_7_listener() {
      return ctx.onConfirm();
    });
    \u0275\u0275element(8, "i", 4);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 5);
    \u0275\u0275listener("click", function ConfirmationDialogComponent_Template_button_click_10_listener() {
      return ctx.onCancel();
    });
    \u0275\u0275element(11, "i", 6);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx.data.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.data.message);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx.data.confirmButtonText);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx.data.cancelButtonText);
  }
}, dependencies: [
  MatDialogContent,
  MatDialogActions,
  MatButton,
  MatDialogClose,
  MatDialogTitle
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n/*# sourceMappingURL=confirmation-dialog.component.css.map */"] });
var ConfirmationDialogComponent = _ConfirmationDialogComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConfirmationDialogComponent, [{
    type: Component,
    args: [{ selector: "app-confirmation-dialog", imports: [
      MatDialogContent,
      MatDialogActions,
      MatButton,
      MatDialogClose,
      MatDialogTitle
    ], template: '<h2 mat-dialog-title>{{data.title}}</h2>\r\n<hr>\r\n<mat-dialog-content class="mat-typography">\r\n  <p>{{data.message}}</p>\r\n</mat-dialog-content>\r\n<mat-dialog-actions align="end">\r\n  <button mat-raised-button color="primary" (click)="onConfirm()"><i class="delete"></i> {{data.confirmButtonText}}</button>\r\n  <button mat-button mat-dialog-close (click)="onCancel()"><i class="ti-close"></i> {{data.cancelButtonText}}</button>\r\n</mat-dialog-actions>\r\n', styles: ["/* src/app/utilities/components/confirmation-dialog/confirmation-dialog.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n/*# sourceMappingURL=confirmation-dialog.component.css.map */\n"] }]
  }], () => [{ type: MatDialogRef }, { type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConfirmationDialogComponent, { className: "ConfirmationDialogComponent", filePath: "app/utilities/components/confirmation-dialog/confirmation-dialog.component.ts", lineNumber: 24 });
})();

export {
  ConfirmationDialogComponent
};
//# sourceMappingURL=chunk-XACAJJCE.js.map
