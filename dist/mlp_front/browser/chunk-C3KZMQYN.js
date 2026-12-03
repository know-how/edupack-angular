import {
  MatSidenavContainer
} from "./chunk-U6IC3SR3.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  FormGroupDirective,
  NgControlStatusGroup,
  ReactiveFormsModule,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import "./chunk-H3WRYBJM.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/core/homefiles/job-application/job-application.component.ts
var _JobApplicationComponent = class _JobApplicationComponent {
  constructor() {
    this.modalOpen = false;
  }
  ngOnInit() {
  }
  createJobApplication() {
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_JobApplicationComponent.\u0275fac = function JobApplicationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _JobApplicationComponent)();
};
_JobApplicationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _JobApplicationComponent, selectors: [["app-job-application"]], decls: 21, vars: 2, consts: [[1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function JobApplicationComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-sidenav-container")(1, "mat-card")(2, "mat-card-header")(3, "div", 0)(4, "mat-card-title", 1);
    \u0275\u0275text(5, "Job Application");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(6, "hr");
    \u0275\u0275elementStart(7, "form", 2);
    \u0275\u0275listener("ngSubmit", function JobApplicationComponent_Template_form_ngSubmit_7_listener() {
      return ctx.createJobApplication();
    });
    \u0275\u0275element(8, "mat-card-content")(9, "hr");
    \u0275\u0275elementStart(10, "mat-card-footer")(11, "div", 3)(12, "div", 4)(13, "button", 5)(14, "span", 6);
    \u0275\u0275element(15, "i", 7);
    \u0275\u0275text(16, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 8);
    \u0275\u0275listener("click", function JobApplicationComponent_Template_button_click_17_listener() {
      return ctx.closeModal();
    });
    \u0275\u0275elementStart(18, "span", 6);
    \u0275\u0275element(19, "i", 9);
    \u0275\u0275text(20, " Cancel");
    \u0275\u0275elementEnd()()()()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275property("formGroup", ctx.jobApplicationForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", ctx.jobApplicationForm.invalid);
  }
}, dependencies: [
  MatCard,
  MatCardContent,
  MatSidenavContainer,
  ReactiveFormsModule,
  \u0275NgNoValidate,
  NgControlStatusGroup,
  FormGroupDirective,
  MatCardHeader,
  MatCardTitle,
  MatCardFooter
], encapsulation: 2 });
var JobApplicationComponent = _JobApplicationComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JobApplicationComponent, [{
    type: Component,
    args: [{ selector: "app-job-application", imports: [
      MatCard,
      MatCardContent,
      MatSidenavContainer,
      ReactiveFormsModule,
      MatCardHeader,
      MatCardTitle,
      MatCardFooter
    ], template: '<mat-sidenav-container >\r\n  <mat-card>\r\n    <mat-card-header>\r\n      <div class="mat-mdc-card-header-text">\r\n        <mat-card-title class="mat-mdc-card-title m-b-0">Job Application</mat-card-title>\r\n      </div>\r\n    </mat-card-header>\r\n    <hr>\r\n    <form [formGroup]="jobApplicationForm" (ngSubmit)="createJobApplication()">\r\n      <mat-card-content >\r\n\r\n      </mat-card-content>\r\n      <hr>\r\n      <mat-card-footer>\r\n        <div class="row justify-content-end">\r\n          <div class="col-sm-12">\r\n            <button type="submit" [disabled]="jobApplicationForm.invalid" color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">\r\n              <span class="mdc-button__label"><i class="ti-save"></i> Save</span>\r\n            </button>\r\n            <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">\r\n              <span class="mdc-button__label"><i class="ti-close"></i> Cancel</span>\r\n            </button>\r\n          </div>\r\n        </div>\r\n      </mat-card-footer>\r\n    </form>\r\n  </mat-card>\r\n</mat-sidenav-container>\r\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(JobApplicationComponent, { className: "JobApplicationComponent", filePath: "app/core/homefiles/job-application/job-application.component.ts", lineNumber: 25 });
})();
export {
  JobApplicationComponent
};
//# sourceMappingURL=chunk-C3KZMQYN.js.map
