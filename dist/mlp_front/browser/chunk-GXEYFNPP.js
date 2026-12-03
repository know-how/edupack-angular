import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  ContentChild,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/shared/ui/drawer/drawer.component.ts
var _c0 = ["footer"];
var _c1 = ["*", [["", "footer", ""]]];
var _c2 = ["*", "[footer]"];
function DrawerComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 4);
    \u0275\u0275domElement(1, "i");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.icon);
  }
}
function DrawerComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.subtitle);
  }
}
function DrawerComponent_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "footer", 11);
    \u0275\u0275projection(1, 1);
    \u0275\u0275domElementEnd();
  }
}
function DrawerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 0);
    \u0275\u0275domListener("click", function DrawerComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    })("contextmenu", function DrawerComponent_Conditional_0_Template_div_contextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(1, "aside", 1)(2, "header", 2)(3, "div", 3);
    \u0275\u0275conditionalCreate(4, DrawerComponent_Conditional_0_Conditional_4_Template, 2, 2, "span", 4);
    \u0275\u0275domElementStart(5, "div", 5)(6, "h3", 6);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(8, DrawerComponent_Conditional_0_Conditional_8_Template, 2, 1, "p", 7);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(9, "button", 8);
    \u0275\u0275domListener("click", function DrawerComponent_Conditional_0_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275domElementStart(10, "span", 9);
    \u0275\u0275text(11, "close");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(12, "div", 10);
    \u0275\u0275projection(13);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(14, DrawerComponent_Conditional_0_Conditional_14_Template, 2, 0, "footer", 11);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", ctx_r1.width, "px");
    \u0275\u0275attribute("aria-label", ctx_r1.title);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.icon ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.subtitle ? 8 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.footer ? 14 : -1);
  }
}
var _DrawerComponent = class _DrawerComponent {
  constructor() {
    this.open = false;
    this.title = "";
    this.icon = "";
    this.subtitle = "";
    this.width = 420;
    this.closed = new EventEmitter();
  }
  close() {
    this.closed.emit();
  }
  onEscape() {
    if (this.open)
      this.close();
  }
};
_DrawerComponent.\u0275fac = function DrawerComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DrawerComponent)();
};
_DrawerComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrawerComponent, selectors: [["app-drawer"]], contentQueries: function DrawerComponent_ContentQueries(rf, ctx, dirIndex) {
  if (rf & 1) {
    \u0275\u0275contentQuery(dirIndex, _c0, 5, ElementRef);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.footer = _t.first);
  }
}, hostBindings: function DrawerComponent_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("keydown.escape", function DrawerComponent_keydown_escape_HostBindingHandler() {
      return ctx.onEscape();
    }, \u0275\u0275resolveDocument);
  }
}, inputs: { open: "open", title: "title", icon: "icon", subtitle: "subtitle", width: "width" }, outputs: { closed: "closed" }, ngContentSelectors: _c2, decls: 1, vars: 1, consts: [[1, "dr-backdrop", 3, "click", "contextmenu"], ["role", "dialog", "aria-modal", "true", 1, "dr-drawer"], [1, "dr-header"], [1, "dr-title"], ["aria-hidden", "true", 1, "dr-icon"], [1, "dr-titles"], [1, "dr-heading"], [1, "dr-subtitle"], ["aria-label", "Close drawer", 1, "dr-close", 3, "click"], [1, "material-icons"], [1, "dr-body"], [1, "dr-footer"]], template: function DrawerComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projectionDef(_c1);
    \u0275\u0275conditionalCreate(0, DrawerComponent_Conditional_0_Template, 15, 7);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.open ? 0 : -1);
  }
}, dependencies: [CommonModule], styles: ["\n\n[_nghost-%COMP%] {\n  --dr-primary: var(--accent-primary, #0078d4);\n  --dr-gold: var(--gold, #f7c948);\n  --dr-text: var(--text-primary, #1f2937);\n  --dr-muted: var(--text-secondary, #6b7280);\n  --dr-border: var(--border-color, rgba(0, 0, 0, 0.08));\n  --dr-surface: var(--surface, #ffffff);\n  display: block;\n}\n.dr-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9100;\n  background: rgba(0, 0, 0, 0.35);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  animation: _ngcontent-%COMP%_dr-fade 0.2s ease-out;\n}\n.dr-drawer[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 9101;\n  max-width: 94vw;\n  display: flex;\n  flex-direction: column;\n  background: var(--dr-surface);\n  backdrop-filter: var(--blur-acrylic, blur(60px) saturate(125%));\n  -webkit-backdrop-filter: var(--blur-acrylic, blur(60px) saturate(125%));\n  border-left: 1px solid rgba(0, 120, 212, 0.18);\n  box-shadow:\n    -24px 0 64px rgba(0, 0, 0, 0.3),\n    0 0 0 1px var(--dr-border),\n    inset 1px 0 0 rgba(255, 255, 255, 0.06);\n  color: var(--dr-text);\n  animation: _ngcontent-%COMP%_dr-slide 0.28s var(--ease-out-quint, cubic-bezier(0.16, 1, 0.3, 1));\n}\n.dr-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 16px 20px 14px;\n  border-bottom: 1px solid var(--dr-border);\n}\n.dr-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.dr-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  background: rgba(0, 120, 212, 0.1);\n  border: 1px solid rgba(0, 120, 212, 0.2);\n  color: var(--dr-primary);\n  font-size: 17px;\n}\n.dr-titles[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.dr-heading[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15.5px;\n  font-weight: 600;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dr-subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--dr-muted);\n}\n.dr-close[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  flex-shrink: 0;\n  border: none;\n  border-radius: var(--radius-sm, 8px);\n  background: transparent;\n  color: var(--dr-muted);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background var(--dur-fast, 120ms) ease, color var(--dur-fast, 120ms) ease;\n}\n.dr-close[_ngcontent-%COMP%]:hover {\n  background: rgba(220, 38, 38, 0.1);\n  color: #dc2626;\n}\n.dr-close[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.dr-body[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 18px 20px;\n}\n.dr-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 10px;\n  padding: 14px 20px;\n  border-top: 1px solid var(--dr-border);\n  background: var(--bg-secondary, rgba(241, 245, 249, 0.6));\n}\n@keyframes _ngcontent-%COMP%_dr-slide {\n  from {\n    transform: translateX(100%);\n    opacity: 0.4;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_dr-fade {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@media (max-width: 640px) {\n  .dr-drawer[_ngcontent-%COMP%] {\n    max-width: 100vw;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .dr-drawer[_ngcontent-%COMP%], \n   .dr-backdrop[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=drawer.component.css.map */"] });
var DrawerComponent = _DrawerComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DrawerComponent, [{
    type: Component,
    args: [{ selector: "app-drawer", standalone: true, imports: [CommonModule], template: '@if (open) {\n<div class="dr-backdrop" (click)="close()" (contextmenu)="$event.preventDefault(); close()"></div>\n\n<aside\n  class="dr-drawer"\n  role="dialog"\n  aria-modal="true"\n  [attr.aria-label]="title"\n  [style.width.px]="width"\n>\n  <header class="dr-header">\n    <div class="dr-title">\n      @if (icon) {\n      <span class="dr-icon" aria-hidden="true"><i class="{{ icon }}"></i></span>\n      }\n      <div class="dr-titles">\n        <h3 class="dr-heading">{{ title }}</h3>\n        @if (subtitle) {\n        <p class="dr-subtitle">{{ subtitle }}</p>\n        }\n      </div>\n    </div>\n    <button class="dr-close" (click)="close()" aria-label="Close drawer">\n      <span class="material-icons">close</span>\n    </button>\n  </header>\n\n  <div class="dr-body"><ng-content></ng-content></div>\n\n  @if (footer) {\n  <footer class="dr-footer"><ng-content select="[footer]"></ng-content></footer>\n  }\n</aside>\n}\n', styles: ["/* src/app/shared/ui/drawer/drawer.component.scss */\n:host {\n  --dr-primary: var(--accent-primary, #0078d4);\n  --dr-gold: var(--gold, #f7c948);\n  --dr-text: var(--text-primary, #1f2937);\n  --dr-muted: var(--text-secondary, #6b7280);\n  --dr-border: var(--border-color, rgba(0, 0, 0, 0.08));\n  --dr-surface: var(--surface, #ffffff);\n  display: block;\n}\n.dr-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 9100;\n  background: rgba(0, 0, 0, 0.35);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  animation: dr-fade 0.2s ease-out;\n}\n.dr-drawer {\n  position: fixed;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 9101;\n  max-width: 94vw;\n  display: flex;\n  flex-direction: column;\n  background: var(--dr-surface);\n  backdrop-filter: var(--blur-acrylic, blur(60px) saturate(125%));\n  -webkit-backdrop-filter: var(--blur-acrylic, blur(60px) saturate(125%));\n  border-left: 1px solid rgba(0, 120, 212, 0.18);\n  box-shadow:\n    -24px 0 64px rgba(0, 0, 0, 0.3),\n    0 0 0 1px var(--dr-border),\n    inset 1px 0 0 rgba(255, 255, 255, 0.06);\n  color: var(--dr-text);\n  animation: dr-slide 0.28s var(--ease-out-quint, cubic-bezier(0.16, 1, 0.3, 1));\n}\n.dr-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 16px 20px 14px;\n  border-bottom: 1px solid var(--dr-border);\n}\n.dr-title {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.dr-icon {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  background: rgba(0, 120, 212, 0.1);\n  border: 1px solid rgba(0, 120, 212, 0.2);\n  color: var(--dr-primary);\n  font-size: 17px;\n}\n.dr-titles {\n  min-width: 0;\n}\n.dr-heading {\n  margin: 0;\n  font-size: 15.5px;\n  font-weight: 600;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dr-subtitle {\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: var(--dr-muted);\n}\n.dr-close {\n  width: 34px;\n  height: 34px;\n  flex-shrink: 0;\n  border: none;\n  border-radius: var(--radius-sm, 8px);\n  background: transparent;\n  color: var(--dr-muted);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background var(--dur-fast, 120ms) ease, color var(--dur-fast, 120ms) ease;\n}\n.dr-close:hover {\n  background: rgba(220, 38, 38, 0.1);\n  color: #dc2626;\n}\n.dr-close .material-icons {\n  font-size: 18px;\n}\n.dr-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 18px 20px;\n}\n.dr-footer {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 10px;\n  padding: 14px 20px;\n  border-top: 1px solid var(--dr-border);\n  background: var(--bg-secondary, rgba(241, 245, 249, 0.6));\n}\n@keyframes dr-slide {\n  from {\n    transform: translateX(100%);\n    opacity: 0.4;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n@keyframes dr-fade {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@media (max-width: 640px) {\n  .dr-drawer {\n    max-width: 100vw;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .dr-drawer,\n  .dr-backdrop {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=drawer.component.css.map */\n"] }]
  }], null, { open: [{
    type: Input
  }], title: [{
    type: Input
  }], icon: [{
    type: Input
  }], subtitle: [{
    type: Input
  }], width: [{
    type: Input
  }], closed: [{
    type: Output
  }], footer: [{
    type: ContentChild,
    args: ["footer", { read: ElementRef }]
  }], onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrawerComponent, { className: "DrawerComponent", filePath: "app/shared/ui/drawer/drawer.component.ts", lineNumber: 19 });
})();

export {
  DrawerComponent
};
//# sourceMappingURL=chunk-GXEYFNPP.js.map
