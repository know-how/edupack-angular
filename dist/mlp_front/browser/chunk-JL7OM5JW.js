import {
  parametersModuleList
} from "./chunk-AEMY43XF.js";
import {
  Router
} from "./chunk-JQSNJEU4.js";
import {
  CommonModule,
  NgForOf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/modules/parameters/parameters.component.ts
function ParametersComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275listener("click", function ParametersComponent_div_7_Template_div_click_0_listener() {
      const module_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.navigateTo(module_r2.route));
    });
    \u0275\u0275elementStart(1, "i", 5);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const module_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(module_r2.iconName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(module_r2.displayName);
  }
}
var _ParametersComponent = class _ParametersComponent {
  constructor(router) {
    this.router = router;
    this.moduleList = parametersModuleList;
  }
  navigateTo(route) {
    if (route) {
      this.router.navigate([route]);
    }
  }
};
_ParametersComponent.\u0275fac = function ParametersComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ParametersComponent)(\u0275\u0275directiveInject(Router));
};
_ParametersComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ParametersComponent, selectors: [["app-parameters"]], decls: 8, vars: 1, consts: [[1, "dashboard-container"], [1, "header-section"], [1, "quick-actions-grid"], ["class", "action-card", 3, "click", 4, "ngFor", "ngForOf"], [1, "action-card", 3, "click"], [1, "material-icons"]], template: function ParametersComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1");
    \u0275\u0275text(3, "System Parameters");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Manage system-wide configurations and reference data");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 2);
    \u0275\u0275template(7, ParametersComponent_div_7_Template, 5, 2, "div", 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx.moduleList);
  }
}, dependencies: [CommonModule, NgForOf], styles: ['\n\n.dashboard-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  height: 100%;\n  overflow-y: auto;\n}\n.dashboard-container[_ngcontent-%COMP%]   .header-section[_ngcontent-%COMP%] {\n  margin-bottom: 32px;\n}\n.dashboard-container[_ngcontent-%COMP%]   .header-section[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 600;\n  color: #1f2937;\n  margin: 0 0 8px 0;\n  font-family: "Segoe UI", sans-serif;\n}\n.dashboard-container[_ngcontent-%COMP%]   .header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #6b7280;\n  font-size: 16px;\n  margin: 0;\n}\n.dashboard-container[_ngcontent-%COMP%]   .quick-actions-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 24px;\n}\n.dashboard-container[_ngcontent-%COMP%]   .quick-actions-grid[_ngcontent-%COMP%]   .action-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.8);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  border-radius: 12px;\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 16px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);\n}\n.dashboard-container[_ngcontent-%COMP%]   .quick-actions-grid[_ngcontent-%COMP%]   .action-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 12px 20px rgba(0, 0, 0, 0.1);\n  background: rgba(255, 255, 255, 0.95);\n}\n.dashboard-container[_ngcontent-%COMP%]   .quick-actions-grid[_ngcontent-%COMP%]   .action-card[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 48px;\n  color: #3b82f6;\n}\n.dashboard-container[_ngcontent-%COMP%]   .quick-actions-grid[_ngcontent-%COMP%]   .action-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 500;\n  color: #374151;\n}\n/*# sourceMappingURL=parameters.component.css.map */'] });
var ParametersComponent = _ParametersComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParametersComponent, [{
    type: Component,
    args: [{ selector: "app-parameters", imports: [CommonModule], template: '<div class="dashboard-container">\r\n    <div class="header-section">\r\n        <h1>System Parameters</h1>\r\n        <p>Manage system-wide configurations and reference data</p>\r\n    </div>\r\n\r\n    <div class="quick-actions-grid">\r\n        <div class="action-card" *ngFor="let module of moduleList" (click)="navigateTo(module.route)">\r\n            <i class="material-icons">{{module.iconName}}</i>\r\n            <span>{{module.displayName}}</span>\r\n        </div>\r\n    </div>\r\n</div>', styles: ['/* src/app/modules/parameters/parameters.component.scss */\n.dashboard-container {\n  padding: 24px;\n  height: 100%;\n  overflow-y: auto;\n}\n.dashboard-container .header-section {\n  margin-bottom: 32px;\n}\n.dashboard-container .header-section h1 {\n  font-size: 28px;\n  font-weight: 600;\n  color: #1f2937;\n  margin: 0 0 8px 0;\n  font-family: "Segoe UI", sans-serif;\n}\n.dashboard-container .header-section p {\n  color: #6b7280;\n  font-size: 16px;\n  margin: 0;\n}\n.dashboard-container .quick-actions-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 24px;\n}\n.dashboard-container .quick-actions-grid .action-card {\n  background: rgba(255, 255, 255, 0.8);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  border-radius: 12px;\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 16px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);\n}\n.dashboard-container .quick-actions-grid .action-card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 12px 20px rgba(0, 0, 0, 0.1);\n  background: rgba(255, 255, 255, 0.95);\n}\n.dashboard-container .quick-actions-grid .action-card i {\n  font-size: 48px;\n  color: #3b82f6;\n}\n.dashboard-container .quick-actions-grid .action-card span {\n  font-size: 16px;\n  font-weight: 500;\n  color: #374151;\n}\n/*# sourceMappingURL=parameters.component.css.map */\n'] }]
  }], () => [{ type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ParametersComponent, { className: "ParametersComponent", filePath: "app/modules/parameters/parameters.component.ts", lineNumber: 12 });
})();

export {
  ParametersComponent
};
//# sourceMappingURL=chunk-JL7OM5JW.js.map
