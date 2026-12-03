import {
  MatButton
} from "./chunk-XWLJ6UHY.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import "./chunk-H3WRYBJM.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/utilities/components/error-pages/error500/error500.component.ts
var _Error500Component = class _Error500Component {
  // No longer need to inject Location service in the constructor
  constructor() {
  }
  /**
   * Tries to navigate to the previous page using the browser's History API.
   * If there's no previous page in the history, it reloads the current page.
   */
  tryAgain() {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.reload();
    }
  }
};
_Error500Component.\u0275fac = function Error500Component_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Error500Component)();
};
_Error500Component.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Error500Component, selectors: [["app-error500"]], decls: 11, vars: 0, consts: [[1, "error-wrapper"], [1, "error-container", "glass-container"], [1, "error-icon"], [1, "ti-pulse"], [1, "error-title"], [1, "error-message"], ["mat-flat-button", "", "color", "primary", 1, "action-btn", 3, "click"], [1, "ti-reload"]], template: function Error500Component_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
    \u0275\u0275element(3, "i", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h1", 4);
    \u0275\u0275text(5, "Internal Server Error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 5);
    \u0275\u0275text(7, " Sorry, something went wrong on our end. We've been notified and are working to fix it. Please try again in a few moments. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 6);
    \u0275\u0275listener("click", function Error500Component_Template_button_click_8_listener() {
      return ctx.tryAgain();
    });
    \u0275\u0275element(9, "i", 7);
    \u0275\u0275text(10, " Try Again ");
    \u0275\u0275elementEnd()()();
  }
}, dependencies: [MatButton], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  --primary-color: var(--primary);\n  --error-color: var(--corp-red);\n  --light-text-color: var(--light-text);\n  --muted-text-color: var(--muted-text);\n}\n@keyframes _ngcontent-%COMP%_fade-in-scale-up {\n  from {\n    opacity: 0;\n    transform: scale(0.9);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse-icon {\n}\n.error-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  padding: 2rem;\n}\n.error-container[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 4rem;\n  max-width: 600px;\n  animation: _ngcontent-%COMP%_fade-in-scale-up 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;\n}\n.error-icon[_ngcontent-%COMP%] {\n  font-size: 6rem;\n  line-height: 1;\n  color: var(--error-color);\n  margin-bottom: 2rem;\n  animation: _ngcontent-%COMP%_pulse-icon 3s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_pulse-icon {\n  0% {\n    transform: scale(1);\n    opacity: 0.7;\n    text-shadow: 0 0 5px rgba(216, 26, 33, 0.4);\n  }\n  50% {\n    transform: scale(1.05);\n    opacity: 1;\n    text-shadow: 0 0 20px rgba(216, 26, 33, 0.8);\n  }\n  100% {\n    transform: scale(1);\n    opacity: 0.7;\n    text-shadow: 0 0 5px rgba(216, 26, 33, 0.4);\n  }\n}\n.error-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  padding: 2rem;\n}\n.error-container[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 4rem;\n  max-width: 600px;\n}\n.error-icon[_ngcontent-%COMP%] {\n  font-size: 6rem;\n  line-height: 1;\n  color: var(--error-color);\n  margin-bottom: 2rem;\n  animation: _ngcontent-%COMP%_pulse-icon 3s ease-in-out infinite;\n}\n.error-title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 600;\n  margin: 0;\n  color: var(--light-text-color);\n}\n.error-message[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: var(--muted-text-color);\n  max-width: 450px;\n  margin: 1rem auto 2.5rem;\n}\n.action-btn[_ngcontent-%COMP%] {\n  padding: 12px 32px !important;\n  font-size: 1rem !important;\n}\n/*# sourceMappingURL=error500.component.css.map */"] });
var Error500Component = _Error500Component;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Error500Component, [{
    type: Component,
    args: [{ selector: "app-error500", imports: [
      MatButton
    ], template: `<div class="error-wrapper">\r
  <div class="error-container glass-container">\r
    <div class="error-icon">\r
      <i class="ti-pulse"></i>\r
    </div>\r
    <h1 class="error-title">Internal Server Error</h1>\r
    <p class="error-message">\r
      Sorry, something went wrong on our end. We've been notified and are working to fix it. Please try again in a few moments.\r
    </p>\r
    <button mat-flat-button color="primary" class="action-btn" (click)="tryAgain()">\r
      <i class="ti-reload"></i> Try Again\r
    </button>\r
  </div>\r
</div>\r
`, styles: ["/* src/app/utilities/components/error-pages/error500/error500.component.scss */\n:host {\n  display: block;\n  --primary-color: var(--primary);\n  --error-color: var(--corp-red);\n  --light-text-color: var(--light-text);\n  --muted-text-color: var(--muted-text);\n}\n@keyframes fade-in-scale-up {\n  from {\n    opacity: 0;\n    transform: scale(0.9);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes pulse-icon {\n}\n.error-wrapper {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  padding: 2rem;\n}\n.error-container {\n  text-align: center;\n  padding: 3rem 4rem;\n  max-width: 600px;\n  animation: fade-in-scale-up 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;\n}\n.error-icon {\n  font-size: 6rem;\n  line-height: 1;\n  color: var(--error-color);\n  margin-bottom: 2rem;\n  animation: pulse-icon 3s ease-in-out infinite;\n}\n@keyframes pulse-icon {\n  0% {\n    transform: scale(1);\n    opacity: 0.7;\n    text-shadow: 0 0 5px rgba(216, 26, 33, 0.4);\n  }\n  50% {\n    transform: scale(1.05);\n    opacity: 1;\n    text-shadow: 0 0 20px rgba(216, 26, 33, 0.8);\n  }\n  100% {\n    transform: scale(1);\n    opacity: 0.7;\n    text-shadow: 0 0 5px rgba(216, 26, 33, 0.4);\n  }\n}\n.error-wrapper {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  padding: 2rem;\n}\n.error-container {\n  text-align: center;\n  padding: 3rem 4rem;\n  max-width: 600px;\n}\n.error-icon {\n  font-size: 6rem;\n  line-height: 1;\n  color: var(--error-color);\n  margin-bottom: 2rem;\n  animation: pulse-icon 3s ease-in-out infinite;\n}\n.error-title {\n  font-size: 2rem;\n  font-weight: 600;\n  margin: 0;\n  color: var(--light-text-color);\n}\n.error-message {\n  font-size: 1.1rem;\n  color: var(--muted-text-color);\n  max-width: 450px;\n  margin: 1rem auto 2.5rem;\n}\n.action-btn {\n  padding: 12px 32px !important;\n  font-size: 1rem !important;\n}\n/*# sourceMappingURL=error500.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Error500Component, { className: "Error500Component", filePath: "app/utilities/components/error-pages/error500/error500.component.ts", lineNumber: 12 });
})();
export {
  Error500Component
};
//# sourceMappingURL=chunk-S72A55VN.js.map
