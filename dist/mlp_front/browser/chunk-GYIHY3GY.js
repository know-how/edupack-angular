import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";

// src/app/shared/ui/empty-state/empty-state.component.ts
function EmptyStateComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.message);
  }
}
function EmptyStateComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 5);
    \u0275\u0275domListener("click", function EmptyStateComponent_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.action.emit());
    });
    \u0275\u0275domElement(1, "i", 6);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.actionLabel, " ");
  }
}
var _EmptyStateComponent = class _EmptyStateComponent {
  constructor() {
    this.icon = "ti-inbox";
    this.title = "Nothing here yet";
    this.message = "";
    this.actionLabel = "";
    this.action = new EventEmitter();
  }
};
_EmptyStateComponent.\u0275fac = function EmptyStateComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _EmptyStateComponent)();
};
_EmptyStateComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmptyStateComponent, selectors: [["app-empty-state"]], inputs: { icon: "icon", title: "title", message: "message", actionLabel: "actionLabel" }, outputs: { action: "action" }, decls: 7, vars: 6, consts: [["role", "status", 1, "empty-state"], ["aria-hidden", "true", 1, "empty-icon"], [1, "empty-title"], [1, "empty-message"], ["type", "button", 1, "empty-action"], ["type", "button", 1, "empty-action", 3, "click"], ["aria-hidden", "true", 1, "ti-plus"]], template: function EmptyStateComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1);
    \u0275\u0275domElement(2, "i");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "h3", 2);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(5, EmptyStateComponent_Conditional_5_Template, 2, 1, "p", 3);
    \u0275\u0275conditionalCreate(6, EmptyStateComponent_Conditional_6_Template, 3, 1, "button", 4);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", ctx.title);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.message ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.actionLabel ? 6 : -1);
  }
}, dependencies: [CommonModule], styles: ["\n\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 48px 24px;\n  text-align: center;\n}\n.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 64px;\n  height: 64px;\n  border-radius: 16px;\n  font-size: 26px;\n  color: var(--accent-primary, #0078d4);\n  background: rgba(0, 120, 212, 0.08);\n  border: 1px solid rgba(0, 120, 212, 0.18);\n}\n.empty-state[_ngcontent-%COMP%]   .empty-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--text-primary, #111827);\n}\n.empty-state[_ngcontent-%COMP%]   .empty-message[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 360px;\n  font-size: 13px;\n  line-height: 1.5;\n  color: var(--text-secondary, #4b5563);\n}\n.empty-state[_ngcontent-%COMP%]   .empty-action[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border: none;\n  border-radius: var(--radius-sm, 8px);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  color: #ffffff;\n  background: var(--grad-primary, linear-gradient(135deg, #0078d4 0%, #005a9e 100%));\n  cursor: pointer;\n  transition:\n    transform var(--dur-fast, 120ms) ease,\n    box-shadow var(--dur-med, 200ms) ease,\n    filter var(--dur-fast, 120ms) ease;\n}\n.empty-state[_ngcontent-%COMP%]   .empty-action[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  filter: brightness(1.08);\n  box-shadow: 0 4px 12px rgba(0, 103, 192, 0.25);\n}\n.empty-state[_ngcontent-%COMP%]   .empty-action[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--accent-primary, #0078d4);\n  outline-offset: 2px;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   .empty-title[_ngcontent-%COMP%] {\n  color: #f5f7fa;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   .empty-message[_ngcontent-%COMP%] {\n  color: #8fa3bd;\n}\n@media (prefers-reduced-motion: reduce) {\n  .empty-state[_ngcontent-%COMP%]   .empty-action[_ngcontent-%COMP%] {\n    transition: none;\n  }\n  .empty-state[_ngcontent-%COMP%]   .empty-action[_ngcontent-%COMP%]:hover {\n    transform: none;\n  }\n}\n/*# sourceMappingURL=empty-state.component.css.map */"] });
var EmptyStateComponent = _EmptyStateComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmptyStateComponent, [{
    type: Component,
    args: [{ selector: "app-empty-state", standalone: true, imports: [CommonModule], template: `
    <div class="empty-state" role="status" [attr.aria-label]="title">
      <div class="empty-icon" aria-hidden="true">
        <i class="{{ icon }}"></i>
      </div>
      <h3 class="empty-title">{{ title }}</h3>
      @if (message) {
        <p class="empty-message">{{ message }}</p>
      }
      @if (actionLabel) {
        <button type="button" class="empty-action" (click)="action.emit()">
          <i class="ti-plus" aria-hidden="true"></i> {{ actionLabel }}
        </button>
      }
    </div>
  `, styles: ["/* src/app/shared/ui/empty-state/empty-state.component.scss */\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 48px 24px;\n  text-align: center;\n}\n.empty-state .empty-icon {\n  display: grid;\n  place-items: center;\n  width: 64px;\n  height: 64px;\n  border-radius: 16px;\n  font-size: 26px;\n  color: var(--accent-primary, #0078d4);\n  background: rgba(0, 120, 212, 0.08);\n  border: 1px solid rgba(0, 120, 212, 0.18);\n}\n.empty-state .empty-title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--text-primary, #111827);\n}\n.empty-state .empty-message {\n  margin: 0;\n  max-width: 360px;\n  font-size: 13px;\n  line-height: 1.5;\n  color: var(--text-secondary, #4b5563);\n}\n.empty-state .empty-action {\n  margin-top: 8px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border: none;\n  border-radius: var(--radius-sm, 8px);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  color: #ffffff;\n  background: var(--grad-primary, linear-gradient(135deg, #0078d4 0%, #005a9e 100%));\n  cursor: pointer;\n  transition:\n    transform var(--dur-fast, 120ms) ease,\n    box-shadow var(--dur-med, 200ms) ease,\n    filter var(--dur-fast, 120ms) ease;\n}\n.empty-state .empty-action:hover {\n  transform: translateY(-1px);\n  filter: brightness(1.08);\n  box-shadow: 0 4px 12px rgba(0, 103, 192, 0.25);\n}\n.empty-state .empty-action:focus-visible {\n  outline: 2px solid var(--accent-primary, #0078d4);\n  outline-offset: 2px;\n}\nbody.dark-theme .empty-state .empty-title {\n  color: #f5f7fa;\n}\nbody.dark-theme .empty-state .empty-message {\n  color: #8fa3bd;\n}\n@media (prefers-reduced-motion: reduce) {\n  .empty-state .empty-action {\n    transition: none;\n  }\n  .empty-state .empty-action:hover {\n    transform: none;\n  }\n}\n/*# sourceMappingURL=empty-state.component.css.map */\n"] }]
  }], null, { icon: [{
    type: Input
  }], title: [{
    type: Input
  }], message: [{
    type: Input
  }], actionLabel: [{
    type: Input
  }], action: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmptyStateComponent, { className: "EmptyStateComponent", filePath: "app/shared/ui/empty-state/empty-state.component.ts", lineNumber: 30 });
})();

export {
  EmptyStateComponent
};
//# sourceMappingURL=chunk-GYIHY3GY.js.map
