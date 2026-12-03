import {
  RouterLink
} from "./chunk-JQSNJEU4.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";

// src/app/utilities/components/error-pages/error404/error404.component.ts
var _Error404Component = class _Error404Component {
};
_Error404Component.\u0275fac = function Error404Component_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Error404Component)();
};
_Error404Component.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Error404Component, selectors: [["app-error404"]], decls: 16, vars: 0, consts: [[1, "error-wrapper"], [1, "error-container", "glass-container"], [1, "error-code"], [1, "animated-zero"], [1, "error-title"], [1, "error-message"], ["routerLink", "/home", "mat-flat-button", "", "color", "primary", 1, "return-home-btn"], [1, "ti-home"]], template: function Error404Component_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span");
    \u0275\u0275text(4, "4");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 3);
    \u0275\u0275text(6, "0");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "4");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "h1", 4);
    \u0275\u0275text(10, "Page Not Found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 5);
    \u0275\u0275text(12, " Oops! The page you are looking for does not exist. It might have been moved or deleted. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "a", 6);
    \u0275\u0275element(14, "i", 7);
    \u0275\u0275text(15, " Return to Homepage ");
    \u0275\u0275elementEnd()()();
  }
}, dependencies: [RouterLink], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  --primary-color: var(--primary);\n  --accent-color: var(--accent);\n  --light-text-color: var(--light-text);\n  --muted-text-color: var(--muted-text);\n}\n@keyframes _ngcontent-%COMP%_fade-in-scale-up {\n  from {\n    opacity: 0;\n    transform: scale(0.9);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_float {\n  0% {\n    transform: translateY(0px);\n  }\n  50% {\n    transform: translateY(-15px);\n  }\n  100% {\n    transform: translateY(0px);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse-zero {\n  0% {\n    transform: scale(1);\n    text-shadow: 0 0 5px rgba(255, 210, 0, 0.3);\n  }\n  50% {\n    transform: scale(1.1);\n    text-shadow: 0 0 25px rgba(255, 210, 0, 0.7);\n  }\n  100% {\n    transform: scale(1);\n    text-shadow: 0 0 5px rgba(255, 210, 0, 0.3);\n  }\n}\n.error-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  padding: 2rem;\n}\n.error-container[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 4rem;\n  max-width: 600px;\n  animation: _ngcontent-%COMP%_fade-in-scale-up 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) forwards, _ngcontent-%COMP%_float 6s ease-in-out 0.6s infinite;\n}\n@keyframes _ngcontent-%COMP%_float {\n  0% {\n    transform: translateY(0px);\n  }\n  50% {\n    transform: translateY(-15px);\n  }\n  100% {\n    transform: translateY(0px);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse-zero {\n  0% {\n    transform: scale(1);\n    text-shadow: 0 0 5px rgba(255, 210, 0, 0.3);\n  }\n  50% {\n    transform: scale(1.1);\n    text-shadow: 0 0 25px rgba(255, 210, 0, 0.7);\n  }\n  100% {\n    transform: scale(1);\n    text-shadow: 0 0 5px rgba(255, 210, 0, 0.3);\n  }\n}\n.error-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  padding: 2rem;\n}\n.error-container[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 4rem;\n  max-width: 600px;\n  animation: _ngcontent-%COMP%_float 6s ease-in-out infinite;\n}\n.error-code[_ngcontent-%COMP%] {\n  font-size: clamp(8rem, 25vw, 12rem);\n  font-weight: 700;\n  line-height: 1;\n  color: var(--light-text-color);\n  margin-bottom: 1rem;\n  display: flex;\n  justify-content: center;\n}\n.error-code[_ngcontent-%COMP%]   .animated-zero[_ngcontent-%COMP%] {\n  color: var(--accent-color);\n  animation: _ngcontent-%COMP%_pulse-zero 4s ease-in-out infinite;\n}\n.error-title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 600;\n  margin: 0;\n  color: var(--light-text-color);\n}\n.error-message[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: var(--muted-text-color);\n  margin: 1rem 0 2.5rem;\n  max-width: 400px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.return-home-btn[_ngcontent-%COMP%] {\n  padding: 12px 32px !important;\n  font-size: 1rem !important;\n}\n/*# sourceMappingURL=error404.component.css.map */"] });
var Error404Component = _Error404Component;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Error404Component, [{
    type: Component,
    args: [{ selector: "app-error404", imports: [
      RouterLink
    ], template: '<div class="error-wrapper">\r\n  <div class="error-container glass-container">\r\n    <div class="error-code">\r\n      <span>4</span>\r\n      <span class="animated-zero">0</span>\r\n      <span>4</span>\r\n    </div>\r\n    <h1 class="error-title">Page Not Found</h1>\r\n    <p class="error-message">\r\n      Oops! The page you are looking for does not exist. It might have been moved or deleted.\r\n    </p>\r\n    <a routerLink="/home" mat-flat-button color="primary" class="return-home-btn">\r\n      <i class="ti-home"></i> Return to Homepage\r\n    </a>\r\n  </div>\r\n</div>\r\n', styles: ["/* src/app/utilities/components/error-pages/error404/error404.component.scss */\n:host {\n  display: block;\n  --primary-color: var(--primary);\n  --accent-color: var(--accent);\n  --light-text-color: var(--light-text);\n  --muted-text-color: var(--muted-text);\n}\n@keyframes fade-in-scale-up {\n  from {\n    opacity: 0;\n    transform: scale(0.9);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes float {\n  0% {\n    transform: translateY(0px);\n  }\n  50% {\n    transform: translateY(-15px);\n  }\n  100% {\n    transform: translateY(0px);\n  }\n}\n@keyframes pulse-zero {\n  0% {\n    transform: scale(1);\n    text-shadow: 0 0 5px rgba(255, 210, 0, 0.3);\n  }\n  50% {\n    transform: scale(1.1);\n    text-shadow: 0 0 25px rgba(255, 210, 0, 0.7);\n  }\n  100% {\n    transform: scale(1);\n    text-shadow: 0 0 5px rgba(255, 210, 0, 0.3);\n  }\n}\n.error-wrapper {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  padding: 2rem;\n}\n.error-container {\n  text-align: center;\n  padding: 3rem 4rem;\n  max-width: 600px;\n  animation: fade-in-scale-up 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) forwards, float 6s ease-in-out 0.6s infinite;\n}\n@keyframes float {\n  0% {\n    transform: translateY(0px);\n  }\n  50% {\n    transform: translateY(-15px);\n  }\n  100% {\n    transform: translateY(0px);\n  }\n}\n@keyframes pulse-zero {\n  0% {\n    transform: scale(1);\n    text-shadow: 0 0 5px rgba(255, 210, 0, 0.3);\n  }\n  50% {\n    transform: scale(1.1);\n    text-shadow: 0 0 25px rgba(255, 210, 0, 0.7);\n  }\n  100% {\n    transform: scale(1);\n    text-shadow: 0 0 5px rgba(255, 210, 0, 0.3);\n  }\n}\n.error-wrapper {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  padding: 2rem;\n}\n.error-container {\n  text-align: center;\n  padding: 3rem 4rem;\n  max-width: 600px;\n  animation: float 6s ease-in-out infinite;\n}\n.error-code {\n  font-size: clamp(8rem, 25vw, 12rem);\n  font-weight: 700;\n  line-height: 1;\n  color: var(--light-text-color);\n  margin-bottom: 1rem;\n  display: flex;\n  justify-content: center;\n}\n.error-code .animated-zero {\n  color: var(--accent-color);\n  animation: pulse-zero 4s ease-in-out infinite;\n}\n.error-title {\n  font-size: 2rem;\n  font-weight: 600;\n  margin: 0;\n  color: var(--light-text-color);\n}\n.error-message {\n  font-size: 1.1rem;\n  color: var(--muted-text-color);\n  margin: 1rem 0 2.5rem;\n  max-width: 400px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.return-home-btn {\n  padding: 12px 32px !important;\n  font-size: 1rem !important;\n}\n/*# sourceMappingURL=error404.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Error404Component, { className: "Error404Component", filePath: "app/utilities/components/error-pages/error404/error404.component.ts", lineNumber: 12 });
})();

export {
  Error404Component
};
//# sourceMappingURL=chunk-SUWHPCMW.js.map
