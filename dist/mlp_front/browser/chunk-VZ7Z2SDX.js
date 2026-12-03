import {
  CommonModule,
  NgClass
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  ContentChild,
  ElementRef,
  Input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵqueryRefresh,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/shared/ui/form-card/form-card.component.ts
var _c0 = ["[headerActions]"];
var _c1 = ["[actions]"];
var _c2 = ["*", [["", "headerActions", ""]], [["", "actions", ""]]];
var _c3 = ["*", "[headerActions]", "[actions]"];
var _c4 = (a0, a1) => [a0, a1];
function FormCardComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.icon);
  }
}
function FormCardComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.description);
  }
}
function FormCardComponent_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275projection(1, 1);
    \u0275\u0275elementEnd();
  }
}
function FormCardComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "header", 1)(1, "div", 4);
    \u0275\u0275conditionalCreate(2, FormCardComponent_Conditional_1_Conditional_2_Template, 2, 2, "span", 5);
    \u0275\u0275elementStart(3, "div", 6)(4, "h3", 7);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, FormCardComponent_Conditional_1_Conditional_6_Template, 2, 1, "p", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(7, FormCardComponent_Conditional_1_Conditional_7_Template, 2, 0, "div", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.icon ? 2 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.description ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.headerActions ? 7 : -1);
  }
}
function FormCardComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "footer", 3);
    \u0275\u0275projection(1, 2);
    \u0275\u0275elementEnd();
  }
}
var _FormCardComponent = class _FormCardComponent {
  constructor() {
    this.title = "";
    this.icon = "";
    this.description = "";
    this.accent = "blue";
    this.padding = "md";
  }
  get accentClass() {
    return `fc-accent-${this.accent}`;
  }
  get paddingClass() {
    return `fc-pad-${this.padding}`;
  }
};
_FormCardComponent.\u0275fac = function FormCardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FormCardComponent)();
};
_FormCardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FormCardComponent, selectors: [["app-form-card"]], contentQueries: function FormCardComponent_ContentQueries(rf, ctx, dirIndex) {
  if (rf & 1) {
    \u0275\u0275contentQuery(dirIndex, _c0, 5, ElementRef);
    \u0275\u0275contentQuery(dirIndex, _c1, 5, ElementRef);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.headerActions = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actions = _t.first);
  }
}, inputs: { title: "title", icon: "icon", description: "description", accent: "accent", padding: "padding" }, ngContentSelectors: _c3, decls: 5, vars: 6, consts: [[1, "fc-card", 3, "ngClass"], [1, "fc-header"], [1, "fc-body"], [1, "fc-actions"], [1, "fc-heading"], ["aria-hidden", "true", 1, "fc-icon"], [1, "fc-titles"], [1, "fc-title"], [1, "fc-desc"], [1, "fc-header-actions"]], template: function FormCardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projectionDef(_c2);
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275conditionalCreate(1, FormCardComponent_Conditional_1_Template, 8, 4, "header", 1);
    \u0275\u0275elementStart(2, "div", 2);
    \u0275\u0275projection(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, FormCardComponent_Conditional_4_Template, 2, 0, "footer", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(3, _c4, ctx.accentClass, ctx.paddingClass));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.title || ctx.icon ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.actions ? 4 : -1);
  }
}, dependencies: [CommonModule, NgClass], styles: ['\n\n[_nghost-%COMP%] {\n  --fc-primary: var(--accent-primary, #0078d4);\n  --fc-gold: var(--gold, #f7c948);\n  --fc-text: var(--text-primary, #1f2937);\n  --fc-muted: var(--text-secondary, #6b7280);\n  --fc-border: var(--border-color, rgba(0, 0, 0, 0.08));\n  --fc-surface: var(--surface, #ffffff);\n  display: block;\n}\n.fc-card[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  background: var(--fc-surface);\n  border: 1px solid var(--fc-border);\n  border-radius: var(--radius-lg, 14px);\n  box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.06), 0 2px 8px rgba(0, 0, 0, 0.04));\n  overflow: hidden;\n}\n.fc-card[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 3px;\n  background: var(--grad-primary, linear-gradient(135deg, #0078d4 0%, #005a9e 100%));\n  opacity: 0.9;\n}\n.fc-accent-blue[_ngcontent-%COMP%]::before {\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4,\n      #005a9e);\n}\n.fc-accent-gold[_ngcontent-%COMP%]::before {\n  background:\n    linear-gradient(\n      135deg,\n      #f7c948,\n      #e6a23c);\n}\n.fc-accent-green[_ngcontent-%COMP%]::before {\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a,\n      #15803d);\n}\n.fc-accent-purple[_ngcontent-%COMP%]::before {\n  background:\n    linear-gradient(\n      135deg,\n      #7c3aed,\n      #6d28d9);\n}\n.fc-accent-orange[_ngcontent-%COMP%]::before {\n  background:\n    linear-gradient(\n      135deg,\n      #f59e0b,\n      #d97706);\n}\n.fc-accent-navy[_ngcontent-%COMP%]::before {\n  background:\n    linear-gradient(\n      135deg,\n      #1e293b,\n      #0078d4);\n}\n.fc-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 16px 20px 12px;\n  border-bottom: 1px solid var(--fc-border);\n}\n.fc-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.fc-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  background: rgba(0, 120, 212, 0.1);\n  border: 1px solid rgba(0, 120, 212, 0.2);\n  color: var(--fc-primary);\n  font-size: 17px;\n}\n.fc-titles[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.fc-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--fc-text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.fc-desc[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--fc-muted);\n}\n.fc-header-actions[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.fc-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.fc-pad-none[_ngcontent-%COMP%]   .fc-body[_ngcontent-%COMP%] {\n  padding: 0;\n}\n.fc-pad-sm[_ngcontent-%COMP%]   .fc-body[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n}\n.fc-pad-md[_ngcontent-%COMP%]   .fc-body[_ngcontent-%COMP%] {\n  padding: 18px 20px;\n}\n.fc-pad-lg[_ngcontent-%COMP%]   .fc-body[_ngcontent-%COMP%] {\n  padding: 24px 28px;\n}\n.fc-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 10px;\n  padding: 12px 20px;\n  border-top: 1px solid var(--fc-border);\n  background: var(--bg-secondary, rgba(241, 245, 249, 0.6));\n}\n@media (max-width: 640px) {\n  .fc-actions[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n/*# sourceMappingURL=form-card.component.css.map */'] });
var FormCardComponent = _FormCardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormCardComponent, [{
    type: Component,
    args: [{ selector: "app-form-card", standalone: true, imports: [CommonModule], template: '<div class="fc-card" [ngClass]="[accentClass, paddingClass]">\n  @if (title || icon) {\n  <header class="fc-header">\n    <div class="fc-heading">\n      @if (icon) {\n      <span class="fc-icon" aria-hidden="true"><i class="{{ icon }}"></i></span>\n      }\n      <div class="fc-titles">\n        <h3 class="fc-title">{{ title }}</h3>\n        @if (description) {\n        <p class="fc-desc">{{ description }}</p>\n        }\n      </div>\n    </div>\n    @if (headerActions) {\n    <div class="fc-header-actions"><ng-content select="[headerActions]"></ng-content></div>\n    }\n  </header>\n  }\n\n  <div class="fc-body"><ng-content></ng-content></div>\n\n  @if (actions) {\n  <footer class="fc-actions"><ng-content select="[actions]"></ng-content></footer>\n  }\n</div>\n', styles: ['/* src/app/shared/ui/form-card/form-card.component.scss */\n:host {\n  --fc-primary: var(--accent-primary, #0078d4);\n  --fc-gold: var(--gold, #f7c948);\n  --fc-text: var(--text-primary, #1f2937);\n  --fc-muted: var(--text-secondary, #6b7280);\n  --fc-border: var(--border-color, rgba(0, 0, 0, 0.08));\n  --fc-surface: var(--surface, #ffffff);\n  display: block;\n}\n.fc-card {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  background: var(--fc-surface);\n  border: 1px solid var(--fc-border);\n  border-radius: var(--radius-lg, 14px);\n  box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.06), 0 2px 8px rgba(0, 0, 0, 0.04));\n  overflow: hidden;\n}\n.fc-card::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 3px;\n  background: var(--grad-primary, linear-gradient(135deg, #0078d4 0%, #005a9e 100%));\n  opacity: 0.9;\n}\n.fc-accent-blue::before {\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4,\n      #005a9e);\n}\n.fc-accent-gold::before {\n  background:\n    linear-gradient(\n      135deg,\n      #f7c948,\n      #e6a23c);\n}\n.fc-accent-green::before {\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a,\n      #15803d);\n}\n.fc-accent-purple::before {\n  background:\n    linear-gradient(\n      135deg,\n      #7c3aed,\n      #6d28d9);\n}\n.fc-accent-orange::before {\n  background:\n    linear-gradient(\n      135deg,\n      #f59e0b,\n      #d97706);\n}\n.fc-accent-navy::before {\n  background:\n    linear-gradient(\n      135deg,\n      #1e293b,\n      #0078d4);\n}\n.fc-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 16px 20px 12px;\n  border-bottom: 1px solid var(--fc-border);\n}\n.fc-heading {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.fc-icon {\n  width: 38px;\n  height: 38px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  background: rgba(0, 120, 212, 0.1);\n  border: 1px solid rgba(0, 120, 212, 0.2);\n  color: var(--fc-primary);\n  font-size: 17px;\n}\n.fc-titles {\n  min-width: 0;\n}\n.fc-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--fc-text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.fc-desc {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--fc-muted);\n}\n.fc-header-actions {\n  flex-shrink: 0;\n}\n.fc-body {\n  flex: 1;\n}\n.fc-pad-none .fc-body {\n  padding: 0;\n}\n.fc-pad-sm .fc-body {\n  padding: 12px 16px;\n}\n.fc-pad-md .fc-body {\n  padding: 18px 20px;\n}\n.fc-pad-lg .fc-body {\n  padding: 24px 28px;\n}\n.fc-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 10px;\n  padding: 12px 20px;\n  border-top: 1px solid var(--fc-border);\n  background: var(--bg-secondary, rgba(241, 245, 249, 0.6));\n}\n@media (max-width: 640px) {\n  .fc-actions {\n    flex-wrap: wrap;\n  }\n}\n/*# sourceMappingURL=form-card.component.css.map */\n'] }]
  }], null, { title: [{
    type: Input
  }], icon: [{
    type: Input
  }], description: [{
    type: Input
  }], accent: [{
    type: Input
  }], padding: [{
    type: Input
  }], headerActions: [{
    type: ContentChild,
    args: ["[headerActions]", { read: ElementRef }]
  }], actions: [{
    type: ContentChild,
    args: ["[actions]", { read: ElementRef }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FormCardComponent, { className: "FormCardComponent", filePath: "app/shared/ui/form-card/form-card.component.ts", lineNumber: 26 });
})();

// src/app/shared/ui/form-section/form-section.component.ts
var _c02 = ["*"];
function FormSectionComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 2);
    \u0275\u0275domElement(1, "i");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.icon);
  }
}
function FormSectionComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.description);
  }
}
var _FormSectionComponent = class _FormSectionComponent {
  constructor() {
    this.title = "";
    this.icon = "";
    this.description = "";
  }
};
_FormSectionComponent.\u0275fac = function FormSectionComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FormSectionComponent)();
};
_FormSectionComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FormSectionComponent, selectors: [["app-form-section"]], inputs: { title: "title", icon: "icon", description: "description" }, ngContentSelectors: _c02, decls: 9, vars: 3, consts: [[1, "fs-section"], [1, "fs-heading"], ["aria-hidden", "true", 1, "fs-icon"], [1, "fs-title"], [1, "fs-desc"], [1, "fs-body"]], template: function FormSectionComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projectionDef();
    \u0275\u0275domElementStart(0, "section", 0)(1, "header", 1);
    \u0275\u0275conditionalCreate(2, FormSectionComponent_Conditional_2_Template, 2, 2, "span", 2);
    \u0275\u0275domElementStart(3, "div")(4, "h4", 3);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(6, FormSectionComponent_Conditional_6_Template, 2, 1, "p", 4);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(7, "div", 5);
    \u0275\u0275projection(8);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.icon ? 2 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.description ? 6 : -1);
  }
}, dependencies: [CommonModule], styles: ["\n\n[_nghost-%COMP%] {\n  --fs-text: var(--text-primary, #1f2937);\n  --fs-muted: var(--text-secondary, #6b7280);\n  --fs-border: var(--border-color, rgba(0, 0, 0, 0.08));\n  --fs-primary: var(--accent-primary, #0078d4);\n  display: block;\n}\n.fs-section[_ngcontent-%COMP%] {\n  padding: 16px 0;\n}\n.fs-section[_ngcontent-%COMP%]    + .fs-section[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--fs-border);\n}\n.fs-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 14px;\n}\n.fs-icon[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: var(--radius-sm, 8px);\n  background: rgba(0, 120, 212, 0.1);\n  border: 1px solid rgba(0, 120, 212, 0.2);\n  color: var(--fs-primary);\n  font-size: 14px;\n}\n.fs-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--fs-text);\n}\n.fs-desc[_ngcontent-%COMP%] {\n  margin: 1px 0 0;\n  font-size: 11.5px;\n  color: var(--fs-muted);\n}\n.fs-body[_ngcontent-%COMP%] {\n  padding-left: 40px;\n}\n@media (max-width: 640px) {\n  .fs-body[_ngcontent-%COMP%] {\n    padding-left: 0;\n  }\n}\n/*# sourceMappingURL=form-section.component.css.map */"] });
var FormSectionComponent = _FormSectionComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormSectionComponent, [{
    type: Component,
    args: [{ selector: "app-form-section", standalone: true, imports: [CommonModule], template: '<section class="fs-section">\n  <header class="fs-heading">\n    @if (icon) {\n    <span class="fs-icon" aria-hidden="true"><i class="{{ icon }}"></i></span>\n    }\n    <div>\n      <h4 class="fs-title">{{ title }}</h4>\n      @if (description) {\n      <p class="fs-desc">{{ description }}</p>\n      }\n    </div>\n  </header>\n  <div class="fs-body"><ng-content></ng-content></div>\n</section>\n', styles: ["/* src/app/shared/ui/form-section/form-section.component.scss */\n:host {\n  --fs-text: var(--text-primary, #1f2937);\n  --fs-muted: var(--text-secondary, #6b7280);\n  --fs-border: var(--border-color, rgba(0, 0, 0, 0.08));\n  --fs-primary: var(--accent-primary, #0078d4);\n  display: block;\n}\n.fs-section {\n  padding: 16px 0;\n}\n.fs-section + .fs-section {\n  border-top: 1px solid var(--fs-border);\n}\n.fs-heading {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 14px;\n}\n.fs-icon {\n  width: 30px;\n  height: 30px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: var(--radius-sm, 8px);\n  background: rgba(0, 120, 212, 0.1);\n  border: 1px solid rgba(0, 120, 212, 0.2);\n  color: var(--fs-primary);\n  font-size: 14px;\n}\n.fs-title {\n  margin: 0;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--fs-text);\n}\n.fs-desc {\n  margin: 1px 0 0;\n  font-size: 11.5px;\n  color: var(--fs-muted);\n}\n.fs-body {\n  padding-left: 40px;\n}\n@media (max-width: 640px) {\n  .fs-body {\n    padding-left: 0;\n  }\n}\n/*# sourceMappingURL=form-section.component.css.map */\n"] }]
  }], null, { title: [{
    type: Input
  }], icon: [{
    type: Input
  }], description: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FormSectionComponent, { className: "FormSectionComponent", filePath: "app/shared/ui/form-section/form-section.component.ts", lineNumber: 18 });
})();

// src/app/shared/ui/form-actions/form-actions.component.ts
var _c03 = ["*"];
var _FormActionsComponent = class _FormActionsComponent {
};
_FormActionsComponent.\u0275fac = function FormActionsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FormActionsComponent)();
};
_FormActionsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FormActionsComponent, selectors: [["app-form-actions"]], ngContentSelectors: _c03, decls: 3, vars: 0, consts: [[1, "fa-bar"], [1, "fa-spacer"]], template: function FormActionsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projectionDef();
    \u0275\u0275domElementStart(0, "div", 0);
    \u0275\u0275domElement(1, "div", 1);
    \u0275\u0275projection(2);
    \u0275\u0275domElementEnd();
  }
}, dependencies: [CommonModule], styles: ["\n\n[_nghost-%COMP%] {\n  --fa-border: var(--border-color, rgba(0, 0, 0, 0.08));\n  display: block;\n}\n.fa-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding-top: 14px;\n  margin-top: 4px;\n  border-top: 1px solid var(--fa-border);\n}\n.fa-spacer[_ngcontent-%COMP%] {\n  flex: 1;\n}\n/*# sourceMappingURL=form-actions.component.css.map */"] });
var FormActionsComponent = _FormActionsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormActionsComponent, [{
    type: Component,
    args: [{ selector: "app-form-actions", standalone: true, imports: [CommonModule], template: '<div class="fa-bar">\n  <div class="fa-spacer"></div>\n  <ng-content></ng-content>\n</div>\n', styles: ["/* src/app/shared/ui/form-actions/form-actions.component.scss */\n:host {\n  --fa-border: var(--border-color, rgba(0, 0, 0, 0.08));\n  display: block;\n}\n.fa-bar {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding-top: 14px;\n  margin-top: 4px;\n  border-top: 1px solid var(--fa-border);\n}\n.fa-spacer {\n  flex: 1;\n}\n/*# sourceMappingURL=form-actions.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FormActionsComponent, { className: "FormActionsComponent", filePath: "app/shared/ui/form-actions/form-actions.component.ts", lineNumber: 19 });
})();

export {
  FormCardComponent,
  FormSectionComponent,
  FormActionsComponent
};
//# sourceMappingURL=chunk-VZ7Z2SDX.js.map
