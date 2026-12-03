import {
  CdkDrag,
  CdkDragHandle,
  DragDropModule
} from "./chunk-YBI4R5O5.js";
import {
  MatButtonModule,
  MatIconButton
} from "./chunk-XWLJ6UHY.js";
import {
  MatIconModule
} from "./chunk-O6HBRCDL.js";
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
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/utilities/components/window-modal/window-modal.component.ts
var _c0 = ["*", [["", "footer", ""]]];
var _c1 = ["*", "[footer]"];
function WindowModalComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.icon);
  }
}
function WindowModalComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.subtitle);
  }
}
var _WindowModalComponent = class _WindowModalComponent {
  constructor() {
    this.title = "Window";
    this.icon = "ti-layout-grid2";
    this.subtitle = "";
    this.width = "600px";
    this.height = "auto";
    this.closeEvent = new EventEmitter();
    this.isMaximized = false;
    this.isMinimized = false;
    this.isClosing = false;
  }
  close() {
    this.isClosing = true;
    setTimeout(() => {
      this.closeEvent.emit();
    }, 300);
  }
  toggleMaximize() {
    this.isMaximized = !this.isMaximized;
    this.isMinimized = false;
  }
  minimize() {
    this.isMinimized = !this.isMinimized;
    if (this.isMinimized) {
      this.isMaximized = false;
    }
  }
};
_WindowModalComponent.\u0275fac = function WindowModalComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _WindowModalComponent)();
};
_WindowModalComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WindowModalComponent, selectors: [["app-window-modal"]], inputs: { title: "title", icon: "icon", subtitle: "subtitle", width: "width", height: "height" }, outputs: { closeEvent: "closeEvent" }, ngContentSelectors: _c1, decls: 20, vars: 20, consts: [[1, "modal-backdrop"], ["cdkDrag", "", "cdkDragBoundary", ".modal-backdrop", 1, "window-modal-container", 3, "cdkDragDisabled"], ["cdkDragHandle", "", 1, "window-header"], [1, "window-title"], ["aria-hidden", "true", 1, "wm-icon"], [1, "wm-titles"], [1, "wm-heading"], [1, "wm-subtitle"], [1, "window-controls"], ["type", "button", "mat-icon-button", "", 3, "click"], [1, "ti-minus"], ["type", "button", "mat-icon-button", "", 1, "close-btn", 3, "click"], [1, "ti-close"], [1, "window-content"], [1, "window-footer"]], template: function WindowModalComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projectionDef(_c0);
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
    \u0275\u0275conditionalCreate(4, WindowModalComponent_Conditional_4_Template, 2, 2, "span", 4);
    \u0275\u0275elementStart(5, "div", 5)(6, "span", 6);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, WindowModalComponent_Conditional_8_Template, 2, 1, "span", 7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 8)(10, "button", 9);
    \u0275\u0275listener("click", function WindowModalComponent_Template_button_click_10_listener() {
      return ctx.minimize();
    });
    \u0275\u0275element(11, "i", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 9);
    \u0275\u0275listener("click", function WindowModalComponent_Template_button_click_12_listener() {
      return ctx.toggleMaximize();
    });
    \u0275\u0275element(13, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 11);
    \u0275\u0275listener("click", function WindowModalComponent_Template_button_click_14_listener() {
      return ctx.close();
    });
    \u0275\u0275element(15, "i", 12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 13);
    \u0275\u0275projection(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 14);
    \u0275\u0275projection(19, 1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275classProp("closing", ctx.isClosing)("minimized-backdrop", ctx.isMinimized);
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", ctx.isMaximized ? "100vw" : ctx.width)("height", ctx.isMaximized ? "100vh" : ctx.height);
    \u0275\u0275classProp("maximized", ctx.isMaximized)("minimized", ctx.isMinimized)("closing", ctx.isClosing);
    \u0275\u0275property("cdkDragDisabled", ctx.isMaximized);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.icon ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.subtitle ? 8 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275classMap(ctx.isMaximized ? "ti-layers" : "ti-fullscreen");
  }
}, dependencies: [CommonModule, MatIconModule, MatButtonModule, MatIconButton, DragDropModule, CdkDrag, CdkDragHandle], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  --modal-bg: rgba(255, 255, 255, 0.95);\n  --modal-header-bg: rgba(243, 243, 243, 0.8);\n  --modal-border: rgba(255, 255, 255, 0.6);\n  --modal-text: #333;\n  --modal-header-border: rgba(0, 0, 0, 0.05);\n  --modal-hover-bg: rgba(0, 0, 0, 0.05);\n  --modal-shadow: 0 24px 48px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.05);\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%], \n[data-theme=dark][_nghost-%COMP%], [data-theme=dark]   [_nghost-%COMP%], \n.dark-theme[_nghost-%COMP%], .dark-theme   [_nghost-%COMP%], \n  body.dark .window-modal-container, \n  html.dark .window-modal-container, \n  .dark .window-modal-container, \n  [data-theme=dark] .window-modal-container {\n  --modal-bg: rgba(30, 41, 59, 0.98) !important;\n  --modal-header-bg: rgba(15, 23, 42, 0.95) !important;\n  --modal-border: rgba(255, 255, 255, 0.1) !important;\n  --modal-text: #f1f5f9 !important;\n  --modal-header-border: rgba(255, 255, 255, 0.05) !important;\n  --modal-hover-bg: rgba(255, 255, 255, 0.1) !important;\n  --modal-shadow: 0 32px 64px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.08) !important;\n}\n.modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background-color: rgba(0, 0, 0, 0.4);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: _ngcontent-%COMP%_modalFadeIn 0.2s ease-out;\n}\n.window-modal-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin: auto;\n  max-height: 100vh;\n  max-width: 100vw;\n  background: var(--modal-bg);\n  backdrop-filter: blur(20px) saturate(180%);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  border-radius: 14px;\n  overflow: hidden;\n  box-shadow: var(--modal-shadow);\n  border: 1px solid var(--modal-border);\n  color: var(--modal-text);\n  box-sizing: border-box;\n  transition:\n    width 0.4s cubic-bezier(0.25, 0.8, 0.25, 1),\n    height 0.4s cubic-bezier(0.25, 0.8, 0.25, 1),\n    transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1),\n    opacity 0.3s ease,\n    border-radius 0.3s ease;\n  animation: _ngcontent-%COMP%_windowOpen 0.3s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.window-modal-container.maximized[_ngcontent-%COMP%] {\n  border-radius: 0;\n  max-width: 100vw !important;\n  max-height: 100vh !important;\n  width: 100vw !important;\n  height: 100vh !important;\n  border: none;\n  transform: none !important;\n  margin: 0 !important;\n  top: 0 !important;\n  left: 0 !important;\n  position: fixed !important;\n}\n.window-modal-container.minimized[_ngcontent-%COMP%] {\n  transform: scale(0.6) translateY(150%);\n  opacity: 0;\n  pointer-events: none;\n}\n.window-modal-container.closing[_ngcontent-%COMP%] {\n  transform: scale(0.9);\n  opacity: 0;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 0 10px 16px;\n  min-height: 52px;\n  background: var(--modal-header-bg);\n  border-bottom: 1px solid var(--modal-header-border);\n  cursor: default;\n  -webkit-user-select: none;\n  user-select: none;\n  width: 100%;\n  box-sizing: border-box;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header.cdk-drag-handle[_ngcontent-%COMP%] {\n  cursor: move;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%]   .window-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n  overflow: hidden;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%]   .window-title[_ngcontent-%COMP%]   .wm-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  background: rgba(0, 120, 212, 0.1);\n  border: 1px solid rgba(0, 120, 212, 0.2);\n  color: var(--accent-primary, #0078d4);\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%]   .window-title[_ngcontent-%COMP%]   .wm-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%]   .window-title[_ngcontent-%COMP%]   .wm-titles[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  line-height: 1.25;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%]   .window-title[_ngcontent-%COMP%]   .wm-heading[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--modal-text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%]   .window-title[_ngcontent-%COMP%]   .wm-subtitle[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--modal-text);\n  opacity: 0.7;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%]   .window-controls[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  flex-shrink: 0;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%]   .window-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 32px;\n  line-height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 4px;\n  color: var(--modal-text);\n  opacity: 0.8;\n  transition: all 0.2s;\n  border: none;\n  background: transparent;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%]   .window-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: bold;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%]   .window-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background-color: var(--modal-hover-bg);\n  opacity: 1;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%]   .window-controls[_ngcontent-%COMP%]   button.close-btn[_ngcontent-%COMP%]:hover {\n  background-color: #e81123;\n  color: white;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-content[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: auto;\n  padding: 0;\n  position: relative;\n  background: transparent;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n  background: var(--modal-header-bg);\n  border-top: 1px solid var(--modal-header-border);\n  flex-shrink: 0;\n}\n.window-modal-container[_ngcontent-%COMP%]   .window-footer[_ngcontent-%COMP%]     button {\n  margin-left: 0;\n}\n.modal-backdrop.minimized-backdrop[_ngcontent-%COMP%] {\n  background-color: transparent;\n  -webkit-backdrop-filter: blur(0);\n  backdrop-filter: blur(0);\n  pointer-events: none;\n  transition: all 0.4s ease;\n}\n.modal-backdrop.closing[_ngcontent-%COMP%] {\n  opacity: 0;\n  transition: opacity 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_windowOpen {\n  from {\n    transform: scale(0.95);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_modalFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=window-modal.component.css.map */'] });
var WindowModalComponent = _WindowModalComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WindowModalComponent, [{
    type: Component,
    args: [{ selector: "app-window-modal", standalone: true, imports: [CommonModule, MatIconModule, MatButtonModule, DragDropModule], template: `<div class="modal-backdrop" [class.closing]="isClosing" [class.minimized-backdrop]="isMinimized">\r
  <div class="window-modal-container" [style.width]="isMaximized ? '100vw' : width"\r
    [style.height]="isMaximized ? '100vh' : height" [class.maximized]="isMaximized" [class.minimized]="isMinimized"\r
    [class.closing]="isClosing" cdkDrag [cdkDragDisabled]="isMaximized" cdkDragBoundary=".modal-backdrop">\r
    <div class="window-header" cdkDragHandle>\r
      <div class="window-title">\r
        @if (icon) {\r
        <span class="wm-icon" aria-hidden="true"><i [class]="icon"></i></span>\r
        }\r
        <div class="wm-titles">\r
          <span class="wm-heading">{{ title }}</span>\r
          @if (subtitle) {\r
          <span class="wm-subtitle">{{ subtitle }}</span>\r
          }\r
        </div>\r
      </div>\r
      <div class="window-controls">\r
        <button type="button" mat-icon-button (click)="minimize()">\r
          <i class="ti-minus"></i>\r
        </button>\r
        <button type="button" mat-icon-button (click)="toggleMaximize()">\r
          <i [class]="isMaximized ? 'ti-layers' : 'ti-fullscreen'"></i>\r
        </button>\r
        <button type="button" mat-icon-button class="close-btn" (click)="close()">\r
          <i class="ti-close"></i>\r
        </button>\r
      </div>\r
    </div>\r
    <div class="window-content">\r
      <ng-content></ng-content>\r
    </div>\r
    <div class="window-footer">\r
      <ng-content select="[footer]"></ng-content>\r
    </div>\r
  </div>\r
</div>`, styles: ['@charset "UTF-8";\n\n/* src/app/utilities/components/window-modal/window-modal.component.scss */\n:host {\n  --modal-bg: rgba(255, 255, 255, 0.95);\n  --modal-header-bg: rgba(243, 243, 243, 0.8);\n  --modal-border: rgba(255, 255, 255, 0.6);\n  --modal-text: #333;\n  --modal-header-border: rgba(0, 0, 0, 0.05);\n  --modal-hover-bg: rgba(0, 0, 0, 0.05);\n  --modal-shadow: 0 24px 48px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.05);\n}\n:host-context(.dark),\n:host-context([data-theme=dark]),\n:host-context(.dark-theme),\n::ng-deep body.dark .window-modal-container,\n::ng-deep html.dark .window-modal-container,\n::ng-deep .dark .window-modal-container,\n::ng-deep [data-theme=dark] .window-modal-container {\n  --modal-bg: rgba(30, 41, 59, 0.98) !important;\n  --modal-header-bg: rgba(15, 23, 42, 0.95) !important;\n  --modal-border: rgba(255, 255, 255, 0.1) !important;\n  --modal-text: #f1f5f9 !important;\n  --modal-header-border: rgba(255, 255, 255, 0.05) !important;\n  --modal-hover-bg: rgba(255, 255, 255, 0.1) !important;\n  --modal-shadow: 0 32px 64px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.08) !important;\n}\n.modal-backdrop {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background-color: rgba(0, 0, 0, 0.4);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: modalFadeIn 0.2s ease-out;\n}\n.window-modal-container {\n  display: flex;\n  flex-direction: column;\n  margin: auto;\n  max-height: 100vh;\n  max-width: 100vw;\n  background: var(--modal-bg);\n  backdrop-filter: blur(20px) saturate(180%);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  border-radius: 14px;\n  overflow: hidden;\n  box-shadow: var(--modal-shadow);\n  border: 1px solid var(--modal-border);\n  color: var(--modal-text);\n  box-sizing: border-box;\n  transition:\n    width 0.4s cubic-bezier(0.25, 0.8, 0.25, 1),\n    height 0.4s cubic-bezier(0.25, 0.8, 0.25, 1),\n    transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1),\n    opacity 0.3s ease,\n    border-radius 0.3s ease;\n  animation: windowOpen 0.3s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.window-modal-container.maximized {\n  border-radius: 0;\n  max-width: 100vw !important;\n  max-height: 100vh !important;\n  width: 100vw !important;\n  height: 100vh !important;\n  border: none;\n  transform: none !important;\n  margin: 0 !important;\n  top: 0 !important;\n  left: 0 !important;\n  position: fixed !important;\n}\n.window-modal-container.minimized {\n  transform: scale(0.6) translateY(150%);\n  opacity: 0;\n  pointer-events: none;\n}\n.window-modal-container.closing {\n  transform: scale(0.9);\n  opacity: 0;\n}\n.window-modal-container .window-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 0 10px 16px;\n  min-height: 52px;\n  background: var(--modal-header-bg);\n  border-bottom: 1px solid var(--modal-header-border);\n  cursor: default;\n  -webkit-user-select: none;\n  user-select: none;\n  width: 100%;\n  box-sizing: border-box;\n}\n.window-modal-container .window-header.cdk-drag-handle {\n  cursor: move;\n}\n.window-modal-container .window-header .window-title {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n  overflow: hidden;\n}\n.window-modal-container .window-header .window-title .wm-icon {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  background: rgba(0, 120, 212, 0.1);\n  border: 1px solid rgba(0, 120, 212, 0.2);\n  color: var(--accent-primary, #0078d4);\n}\n.window-modal-container .window-header .window-title .wm-icon i {\n  font-size: 18px;\n}\n.window-modal-container .window-header .window-title .wm-titles {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  line-height: 1.25;\n}\n.window-modal-container .window-header .window-title .wm-heading {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--modal-text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.window-modal-container .window-header .window-title .wm-subtitle {\n  font-size: 11px;\n  color: var(--modal-text);\n  opacity: 0.7;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.window-modal-container .window-header .window-controls {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  flex-shrink: 0;\n}\n.window-modal-container .window-header .window-controls button {\n  width: 40px;\n  height: 32px;\n  line-height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 4px;\n  color: var(--modal-text);\n  opacity: 0.8;\n  transition: all 0.2s;\n  border: none;\n  background: transparent;\n}\n.window-modal-container .window-header .window-controls button i {\n  font-size: 14px;\n  font-weight: bold;\n}\n.window-modal-container .window-header .window-controls button:hover {\n  background-color: var(--modal-hover-bg);\n  opacity: 1;\n}\n.window-modal-container .window-header .window-controls button.close-btn:hover {\n  background-color: #e81123;\n  color: white;\n}\n.window-modal-container .window-content {\n  flex: 1;\n  overflow: auto;\n  padding: 0;\n  position: relative;\n  background: transparent;\n}\n.window-modal-container .window-footer {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n  background: var(--modal-header-bg);\n  border-top: 1px solid var(--modal-header-border);\n  flex-shrink: 0;\n}\n.window-modal-container .window-footer ::ng-deep button {\n  margin-left: 0;\n}\n.modal-backdrop.minimized-backdrop {\n  background-color: transparent;\n  -webkit-backdrop-filter: blur(0);\n  backdrop-filter: blur(0);\n  pointer-events: none;\n  transition: all 0.4s ease;\n}\n.modal-backdrop.closing {\n  opacity: 0;\n  transition: opacity 0.3s ease;\n}\n@keyframes windowOpen {\n  from {\n    transform: scale(0.95);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n@keyframes modalFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=window-modal.component.css.map */\n'] }]
  }], null, { title: [{
    type: Input
  }], icon: [{
    type: Input
  }], subtitle: [{
    type: Input
  }], width: [{
    type: Input
  }], height: [{
    type: Input
  }], closeEvent: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WindowModalComponent, { className: "WindowModalComponent", filePath: "app/utilities/components/window-modal/window-modal.component.ts", lineNumber: 14 });
})();

export {
  WindowModalComponent
};
//# sourceMappingURL=chunk-WCAPJGFD.js.map
