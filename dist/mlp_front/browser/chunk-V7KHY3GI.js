import {
  WindowService
} from "./chunk-OJZYU3MB.js";
import {
  CommonModule,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  Input,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/core/layout/window/content-placeholder/content-placeholder.component.ts
function ContentPlaceholderComponent_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p")(1, "small");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Window ID: ", ctx_r0.windowId);
  }
}
function ContentPlaceholderComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "div", 6);
    \u0275\u0275text(2, " Loading... ");
    \u0275\u0275elementEnd();
  }
}
var _ContentPlaceholderComponent = class _ContentPlaceholderComponent {
  constructor() {
    this.moduleName = "";
    this.route = "";
    this.windowService = inject(WindowService);
    this.loading = false;
  }
  simulateLoad() {
    this.loading = true;
    setTimeout(() => this.loading = false, 2e3);
  }
  openSubWindow() {
    if (!this.windowId) {
      console.warn("No parent window ID provided");
      return;
    }
    this.windowService.openModal(_ContentPlaceholderComponent, this.windowId, {
      title: `${this.moduleName} - Edit Dialog`,
      icon: "edit",
      width: 500,
      height: 350,
      inputs: {
        moduleName: `${this.moduleName} (Modal)`,
        route: `${this.route}/edit`,
        windowId: void 0
        // Don't allow nested modals for this demo
      }
    });
  }
};
_ContentPlaceholderComponent.\u0275fac = function ContentPlaceholderComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ContentPlaceholderComponent)();
};
_ContentPlaceholderComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContentPlaceholderComponent, selectors: [["app-content-placeholder"]], inputs: { moduleName: "moduleName", route: "route", windowId: "windowId" }, decls: 16, vars: 4, consts: [[1, "placeholder-container"], [1, "info-box"], [4, "ngIf"], [1, "action-btn", 3, "click"], ["class", "loading-Sim", 4, "ngIf"], [1, "loading-Sim"], [1, "spinner"]], template: function ContentPlaceholderComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "This module is running in a Window container.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Route: ");
    \u0275\u0275elementStart(8, "code");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, ContentPlaceholderComponent_p_10_Template, 3, 1, "p", 2);
    \u0275\u0275elementStart(11, "button", 3);
    \u0275\u0275listener("click", function ContentPlaceholderComponent_Template_button_click_11_listener() {
      return ctx.simulateLoad();
    });
    \u0275\u0275text(12, "Load Data");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 3);
    \u0275\u0275listener("click", function ContentPlaceholderComponent_Template_button_click_13_listener() {
      return ctx.openSubWindow();
    });
    \u0275\u0275text(14, "Open Modal Dialog");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(15, ContentPlaceholderComponent_div_15_Template, 3, 0, "div", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.moduleName);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx.route);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.windowId);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx.loading);
  }
}, dependencies: [CommonModule, NgIf], styles: ["\n\n.placeholder-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  height: 100%;\n  background: #f8fafc;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.info-box[_ngcontent-%COMP%] {\n  text-align: center;\n  background: white;\n  padding: 32px;\n  border-radius: 12px;\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);\n  max-width: 400px;\n}\nh2[_ngcontent-%COMP%] {\n  margin-top: 0;\n  color: #1e293b;\n}\ncode[_ngcontent-%COMP%] {\n  background: #e2e8f0;\n  padding: 2px 6px;\n  border-radius: 4px;\n  font-family: monospace;\n}\nsmall[_ngcontent-%COMP%] {\n  color: #64748b;\n}\n.action-btn[_ngcontent-%COMP%] {\n  margin: 8px;\n  padding: 8px 16px;\n  background: #3b82f6;\n  color: white;\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n}\n.action-btn[_ngcontent-%COMP%]:hover {\n  background: #2563eb;\n}\n.loading-Sim[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  border: 2px solid #cbd5e1;\n  border-top-color: #3b82f6;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=content-placeholder.component.css.map */"] });
var ContentPlaceholderComponent = _ContentPlaceholderComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContentPlaceholderComponent, [{
    type: Component,
    args: [{ selector: "app-content-placeholder", standalone: true, imports: [CommonModule], template: `
    <div class="placeholder-container">
        <div class="info-box">
            <h2>{{ moduleName }}</h2>
            <p>This module is running in a Window container.</p>
            <p>Route: <code>{{ route }}</code></p>
            <p *ngIf="windowId"><small>Window ID: {{ windowId }}</small></p>
            
            <button class="action-btn" (click)="simulateLoad()">Load Data</button>
            <button class="action-btn" (click)="openSubWindow()">Open Modal Dialog</button>
        </div>
        
        <div class="loading-Sim" *ngIf="loading">
            <div class="spinner"></div> Loading...
        </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;aea2d02aa413e43c0217c0ea9e478993fe93ee6d5736091315733719c3547cf1;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/layout/window/content-placeholder/content-placeholder.component.ts */\n.placeholder-container {\n  padding: 24px;\n  height: 100%;\n  background: #f8fafc;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.info-box {\n  text-align: center;\n  background: white;\n  padding: 32px;\n  border-radius: 12px;\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);\n  max-width: 400px;\n}\nh2 {\n  margin-top: 0;\n  color: #1e293b;\n}\ncode {\n  background: #e2e8f0;\n  padding: 2px 6px;\n  border-radius: 4px;\n  font-family: monospace;\n}\nsmall {\n  color: #64748b;\n}\n.action-btn {\n  margin: 8px;\n  padding: 8px 16px;\n  background: #3b82f6;\n  color: white;\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n}\n.action-btn:hover {\n  background: #2563eb;\n}\n.loading-Sim {\n  margin-top: 20px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.spinner {\n  width: 16px;\n  height: 16px;\n  border: 2px solid #cbd5e1;\n  border-top-color: #3b82f6;\n  border-radius: 50%;\n  animation: spin 1s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=content-placeholder.component.css.map */\n"] }]
  }], null, { moduleName: [{
    type: Input
  }], route: [{
    type: Input
  }], windowId: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContentPlaceholderComponent, { className: "ContentPlaceholderComponent", filePath: "app/core/layout/window/content-placeholder/content-placeholder.component.ts", lineNumber: 68 });
})();
export {
  ContentPlaceholderComponent
};
//# sourceMappingURL=chunk-V7KHY3GI.js.map
