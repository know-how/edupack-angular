import {
  ThemeService
} from "./chunk-EKVWNBSS.js";
import {
  ModuleWindowComponent
} from "./chunk-SOQM5ZOF.js";
import {
  HolidayService
} from "./chunk-OV2ZY6OY.js";
import {
  WorkflowRegistryService
} from "./chunk-DGZWDG4A.js";
import {
  WindowService
} from "./chunk-OJZYU3MB.js";
import {
  filterImplementedModules,
  getModuleConfig
} from "./chunk-E45IPHTM.js";
import "./chunk-ABXGO2NR.js";
import "./chunk-ZNMCGNKF.js";
import "./chunk-Y6JHMK7H.js";
import "./chunk-5MH3DFRK.js";
import "./chunk-AEMY43XF.js";
import {
  AuthService
} from "./chunk-3XTJNT34.js";
import "./chunk-YBHQ3YYH.js";
import "./chunk-COCKXPS2.js";
import "./chunk-2JFTL337.js";
import "./chunk-KHYB7ABZ.js";
import "./chunk-JNQHTUGR.js";
import {
  TranslateService
} from "./chunk-KM65GPLP.js";
import "./chunk-H7H2IUXH.js";
import {
  animate,
  keyframes,
  state,
  style,
  transition,
  trigger
} from "./chunk-K7D4WMGP.js";
import {
  MatDialog,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-4TVPANBN.js";
import "./chunk-5X5FYKMZ.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-YC6KSLAI.js";
import "./chunk-MIKBIBK7.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import {
  Router
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import {
  HttpClient
} from "./chunk-BJJCOLQ5.js";
import {
  CommonModule,
  DatePipe,
  NgComponentOutlet,
  NgForOf,
  NgIf,
  UpperCasePipe
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ElementRef,
  EventEmitter,
  HostListener,
  Injectable,
  Input,
  NgZone,
  Output,
  ViewChild,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/core/services/theme.types.ts
var THEMES = {
  light: {
    name: "light",
    displayName: "Light Mode",
    icon: "light_mode"
  },
  dark: {
    name: "dark",
    displayName: "Dark Mode",
    icon: "dark_mode"
  }
};

// src/app/core/layout/taskbar/quick-settings/quick-settings.component.ts
var _QuickSettingsComponent = class _QuickSettingsComponent {
  constructor() {
    this.autoHide = false;
    this.theme = "dark";
    this.autoHideChange = new EventEmitter();
    this.themeChange = new EventEmitter();
  }
  setAutoHide(on) {
    this.autoHideChange.emit(on);
  }
  setTheme(theme) {
    this.themeChange.emit(theme);
  }
};
_QuickSettingsComponent.\u0275fac = function QuickSettingsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _QuickSettingsComponent)();
};
_QuickSettingsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QuickSettingsComponent, selectors: [["app-quick-settings"]], inputs: { autoHide: "autoHide", theme: "theme" }, outputs: { autoHideChange: "autoHideChange", themeChange: "themeChange" }, decls: 39, vars: 10, consts: [["role", "dialog", "aria-label", "Quick settings", 1, "qs-panel"], [1, "qs-header"], [1, "qs-title"], [1, "qs-section"], [1, "qs-section-title"], [1, "qs-row"], ["aria-hidden", "true", 1, "material-icons", "qs-row-icon"], [1, "qs-row-text"], [1, "qs-row-label"], [1, "qs-row-desc"], ["role", "radiogroup", "aria-label", "Theme", 1, "qs-segmented"], ["type", "button", "role", "radio", "title", "Dark theme", 1, "qs-seg-btn", 3, "click"], ["aria-hidden", "true", 1, "material-icons"], ["type", "button", "role", "radio", "title", "Light theme", 1, "qs-seg-btn", 3, "click"], ["type", "button", "role", "switch", 1, "qs-switch", 3, "click"], [1, "qs-knob"]], template: function QuickSettingsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "span", 2);
    \u0275\u0275text(3, "Quick Settings");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(4, "div", 3)(5, "div", 4);
    \u0275\u0275text(6, "Appearance");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "div", 5)(8, "span", 6);
    \u0275\u0275text(9, "dark_mode");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "div", 7)(11, "span", 8);
    \u0275\u0275text(12, "Theme");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(13, "span", 9);
    \u0275\u0275text(14, "Switch between dark and light desktop");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(15, "div", 10)(16, "button", 11);
    \u0275\u0275domListener("click", function QuickSettingsComponent_Template_button_click_16_listener() {
      return ctx.setTheme("dark");
    });
    \u0275\u0275domElementStart(17, "span", 12);
    \u0275\u0275text(18, "dark_mode");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(19, "span");
    \u0275\u0275text(20, "Dark");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(21, "button", 13);
    \u0275\u0275domListener("click", function QuickSettingsComponent_Template_button_click_21_listener() {
      return ctx.setTheme("light");
    });
    \u0275\u0275domElementStart(22, "span", 12);
    \u0275\u0275text(23, "light_mode");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(24, "span");
    \u0275\u0275text(25, "Light");
    \u0275\u0275domElementEnd()()()()();
    \u0275\u0275domElementStart(26, "div", 3)(27, "div", 4);
    \u0275\u0275text(28, "Taskbar");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(29, "div", 5)(30, "span", 6);
    \u0275\u0275text(31, "keyboard_arrow_up");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(32, "div", 7)(33, "span", 8);
    \u0275\u0275text(34, "Auto-hide taskbar");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(35, "span", 9);
    \u0275\u0275text(36, "Hover the bottom edge to reveal");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(37, "button", 14);
    \u0275\u0275domListener("click", function QuickSettingsComponent_Template_button_click_37_listener() {
      return ctx.setAutoHide(!ctx.autoHide);
    });
    \u0275\u0275domElement(38, "span", 15);
    \u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(16);
    \u0275\u0275classProp("active", ctx.theme === "dark");
    \u0275\u0275attribute("aria-checked", ctx.theme === "dark");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("active", ctx.theme === "light");
    \u0275\u0275attribute("aria-checked", ctx.theme === "light");
    \u0275\u0275advance(16);
    \u0275\u0275classProp("on", ctx.autoHide);
    \u0275\u0275attribute("aria-checked", ctx.autoHide)("aria-label", "Auto-hide taskbar");
  }
}, dependencies: [CommonModule], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  position: absolute;\n  bottom: calc(100% + 10px);\n  right: 6px;\n  width: 372px;\n  max-width: calc(100vw - 32px);\n  pointer-events: auto;\n  z-index: 10020;\n}\n.qs-panel[_ngcontent-%COMP%] {\n  background: rgba(28, 28, 30, 0.92);\n  backdrop-filter: blur(32px) saturate(180%);\n  -webkit-backdrop-filter: blur(32px) saturate(180%);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 14px;\n  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.06);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  animation: _ngcontent-%COMP%_qsPop 0.18s cubic-bezier(0.16, 1, 0.3, 1);\n  transform-origin: bottom right;\n}\n@keyframes _ngcontent-%COMP%_qsPop {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.qs-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.qs-title[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.92);\n  letter-spacing: 0.01em;\n}\n.qs-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.qs-section-title[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: rgba(255, 255, 255, 0.45);\n  padding: 0 4px;\n}\n.qs-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  transition: background 0.15s ease;\n}\n.qs-row[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.07);\n}\n.qs-row-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: rgba(255, 255, 255, 0.75);\n  flex-shrink: 0;\n  width: 24px;\n  text-align: center;\n}\n.qs-row-text[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.qs-row-label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.9);\n}\n.qs-row-desc[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: rgba(255, 255, 255, 0.5);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.qs-segmented[_ngcontent-%COMP%] {\n  display: flex;\n  background: rgba(0, 0, 0, 0.35);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 8px;\n  padding: 2px;\n  gap: 2px;\n  flex-shrink: 0;\n}\n.qs-seg-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  border: none;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.75rem;\n  font-weight: 500;\n  padding: 5px 10px;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.qs-seg-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.qs-seg-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n  color: rgba(255, 255, 255, 0.9);\n}\n.qs-seg-btn.active[_ngcontent-%COMP%] {\n  background: var(--accent-primary, #0078d4);\n  color: #fff;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);\n}\n.qs-switch[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 20px;\n  border-radius: 12px;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  background: rgba(0, 0, 0, 0.4);\n  position: relative;\n  cursor: pointer;\n  padding: 0;\n  flex-shrink: 0;\n  transition: background 0.2s ease, border-color 0.2s ease;\n}\n.qs-switch[_ngcontent-%COMP%]   .qs-knob[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.85);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);\n  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.qs-switch.on[_ngcontent-%COMP%] {\n  background: var(--accent-primary, #0078d4);\n  border-color: var(--accent-primary, #0078d4);\n}\n.qs-switch.on[_ngcontent-%COMP%]   .qs-knob[_ngcontent-%COMP%] {\n  transform: translateX(20px);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-panel[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .qs-panel[_ngcontent-%COMP%] {\n  background: rgba(244, 244, 248, 0.95);\n  border: 1px solid rgba(0, 0, 0, 0.08);\n  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.8);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-title[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .qs-title[_ngcontent-%COMP%] {\n  color: rgba(0, 0, 0, 0.88);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-section-title[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .qs-section-title[_ngcontent-%COMP%] {\n  color: rgba(0, 0, 0, 0.45);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-row[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .qs-row[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.03);\n  border-color: rgba(0, 0, 0, 0.06);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-row[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .qs-row[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.05);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-row-icon[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .qs-row-icon[_ngcontent-%COMP%] {\n  color: rgba(0, 0, 0, 0.65);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-row-label[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .qs-row-label[_ngcontent-%COMP%] {\n  color: rgba(0, 0, 0, 0.85);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-row-desc[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .qs-row-desc[_ngcontent-%COMP%] {\n  color: rgba(0, 0, 0, 0.5);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-segmented[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .qs-segmented[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.06);\n  border-color: rgba(0, 0, 0, 0.1);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-seg-btn[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .qs-seg-btn[_ngcontent-%COMP%] {\n  color: rgba(0, 0, 0, 0.6);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-seg-btn[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .qs-seg-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.07);\n  color: rgba(0, 0, 0, 0.9);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-switch[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .qs-switch[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.15);\n  border-color: rgba(0, 0, 0, 0.15);\n}\nbody.light-theme[_nghost-%COMP%]   .qs-switch[_ngcontent-%COMP%]   .qs-knob[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .qs-switch[_ngcontent-%COMP%]   .qs-knob[_ngcontent-%COMP%] {\n  background: #fff;\n}\n/*# sourceMappingURL=quick-settings.component.css.map */'], changeDetection: 0 });
var QuickSettingsComponent = _QuickSettingsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuickSettingsComponent, [{
    type: Component,
    args: [{ selector: "app-quick-settings", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule], template: `<div class="qs-panel" role="dialog" aria-label="Quick settings">
    <div class="qs-header">
        <span class="qs-title">Quick Settings</span>
    </div>

    <!-- Appearance -->
    <div class="qs-section">
        <div class="qs-section-title">Appearance</div>
        <div class="qs-row">
            <span class="material-icons qs-row-icon" aria-hidden="true">dark_mode</span>
            <div class="qs-row-text">
                <span class="qs-row-label">Theme</span>
                <span class="qs-row-desc">Switch between dark and light desktop</span>
            </div>
            <div class="qs-segmented" role="radiogroup" aria-label="Theme">
                <button type="button" class="qs-seg-btn" [class.active]="theme === 'dark'"
                        (click)="setTheme('dark')" role="radio" [attr.aria-checked]="theme === 'dark'"
                        title="Dark theme">
                    <span class="material-icons" aria-hidden="true">dark_mode</span>
                    <span>Dark</span>
                </button>
                <button type="button" class="qs-seg-btn" [class.active]="theme === 'light'"
                        (click)="setTheme('light')" role="radio" [attr.aria-checked]="theme === 'light'"
                        title="Light theme">
                    <span class="material-icons" aria-hidden="true">light_mode</span>
                    <span>Light</span>
                </button>
            </div>
        </div>
    </div>

    <!-- Taskbar -->
    <div class="qs-section">
        <div class="qs-section-title">Taskbar</div>
        <div class="qs-row">
            <span class="material-icons qs-row-icon" aria-hidden="true">keyboard_arrow_up</span>
            <div class="qs-row-text">
                <span class="qs-row-label">Auto-hide taskbar</span>
                <span class="qs-row-desc">Hover the bottom edge to reveal</span>
            </div>
            <button type="button" class="qs-switch" [class.on]="autoHide"
                    (click)="setAutoHide(!autoHide)" role="switch"
                    [attr.aria-checked]="autoHide" [attr.aria-label]="'Auto-hide taskbar'">
                <span class="qs-knob"></span>
            </button>
        </div>
    </div>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/core/layout/taskbar/quick-settings/quick-settings.component.scss */\n:host {\n  position: absolute;\n  bottom: calc(100% + 10px);\n  right: 6px;\n  width: 372px;\n  max-width: calc(100vw - 32px);\n  pointer-events: auto;\n  z-index: 10020;\n}\n.qs-panel {\n  background: rgba(28, 28, 30, 0.92);\n  backdrop-filter: blur(32px) saturate(180%);\n  -webkit-backdrop-filter: blur(32px) saturate(180%);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 14px;\n  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.06);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  animation: qsPop 0.18s cubic-bezier(0.16, 1, 0.3, 1);\n  transform-origin: bottom right;\n}\n@keyframes qsPop {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.qs-header {\n  display: flex;\n  align-items: center;\n}\n.qs-title {\n  font-size: 0.95rem;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.92);\n  letter-spacing: 0.01em;\n}\n.qs-section {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.qs-section-title {\n  font-size: 0.68rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: rgba(255, 255, 255, 0.45);\n  padding: 0 4px;\n}\n.qs-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  transition: background 0.15s ease;\n}\n.qs-row:hover {\n  background: rgba(255, 255, 255, 0.07);\n}\n.qs-row-icon {\n  font-size: 20px;\n  color: rgba(255, 255, 255, 0.75);\n  flex-shrink: 0;\n  width: 24px;\n  text-align: center;\n}\n.qs-row-text {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.qs-row-label {\n  font-size: 0.85rem;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.9);\n}\n.qs-row-desc {\n  font-size: 0.72rem;\n  color: rgba(255, 255, 255, 0.5);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.qs-segmented {\n  display: flex;\n  background: rgba(0, 0, 0, 0.35);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 8px;\n  padding: 2px;\n  gap: 2px;\n  flex-shrink: 0;\n}\n.qs-seg-btn {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  border: none;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.75rem;\n  font-weight: 500;\n  padding: 5px 10px;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.qs-seg-btn .material-icons {\n  font-size: 15px;\n}\n.qs-seg-btn:hover {\n  background: rgba(255, 255, 255, 0.08);\n  color: rgba(255, 255, 255, 0.9);\n}\n.qs-seg-btn.active {\n  background: var(--accent-primary, #0078d4);\n  color: #fff;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);\n}\n.qs-switch {\n  width: 40px;\n  height: 20px;\n  border-radius: 12px;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  background: rgba(0, 0, 0, 0.4);\n  position: relative;\n  cursor: pointer;\n  padding: 0;\n  flex-shrink: 0;\n  transition: background 0.2s ease, border-color 0.2s ease;\n}\n.qs-switch .qs-knob {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.85);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);\n  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.qs-switch.on {\n  background: var(--accent-primary, #0078d4);\n  border-color: var(--accent-primary, #0078d4);\n}\n.qs-switch.on .qs-knob {\n  transform: translateX(20px);\n}\n:host-context(body.light-theme) .qs-panel {\n  background: rgba(244, 244, 248, 0.95);\n  border: 1px solid rgba(0, 0, 0, 0.08);\n  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.8);\n}\n:host-context(body.light-theme) .qs-title {\n  color: rgba(0, 0, 0, 0.88);\n}\n:host-context(body.light-theme) .qs-section-title {\n  color: rgba(0, 0, 0, 0.45);\n}\n:host-context(body.light-theme) .qs-row {\n  background: rgba(0, 0, 0, 0.03);\n  border-color: rgba(0, 0, 0, 0.06);\n}\n:host-context(body.light-theme) .qs-row:hover {\n  background: rgba(0, 0, 0, 0.05);\n}\n:host-context(body.light-theme) .qs-row-icon {\n  color: rgba(0, 0, 0, 0.65);\n}\n:host-context(body.light-theme) .qs-row-label {\n  color: rgba(0, 0, 0, 0.85);\n}\n:host-context(body.light-theme) .qs-row-desc {\n  color: rgba(0, 0, 0, 0.5);\n}\n:host-context(body.light-theme) .qs-segmented {\n  background: rgba(0, 0, 0, 0.06);\n  border-color: rgba(0, 0, 0, 0.1);\n}\n:host-context(body.light-theme) .qs-seg-btn {\n  color: rgba(0, 0, 0, 0.6);\n}\n:host-context(body.light-theme) .qs-seg-btn:hover {\n  background: rgba(0, 0, 0, 0.07);\n  color: rgba(0, 0, 0, 0.9);\n}\n:host-context(body.light-theme) .qs-switch {\n  background: rgba(0, 0, 0, 0.15);\n  border-color: rgba(0, 0, 0, 0.15);\n}\n:host-context(body.light-theme) .qs-switch .qs-knob {\n  background: #fff;\n}\n/*# sourceMappingURL=quick-settings.component.css.map */\n'] }]
  }], null, { autoHide: [{
    type: Input
  }], theme: [{
    type: Input
  }], autoHideChange: [{
    type: Output
  }], themeChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QuickSettingsComponent, { className: "QuickSettingsComponent", filePath: "app/core/layout/taskbar/quick-settings/quick-settings.component.ts", lineNumber: 13 });
})();

// src/app/core/layout/taskbar/taskbar.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.code;
function TaskbarComponent_For_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 27);
  }
}
function TaskbarComponent_For_7_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 28);
  }
}
function TaskbarComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function TaskbarComponent_For_7_Template_button_click_0_listener() {
      const win_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onTaskClick(win_r2.id));
    });
    \u0275\u0275elementStart(1, "span", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, TaskbarComponent_For_7_Conditional_3_Template, 1, 0, "span", 27)(4, TaskbarComponent_For_7_Conditional_4_Template, 1, 0, "span", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const win_r2 = ctx.$implicit;
    \u0275\u0275classProp("active", win_r2.isActive && win_r2.state !== "minimized")("open", win_r2.state !== "minimized")("minimized", win_r2.state === "minimized");
    \u0275\u0275property("title", win_r2.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(win_r2.icon || "web_asset");
    \u0275\u0275advance();
    \u0275\u0275conditional(win_r2.isActive && win_r2.state !== "minimized" ? 3 : win_r2.state !== "minimized" ? 4 : -1);
  }
}
function TaskbarComponent_Conditional_19_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275listener("click", function TaskbarComponent_Conditional_19_For_2_Template_div_click_0_listener() {
      const lang_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.changeLanguage(lang_r5.code));
    });
    \u0275\u0275elementStart(1, "span", 31);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lang_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r2.currentLang === lang_r5.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(lang_r5.flag);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", lang_r5.label, " ");
  }
}
function TaskbarComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, TaskbarComponent_Conditional_19_For_2_Template, 4, 4, "div", 29, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.languages);
  }
}
function TaskbarComponent_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-quick-settings", 32);
    \u0275\u0275listener("click", function TaskbarComponent_Conditional_44_Template_app_quick_settings_click_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    })("autoHideChange", function TaskbarComponent_Conditional_44_Template_app_quick_settings_autoHideChange_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setAutoHide($event));
    })("themeChange", function TaskbarComponent_Conditional_44_Template_app_quick_settings_themeChange_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setTheme($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("autoHide", ctx_r2.isAutoHide)("theme", ctx_r2.themeService.theme());
  }
}
var _TaskbarComponent = class _TaskbarComponent {
  constructor() {
    this.windowService = inject(WindowService);
    this.themeService = inject(ThemeService);
    this.translate = inject(TranslateService);
    this.cdr = inject(ChangeDetectorRef);
    this.currentTime = /* @__PURE__ */ new Date();
    this.isAutoHide = false;
    this.AUTO_HIDE_ZONE = 58;
    this.HOT_EDGE = 14;
    this.FLYOUT_ZONE = 400;
    this.toggleStart = new EventEmitter();
    this.toggleChat = new EventEmitter();
    this.languages = [
      { code: "en", label: "English", flag: "\u{1F1EC}\u{1F1E7}" },
      { code: "de", label: "Deutsch", flag: "\u{1F1E9}\u{1F1EA}" },
      { code: "zh", label: "\u4E2D\u6587", flag: "\u{1F1E8}\u{1F1F3}" }
    ];
    this.isLangMenuOpen = false;
    this.isSettingsOpen = false;
    this.currentLang = "en";
    setInterval(() => {
      this.currentTime = /* @__PURE__ */ new Date();
      this.cdr.markForCheck();
    }, 3e4);
    this.currentLang = this.translate.currentLang || this.translate.defaultLang || "en";
    this.translate.onLangChange.subscribe((event) => {
      this.currentLang = event.lang;
      this.cdr.markForCheck();
    });
  }
  ngOnInit() {
    let saved = "0";
    try {
      saved = localStorage.getItem("w11-taskbar-hidden") || "0";
    } catch {
    }
    if (saved === "1") {
      this.setAutoHide(true);
    }
    document.addEventListener("mousemove", (e) => {
      if (!this.isAutoHide)
        return;
      const body = document.body;
      const revealed = body.getAttribute("data-taskbar-reveal") === "true";
      const zone = this.isLangMenuOpen || this.isSettingsOpen ? this.FLYOUT_ZONE : this.AUTO_HIDE_ZONE;
      if (revealed) {
        if (e.clientY < window.innerHeight - zone) {
          body.removeAttribute("data-taskbar-reveal");
        }
      } else if (e.clientY >= window.innerHeight - this.HOT_EDGE) {
        body.setAttribute("data-taskbar-reveal", "true");
      }
    });
  }
  toggleSettings() {
    this.isSettingsOpen = !this.isSettingsOpen;
    if (this.isSettingsOpen) {
      this.isLangMenuOpen = false;
    }
    this.cdr.markForCheck();
  }
  setTheme(theme) {
    this.themeService.setTheme(theme);
  }
  onEscape() {
    this.isLangMenuOpen = false;
    this.isSettingsOpen = false;
    this.cdr.markForCheck();
  }
  toggleAutoHide() {
    this.setAutoHide(!this.isAutoHide);
  }
  setAutoHide(on) {
    this.isAutoHide = on;
    const body = document.body;
    if (on) {
      body.setAttribute("data-taskbar-hidden", "true");
    } else {
      body.removeAttribute("data-taskbar-hidden");
      body.removeAttribute("data-taskbar-reveal");
    }
    try {
      localStorage.setItem("w11-taskbar-hidden", on ? "1" : "0");
    } catch {
    }
    this.cdr.markForCheck();
  }
  closeMenus() {
    this.isLangMenuOpen = false;
    this.isSettingsOpen = false;
    this.cdr.markForCheck();
  }
  toggleLangMenu() {
    this.isLangMenuOpen = !this.isLangMenuOpen;
  }
  changeLanguage(lang) {
    this.translate.use(lang);
    this.isLangMenuOpen = false;
    localStorage.setItem("language", lang);
  }
  onStartClick(event) {
    event.stopPropagation();
    this.toggleStart.emit();
  }
  onTaskClick(id) {
    const win = this.windowService.windows().find((w) => w.id === id);
    if (!win)
      return;
    if (win.isActive && win.state !== "minimized") {
      this.windowService.minimize(id);
    } else {
      this.windowService.focus(id);
    }
  }
  onChatClick() {
    this.toggleChat.emit();
  }
  onShowDesktop(event) {
    event.stopPropagation();
    this.windowService.windows().forEach((w) => this.windowService.minimize(w.id));
  }
  toggleTheme() {
    this.themeService.toggleTheme();
  }
  getThemeIcon() {
    const currentTheme = this.themeService.theme();
    return currentTheme === "dark" ? THEMES.light.icon : THEMES.dark.icon;
  }
  getThemeTooltip() {
    const currentTheme = this.themeService.theme();
    return currentTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
  }
};
_TaskbarComponent.\u0275fac = function TaskbarComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TaskbarComponent)();
};
_TaskbarComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TaskbarComponent, selectors: [["app-taskbar"]], hostBindings: function TaskbarComponent_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("keydown.escape", function TaskbarComponent_keydown_escape_HostBindingHandler() {
      return ctx.onEscape();
    }, \u0275\u0275resolveDocument)("click", function TaskbarComponent_click_HostBindingHandler() {
      return ctx.closeMenus();
    }, \u0275\u0275resolveDocument);
  }
}, outputs: { toggleStart: "toggleStart", toggleChat: "toggleChat" }, decls: 45, vars: 26, consts: [[1, "taskbar", 3, "click"], [1, "left-zone"], ["title", "Start", 1, "start-button", 3, "click"], ["src", "assets/images/logos/edupack-logo-no-bg.png", "alt", "Start", 1, "start-icon"], [1, "center-zone"], [1, "task-list"], [1, "task-item", 3, "active", "open", "minimized", "title"], [1, "system-tray"], ["title", "Chat", 1, "tray-icon", 3, "click"], [1, "material-icons"], [1, "lang-switcher", 3, "click"], ["title", "Language", 1, "tray-icon", 3, "click"], [1, "lang-code"], [1, "lang-menu"], [1, "tray-icon", 3, "click", "title"], ["title", "Notifications", 1, "tray-icon", 3, "click"], [1, "badge"], ["title", "Quick Settings", 1, "tray-icon", 3, "click"], [1, "tray-icon", "auto-hide-btn", 3, "click", "title"], [1, "clock", 3, "title"], [1, "clock-time"], [1, "clock-date"], ["title", "Show Desktop", 1, "tray-icon", "show-desktop", 3, "click"], [1, "show-desktop-line"], [1, "qs-flyout", 3, "autoHide", "theme"], [1, "task-item", 3, "click", "title"], [1, "material-icons", "task-icon"], [1, "indicator", "active-pill"], [1, "indicator", "open-dot"], [1, "lang-item", 3, "active"], [1, "lang-item", 3, "click"], [1, "lang-flag"], [1, "qs-flyout", 3, "click", "autoHideChange", "themeChange", "autoHide", "theme"]], template: function TaskbarComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275listener("click", function TaskbarComponent_Template_div_click_0_listener() {
      return ctx.closeMenus();
    });
    \u0275\u0275elementStart(1, "div", 1)(2, "button", 2);
    \u0275\u0275listener("click", function TaskbarComponent_Template_button_click_2_listener($event) {
      return ctx.onStartClick($event);
    });
    \u0275\u0275element(3, "img", 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 4)(5, "div", 5);
    \u0275\u0275repeaterCreate(6, TaskbarComponent_For_7_Template, 5, 9, "button", 6, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 7)(9, "button", 8);
    \u0275\u0275listener("click", function TaskbarComponent_Template_button_click_9_listener($event) {
      ctx.onChatClick();
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(10, "span", 9);
    \u0275\u0275text(11, "chat_bubble_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 10);
    \u0275\u0275listener("click", function TaskbarComponent_Template_div_click_12_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(13, "button", 11);
    \u0275\u0275listener("click", function TaskbarComponent_Template_button_click_13_listener() {
      return ctx.toggleLangMenu();
    });
    \u0275\u0275elementStart(14, "span", 9);
    \u0275\u0275text(15, "language");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 12);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "uppercase");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(19, TaskbarComponent_Conditional_19_Template, 3, 0, "div", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 14);
    \u0275\u0275listener("click", function TaskbarComponent_Template_button_click_20_listener($event) {
      ctx.toggleTheme();
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(21, "span", 9);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 15);
    \u0275\u0275listener("click", function TaskbarComponent_Template_button_click_23_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(24, "span", 9);
    \u0275\u0275text(25, "notifications_none");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 16);
    \u0275\u0275text(27, "3");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "button", 17);
    \u0275\u0275listener("click", function TaskbarComponent_Template_button_click_28_listener($event) {
      ctx.toggleSettings();
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(29, "span", 9);
    \u0275\u0275text(30, "settings");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 18);
    \u0275\u0275listener("click", function TaskbarComponent_Template_button_click_31_listener($event) {
      ctx.toggleAutoHide();
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(32, "span", 9);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 19);
    \u0275\u0275pipe(35, "date");
    \u0275\u0275elementStart(36, "span", 20);
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span", 21);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "button", 22);
    \u0275\u0275listener("click", function TaskbarComponent_Template_button_click_42_listener($event) {
      return ctx.onShowDesktop($event);
    });
    \u0275\u0275element(43, "span", 23);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(44, TaskbarComponent_Conditional_44_Template, 1, 2, "app-quick-settings", 24);
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx.windowService.windows());
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 15, ctx.currentLang));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.isLangMenuOpen ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx.getThemeTooltip());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.getThemeIcon());
    \u0275\u0275advance(6);
    \u0275\u0275classProp("active", ctx.isSettingsOpen);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx.isAutoHide);
    \u0275\u0275property("title", ctx.isAutoHide ? "Auto-hide taskbar: ON (hover the bottom edge to reveal)" : "Auto-hide taskbar: OFF");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.isAutoHide ? "keyboard_arrow_up" : "keyboard_arrow_down");
    \u0275\u0275advance();
    \u0275\u0275property("title", \u0275\u0275interpolate(\u0275\u0275pipeBind2(35, 17, ctx.currentTime, "fullDate")));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(38, 20, ctx.currentTime, "HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(41, 23, ctx.currentTime, "dd/MM/yyyy"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx.isSettingsOpen ? 44 : -1);
  }
}, dependencies: [CommonModule, QuickSettingsComponent, UpperCasePipe, DatePipe], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  position: fixed;\n  bottom: 10px;\n  left: 50%;\n  transform: translateX(-50%);\n  width: calc(100% - 20px);\n  max-width: 1440px;\n  z-index: 10000;\n  pointer-events: none;\n}\nbody[data-taskbar-hidden][_nghost-%COMP%], body[data-taskbar-hidden]   [_nghost-%COMP%] {\n  transform: translateX(-50%) translateY(110%);\n  pointer-events: none;\n  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n}\nbody[data-taskbar-hidden][data-taskbar-reveal][_nghost-%COMP%], body[data-taskbar-hidden][data-taskbar-reveal]   [_nghost-%COMP%] {\n  transform: translateX(-50%) translateY(0);\n  pointer-events: auto;\n}\n.taskbar[_ngcontent-%COMP%] {\n  height: 50px;\n  pointer-events: all;\n  background: rgba(22, 22, 28, 0.82);\n  backdrop-filter: blur(40px) saturate(200%);\n  -webkit-backdrop-filter: blur(40px) saturate(200%);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  box-shadow:\n    0 2px 6px rgba(0, 0, 0, 0.12),\n    0 8px 24px rgba(0, 0, 0, 0.35),\n    0 20px 60px rgba(0, 0, 0, 0.25),\n    inset 0 1px 0 rgba(255, 255, 255, 0.08);\n}\n.left-zone[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 0 6px;\n  flex-shrink: 0;\n}\n.start-button[_ngcontent-%COMP%] {\n  width: 46px;\n  height: 44px;\n  border-radius: 10px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s ease, transform 0.15s ease;\n  flex-shrink: 0;\n}\n.start-button[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.1);\n  transform: scale(1.04);\n}\n.start-button[_ngcontent-%COMP%]:active {\n  background: rgba(255, 255, 255, 0.16);\n  transform: scale(0.97);\n}\n.start-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  object-fit: contain;\n  filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.4));\n  transition: transform 0.2s ease;\n}\n.start-button[_ngcontent-%COMP%]:hover   .start-icon[_ngcontent-%COMP%] {\n  transform: scale(1.06);\n}\n.center-zone[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.task-list[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  max-width: 600px;\n  overflow: hidden;\n}\n.task-item[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  border-radius: 7px;\n  color: rgba(255, 255, 255, 0.65);\n  position: relative;\n  transition: background 0.15s ease, color 0.15s ease;\n  flex-shrink: 0;\n  gap: 0;\n}\n.task-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  display: block;\n  line-height: 1;\n  pointer-events: none;\n}\n.task-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.09);\n  color: rgba(255, 255, 255, 0.95);\n}\n.task-item.active[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.12);\n  color: #fff;\n}\n.task-item.minimized[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.35);\n}\n.indicator[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 4px;\n  left: 50%;\n  transform: translateX(-50%);\n  border-radius: 3px;\n  pointer-events: none;\n}\n.active-pill[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 3px;\n  background: var(--accent-primary, #0078d4);\n  box-shadow: 0 0 6px var(--accent-primary, #0078d4);\n}\n.open-dot[_ngcontent-%COMP%] {\n  width: 5px;\n  height: 3px;\n  background: rgba(255, 255, 255, 0.45);\n}\n.system-tray[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 2px;\n  padding: 0 4px;\n  flex-shrink: 0;\n}\n.tray-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 38px;\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  border-radius: 6px;\n  color: rgba(255, 255, 255, 0.65);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  transition: background 0.15s ease, color 0.15s ease;\n  flex-shrink: 0;\n}\n.tray-icon[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.09);\n  color: rgba(255, 255, 255, 0.95);\n}\n.tray-icon.auto-hide-btn.active[_ngcontent-%COMP%], \n.tray-icon.active[_ngcontent-%COMP%] {\n  background: rgba(0, 120, 212, 0.2);\n  color: #0078d4;\n  box-shadow: inset 0 0 0 1px rgba(0, 120, 212, 0.35);\n}\n.tray-icon[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n  pointer-events: none;\n}\n.badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 5px;\n  right: 4px;\n  background: #ef4444;\n  color: white;\n  font-size: 0.55rem;\n  height: 13px;\n  min-width: 13px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  padding: 0 3px;\n  font-weight: 700;\n  pointer-events: none;\n}\n.lang-switcher[_ngcontent-%COMP%] {\n  position: relative;\n}\n.tray-icon[_ngcontent-%COMP%]   .lang-code[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  margin-top: 1px;\n  pointer-events: none;\n}\n.lang-menu[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: calc(100% + 6px);\n  right: 0;\n  background: rgba(28, 28, 28, 0.96);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  backdrop-filter: blur(20px) saturate(180%);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 10px;\n  padding: 6px;\n  min-width: 130px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  animation: _ngcontent-%COMP%_popUp 0.15s ease-out;\n  z-index: 10010;\n}\n@keyframes _ngcontent-%COMP%_popUp {\n  from {\n    opacity: 0;\n    transform: translateY(8px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.lang-item[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n  border-radius: 6px;\n  cursor: pointer;\n  color: rgba(255, 255, 255, 0.85);\n  transition: background 0.15s;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.85rem;\n}\n.lang-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n}\n.lang-item.active[_ngcontent-%COMP%] {\n  background: var(--accent-primary, #0078d4);\n  color: #fff;\n}\n.lang-flag[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n}\n.clock[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  justify-content: center;\n  padding: 0 8px;\n  cursor: default;\n  min-width: 68px;\n  border-radius: 6px;\n  height: 38px;\n  transition: background 0.15s;\n}\n.clock[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.09);\n}\n.clock-time[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.9);\n  line-height: 1.3;\n  letter-spacing: 0.02em;\n}\n.clock-date[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  color: rgba(255, 255, 255, 0.55);\n  line-height: 1.2;\n}\n.show-desktop[_ngcontent-%COMP%] {\n  width: 10px;\n  min-width: 10px;\n  height: 100%;\n  border-left: 1px solid rgba(255, 255, 255, 0.08) !important;\n  border-radius: 0 16px 16px 0;\n  padding: 0;\n  margin-left: 2px;\n}\n.show-desktop-line[_ngcontent-%COMP%] {\n  display: none;\n}\n.show-desktop[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\nbody.light-theme[_nghost-%COMP%]   .taskbar[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .taskbar[_ngcontent-%COMP%] {\n  background: rgba(236, 236, 240, 0.82);\n  border: 1px solid rgba(0, 0, 0, 0.09);\n  box-shadow:\n    0 2px 6px rgba(0, 0, 0, 0.06),\n    0 8px 24px rgba(0, 0, 0, 0.12),\n    0 20px 60px rgba(0, 0, 0, 0.08),\n    inset 0 1px 0 rgba(255, 255, 255, 0.7);\n}\nbody.light-theme[_nghost-%COMP%]   .start-button[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .start-button[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.07);\n}\nbody.light-theme[_nghost-%COMP%]   .task-item[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .task-item[_ngcontent-%COMP%], \nbody.light-theme[_nghost-%COMP%]   .tray-icon[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .tray-icon[_ngcontent-%COMP%] {\n  color: rgba(0, 0, 0, 0.65);\n}\nbody.light-theme[_nghost-%COMP%]   .task-item[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .task-item[_ngcontent-%COMP%]:hover, \nbody.light-theme[_nghost-%COMP%]   .tray-icon[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .tray-icon[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.06);\n  color: rgba(0, 0, 0, 0.9);\n}\nbody.light-theme[_nghost-%COMP%]   .task-item.active[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .task-item.active[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.08);\n  color: rgba(0, 0, 0, 0.9);\n}\nbody.light-theme[_nghost-%COMP%]   .task-separator[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .task-separator[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.15);\n}\nbody.light-theme[_nghost-%COMP%]   .clock-time[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .clock-time[_ngcontent-%COMP%] {\n  color: rgba(0, 0, 0, 0.85);\n}\nbody.light-theme[_nghost-%COMP%]   .clock-date[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .clock-date[_ngcontent-%COMP%] {\n  color: rgba(0, 0, 0, 0.5);\n}\nbody.light-theme[_nghost-%COMP%]   .open-dot[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .open-dot[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.35);\n}\nbody.light-theme[_nghost-%COMP%]   .lang-menu[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .lang-menu[_ngcontent-%COMP%] {\n  background: rgba(240, 240, 240, 0.98);\n  border-color: rgba(0, 0, 0, 0.1);\n}\nbody.light-theme[_nghost-%COMP%]   .lang-item[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .lang-item[_ngcontent-%COMP%] {\n  color: rgba(0, 0, 0, 0.8);\n}\nbody.light-theme[_nghost-%COMP%]   .lang-item[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .lang-item[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.06);\n}\nbody.light-theme[_nghost-%COMP%]   .show-desktop[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .show-desktop[_ngcontent-%COMP%] {\n  border-left-color: rgba(0, 0, 0, 0.1) !important;\n}\nbody.light-theme[_nghost-%COMP%]   .show-desktop[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .show-desktop[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.06);\n}\nbody.light-theme[_nghost-%COMP%]   .task-separator[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .task-separator[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.12);\n}\n.badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 5px;\n  right: 4px;\n  background: #ef4444;\n  color: white;\n  font-size: 0.55rem;\n  height: 13px;\n  min-width: 13px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  padding: 0 3px;\n  font-weight: 700;\n}\n/*# sourceMappingURL=taskbar.component.css.map */'], changeDetection: 0 });
var TaskbarComponent = _TaskbarComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TaskbarComponent, [{
    type: Component,
    args: [{ selector: "app-taskbar", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, QuickSettingsComponent], template: `
    <div class="taskbar" (click)="closeMenus()">

        <!-- Left: Start button -->
        <div class="left-zone">
            <button class="start-button" (click)="onStartClick($event)" title="Start">
                <img src="assets/images/logos/edupack-logo-no-bg.png" alt="Start" class="start-icon">
            </button>
        </div>

        <!-- Center: Open windows (centered via flex spacers) -->
        <div class="center-zone">
            <div class="task-list">
                @for (win of windowService.windows(); track win.id) {
                    <button
                        class="task-item"
                        [class.active]="win.isActive && win.state !== 'minimized'"
                        [class.open]="win.state !== 'minimized'"
                        [class.minimized]="win.state === 'minimized'"
                        (click)="onTaskClick(win.id)"
                        [title]="win.title">
                        <span class="material-icons task-icon">{{ win.icon || 'web_asset' }}</span>
                        @if (win.isActive && win.state !== 'minimized') {
                            <span class="indicator active-pill"></span>
                        } @else if (win.state !== 'minimized') {
                            <span class="indicator open-dot"></span>
                        }
                    </button>
                }
            </div>
        </div>

        <!-- Right: System Tray -->
        <div class="system-tray">
            <button class="tray-icon" (click)="onChatClick(); $event.stopPropagation()" title="Chat">
                <span class="material-icons">chat_bubble_outline</span>
            </button>

            <div class="lang-switcher" (click)="$event.stopPropagation()">
                <button class="tray-icon" (click)="toggleLangMenu()" title="Language">
                    <span class="material-icons">language</span>
                    <span class="lang-code">{{ currentLang | uppercase }}</span>
                </button>
                @if (isLangMenuOpen) {
                    <div class="lang-menu">
                        @for (lang of languages; track lang.code) {
                            <div class="lang-item" (click)="changeLanguage(lang.code)" [class.active]="currentLang === lang.code">
                                <span class="lang-flag">{{ lang.flag }}</span>
                                {{ lang.label }}
                            </div>
                        }
                    </div>
                }
            </div>

            <button class="tray-icon" (click)="toggleTheme(); $event.stopPropagation()" [title]="getThemeTooltip()">
                <span class="material-icons">{{ getThemeIcon() }}</span>
            </button>

            <button class="tray-icon" title="Notifications" (click)="$event.stopPropagation()">
                <span class="material-icons">notifications_none</span>
                <span class="badge">3</span>
            </button>

            <button class="tray-icon" title="Quick Settings" [class.active]="isSettingsOpen"
                    (click)="toggleSettings(); $event.stopPropagation()">
                <span class="material-icons">settings</span>
            </button>

            <button class="tray-icon auto-hide-btn" [class.active]="isAutoHide"
                    [title]="isAutoHide ? 'Auto-hide taskbar: ON (hover the bottom edge to reveal)' : 'Auto-hide taskbar: OFF'"
                    (click)="toggleAutoHide(); $event.stopPropagation()">
                <span class="material-icons">{{ isAutoHide ? 'keyboard_arrow_up' : 'keyboard_arrow_down' }}</span>
            </button>

            <div class="clock" title="{{ currentTime | date:'fullDate' }}">
                <span class="clock-time">{{ currentTime | date: 'HH:mm' }}</span>
                <span class="clock-date">{{ currentTime | date: 'dd/MM/yyyy' }}</span>
            </div>

            <button class="tray-icon show-desktop" title="Show Desktop" (click)="onShowDesktop($event)">
                <span class="show-desktop-line"></span>
            </button>
        </div>
    </div>

    @if (isSettingsOpen) {
        <app-quick-settings
            class="qs-flyout"
            (click)="$event.stopPropagation()"
            [autoHide]="isAutoHide"
            [theme]="themeService.theme()"
            (autoHideChange)="setAutoHide($event)"
            (themeChange)="setTheme($event)">
        </app-quick-settings>
    }
  `, styles: ['@charset "UTF-8";\n\n/* angular:styles/component:scss;2bce01284afc09412656654fbce6fbc23aa5c9617246e8e56afe0aa98720d240;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/layout/taskbar/taskbar.component.ts */\n:host {\n  position: fixed;\n  bottom: 10px;\n  left: 50%;\n  transform: translateX(-50%);\n  width: calc(100% - 20px);\n  max-width: 1440px;\n  z-index: 10000;\n  pointer-events: none;\n}\n:host-context(body[data-taskbar-hidden]) {\n  transform: translateX(-50%) translateY(110%);\n  pointer-events: none;\n  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n}\n:host-context(body[data-taskbar-hidden][data-taskbar-reveal]) {\n  transform: translateX(-50%) translateY(0);\n  pointer-events: auto;\n}\n.taskbar {\n  height: 50px;\n  pointer-events: all;\n  background: rgba(22, 22, 28, 0.82);\n  backdrop-filter: blur(40px) saturate(200%);\n  -webkit-backdrop-filter: blur(40px) saturate(200%);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  box-shadow:\n    0 2px 6px rgba(0, 0, 0, 0.12),\n    0 8px 24px rgba(0, 0, 0, 0.35),\n    0 20px 60px rgba(0, 0, 0, 0.25),\n    inset 0 1px 0 rgba(255, 255, 255, 0.08);\n}\n.left-zone {\n  display: flex;\n  align-items: center;\n  padding: 0 6px;\n  flex-shrink: 0;\n}\n.start-button {\n  width: 46px;\n  height: 44px;\n  border-radius: 10px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s ease, transform 0.15s ease;\n  flex-shrink: 0;\n}\n.start-button:hover {\n  background: rgba(255, 255, 255, 0.1);\n  transform: scale(1.04);\n}\n.start-button:active {\n  background: rgba(255, 255, 255, 0.16);\n  transform: scale(0.97);\n}\n.start-icon {\n  width: 36px;\n  height: 36px;\n  object-fit: contain;\n  filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.4));\n  transition: transform 0.2s ease;\n}\n.start-button:hover .start-icon {\n  transform: scale(1.06);\n}\n.center-zone {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.task-list {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  max-width: 600px;\n  overflow: hidden;\n}\n.task-item {\n  width: 42px;\n  height: 42px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  border-radius: 7px;\n  color: rgba(255, 255, 255, 0.65);\n  position: relative;\n  transition: background 0.15s ease, color 0.15s ease;\n  flex-shrink: 0;\n  gap: 0;\n}\n.task-icon {\n  font-size: 20px;\n  display: block;\n  line-height: 1;\n  pointer-events: none;\n}\n.task-item:hover {\n  background: rgba(255, 255, 255, 0.09);\n  color: rgba(255, 255, 255, 0.95);\n}\n.task-item.active {\n  background: rgba(255, 255, 255, 0.12);\n  color: #fff;\n}\n.task-item.minimized {\n  color: rgba(255, 255, 255, 0.35);\n}\n.indicator {\n  position: absolute;\n  bottom: 4px;\n  left: 50%;\n  transform: translateX(-50%);\n  border-radius: 3px;\n  pointer-events: none;\n}\n.active-pill {\n  width: 18px;\n  height: 3px;\n  background: var(--accent-primary, #0078d4);\n  box-shadow: 0 0 6px var(--accent-primary, #0078d4);\n}\n.open-dot {\n  width: 5px;\n  height: 3px;\n  background: rgba(255, 255, 255, 0.45);\n}\n.system-tray {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 2px;\n  padding: 0 4px;\n  flex-shrink: 0;\n}\n.tray-icon {\n  width: 36px;\n  height: 38px;\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  border-radius: 6px;\n  color: rgba(255, 255, 255, 0.65);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  transition: background 0.15s ease, color 0.15s ease;\n  flex-shrink: 0;\n}\n.tray-icon:hover {\n  background: rgba(255, 255, 255, 0.09);\n  color: rgba(255, 255, 255, 0.95);\n}\n.tray-icon.auto-hide-btn.active,\n.tray-icon.active {\n  background: rgba(0, 120, 212, 0.2);\n  color: #0078d4;\n  box-shadow: inset 0 0 0 1px rgba(0, 120, 212, 0.35);\n}\n.tray-icon .material-icons {\n  font-size: 18px;\n  pointer-events: none;\n}\n.badge {\n  position: absolute;\n  top: 5px;\n  right: 4px;\n  background: #ef4444;\n  color: white;\n  font-size: 0.55rem;\n  height: 13px;\n  min-width: 13px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  padding: 0 3px;\n  font-weight: 700;\n  pointer-events: none;\n}\n.lang-switcher {\n  position: relative;\n}\n.tray-icon .lang-code {\n  font-size: 0.65rem;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  margin-top: 1px;\n  pointer-events: none;\n}\n.lang-menu {\n  position: absolute;\n  bottom: calc(100% + 6px);\n  right: 0;\n  background: rgba(28, 28, 28, 0.96);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  backdrop-filter: blur(20px) saturate(180%);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 10px;\n  padding: 6px;\n  min-width: 130px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  animation: popUp 0.15s ease-out;\n  z-index: 10010;\n}\n@keyframes popUp {\n  from {\n    opacity: 0;\n    transform: translateY(8px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.lang-item {\n  padding: 8px 12px;\n  border-radius: 6px;\n  cursor: pointer;\n  color: rgba(255, 255, 255, 0.85);\n  transition: background 0.15s;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.85rem;\n}\n.lang-item:hover {\n  background: rgba(255, 255, 255, 0.08);\n}\n.lang-item.active {\n  background: var(--accent-primary, #0078d4);\n  color: #fff;\n}\n.lang-flag {\n  font-size: 1.1rem;\n}\n.clock {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  justify-content: center;\n  padding: 0 8px;\n  cursor: default;\n  min-width: 68px;\n  border-radius: 6px;\n  height: 38px;\n  transition: background 0.15s;\n}\n.clock:hover {\n  background: rgba(255, 255, 255, 0.09);\n}\n.clock-time {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.9);\n  line-height: 1.3;\n  letter-spacing: 0.02em;\n}\n.clock-date {\n  font-size: 0.68rem;\n  color: rgba(255, 255, 255, 0.55);\n  line-height: 1.2;\n}\n.show-desktop {\n  width: 10px;\n  min-width: 10px;\n  height: 100%;\n  border-left: 1px solid rgba(255, 255, 255, 0.08) !important;\n  border-radius: 0 16px 16px 0;\n  padding: 0;\n  margin-left: 2px;\n}\n.show-desktop-line {\n  display: none;\n}\n.show-desktop:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n:host-context(body.light-theme) .taskbar {\n  background: rgba(236, 236, 240, 0.82);\n  border: 1px solid rgba(0, 0, 0, 0.09);\n  box-shadow:\n    0 2px 6px rgba(0, 0, 0, 0.06),\n    0 8px 24px rgba(0, 0, 0, 0.12),\n    0 20px 60px rgba(0, 0, 0, 0.08),\n    inset 0 1px 0 rgba(255, 255, 255, 0.7);\n}\n:host-context(body.light-theme) .start-button:hover {\n  background: rgba(0, 0, 0, 0.07);\n}\n:host-context(body.light-theme) .task-item,\n:host-context(body.light-theme) .tray-icon {\n  color: rgba(0, 0, 0, 0.65);\n}\n:host-context(body.light-theme) .task-item:hover,\n:host-context(body.light-theme) .tray-icon:hover {\n  background: rgba(0, 0, 0, 0.06);\n  color: rgba(0, 0, 0, 0.9);\n}\n:host-context(body.light-theme) .task-item.active {\n  background: rgba(0, 0, 0, 0.08);\n  color: rgba(0, 0, 0, 0.9);\n}\n:host-context(body.light-theme) .task-separator {\n  background: rgba(0, 0, 0, 0.15);\n}\n:host-context(body.light-theme) .clock-time {\n  color: rgba(0, 0, 0, 0.85);\n}\n:host-context(body.light-theme) .clock-date {\n  color: rgba(0, 0, 0, 0.5);\n}\n:host-context(body.light-theme) .open-dot {\n  background: rgba(0, 0, 0, 0.35);\n}\n:host-context(body.light-theme) .lang-menu {\n  background: rgba(240, 240, 240, 0.98);\n  border-color: rgba(0, 0, 0, 0.1);\n}\n:host-context(body.light-theme) .lang-item {\n  color: rgba(0, 0, 0, 0.8);\n}\n:host-context(body.light-theme) .lang-item:hover {\n  background: rgba(0, 0, 0, 0.06);\n}\n:host-context(body.light-theme) .show-desktop {\n  border-left-color: rgba(0, 0, 0, 0.1) !important;\n}\n:host-context(body.light-theme) .show-desktop:hover {\n  background: rgba(0, 0, 0, 0.06);\n}\n:host-context(body.light-theme) .task-separator {\n  background: rgba(0, 0, 0, 0.12);\n}\n.badge {\n  position: absolute;\n  top: 5px;\n  right: 4px;\n  background: #ef4444;\n  color: white;\n  font-size: 0.55rem;\n  height: 13px;\n  min-width: 13px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  padding: 0 3px;\n  font-weight: 700;\n}\n/*# sourceMappingURL=taskbar.component.css.map */\n'] }]
  }], () => [], { toggleStart: [{
    type: Output
  }], toggleChat: [{
    type: Output
  }], onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }], closeMenus: [{
    type: HostListener,
    args: ["document:click"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TaskbarComponent, { className: "TaskbarComponent", filePath: "app/core/layout/taskbar/taskbar.component.ts", lineNumber: 499 });
})();

// src/app/modules/home/module-list.ts
var moduleList = [
  // =======================================================
  // ==                Administration                     ==
  // =======================================================
  {
    displayName: "Admissions",
    iconName: "person_add",
    category: "Administration",
    route: "/admissions",
    color: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    description: "Manage student applications, enrolments and intake processes"
  },
  {
    displayName: "Event Management",
    iconName: "event",
    category: "Administration",
    route: "/events",
    color: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
    description: "Plan, organise and track institutional events and activities"
  },
  {
    displayName: "File Management",
    iconName: "folder_managed",
    category: "Administration",
    route: "/file-management",
    color: "linear-gradient(135deg, #f59e0b, #d97706)",
    description: "Centralised document storage, sharing and version control"
  },
  {
    displayName: "Governance Risk & Compliance",
    iconName: "gavel",
    category: "Administration",
    route: "/grc",
    color: "linear-gradient(135deg, #ef4444, #b91c1c)",
    description: "Governance frameworks, risk registers and compliance tracking"
  },
  {
    displayName: "Hostel Management",
    iconName: "night_shelter",
    category: "Administration",
    route: "/hostel-management",
    color: "linear-gradient(135deg, #06b6d4, #0284c7)",
    description: "Student accommodation, room allocation and maintenance"
  },
  {
    displayName: "Human Resource",
    iconName: "groups",
    category: "Administration",
    route: "/human-resource",
    color: "linear-gradient(135deg, #10b981, #059669)",
    description: "Staff records, payroll, leave, recruitment and performance"
  },
  {
    displayName: "Lecturer Portal",
    iconName: "school",
    category: "Administration",
    route: "/lecturers",
    color: "linear-gradient(135deg, #6366f1, #4f46e5)",
    description: "Lecturer profiles, course assignments and workload management"
  },
  {
    displayName: "Project Management",
    iconName: "workspaces",
    category: "Administration",
    route: "/projects",
    color: "linear-gradient(135deg, #14b8a6, #0d9488)",
    description: "Track institutional projects, milestones and deliverables"
  },
  {
    displayName: "Student Portal",
    iconName: "person",
    category: "Administration",
    route: "/students",
    color: "linear-gradient(135deg, #3b82f6, #06b6d4)",
    description: "Student records, academic progress and self-service portal"
  },
  {
    displayName: "User Manager",
    iconName: "manage_accounts",
    category: "Administration",
    route: "/users",
    color: "linear-gradient(135deg, #64748b, #334155)",
    description: "User accounts, roles, group permissions and access rights"
  },
  // =======================================================
  // ==                   Academics                       ==
  // =======================================================
  {
    displayName: "Curriculum Management",
    iconName: "history_edu",
    category: "Academics",
    route: "/curriculum",
    color: "linear-gradient(135deg, #a855f7, #7c3aed)",
    description: "Programmes, courses, syllabi and academic structure"
  },
  {
    displayName: "Exam Management",
    iconName: "quiz",
    category: "Academics",
    route: "/exams",
    color: "linear-gradient(135deg, #f97316, #ea580c)",
    description: "Examination scheduling, results entry and grading"
  },
  {
    displayName: "Examination Board",
    iconName: "fact_check",
    category: "Academics",
    route: "/examination-board",
    color: "linear-gradient(135deg, #ec4899, #db2777)",
    description: "Board meetings, moderation and results ratification"
  },
  {
    displayName: "Library Management",
    iconName: "local_library",
    category: "Academics",
    route: "/library",
    color: "linear-gradient(135deg, #84cc16, #65a30d)",
    description: "Book catalogue, borrowing, returns and digital resources"
  },
  // =======================================================
  // ==                    Financial                      ==
  // =======================================================
  {
    displayName: "Billing",
    iconName: "receipt_long",
    category: "Financial",
    route: "/billing",
    color: "linear-gradient(135deg, #0ea5e9, #0284c7)",
    description: "Student invoicing, billing cycles and fee structures"
  },
  {
    displayName: "Fees Management",
    iconName: "payments",
    category: "Financial",
    route: "/fees",
    color: "linear-gradient(135deg, #22c55e, #16a34a)",
    description: "Fee schedules, waivers and financial assistance management"
  },
  {
    displayName: "Financials",
    iconName: "account_balance_wallet",
    category: "Financial",
    route: "/financial-management",
    color: "linear-gradient(135deg, #f59e0b, #d97706)",
    description: "General ledger, charts of accounts and financial reporting"
  },
  {
    displayName: "Fiscalization",
    iconName: "receipt",
    category: "Financial",
    route: "/fiscalization",
    color: "linear-gradient(135deg, #ef4444, #dc2626)",
    description: "Tax compliance, fiscal device integration and receipt management"
  },
  {
    displayName: "Inventory Management",
    iconName: "inventory_2",
    category: "Financial",
    route: "/inventory",
    color: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
    description: "Stock control, requisitions, and inventory valuation"
  },
  {
    displayName: "Payment Gateway",
    iconName: "add_card",
    category: "Financial",
    route: "/payment-gateway",
    color: "linear-gradient(135deg, #10b981, #059669)",
    description: "Online payment integrations and transaction management"
  },
  {
    displayName: "Payment Plan",
    iconName: "credit_score",
    category: "Financial",
    route: "/payment-plans",
    color: "linear-gradient(135deg, #6366f1, #4f46e5)",
    description: "Installment arrangements and payment schedule management"
  },
  {
    displayName: "Procurement Management",
    iconName: "shopping_basket",
    category: "Financial",
    route: "/procurement",
    color: "linear-gradient(135deg, #f97316, #ea580c)",
    description: "Purchase orders, vendor management and procurement workflows"
  },
  {
    displayName: "Receipting",
    iconName: "point_of_sale",
    category: "Financial",
    route: "/receipts",
    color: "linear-gradient(135deg, #14b8a6, #0d9488)",
    description: "Cash receipts, payment acknowledgements and cashier operations"
  },
  {
    displayName: "Supplier Portal",
    iconName: "store",
    category: "Financial",
    route: "/suppliers",
    color: "linear-gradient(135deg, #a855f7, #9333ea)",
    description: "Supplier registration, catalogues and invoice submissions"
  },
  {
    displayName: "Voucher Management",
    iconName: "confirmation_number",
    category: "Financial",
    route: "/vouchers",
    color: "linear-gradient(135deg, #ec4899, #be185d)",
    description: "Voucher issuance, redemption and tracking"
  },
  // =======================================================
  // ==                     Fleet                         ==
  // =======================================================
  {
    displayName: "Fleet Management",
    iconName: "local_shipping",
    category: "Fleet",
    route: "/fleet",
    color: "linear-gradient(135deg, #0284c7, #0369a1)",
    description: "Vehicle registry, maintenance schedules and fuel management"
  },
  {
    displayName: "Vehicle Daily Logs",
    iconName: "book_online",
    category: "Fleet",
    route: "/vehicle-logs",
    color: "linear-gradient(135deg, #64748b, #475569)",
    description: "Daily trip records, mileage and driver assignment logs"
  },
  {
    displayName: "Vehicle Request",
    iconName: "move_to_inbox",
    category: "Fleet",
    route: "/vehicle-requests",
    color: "linear-gradient(135deg, #06b6d4, #0e7490)",
    description: "Transport requests, approvals and allocation workflows"
  },
  // =======================================================
  // ==                 IT & Settings                     ==
  // =======================================================
  {
    displayName: "Internal Audit",
    iconName: "fact_check",
    category: "IT & Settings",
    route: "/internal-audit",
    color: "linear-gradient(135deg, #ef4444, #b91c1c)",
    description: "Audit schedules, findings, action plans and compliance reports"
  },
  {
    displayName: "Parameters",
    iconName: "tune",
    category: "IT & Settings",
    route: "/parameters",
    color: "linear-gradient(135deg, #3b82f6, #2563eb)",
    description: "System-wide configuration: campuses, currencies, calendars and more"
  },
  {
    displayName: "Security",
    iconName: "security",
    category: "IT & Settings",
    route: "/security",
    color: "linear-gradient(135deg, #10b981, #047857)",
    description: "Authentication settings, audit logs and security policies"
  },
  {
    displayName: "System Settings",
    iconName: "settings",
    category: "IT & Settings",
    route: "/system-settings",
    color: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
    description: "Manage AI, users, roles, groups and system access"
  }
];

// src/app/core/layout/start-menu/start-menu.component.ts
var _c0 = ["searchInput"];
var _forTrack02 = ($index, $item) => $item.displayName;
function StartMenuComponent_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275listener("click", function StartMenuComponent_For_17_Template_div_click_0_listener() {
      const mod_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.launch(mod_r3));
    });
    \u0275\u0275elementStart(1, "div", 28)(2, "span", 10);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 29);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const mod_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r3.getRandomColor(mod_r3.displayName || ""));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(mod_r3.iconName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(mod_r3.displayName);
  }
}
var _StartMenuComponent = class _StartMenuComponent {
  constructor() {
    this.windowService = inject(WindowService);
    this.authService = inject(AuthService);
    this.router = inject(Router);
    this.searchQuery = "";
    this.closeMenu = new EventEmitter();
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.searchInput?.nativeElement.focus();
    }, 180);
  }
  getFilteredModules() {
    const implemented = filterImplementedModules(moduleList);
    if (!this.searchQuery) {
      return implemented;
    }
    return implemented.filter((m) => (m.displayName || "").toLowerCase().includes(this.searchQuery.toLowerCase()));
  }
  getRandomColor(seed) {
    return "";
  }
  launch(mod) {
    const existingWindow = this.windowService.windows().find((w) => w.id === `module-${mod.route}`);
    if (existingWindow) {
      if (existingWindow.state === "minimized") {
        this.windowService.restore(existingWindow.id);
      } else {
        this.windowService.focus(existingWindow.id);
      }
      this.closeMenu.emit();
      return;
    }
    const moduleFolderName = mod.route.replace(/^\//, "");
    import("./chunk-LZE24PR4.js").then((configModule) => {
      const config = configModule.getModuleConfig(moduleFolderName);
      const hasContent = config.menu && config.menu.length > 0 || config.moduleList && config.moduleList.length > 0 || config.subModuleMenus && Object.keys(config.subModuleMenus).length > 0;
      if (!hasContent) {
        this.router.navigate([mod.route]);
        this.closeMenu.emit();
        return;
      }
      import("./chunk-UEV4JJ4E.js").then((c) => {
        this.windowService.open(c.ModuleWindowComponent, {
          id: `module-${mod.route}`,
          title: mod.displayName,
          icon: mod.iconName,
          width: 900,
          height: 650,
          inputs: {
            baseRoute: mod.route,
            moduleName: mod.displayName,
            moduleConfig: mod,
            menuItems: config.menu || [],
            moduleList: config.moduleList || [],
            subModuleMenus: config.subModuleMenus || {}
          }
        });
      });
      this.closeMenu.emit();
    }).catch((error) => {
      console.error("Failed to load module window:", error);
      import("./chunk-NH2IVHWO.js").then((c) => {
        this.windowService.open(c.ModuleContentComponent, {
          id: `module-${mod.route}`,
          title: mod.displayName,
          icon: mod.iconName,
          width: 900,
          height: 650,
          inputs: {
            route: mod.route,
            moduleName: mod.displayName,
            windowId: ""
          }
        });
      });
      this.closeMenu.emit();
    });
  }
  quickAction(action) {
    console.log("Quick action triggered:", action);
    this.closeMenu.emit();
  }
  openProfile() {
    console.log("Opening profile...");
    this.closeMenu.emit();
    const mod = moduleList.find((m) => m.route === "/system-settings");
    if (mod) {
      this.launch(mod);
    }
  }
  openSettings() {
    console.log("Opening settings...");
    this.closeMenu.emit();
    const mod = moduleList.find((m) => m.route === "/system-settings");
    if (mod) {
      this.launch(mod);
    }
  }
};
_StartMenuComponent.\u0275fac = function StartMenuComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _StartMenuComponent)();
};
_StartMenuComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StartMenuComponent, selectors: [["app-start-menu"]], viewQuery: function StartMenuComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.searchInput = _t.first);
  }
}, outputs: { closeMenu: "closeMenu" }, decls: 52, vars: 2, consts: [["searchInput", ""], [1, "start-menu-container", 3, "click"], [1, "search-section"], [1, "search-input-wrapper"], [1, "material-icons", "search-icon"], ["type", "text", "placeholder", "Type here to search", 1, "search-input", 3, "ngModelChange", "ngModel"], [1, "content-section"], [1, "section-header"], [1, "section-title"], [1, "all-apps-btn"], [1, "material-icons"], [1, "apps-grid"], [1, "app-item"], [1, "section-header", "mt-4"], [1, "recommended-list"], [1, "recommended-item", 3, "click"], [1, "material-icons", "item-icon"], [1, "item-details"], [1, "item-name"], [1, "item-desc"], [1, "menu-footer"], [1, "user-profile-compact", 3, "click"], [1, "avatar-circle"], [1, "username-text"], [1, "power-controls"], ["title", "Settings", 1, "footer-btn", 3, "click"], ["title", "Sign out", 1, "footer-btn", "logout-btn", 3, "click"], [1, "app-item", 3, "click"], [1, "app-icon"], [1, "app-name"]], template: function StartMenuComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275listener("click", function StartMenuComponent_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "div", 2)(2, "div", 3)(3, "span", 4);
    \u0275\u0275text(4, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 5, 0);
    \u0275\u0275twoWayListener("ngModelChange", function StartMenuComponent_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.searchQuery, $event) || (ctx.searchQuery = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 6)(8, "div", 7)(9, "span", 8);
    \u0275\u0275text(10, "Pinned");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 9);
    \u0275\u0275text(12, "All apps ");
    \u0275\u0275elementStart(13, "span", 10);
    \u0275\u0275text(14, "chevron_right");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 11);
    \u0275\u0275repeaterCreate(16, StartMenuComponent_For_17_Template, 6, 4, "div", 12, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 13)(19, "span", 8);
    \u0275\u0275text(20, "Recommended");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 14)(22, "div", 15);
    \u0275\u0275listener("click", function StartMenuComponent_Template_div_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.quickAction("new-student"));
    });
    \u0275\u0275elementStart(23, "span", 16);
    \u0275\u0275text(24, "person_add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 17)(26, "span", 18);
    \u0275\u0275text(27, "New Student Admission");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 19);
    \u0275\u0275text(29, "Recently used");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 15);
    \u0275\u0275listener("click", function StartMenuComponent_Template_div_click_30_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.quickAction("pay-fee"));
    });
    \u0275\u0275elementStart(31, "span", 16);
    \u0275\u0275text(32, "payments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 17)(34, "span", 18);
    \u0275\u0275text(35, "Collect Fees");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 19);
    \u0275\u0275text(37, "Frequently used");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(38, "div", 20)(39, "div", 21);
    \u0275\u0275listener("click", function StartMenuComponent_Template_div_click_39_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.openProfile());
    });
    \u0275\u0275elementStart(40, "div", 22)(41, "span", 10);
    \u0275\u0275text(42, "person");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "span", 23);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 24)(46, "button", 25);
    \u0275\u0275listener("click", function StartMenuComponent_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.openSettings());
    });
    \u0275\u0275elementStart(47, "span", 10);
    \u0275\u0275text(48, "settings");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "button", 26);
    \u0275\u0275listener("click", function StartMenuComponent_Template_button_click_49_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.authService.logout());
    });
    \u0275\u0275elementStart(50, "span", 10);
    \u0275\u0275text(51, "power_settings_new");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx.searchQuery);
    \u0275\u0275advance(11);
    \u0275\u0275repeater(ctx.getFilteredModules());
    \u0275\u0275advance(28);
    \u0275\u0275textInterpolate(((tmp_3_0 = ctx.authService.user()) == null ? null : tmp_3_0.username) || "User");
  }
}, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ['@charset "UTF-8";\n\n\n\n.start-menu-container[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 60px;\n  left: 12px;\n  width: 640px;\n  max-width: calc(100vw - 24px);\n  height: 700px;\n  max-height: 85vh;\n  background: rgba(30, 30, 34, 0.92);\n  backdrop-filter: blur(40px) saturate(125%);\n  -webkit-backdrop-filter: blur(40px) saturate(125%);\n  border-radius: 14px;\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  box-shadow:\n    0 0 0 1px rgba(0, 0, 0, 0.2),\n    0 4px 20px rgba(0, 0, 0, 0.35),\n    0 24px 64px rgba(0, 0, 0, 0.45),\n    inset 0 1px 0 rgba(255, 255, 255, 0.06);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  animation: _ngcontent-%COMP%_menuSlideUp 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);\n  transform-origin: bottom left;\n  z-index: 99999;\n  color: var(--text-primary, #ffffff);\n  font-family:\n    "Segoe UI Variable",\n    "Segoe UI",\n    system-ui,\n    sans-serif;\n}\n@keyframes _ngcontent-%COMP%_menuSlideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.search-section[_ngcontent-%COMP%] {\n  padding: 24px 24px 0 24px;\n  flex-shrink: 0;\n}\n.search-input-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  background: rgba(128, 128, 128, 0.1);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  padding: 0 12px;\n  height: 40px;\n  transition:\n    border-color 0.2s ease,\n    background 0.2s ease,\n    box-shadow 0.2s ease;\n}\n.search-input-wrapper[_ngcontent-%COMP%]:focus-within {\n  border-color: rgba(0, 120, 212, 0.6);\n  background: rgba(128, 128, 128, 0.14);\n  box-shadow: 0 0 0 3px rgba(0, 120, 212, 0.22);\n}\n.search-icon[_ngcontent-%COMP%] {\n  color: var(--text-secondary, rgba(255, 255, 255, 0.55));\n  font-size: 20px;\n  margin-right: 8px;\n  flex-shrink: 0;\n}\n.search-input[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  flex: 1;\n  outline: none;\n  font-size: 0.9rem;\n  color: var(--text-primary, #ffffff);\n}\n.search-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-tertiary, rgba(255, 255, 255, 0.45));\n}\n.content-section[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 20px 24px;\n  overflow-y: auto;\n}\n.content-section[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.content-section[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.content-section[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: rgba(128, 128, 128, 0.25);\n  border-radius: 3px;\n}\n.content-section[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: rgba(128, 128, 128, 0.4);\n}\n.section-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 16px;\n}\n.section-header.mt-4[_ngcontent-%COMP%] {\n  margin-top: 24px;\n}\n.section-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 11px;\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  color: var(--text-secondary, rgba(255, 255, 255, 0.6));\n}\n.all-apps-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  border-radius: 4px;\n  padding: 4px 8px;\n  font-size: 0.75rem;\n  color: var(--text-secondary, rgba(255, 255, 255, 0.55));\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  transition: background 0.14s ease, color 0.14s ease;\n}\n.all-apps-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n  color: #fff;\n}\n.all-apps-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin-left: 2px;\n}\n.apps-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 8px 12px;\n}\n.app-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  border-radius: 8px;\n  padding: 10px 4px;\n  transition:\n    background 0.14s ease,\n    box-shadow 0.2s ease,\n    transform 0.14s ease;\n  position: relative;\n}\n.app-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: 0 0 0 1px rgba(0, 120, 212, 0.35), 0 0 22px rgba(0, 120, 212, 0.18);\n}\n.app-item[_ngcontent-%COMP%]:active {\n  transform: scale(0.96);\n}\n.app-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.25);\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease;\n}\n.app-item[_ngcontent-%COMP%]:hover   .app-icon[_ngcontent-%COMP%] {\n  transform: scale(1.1) translateY(-1px);\n  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.15);\n}\n.app-item[_ngcontent-%COMP%]:nth-child(2n)   .app-icon[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #3b82f6,\n      #0ea5e9);\n}\n.app-item[_ngcontent-%COMP%]:nth-child(3n)   .app-icon[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n}\n.app-item[_ngcontent-%COMP%]:nth-child(4n)   .app-icon[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #f59e0b,\n      #d97706);\n}\n.app-item[_ngcontent-%COMP%]:nth-child(5n)   .app-icon[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #ef4444,\n      #dc2626);\n}\n.app-icon[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 28px;\n}\n.app-name[_ngcontent-%COMP%] {\n  font-size: 11px;\n  line-height: 1.2;\n  text-align: center;\n  color: var(--text-primary, #ffffff);\n  max-width: 100%;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-weight: 500;\n}\n.recommended-list[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 8px;\n}\n.recommended-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 12px;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.14s ease, box-shadow 0.2s ease;\n}\n.recommended-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.07);\n  box-shadow: 0 0 0 1px rgba(0, 120, 212, 0.3);\n}\n.item-icon[_ngcontent-%COMP%] {\n  color: var(--text-secondary, rgba(255, 255, 255, 0.6));\n  font-size: 24px;\n  flex-shrink: 0;\n}\n.item-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.item-name[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 500;\n  color: var(--text-primary, #ffffff);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.item-desc[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--text-tertiary, rgba(255, 255, 255, 0.5));\n}\n.menu-footer[_ngcontent-%COMP%] {\n  height: 64px;\n  background: rgba(20, 20, 24, 0.75);\n  backdrop-filter: blur(20px) saturate(125%);\n  -webkit-backdrop-filter: blur(20px) saturate(125%);\n  border-top: 1px solid rgba(255, 255, 255, 0.07);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 24px;\n  flex-shrink: 0;\n}\n.user-profile-compact[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 12px;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background 0.2s ease, box-shadow 0.2s ease;\n}\n.user-profile-compact[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: 0 0 0 1px rgba(0, 120, 212, 0.3);\n}\n.avatar-circle[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4,\n      #005a9e);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  box-shadow: 0 2px 6px rgba(0, 120, 212, 0.35);\n}\n.username-text[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--text-primary, #ffffff);\n  font-size: 0.85rem;\n}\n.power-controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.footer-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 6px;\n  border: none;\n  background: transparent;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--text-secondary, rgba(255, 255, 255, 0.6));\n  transition: all 0.18s ease;\n}\n.footer-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n  color: #ffffff;\n}\n.logout-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(196, 43, 28, 0.85);\n  color: #fff;\n  box-shadow: 0 4px 14px rgba(196, 43, 28, 0.4);\n}\nbody.light-theme[_nghost-%COMP%]   .start-menu-container[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .start-menu-container[_ngcontent-%COMP%] {\n  background: rgba(243, 244, 249, 0.92);\n  border: 1px solid rgba(0, 0, 0, 0.08);\n  box-shadow:\n    0 0 0 1px rgba(0, 0, 0, 0.04),\n    0 4px 20px rgba(0, 0, 0, 0.1),\n    0 24px 64px rgba(0, 0, 0, 0.2),\n    inset 0 1px 0 rgba(255, 255, 255, 0.6);\n  color: var(--text-primary, #111827);\n}\nbody.light-theme[_nghost-%COMP%]   .search-input-wrapper[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .search-input-wrapper[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.04);\n  border-color: rgba(0, 0, 0, 0.08);\n}\nbody.light-theme[_nghost-%COMP%]   .search-input-wrapper[_ngcontent-%COMP%]:focus-within, body.light-theme   [_nghost-%COMP%]   .search-input-wrapper[_ngcontent-%COMP%]:focus-within {\n  border-color: rgba(0, 120, 212, 0.5);\n  background: rgba(0, 0, 0, 0.05);\n  box-shadow: 0 0 0 3px rgba(0, 120, 212, 0.15);\n}\nbody.light-theme[_nghost-%COMP%]   .app-item[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .app-item[_ngcontent-%COMP%]:hover, \nbody.light-theme[_nghost-%COMP%]   .recommended-item[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .recommended-item[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.05);\n  box-shadow: 0 0 0 1px rgba(0, 120, 212, 0.25);\n}\nbody.light-theme[_nghost-%COMP%]   .all-apps-btn[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .all-apps-btn[_ngcontent-%COMP%]:hover, \nbody.light-theme[_nghost-%COMP%]   .user-profile-compact[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .user-profile-compact[_ngcontent-%COMP%]:hover, \nbody.light-theme[_nghost-%COMP%]   .footer-btn[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .footer-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.05);\n  color: #111827;\n}\nbody.light-theme[_nghost-%COMP%]   .menu-footer[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .menu-footer[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.65);\n  border-top-color: rgba(0, 0, 0, 0.07);\n}\nbody.light-theme[_nghost-%COMP%]   .content-section[_ngcontent-%COMP%]::-webkit-scrollbar-thumb, body.light-theme   [_nghost-%COMP%]   .content-section[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: rgba(0, 0, 0, 0.2);\n}\n/*# sourceMappingURL=start-menu.component.css.map */'], changeDetection: 0 });
var StartMenuComponent = _StartMenuComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StartMenuComponent, [{
    type: Component,
    args: [{ selector: "app-start-menu", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, FormsModule], template: `
    <div class="start-menu-container" (click)="$event.stopPropagation()">
        <!-- Search Section -->
        <div class="search-section">
            <div class="search-input-wrapper">
                <span class="material-icons search-icon">search</span>
                <input type="text" 
                       placeholder="Type here to search" 
                       [(ngModel)]="searchQuery"
                       class="search-input"
                       #searchInput>
            </div>
        </div>

        <!-- Pinned / Apps Section -->
        <div class="content-section">
            <div class="section-header">
                <span class="section-title">Pinned</span>
                <button class="all-apps-btn">All apps <span class="material-icons">chevron_right</span></button>
            </div>
            
            <div class="apps-grid">
                @for (mod of getFilteredModules(); track mod.displayName) {
                    <div class="app-item" (click)="launch(mod)">
                        <div class="app-icon" [style.background]="getRandomColor(mod.displayName || '')">
                            <span class="material-icons">{{ mod.iconName }}</span>
                        </div>
                        <span class="app-name">{{ mod.displayName }}</span>
                    </div>
                }
            </div>

            <!-- Recommended / Quick Actions Section -->
            <div class="section-header mt-4">
                <span class="section-title">Recommended</span>
            </div>
            <div class="recommended-list">
                <div class="recommended-item" (click)="quickAction('new-student')">
                    <span class="material-icons item-icon">person_add</span>
                    <div class="item-details">
                        <span class="item-name">New Student Admission</span>
                        <span class="item-desc">Recently used</span>
                    </div>
                </div>
                <div class="recommended-item" (click)="quickAction('pay-fee')">
                    <span class="material-icons item-icon">payments</span>
                    <div class="item-details">
                        <span class="item-name">Collect Fees</span>
                        <span class="item-desc">Frequently used</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Footer Section -->
        <div class="menu-footer">
            <div class="user-profile-compact" (click)="openProfile()">
                <div class="avatar-circle">
                    <span class="material-icons">person</span>
                </div>
                <span class="username-text">{{ authService.user()?.username || 'User' }}</span>
            </div>
            
            <div class="power-controls">
                <button class="footer-btn" (click)="openSettings()" title="Settings">
                     <span class="material-icons">settings</span>
                </button>
                <button class="footer-btn logout-btn" (click)="authService.logout()" title="Sign out">
                     <span class="material-icons">power_settings_new</span>
                </button>
            </div>
        </div>
    </div>
  `, styles: ['@charset "UTF-8";\n\n/* angular:styles/component:scss;8004851ca361ff29f367b3612da7728e4a67bdb859edd1a82ec84b80dcbf8f7f;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/layout/start-menu/start-menu.component.ts */\n.start-menu-container {\n  position: absolute;\n  bottom: 60px;\n  left: 12px;\n  width: 640px;\n  max-width: calc(100vw - 24px);\n  height: 700px;\n  max-height: 85vh;\n  background: rgba(30, 30, 34, 0.92);\n  backdrop-filter: blur(40px) saturate(125%);\n  -webkit-backdrop-filter: blur(40px) saturate(125%);\n  border-radius: 14px;\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  box-shadow:\n    0 0 0 1px rgba(0, 0, 0, 0.2),\n    0 4px 20px rgba(0, 0, 0, 0.35),\n    0 24px 64px rgba(0, 0, 0, 0.45),\n    inset 0 1px 0 rgba(255, 255, 255, 0.06);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  animation: menuSlideUp 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);\n  transform-origin: bottom left;\n  z-index: 99999;\n  color: var(--text-primary, #ffffff);\n  font-family:\n    "Segoe UI Variable",\n    "Segoe UI",\n    system-ui,\n    sans-serif;\n}\n@keyframes menuSlideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.search-section {\n  padding: 24px 24px 0 24px;\n  flex-shrink: 0;\n}\n.search-input-wrapper {\n  position: relative;\n  background: rgba(128, 128, 128, 0.1);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  padding: 0 12px;\n  height: 40px;\n  transition:\n    border-color 0.2s ease,\n    background 0.2s ease,\n    box-shadow 0.2s ease;\n}\n.search-input-wrapper:focus-within {\n  border-color: rgba(0, 120, 212, 0.6);\n  background: rgba(128, 128, 128, 0.14);\n  box-shadow: 0 0 0 3px rgba(0, 120, 212, 0.22);\n}\n.search-icon {\n  color: var(--text-secondary, rgba(255, 255, 255, 0.55));\n  font-size: 20px;\n  margin-right: 8px;\n  flex-shrink: 0;\n}\n.search-input {\n  border: none;\n  background: transparent;\n  flex: 1;\n  outline: none;\n  font-size: 0.9rem;\n  color: var(--text-primary, #ffffff);\n}\n.search-input::placeholder {\n  color: var(--text-tertiary, rgba(255, 255, 255, 0.45));\n}\n.content-section {\n  flex: 1;\n  padding: 20px 24px;\n  overflow-y: auto;\n}\n.content-section::-webkit-scrollbar {\n  width: 6px;\n}\n.content-section::-webkit-scrollbar-track {\n  background: transparent;\n}\n.content-section::-webkit-scrollbar-thumb {\n  background: rgba(128, 128, 128, 0.25);\n  border-radius: 3px;\n}\n.content-section::-webkit-scrollbar-thumb:hover {\n  background: rgba(128, 128, 128, 0.4);\n}\n.section-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 16px;\n}\n.section-header.mt-4 {\n  margin-top: 24px;\n}\n.section-title {\n  font-weight: 700;\n  font-size: 11px;\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  color: var(--text-secondary, rgba(255, 255, 255, 0.6));\n}\n.all-apps-btn {\n  background: transparent;\n  border: none;\n  border-radius: 4px;\n  padding: 4px 8px;\n  font-size: 0.75rem;\n  color: var(--text-secondary, rgba(255, 255, 255, 0.55));\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  transition: background 0.14s ease, color 0.14s ease;\n}\n.all-apps-btn:hover {\n  background: rgba(255, 255, 255, 0.08);\n  color: #fff;\n}\n.all-apps-btn .material-icons {\n  font-size: 14px;\n  margin-left: 2px;\n}\n.apps-grid {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 8px 12px;\n}\n.app-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  border-radius: 8px;\n  padding: 10px 4px;\n  transition:\n    background 0.14s ease,\n    box-shadow 0.2s ease,\n    transform 0.14s ease;\n  position: relative;\n}\n.app-item:hover {\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: 0 0 0 1px rgba(0, 120, 212, 0.35), 0 0 22px rgba(0, 120, 212, 0.18);\n}\n.app-item:active {\n  transform: scale(0.96);\n}\n.app-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.25);\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease;\n}\n.app-item:hover .app-icon {\n  transform: scale(1.1) translateY(-1px);\n  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.15);\n}\n.app-item:nth-child(2n) .app-icon {\n  background:\n    linear-gradient(\n      135deg,\n      #3b82f6,\n      #0ea5e9);\n}\n.app-item:nth-child(3n) .app-icon {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n}\n.app-item:nth-child(4n) .app-icon {\n  background:\n    linear-gradient(\n      135deg,\n      #f59e0b,\n      #d97706);\n}\n.app-item:nth-child(5n) .app-icon {\n  background:\n    linear-gradient(\n      135deg,\n      #ef4444,\n      #dc2626);\n}\n.app-icon .material-icons {\n  font-size: 28px;\n}\n.app-name {\n  font-size: 11px;\n  line-height: 1.2;\n  text-align: center;\n  color: var(--text-primary, #ffffff);\n  max-width: 100%;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-weight: 500;\n}\n.recommended-list {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 8px;\n}\n.recommended-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 12px;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.14s ease, box-shadow 0.2s ease;\n}\n.recommended-item:hover {\n  background: rgba(255, 255, 255, 0.07);\n  box-shadow: 0 0 0 1px rgba(0, 120, 212, 0.3);\n}\n.item-icon {\n  color: var(--text-secondary, rgba(255, 255, 255, 0.6));\n  font-size: 24px;\n  flex-shrink: 0;\n}\n.item-details {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.item-name {\n  font-size: 0.85rem;\n  font-weight: 500;\n  color: var(--text-primary, #ffffff);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.item-desc {\n  font-size: 0.75rem;\n  color: var(--text-tertiary, rgba(255, 255, 255, 0.5));\n}\n.menu-footer {\n  height: 64px;\n  background: rgba(20, 20, 24, 0.75);\n  backdrop-filter: blur(20px) saturate(125%);\n  -webkit-backdrop-filter: blur(20px) saturate(125%);\n  border-top: 1px solid rgba(255, 255, 255, 0.07);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 24px;\n  flex-shrink: 0;\n}\n.user-profile-compact {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 12px;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background 0.2s ease, box-shadow 0.2s ease;\n}\n.user-profile-compact:hover {\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: 0 0 0 1px rgba(0, 120, 212, 0.3);\n}\n.avatar-circle {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4,\n      #005a9e);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  box-shadow: 0 2px 6px rgba(0, 120, 212, 0.35);\n}\n.username-text {\n  font-weight: 600;\n  color: var(--text-primary, #ffffff);\n  font-size: 0.85rem;\n}\n.power-controls {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.footer-btn {\n  width: 36px;\n  height: 36px;\n  border-radius: 6px;\n  border: none;\n  background: transparent;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--text-secondary, rgba(255, 255, 255, 0.6));\n  transition: all 0.18s ease;\n}\n.footer-btn:hover {\n  background: rgba(255, 255, 255, 0.08);\n  color: #ffffff;\n}\n.logout-btn:hover {\n  background: rgba(196, 43, 28, 0.85);\n  color: #fff;\n  box-shadow: 0 4px 14px rgba(196, 43, 28, 0.4);\n}\n:host-context(body.light-theme) .start-menu-container {\n  background: rgba(243, 244, 249, 0.92);\n  border: 1px solid rgba(0, 0, 0, 0.08);\n  box-shadow:\n    0 0 0 1px rgba(0, 0, 0, 0.04),\n    0 4px 20px rgba(0, 0, 0, 0.1),\n    0 24px 64px rgba(0, 0, 0, 0.2),\n    inset 0 1px 0 rgba(255, 255, 255, 0.6);\n  color: var(--text-primary, #111827);\n}\n:host-context(body.light-theme) .search-input-wrapper {\n  background: rgba(0, 0, 0, 0.04);\n  border-color: rgba(0, 0, 0, 0.08);\n}\n:host-context(body.light-theme) .search-input-wrapper:focus-within {\n  border-color: rgba(0, 120, 212, 0.5);\n  background: rgba(0, 0, 0, 0.05);\n  box-shadow: 0 0 0 3px rgba(0, 120, 212, 0.15);\n}\n:host-context(body.light-theme) .app-item:hover,\n:host-context(body.light-theme) .recommended-item:hover {\n  background: rgba(0, 0, 0, 0.05);\n  box-shadow: 0 0 0 1px rgba(0, 120, 212, 0.25);\n}\n:host-context(body.light-theme) .all-apps-btn:hover,\n:host-context(body.light-theme) .user-profile-compact:hover,\n:host-context(body.light-theme) .footer-btn:hover {\n  background: rgba(0, 0, 0, 0.05);\n  color: #111827;\n}\n:host-context(body.light-theme) .menu-footer {\n  background: rgba(255, 255, 255, 0.65);\n  border-top-color: rgba(0, 0, 0, 0.07);\n}\n:host-context(body.light-theme) .content-section::-webkit-scrollbar-thumb {\n  background: rgba(0, 0, 0, 0.2);\n}\n/*# sourceMappingURL=start-menu.component.css.map */\n'] }]
  }], null, { searchInput: [{
    type: ViewChild,
    args: ["searchInput"]
  }], closeMenu: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StartMenuComponent, { className: "StartMenuComponent", filePath: "app/core/layout/start-menu/start-menu.component.ts", lineNumber: 448 });
})();

// src/app/core/layout/desktop-calendar-widget/desktop-calendar-widget.component.ts
function DesktopCalendarWidgetComponent_div_1_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(day_r3);
  }
}
function DesktopCalendarWidgetComponent_div_1_div_20_div_3_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 24);
  }
  if (rf & 2) {
    const event_r6 = ctx.$implicit;
    \u0275\u0275styleProp("background", event_r6.color || "#0078d4");
  }
}
function DesktopCalendarWidgetComponent_div_1_div_20_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275template(1, DesktopCalendarWidgetComponent_div_1_div_20_div_3_span_1_Template, 1, 2, "span", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", day_r5.events.slice(0, 3))("ngForTrackBy", ctx_r1.trackByEvent);
  }
}
function DesktopCalendarWidgetComponent_div_1_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275listener("click", function DesktopCalendarWidgetComponent_div_1_div_20_Template_div_click_0_listener() {
      const day_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onDateClick(day_r5));
    });
    \u0275\u0275elementStart(1, "span", 20);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, DesktopCalendarWidgetComponent_div_1_div_20_div_3_Template, 2, 2, "div", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r5 = ctx.$implicit;
    \u0275\u0275classProp("today", day_r5.isToday)("other-month", !day_r5.isCurrentMonth)("has-event", day_r5.hasEvent)("holiday", day_r5.isHoliday);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r5.number);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", day_r5.events && day_r5.events.length > 0);
  }
}
function DesktopCalendarWidgetComponent_div_1_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275listener("click", function DesktopCalendarWidgetComponent_div_1_div_25_Template_div_click_0_listener() {
      const event_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectEventFromList(event_r8));
    });
    \u0275\u0275element(1, "div", 26);
    \u0275\u0275elementStart(2, "div", 27)(3, "div", 28);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 29);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const event_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", event_r8.color || "#0078d4");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(event_r8.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatDate(event_r8.date));
  }
}
function DesktopCalendarWidgetComponent_div_1_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275text(1, " No upcoming events ");
    \u0275\u0275elementEnd();
  }
}
function DesktopCalendarWidgetComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 3)(2, "div", 4)(3, "span", 5);
    \u0275\u0275text(4, "event");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "Calendar");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 6)(8, "div", 7)(9, "button", 8);
    \u0275\u0275listener("click", function DesktopCalendarWidgetComponent_div_1_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.previousMonth());
    });
    \u0275\u0275elementStart(10, "span", 5);
    \u0275\u0275text(11, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "span", 9);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 8);
    \u0275\u0275listener("click", function DesktopCalendarWidgetComponent_div_1_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextMonth());
    });
    \u0275\u0275elementStart(15, "span", 5);
    \u0275\u0275text(16, "chevron_right");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 10);
    \u0275\u0275template(18, DesktopCalendarWidgetComponent_div_1_div_18_Template, 2, 1, "div", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 12);
    \u0275\u0275template(20, DesktopCalendarWidgetComponent_div_1_div_20_Template, 4, 10, "div", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 14)(22, "h4");
    \u0275\u0275text(23, "Upcoming Events");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 15);
    \u0275\u0275template(25, DesktopCalendarWidgetComponent_div_1_div_25_Template, 7, 4, "div", 16)(26, DesktopCalendarWidgetComponent_div_1_div_26_Template, 2, 0, "div", 17);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate2("", ctx_r1.currentMonthName, " ", ctx_r1.currentYear);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r1.weekDays)("ngForTrackBy", ctx_r1.trackByIndex);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.calendarDays)("ngForTrackBy", ctx_r1.trackByDay);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r1.upcomingEvents)("ngForTrackBy", ctx_r1.trackByEvent);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.upcomingEvents.length === 0);
  }
}
function DesktopCalendarWidgetComponent_div_2_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "span", 5);
    \u0275\u0275text(2, "event_busy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "No events or holidays");
    \u0275\u0275elementEnd()();
  }
}
function DesktopCalendarWidgetComponent_div_2_div_9_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1, "All Day");
    \u0275\u0275elementEnd();
  }
}
function DesktopCalendarWidgetComponent_div_2_div_9_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(event_r10.description);
  }
}
function DesktopCalendarWidgetComponent_div_2_div_9_div_8_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r10 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Applies to: ", event_r10.meta.appliesTo || "All");
  }
}
function DesktopCalendarWidgetComponent_div_2_div_9_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275template(1, DesktopCalendarWidgetComponent_div_2_div_9_div_8_span_1_Template, 2, 1, "span", 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r10.type === "holiday");
  }
}
function DesktopCalendarWidgetComponent_div_2_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "div", 38)(2, "span", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DesktopCalendarWidgetComponent_div_2_div_9_span_4_Template, 2, 0, "span", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h4", 41);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, DesktopCalendarWidgetComponent_div_2_div_9_p_7_Template, 2, 1, "p", 42)(8, DesktopCalendarWidgetComponent_div_2_div_9_div_8_Template, 2, 1, "div", 43);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r10 = ctx.$implicit;
    \u0275\u0275styleProp("border-left-color", event_r10.color || "#0078d4");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", event_r10.color || "#0078d4");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(event_r10.type);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r10.type === "event");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(event_r10.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r10.description);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r10.meta);
  }
}
function DesktopCalendarWidgetComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 3)(2, "button", 32);
    \u0275\u0275listener("click", function DesktopCalendarWidgetComponent_div_2_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.backToCalendar());
    });
    \u0275\u0275elementStart(3, "span", 5);
    \u0275\u0275text(4, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 33);
    \u0275\u0275template(8, DesktopCalendarWidgetComponent_div_2_div_8_Template, 5, 0, "div", 34)(9, DesktopCalendarWidgetComponent_div_2_div_9_Template, 9, 9, "div", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.formatFullDate(ctx_r1.selectedDate));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.getSelectedDayEvents().length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.getSelectedDayEvents())("ngForTrackBy", ctx_r1.trackByEvent);
  }
}
var _DesktopCalendarWidgetComponent = class _DesktopCalendarWidgetComponent {
  constructor() {
    this.http = inject(HttpClient);
    this.holidayService = inject(HolidayService);
    this.weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    this.calendarDays = [];
    this.currentDate = /* @__PURE__ */ new Date();
    this.currentYear = this.currentDate.getFullYear();
    this.currentMonth = this.currentDate.getMonth();
    this.currentMonthName = "";
    this.view = "calendar";
    this.selectedDate = /* @__PURE__ */ new Date();
    this.events = [];
    this.upcomingEvents = [];
    this.rawHolidays = [];
  }
  // trackBy helpers: keep DOM nodes stable across list re-renders
  trackByIndex(index) {
    return index;
  }
  trackByDay(_, day) {
    return day.dateStr || `${day.number}-${day.isCurrentMonth}`;
  }
  trackByEvent(_, event) {
    return event.id || 0;
  }
  ngOnInit() {
    this.updateCalendar();
    this.loadData();
  }
  loadData() {
    this.holidayService.findAll().subscribe({
      next: (holidays) => {
        this.rawHolidays = holidays;
        this.refreshData();
      },
      error: (err) => console.error("Failed to load holidays for calendar", err)
    });
    const today = /* @__PURE__ */ new Date();
    const mockEvents = [
      {
        id: 101,
        title: "Team Meeting",
        date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1e3).toISOString().split("T")[0],
        type: "event",
        color: "#0078d4",
        description: "Weekly sync with the engineering team."
      },
      {
        id: 102,
        title: "Project Deadline",
        date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1e3).toISOString().split("T")[0],
        type: "event",
        color: "#ea580c",
        description: "Final submission for Q4 deliverables."
      }
    ];
    const existingIds = this.events.map((e) => e.id);
    const newMockEvents = mockEvents.filter((e) => !existingIds.includes(e.id));
    this.events = [...this.events, ...newMockEvents];
    this.refreshData();
  }
  // Called when data changes or month changes
  refreshData() {
    this.events = this.events.filter((e) => e.type !== "holiday");
    this.updateUpcomingEvents();
    this.updateCalendar();
  }
  // Redone load logic to support year switching properly
  // We'll update this method to be cleaner in the full replacement
  // ... (See below for final implementation in replacement content)
  updateCalendar() {
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December"
    ];
    this.currentMonthName = monthNames[this.currentMonth];
    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
    const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
    const prevLastDay = new Date(this.currentYear, this.currentMonth, 0);
    const firstDayIndex = firstDay.getDay();
    const lastDayDate = lastDay.getDate();
    const prevLastDayDate = prevLastDay.getDate();
    this.calendarDays = [];
    for (let i = firstDayIndex; i > 0; i--) {
      this.calendarDays.push({
        number: prevLastDayDate - i + 1,
        isCurrentMonth: false,
        isToday: false,
        hasEvent: false,
        isHoliday: false,
        events: []
      });
    }
    const today = /* @__PURE__ */ new Date();
    const effectiveEvents = this.getEventsForYear(this.currentYear);
    for (let i = 1; i <= lastDayDate; i++) {
      const checkDate = new Date(this.currentYear, this.currentMonth, i);
      const dateStr = checkDate.toLocaleDateString("en-CA");
      const dayEvents = effectiveEvents.filter((e) => e.date === dateStr);
      this.calendarDays.push({
        number: i,
        date: checkDate,
        dateStr,
        isCurrentMonth: true,
        isToday: today.getDate() === i && today.getMonth() === this.currentMonth && today.getFullYear() === this.currentYear,
        hasEvent: dayEvents.length > 0,
        isHoliday: dayEvents.some((e) => e.type === "holiday"),
        events: dayEvents
      });
    }
    const remainingDays = 42 - this.calendarDays.length;
    for (let i = 1; i <= remainingDays; i++) {
      this.calendarDays.push({
        number: i,
        isCurrentMonth: false,
        isToday: false,
        hasEvent: false,
        isHoliday: false,
        events: []
      });
    }
  }
  getEventsForYear(year) {
    const holidayEvents = this.rawHolidays.map((h) => {
      if (h.recurrenceMonth && h.recurrenceDayOfMonth) {
        const d = new Date(year, h.recurrenceMonth - 1, h.recurrenceDayOfMonth);
        return {
          id: h.id || 0,
          title: h.name,
          date: d.toLocaleDateString("en-CA"),
          type: "holiday",
          color: "#dc2626",
          description: h.type,
          meta: h
        };
      }
      return null;
    }).filter(Boolean);
    return [...this.events, ...holidayEvents];
  }
  updateUpcomingEvents() {
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    const allEvents = [
      ...this.getEventsForYear(today.getFullYear()),
      ...this.getEventsForYear(today.getFullYear() + 1)
    ];
    this.upcomingEvents = allEvents.filter((event) => new Date(event.date) >= today).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).slice(0, 5);
  }
  previousMonth() {
    this.currentMonth--;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
    this.updateCalendar();
  }
  nextMonth() {
    this.currentMonth++;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
    this.updateCalendar();
  }
  formatDate(dateStr) {
    const date = new Date(dateStr);
    const today = /* @__PURE__ */ new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow";
    } else {
      const options = { month: "short", day: "numeric" };
      return date.toLocaleDateString("en-US", options);
    }
  }
  // --- NEW METHODS ---
  onDateClick(day) {
    if (!day.isCurrentMonth)
      return;
    this.selectedDate = day.date;
    this.view = "day";
  }
  backToCalendar() {
    this.view = "calendar";
  }
  selectEventFromList(event) {
    const date = new Date(event.date);
    this.selectedDate = date;
    this.currentYear = date.getFullYear();
    this.currentMonth = date.getMonth();
    this.updateCalendar();
    this.view = "day";
  }
  formatFullDate(date) {
    return date.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }
  getSelectedDayEvents() {
    const dateStr = this.selectedDate.toLocaleDateString("en-CA");
    return this.getEventsForYear(this.selectedDate.getFullYear()).filter((e) => e.date === dateStr);
  }
};
_DesktopCalendarWidgetComponent.\u0275fac = function DesktopCalendarWidgetComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DesktopCalendarWidgetComponent)();
};
_DesktopCalendarWidgetComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DesktopCalendarWidgetComponent, selectors: [["app-desktop-calendar-widget"]], decls: 3, vars: 2, consts: [[1, "calendar-widget"], [4, "ngIf"], ["class", "day-view", 4, "ngIf"], [1, "widget-header"], [1, "header-left"], [1, "material-icons"], [1, "calendar-grid"], [1, "month-header"], [1, "nav-btn", 3, "click"], [1, "month-name"], [1, "weekdays"], ["class", "weekday", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "days"], ["class", "day", 3, "today", "other-month", "has-event", "holiday", "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "upcoming-events"], [1, "events-list"], ["class", "event-item", 3, "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "no-events", 4, "ngIf"], [1, "weekday"], [1, "day", 3, "click"], [1, "day-number"], ["class", "event-dots", 4, "ngIf"], [1, "event-dots"], ["class", "dot", 3, "background", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "dot"], [1, "event-item", 3, "click"], [1, "event-indicator"], [1, "event-details"], [1, "event-title"], [1, "event-date"], [1, "no-events"], [1, "day-view"], [1, "back-btn", 3, "click"], [1, "day-events-container"], ["class", "no-events-day", 4, "ngIf"], ["class", "day-event-card", 3, "border-left-color", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "no-events-day"], [1, "day-event-card"], [1, "day-event-header"], [1, "event-type-badge"], ["class", "event-time", 4, "ngIf"], [1, "day-event-title"], ["class", "day-event-desc", 4, "ngIf"], ["class", "day-event-meta", 4, "ngIf"], [1, "event-time"], [1, "day-event-desc"], [1, "day-event-meta"]], template: function DesktopCalendarWidgetComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275template(1, DesktopCalendarWidgetComponent_div_1_Template, 27, 9, "div", 1)(2, DesktopCalendarWidgetComponent_div_2_Template, 10, 4, "div", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.view === "calendar");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.view === "day");
  }
}, dependencies: [CommonModule, NgForOf, NgIf], styles: ['@charset "UTF-8";\n\n\n\n.calendar-widget[_ngcontent-%COMP%] {\n  position: fixed;\n  right: 20px;\n  top: 20px;\n  width: 340px;\n  background: rgba(255, 255, 255, 0.055);\n  backdrop-filter: blur(20px) saturate(125%);\n  -webkit-backdrop-filter: blur(20px) saturate(125%);\n  border-radius: 14px;\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  box-shadow:\n    0 4px 20px rgba(0, 0, 0, 0.12),\n    0 1px 3px rgba(0, 0, 0, 0.08),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.04);\n  color: rgba(255, 255, 255, 0.94);\n  padding: 16px;\n  z-index: 0;\n  max-height: calc(100vh - 100px);\n  overflow-y: auto;\n  transition: height 0.3s ease;\n}\n.widget-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 16px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid var(--border-color);\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.widget-header[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: var(--accent-primary);\n}\n.widget-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.94);\n}\n.nav-btn[_ngcontent-%COMP%], \n.back-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: none;\n  background: rgba(255, 255, 255, 0.08);\n  color: rgba(255, 255, 255, 0.94);\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s;\n}\n.nav-btn[_ngcontent-%COMP%]:hover, \n.back-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg-active);\n  transform: scale(1.05);\n}\n.back-btn[_ngcontent-%COMP%] {\n  margin-right: 8px;\n  background: transparent;\n  border: 1px solid var(--border-color);\n}\n.back-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  color: var(--text-primary);\n  font-size: 20px;\n}\n.calendar-grid[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.month-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 12px;\n}\n.month-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.94);\n}\n.weekdays[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 4px;\n  margin-bottom: 8px;\n}\n.weekday[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 11px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.55);\n  padding: 4px 0;\n}\n.days[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 4px;\n}\n.day[_ngcontent-%COMP%] {\n  aspect-ratio: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s;\n  position: relative;\n  padding: 4px;\n  border: 1px solid transparent;\n}\n.day[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover);\n  border-color: var(--border-color);\n}\n.day.today[_ngcontent-%COMP%] {\n  background: rgba(0, 120, 212, 0.15);\n  border: 1px solid var(--accent-primary);\n  color: var(--accent-primary);\n  font-weight: bold;\n}\n.day.other-month[_ngcontent-%COMP%] {\n  opacity: 0.3;\n}\n.day.holiday[_ngcontent-%COMP%] {\n  background: rgba(220, 38, 38, 0.1);\n}\n.day-number[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.9);\n}\n.event-dots[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n  margin-top: 4px;\n}\n.dot[_ngcontent-%COMP%] {\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n}\n.upcoming-events[_ngcontent-%COMP%] {\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  padding-top: 12px;\n}\n.upcoming-events[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 12px 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.55);\n}\n.events-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  max-height: 200px;\n  overflow-y: auto;\n}\n.event-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  padding: 10px;\n  background: rgba(255, 255, 255, 0.045);\n  border-radius: 8px;\n  transition: all 0.2s;\n  cursor: pointer;\n  border: 1px solid transparent;\n}\n.event-item[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover);\n  border-color: var(--border-color);\n  transform: translateX(2px);\n}\n.event-indicator[_ngcontent-%COMP%] {\n  width: 4px;\n  border-radius: 2px;\n  flex-shrink: 0;\n}\n.event-details[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.event-title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  margin-bottom: 2px;\n  color: rgba(255, 255, 255, 0.94);\n}\n.event-date[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.5);\n}\n.no-events[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 20px;\n  color: var(--text-tertiary);\n  font-size: 13px;\n  font-style: italic;\n}\n.day-view[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(5px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.day-events-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  max-height: 400px;\n  overflow-y: auto;\n  padding-right: 4px;\n}\n.no-events-day[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 40px 0;\n  color: var(--text-tertiary);\n  gap: 12px;\n}\n.no-events-day[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 48px;\n  opacity: 0.5;\n}\n.day-event-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.045);\n  border-radius: 8px;\n  padding: 12px;\n  border-left: 4px solid;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);\n}\n.day-event-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.event-type-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  text-transform: uppercase;\n  padding: 2px 6px;\n  border-radius: 4px;\n  color: white;\n  font-weight: 600;\n  letter-spacing: 0.5px;\n}\n.event-time[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-secondary);\n}\n.day-event-title[_ngcontent-%COMP%] {\n  margin: 0 0 4px 0;\n  font-size: 15px;\n  font-weight: 600;\n}\n.day-event-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--text-secondary);\n  line-height: 1.4;\n}\n.day-event-meta[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  border-top: 1px solid var(--border-color);\n  padding-top: 8px;\n  font-size: 11px;\n  color: var(--text-tertiary);\n}\ndiv[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\ndiv[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: rgba(0, 0, 0, 0.05);\n}\ndiv[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: rgba(0, 0, 0, 0.1);\n  border-radius: 3px;\n}\ndiv[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: rgba(0, 0, 0, 0.2);\n}\n/*# sourceMappingURL=desktop-calendar-widget.component.css.map */'] });
var DesktopCalendarWidgetComponent = _DesktopCalendarWidgetComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DesktopCalendarWidgetComponent, [{
    type: Component,
    args: [{ selector: "app-desktop-calendar-widget", standalone: true, imports: [CommonModule], template: `
    <div class="calendar-widget">
      <!-- CALENDAR VIEW -->
      <div *ngIf="view === 'calendar'">
        <div class="widget-header">
          <div class="header-left">
            <span class="material-icons">event</span>
            <h3>Calendar</h3>
          </div>
        </div>
        
        <div class="calendar-grid">
          <div class="month-header">
            <button class="nav-btn" (click)="previousMonth()">
              <span class="material-icons">chevron_left</span>
            </button>
            <span class="month-name">{{ currentMonthName }} {{ currentYear }}</span>
            <button class="nav-btn" (click)="nextMonth()">
              <span class="material-icons">chevron_right</span>
            </button>
          </div>
          
          <div class="weekdays">
            <div class="weekday" *ngFor="let day of weekDays; trackBy: trackByIndex">{{ day }}</div>
          </div>
          
          <div class="days">
            <div *ngFor="let day of calendarDays; trackBy: trackByDay" 
                 class="day"
                 [class.today]="day.isToday"
                 [class.other-month]="!day.isCurrentMonth"
                 [class.has-event]="day.hasEvent"
                 [class.holiday]="day.isHoliday"
                 (click)="onDateClick(day)">
              <span class="day-number">{{ day.number }}</span>
              <div class="event-dots" *ngIf="day.events && day.events.length > 0">
                <span class="dot" 
                      *ngFor="let event of day.events.slice(0, 3); trackBy: trackByEvent"
                      [style.background]="event.color || '#0078d4'"></span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="upcoming-events">
          <h4>Upcoming Events</h4>
          <div class="events-list">
            <div *ngFor="let event of upcomingEvents; trackBy: trackByEvent" class="event-item" (click)="selectEventFromList(event)">
              <div class="event-indicator" [style.background]="event.color || '#0078d4'"></div>
              <div class="event-details">
                <div class="event-title">{{ event.title }}</div>
                <div class="event-date">{{ formatDate(event.date) }}</div>
              </div>
            </div>
            <div *ngIf="upcomingEvents.length === 0" class="no-events">
              No upcoming events
            </div>
          </div>
        </div>
      </div>

      <!-- DAY VIEW -->
      <div *ngIf="view === 'day'" class="day-view">
        <div class="widget-header">
          <button class="back-btn" (click)="backToCalendar()">
            <span class="material-icons">arrow_back</span>
          </button>
          <h3>{{ formatFullDate(selectedDate) }}</h3>
        </div>

        <div class="day-events-container">
          <div *ngIf="getSelectedDayEvents().length === 0" class="no-events-day">
            <span class="material-icons">event_busy</span>
            <p>No events or holidays</p>
          </div>

          <div *ngFor="let event of getSelectedDayEvents(); trackBy: trackByEvent" class="day-event-card" [style.border-left-color]="event.color || '#0078d4'">
            <div class="day-event-header">
              <span class="event-type-badge" [style.background]="event.color || '#0078d4'">{{ event.type }}</span>
              <span class="event-time" *ngIf="event.type === 'event'">All Day</span> 
            </div>
            <h4 class="day-event-title">{{ event.title }}</h4>
            <p class="day-event-desc" *ngIf="event.description">{{ event.description }}</p>
            <div class="day-event-meta" *ngIf="event.meta">
               <span *ngIf="event.type === 'holiday'">Applies to: {{ event.meta.appliesTo || 'All' }}</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  `, styles: ['@charset "UTF-8";\n\n/* angular:styles/component:scss;2dd9e40effb4699f8d6ef2b4363008bd2de1adfadb84a89dbfd6d5e9591c4022;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/layout/desktop-calendar-widget/desktop-calendar-widget.component.ts */\n.calendar-widget {\n  position: fixed;\n  right: 20px;\n  top: 20px;\n  width: 340px;\n  background: rgba(255, 255, 255, 0.055);\n  backdrop-filter: blur(20px) saturate(125%);\n  -webkit-backdrop-filter: blur(20px) saturate(125%);\n  border-radius: 14px;\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  box-shadow:\n    0 4px 20px rgba(0, 0, 0, 0.12),\n    0 1px 3px rgba(0, 0, 0, 0.08),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.04);\n  color: rgba(255, 255, 255, 0.94);\n  padding: 16px;\n  z-index: 0;\n  max-height: calc(100vh - 100px);\n  overflow-y: auto;\n  transition: height 0.3s ease;\n}\n.widget-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 16px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid var(--border-color);\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.widget-header .material-icons {\n  font-size: 24px;\n  color: var(--accent-primary);\n}\n.widget-header h3 {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.94);\n}\n.nav-btn,\n.back-btn {\n  width: 32px;\n  height: 32px;\n  border: none;\n  background: rgba(255, 255, 255, 0.08);\n  color: rgba(255, 255, 255, 0.94);\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s;\n}\n.nav-btn:hover,\n.back-btn:hover {\n  background: var(--bg-active);\n  transform: scale(1.05);\n}\n.back-btn {\n  margin-right: 8px;\n  background: transparent;\n  border: 1px solid var(--border-color);\n}\n.back-btn .material-icons {\n  color: var(--text-primary);\n  font-size: 20px;\n}\n.calendar-grid {\n  margin-bottom: 16px;\n}\n.month-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 12px;\n}\n.month-name {\n  font-size: 14px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.94);\n}\n.weekdays {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 4px;\n  margin-bottom: 8px;\n}\n.weekday {\n  text-align: center;\n  font-size: 11px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.55);\n  padding: 4px 0;\n}\n.days {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 4px;\n}\n.day {\n  aspect-ratio: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s;\n  position: relative;\n  padding: 4px;\n  border: 1px solid transparent;\n}\n.day:hover {\n  background: var(--bg-hover);\n  border-color: var(--border-color);\n}\n.day.today {\n  background: rgba(0, 120, 212, 0.15);\n  border: 1px solid var(--accent-primary);\n  color: var(--accent-primary);\n  font-weight: bold;\n}\n.day.other-month {\n  opacity: 0.3;\n}\n.day.holiday {\n  background: rgba(220, 38, 38, 0.1);\n}\n.day-number {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.9);\n}\n.event-dots {\n  display: flex;\n  gap: 2px;\n  margin-top: 4px;\n}\n.dot {\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n}\n.upcoming-events {\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  padding-top: 12px;\n}\n.upcoming-events h4 {\n  margin: 0 0 12px 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.55);\n}\n.events-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  max-height: 200px;\n  overflow-y: auto;\n}\n.event-item {\n  display: flex;\n  gap: 12px;\n  padding: 10px;\n  background: rgba(255, 255, 255, 0.045);\n  border-radius: 8px;\n  transition: all 0.2s;\n  cursor: pointer;\n  border: 1px solid transparent;\n}\n.event-item:hover {\n  background: var(--bg-hover);\n  border-color: var(--border-color);\n  transform: translateX(2px);\n}\n.event-indicator {\n  width: 4px;\n  border-radius: 2px;\n  flex-shrink: 0;\n}\n.event-details {\n  flex: 1;\n}\n.event-title {\n  font-size: 13px;\n  font-weight: 500;\n  margin-bottom: 2px;\n  color: rgba(255, 255, 255, 0.94);\n}\n.event-date {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.5);\n}\n.no-events {\n  text-align: center;\n  padding: 20px;\n  color: var(--text-tertiary);\n  font-size: 13px;\n  font-style: italic;\n}\n.day-view {\n  animation: fadeIn 0.3s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(5px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.day-events-container {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  max-height: 400px;\n  overflow-y: auto;\n  padding-right: 4px;\n}\n.no-events-day {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 40px 0;\n  color: var(--text-tertiary);\n  gap: 12px;\n}\n.no-events-day .material-icons {\n  font-size: 48px;\n  opacity: 0.5;\n}\n.day-event-card {\n  background: rgba(255, 255, 255, 0.045);\n  border-radius: 8px;\n  padding: 12px;\n  border-left: 4px solid;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);\n}\n.day-event-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.event-type-badge {\n  font-size: 10px;\n  text-transform: uppercase;\n  padding: 2px 6px;\n  border-radius: 4px;\n  color: white;\n  font-weight: 600;\n  letter-spacing: 0.5px;\n}\n.event-time {\n  font-size: 11px;\n  color: var(--text-secondary);\n}\n.day-event-title {\n  margin: 0 0 4px 0;\n  font-size: 15px;\n  font-weight: 600;\n}\n.day-event-desc {\n  margin: 0;\n  font-size: 12px;\n  color: var(--text-secondary);\n  line-height: 1.4;\n}\n.day-event-meta {\n  margin-top: 8px;\n  border-top: 1px solid var(--border-color);\n  padding-top: 8px;\n  font-size: 11px;\n  color: var(--text-tertiary);\n}\ndiv::-webkit-scrollbar {\n  width: 6px;\n}\ndiv::-webkit-scrollbar-track {\n  background: rgba(0, 0, 0, 0.05);\n}\ndiv::-webkit-scrollbar-thumb {\n  background: rgba(0, 0, 0, 0.1);\n  border-radius: 3px;\n}\ndiv::-webkit-scrollbar-thumb:hover {\n  background: rgba(0, 0, 0, 0.2);\n}\n/*# sourceMappingURL=desktop-calendar-widget.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DesktopCalendarWidgetComponent, { className: "DesktopCalendarWidgetComponent", filePath: "app/core/layout/desktop-calendar-widget/desktop-calendar-widget.component.ts", lineNumber: 287 });
})();

// src/app/core/animations/shake-animation.ts
var shakeAnimation = trigger("shake", [
  state("idle", style({ transform: "translateX(0)" })),
  state("shaking", style({ transform: "translateX(0)" })),
  transition("idle => shaking", [
    animate("400ms", keyframes([
      style({ transform: "translateX(0)", offset: 0 }),
      style({ transform: "translateX(-10px)", offset: 0.1 }),
      style({ transform: "translateX(10px)", offset: 0.2 }),
      style({ transform: "translateX(-10px)", offset: 0.3 }),
      style({ transform: "translateX(10px)", offset: 0.4 }),
      style({ transform: "translateX(-10px)", offset: 0.5 }),
      style({ transform: "translateX(10px)", offset: 0.6 }),
      style({ transform: "translateX(-10px)", offset: 0.7 }),
      style({ transform: "translateX(10px)", offset: 0.8 }),
      style({ transform: "translateX(-5px)", offset: 0.9 }),
      style({ transform: "translateX(0)", offset: 1 })
    ]))
  ]),
  transition("shaking => idle", [])
]);
var pulseAnimation = trigger("pulse", [
  transition("* => pulse", [
    animate("300ms", keyframes([
      style({ transform: "scale(1)", offset: 0 }),
      style({ transform: "scale(1.05)", offset: 0.5 }),
      style({ transform: "scale(1)", offset: 1 })
    ]))
  ])
]);

// src/app/core/layout/window/window.component.ts
var _c02 = ["windowFrame"];
var _c1 = ["snapPreviewEl"];
function WindowComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275listener("click", function WindowComponent_Conditional_2_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onBlockedClick());
    });
    \u0275\u0275elementEnd();
  }
}
function WindowComponent_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.window.icon);
  }
}
function WindowComponent_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function WindowComponent_button_9_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.minimize($event));
    });
    \u0275\u0275elementStart(1, "span", 17);
    \u0275\u0275text(2, "remove");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.window.blockedBy);
  }
}
function WindowComponent_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function WindowComponent_button_10_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleMaximize($event));
    });
    \u0275\u0275elementStart(1, "span", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.window.blockedBy);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.window.state === "maximized" ? "filter_none" : "crop_square");
  }
}
function WindowComponent_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function WindowComponent_button_11_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.close($event));
    });
    \u0275\u0275elementStart(1, "span", 17);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.window.blockedBy);
  }
}
function WindowComponent_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function WindowComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275listener("pointerdown", function WindowComponent_Conditional_14_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onResizeStart($event, "n"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "div", 21);
    \u0275\u0275listener("pointerdown", function WindowComponent_Conditional_14_Template_div_pointerdown_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onResizeStart($event, "s"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 22);
    \u0275\u0275listener("pointerdown", function WindowComponent_Conditional_14_Template_div_pointerdown_2_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onResizeStart($event, "e"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 23);
    \u0275\u0275listener("pointerdown", function WindowComponent_Conditional_14_Template_div_pointerdown_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onResizeStart($event, "w"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 24);
    \u0275\u0275listener("pointerdown", function WindowComponent_Conditional_14_Template_div_pointerdown_4_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onResizeStart($event, "ne"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 25);
    \u0275\u0275listener("pointerdown", function WindowComponent_Conditional_14_Template_div_pointerdown_5_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onResizeStart($event, "nw"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 26);
    \u0275\u0275listener("pointerdown", function WindowComponent_Conditional_14_Template_div_pointerdown_6_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onResizeStart($event, "se"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 27);
    \u0275\u0275listener("pointerdown", function WindowComponent_Conditional_14_Template_div_pointerdown_7_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onResizeStart($event, "sw"));
    });
    \u0275\u0275elementEnd();
  }
}
var _WindowComponent = class _WindowComponent {
  constructor() {
    this.windowService = inject(WindowService);
    this.elementRef = inject(ElementRef);
    this.ngZone = inject(NgZone);
    this.cdr = inject(ChangeDetectorRef);
    this.destroyRef = inject(DestroyRef);
    this.shakeState = "idle";
    this.snapActive = null;
    this.preSnapBounds = null;
    this.SNAP_BAND = 24;
    this.cdActive = true;
    this.destroyed = false;
    this.dragPointerId = null;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.dragBaseX = 0;
    this.dragBaseY = 0;
    this.dragLatestX = 0;
    this.dragLatestY = 0;
    this.dragMoved = false;
    this.dragMoveHandler = (event) => this.onDragPointerMove(event);
    this.dragEndHandler = (event) => this.onDragPointerUp(event);
    this.resizePointerId = null;
    this.resizeDirection = null;
    this.resizeStartX = 0;
    this.resizeStartY = 0;
    this.resizeStartBounds = { x: 0, y: 0, width: 0, height: 0 };
    this.resizeLatestBounds = { x: 0, y: 0, width: 0, height: 0 };
    this.resizeMoveHandler = (event) => this.onResizePointerMove(event);
    this.resizeEndHandler = (event) => this.onResizePointerUp(event);
    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.detachPointerListeners();
    });
    effect(() => {
      const id = this.window?.id;
      if (!id)
        return;
      const active = this.windowService.activeWindowId() === id;
      if (active === this.cdActive)
        return;
      this.cdActive = active;
      if (active) {
        this.cdr.reattach();
        queueMicrotask(() => {
          if (!this.destroyed)
            this.cdr.detectChanges();
        });
      } else {
        this.cdr.detach();
      }
    });
  }
  ngAfterViewInit() {
    if (this.window.state === "maximized") {
      this.clearFrameTransform();
    }
    this.playOpenAnimation();
  }
  get frame() {
    return this.frameRef?.nativeElement ?? null;
  }
  clearFrameTransform() {
    const frame = this.frame;
    if (!frame)
      return;
    frame.style.transform = "";
    frame.style.transition = "";
  }
  /**
   * Net Metering open animation: rAF-driven transition (opacity 0.22s ease +
   * transform 0.28s springy cubic-bezier) — same curve/timing as the reference.
   *
   * Driven via requestAnimationFrame (not a mount CSS animation) so a window
   * opened while the tab is hidden/throttled resumes the moment it becomes
   * visible instead of freezing at opacity 0. A safety timer guarantees the
   * window can never remain invisible.
   */
  playOpenAnimation() {
    const el = this.elementRef.nativeElement;
    if (this.window.state === "closing")
      return;
    el.style.opacity = "0";
    el.style.transform = "scale(0.88) translateY(12px)";
    el.style.transition = "none";
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.transition = "opacity 0.22s ease, transform 0.28s cubic-bezier(0.34, 1.26, 0.64, 1)";
      el.style.opacity = "1";
      el.style.transform = "scale(1) translateY(0)";
    }));
    setTimeout(() => {
      if (this.dragPointerId !== null || this.resizePointerId !== null)
        return;
      el.style.opacity = "";
      el.style.transform = "";
      el.style.transition = "";
    }, 500);
    setTimeout(() => {
      if (getComputedStyle(el).opacity === "0") {
        el.style.transition = "none";
        el.style.opacity = "1";
        el.style.transform = "";
      }
    }, 1200);
  }
  onFocus() {
    if (!this.window.isActive) {
      this.windowService.focus(this.window.id);
    }
  }
  minimize(event) {
    event.stopPropagation();
    this.windowService.minimize(this.window.id);
  }
  toggleMaximize(event) {
    if (event)
      event.stopPropagation();
    if (this.window.snapZone) {
      this.unsnap(false);
    }
    if (this.window.state === "maximized") {
      this.windowService.restore(this.window.id);
    } else {
      this.windowService.maximize(this.window.id);
      this.clearFrameTransform();
    }
  }
  /** Title-bar double click: unsnap if snapped, otherwise toggle maximize (Win11). */
  onTitlebarDblClick(event) {
    if (this.window.snapZone) {
      event.stopPropagation();
      this.unsnap(true);
    } else {
      this.toggleMaximize(event);
    }
  }
  close(event) {
    event.stopPropagation();
    const success = this.windowService.close(this.window.id);
    if (!success) {
      this.triggerShake();
    }
  }
  triggerShake() {
    this.shakeState = "shaking";
    setTimeout(() => {
      this.shakeState = "idle";
    }, 400);
  }
  onBlockedClick() {
    if (this.window.blockedBy) {
      this.windowService.focus(this.window.blockedBy);
    }
  }
  /**
   * Drag is handled entirely outside Angular's zone. The frame is moved with a
   * compositor-friendly transform on every pointermove; state is committed once
   * on pointerup, so a 60–120Hz drag causes zero Angular change-detection passes.
   */
  onHeaderPointerDown(event) {
    if (event.button !== 0)
      return;
    const target = event.target;
    if (target.closest(".window-controls"))
      return;
    if (this.window.state !== "open" || this.window.blockedBy)
      return;
    event.preventDefault();
    this.onFocus();
    if (this.window.snapZone) {
      this.unsnap(false);
    }
    const pos = this.window.position ?? { x: 0, y: 0 };
    this.dragBaseX = pos.x;
    this.dragBaseY = pos.y;
    this.preSnapBounds = {
      x: pos.x,
      y: pos.y,
      width: this.window.width ?? 400,
      height: this.window.height ?? 300
    };
    this.dragPointerId = event.pointerId;
    this.dragStartX = event.clientX;
    this.dragStartY = event.clientY;
    this.dragLatestX = event.clientX;
    this.dragLatestY = event.clientY;
    this.dragMoved = false;
    const frame = this.frame;
    if (frame) {
      frame.classList.add("dragging");
      frame.style.transition = "none";
      frame.style.transform = "translate3d(0, 0, 0)";
    }
    this.ngZone.runOutsideAngular(() => {
      document.addEventListener("pointermove", this.dragMoveHandler, { passive: false });
      document.addEventListener("pointerup", this.dragEndHandler);
      document.addEventListener("pointercancel", this.dragEndHandler);
    });
    this.hidePreview();
  }
  onDragPointerMove(event) {
    if (this.dragPointerId !== event.pointerId)
      return;
    event.preventDefault();
    const dx = event.clientX - this.dragStartX;
    const dy = event.clientY - this.dragStartY;
    this.dragLatestX = event.clientX;
    this.dragLatestY = event.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 3)
      this.dragMoved = true;
    const frame = this.frame;
    if (frame) {
      frame.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }
    if (!this.window.isModal) {
      const zone = this.computeZone({ x: event.clientX, y: event.clientY });
      if (zone !== this.snapActive) {
        this.snapActive = zone;
        if (zone)
          this.renderPreview(zone);
        else
          this.hidePreview();
      }
    }
  }
  onDragPointerUp(event) {
    if (this.dragPointerId !== event.pointerId)
      return;
    this.removeDragListeners();
    this.dragPointerId = null;
    const frame = this.frame;
    if (frame)
      frame.classList.remove("dragging");
    if (this.snapActive) {
      const zone = this.snapActive;
      this.snapActive = null;
      this.applySnap(zone);
      return;
    }
    this.hidePreview();
    if (!this.dragMoved) {
      this.clearFrameTransform();
      return;
    }
    const dx = event.clientX - this.dragStartX;
    const dy = event.clientY - this.dragStartY;
    const width = this.window.width || 400;
    const height = this.window.height || 300;
    const taskbarHeight = this.getTaskbarHeight();
    let x = this.dragBaseX + dx;
    let y = this.dragBaseY + dy;
    x = Math.max(0, Math.min(x, window.innerWidth - width - 10));
    y = Math.max(0, Math.min(y, window.innerHeight - height - taskbarHeight));
    if (frame) {
      frame.style.transform = "";
      frame.style.left = `${x}px`;
      frame.style.top = `${y}px`;
      frame.style.transition = "";
    }
    this.ngZone.run(() => this.windowService.updatePosition(this.window.id, { x, y }));
  }
  /** Snap directly to the zone bounds; the DOM is written first, state after. */
  applySnap(zone) {
    const rect = this.zoneRectFor(zone);
    this.preSnapBounds = this.preSnapBounds ?? {
      x: this.dragBaseX,
      y: this.dragBaseY,
      width: this.window.width ?? 400,
      height: this.window.height ?? 300
    };
    this.window.snapZone = zone;
    this.window.position = { x: rect.x, y: rect.y };
    this.window.width = rect.width;
    this.window.height = rect.height;
    const frame = this.frame;
    if (frame) {
      frame.style.transform = "";
      frame.style.left = `${rect.x}px`;
      frame.style.top = `${rect.y}px`;
      frame.style.width = `${rect.width}px`;
      frame.style.height = `${rect.height}px`;
      frame.style.transition = "";
    }
    this.windowService.setSnap(this.window.id, zone, rect);
    this.hidePreview();
  }
  /** Restore a snapped window to its resting bounds. */
  unsnap(animated) {
    const pb = this.preSnapBounds;
    if (!pb)
      return;
    this.window.snapZone = void 0;
    this.window.position = { x: pb.x, y: pb.y };
    this.window.width = pb.width;
    this.window.height = pb.height;
    const frame = this.frame;
    if (frame) {
      frame.style.transform = "";
      frame.style.left = `${pb.x}px`;
      frame.style.top = `${pb.y}px`;
      frame.style.width = `${pb.width}px`;
      frame.style.height = `${pb.height}px`;
      frame.style.transition = "";
    }
    this.windowService.clearSnap(this.window.id, pb);
  }
  removeDragListeners() {
    document.removeEventListener("pointermove", this.dragMoveHandler);
    document.removeEventListener("pointerup", this.dragEndHandler);
    document.removeEventListener("pointercancel", this.dragEndHandler);
  }
  computeZone(p) {
    const rect = this.workspaceRect();
    const band = this.SNAP_BAND;
    const nearLeft = p.x <= rect.x + band;
    const nearRight = p.x >= rect.x + rect.width - band;
    const nearTop = p.y <= rect.y + band;
    const nearBottom = p.y >= rect.y + rect.height - band;
    if (nearLeft && nearTop)
      return "tl";
    if (nearRight && nearTop)
      return "tr";
    if (nearLeft && nearBottom)
      return "bl";
    if (nearRight && nearBottom)
      return "br";
    if (nearLeft)
      return "left";
    if (nearRight)
      return "right";
    if (nearTop)
      return "top";
    if (nearBottom)
      return "bottom";
    return null;
  }
  /** Workspace bounds in viewport coords (windows are position: fixed). */
  workspaceRect() {
    const taskbarHeight = this.getTaskbarHeight();
    return { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight - taskbarHeight };
  }
  /** Target rect for a snap zone (edges = halves, corners = quarters, top = full). */
  zoneRectFor(zone) {
    const w = window.innerWidth;
    const h = window.innerHeight - this.getTaskbarHeight();
    const halfW = Math.round(w / 2);
    const halfH = Math.round(h / 2);
    switch (zone) {
      case "left":
        return { x: 0, y: 0, width: halfW, height: h };
      case "right":
        return { x: halfW, y: 0, width: w - halfW, height: h };
      case "top":
        return { x: 0, y: 0, width: w, height: h };
      case "bottom":
        return { x: 0, y: halfH, width: w, height: h - halfH };
      case "tl":
        return { x: 0, y: 0, width: halfW, height: halfH };
      case "tr":
        return { x: halfW, y: 0, width: w - halfW, height: halfH };
      case "bl":
        return { x: 0, y: halfH, width: halfW, height: h - halfH };
      case "br":
        return { x: halfW, y: halfH, width: w - halfW, height: h - halfH };
      default:
        return { x: 0, y: 0, width: w, height: h };
    }
  }
  getTaskbarHeight() {
    const bodyHidden = document.body.getAttribute("data-taskbar-hidden") === "true";
    const bodyRevealed = document.body.getAttribute("data-taskbar-reveal") === "true";
    return bodyHidden && !bodyRevealed ? 8 : 60;
  }
  renderPreview(zone) {
    const el = this.snapPreviewEl?.nativeElement;
    if (!el)
      return;
    const rect = this.zoneRectFor(zone);
    el.style.display = "block";
    el.style.left = rect.x + "px";
    el.style.top = rect.y + "px";
    el.style.width = rect.width + "px";
    el.style.height = rect.height + "px";
    el.style.animation = "none";
    void el.offsetHeight;
    el.style.animation = "";
  }
  hidePreview() {
    const el = this.snapPreviewEl?.nativeElement;
    if (el)
      el.style.display = "none";
  }
  // Resizing is also zone-free: styles are written directly during the drag,
  // and the final bounds are committed to the store once on pointerup.
  onResizeStart(event, direction) {
    event.preventDefault();
    event.stopPropagation();
    if (this.window.state !== "open" || this.window.blockedBy)
      return;
    this.onFocus();
    if (this.window.snapZone)
      this.unsnap(false);
    const pos = this.window.position ?? { x: 0, y: 0 };
    this.resizePointerId = event.pointerId;
    this.resizeDirection = direction;
    this.resizeStartX = event.clientX;
    this.resizeStartY = event.clientY;
    this.resizeStartBounds = {
      x: pos.x,
      y: pos.y,
      width: this.window.width || 800,
      height: this.window.height || 600
    };
    this.resizeLatestBounds = __spreadValues({}, this.resizeStartBounds);
    document.body.style.userSelect = "none";
    document.body.style.cursor = `${direction}-resize`;
    const frame = this.frame;
    if (frame)
      frame.classList.add("resizing");
    this.ngZone.runOutsideAngular(() => {
      document.addEventListener("pointermove", this.resizeMoveHandler, { passive: false });
      document.addEventListener("pointerup", this.resizeEndHandler);
      document.addEventListener("pointercancel", this.resizeEndHandler);
    });
  }
  onResizePointerMove(event) {
    if (this.resizePointerId !== event.pointerId || !this.resizeDirection)
      return;
    event.preventDefault();
    const dx = event.clientX - this.resizeStartX;
    const dy = event.clientY - this.resizeStartY;
    const start = this.resizeStartBounds;
    const minW = 300;
    const minH = 200;
    let width = start.width;
    let height = start.height;
    let left = start.x;
    let top = start.y;
    if (this.resizeDirection.includes("e")) {
      width = Math.max(minW, start.width + dx);
    }
    if (this.resizeDirection.includes("s")) {
      height = Math.max(minH, start.height + dy);
    }
    if (this.resizeDirection.includes("w")) {
      const nextWidth = Math.max(minW, start.width - dx);
      width = nextWidth;
      left = start.x + (start.width - nextWidth);
    }
    if (this.resizeDirection.includes("n")) {
      const nextHeight = Math.max(minH, start.height - dy);
      height = nextHeight;
      top = start.y + (start.height - nextHeight);
    }
    this.resizeLatestBounds = { x: left, y: top, width, height };
    const frame = this.frame;
    if (frame) {
      frame.style.left = `${left}px`;
      frame.style.top = `${top}px`;
      frame.style.width = `${width}px`;
      frame.style.height = `${height}px`;
    }
  }
  onResizePointerUp(event) {
    if (this.resizePointerId !== event.pointerId)
      return;
    this.removeResizeListeners();
    this.resizePointerId = null;
    this.resizeDirection = null;
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
    const frame = this.frame;
    if (frame)
      frame.classList.remove("resizing");
    this.window.position = { x: this.resizeLatestBounds.x, y: this.resizeLatestBounds.y };
    this.window.width = this.resizeLatestBounds.width;
    this.window.height = this.resizeLatestBounds.height;
    this.ngZone.run(() => this.windowService.setBounds(this.window.id, this.resizeLatestBounds));
  }
  removeResizeListeners() {
    document.removeEventListener("pointermove", this.resizeMoveHandler);
    document.removeEventListener("pointerup", this.resizeEndHandler);
    document.removeEventListener("pointercancel", this.resizeEndHandler);
  }
  detachPointerListeners() {
    this.removeDragListeners();
    this.removeResizeListeners();
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
  }
};
_WindowComponent.\u0275fac = function WindowComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _WindowComponent)();
};
_WindowComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WindowComponent, selectors: [["app-window"]], viewQuery: function WindowComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c02, 7);
    \u0275\u0275viewQuery(_c1, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.frameRef = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.snapPreviewEl = _t.first);
  }
}, inputs: { window: "window" }, decls: 17, vars: 29, consts: [["windowFrame", ""], ["snapPreviewEl", ""], [1, "window-frame", 3, "pointerdown", "hidden"], [1, "blocked-overlay"], [1, "window-header", 3, "pointerdown", "dblclick"], [1, "window-title"], ["class", "material-icons window-icon", 4, "ngIf"], [1, "window-controls"], ["class", "control-btn minimize", 3, "disabled", "click", 4, "ngIf"], ["class", "control-btn maximize", 3, "disabled", "click", 4, "ngIf"], ["class", "control-btn close", 3, "disabled", "click", 4, "ngIf"], [1, "window-content"], [4, "ngComponentOutlet", "ngComponentOutletInputs"], ["aria-hidden", "true", 1, "snap-preview", 2, "display", "none"], [1, "blocked-overlay", 3, "click"], [1, "material-icons", "window-icon"], [1, "control-btn", "minimize", 3, "click", "disabled"], [1, "material-icons"], [1, "control-btn", "maximize", 3, "click", "disabled"], [1, "control-btn", "close", 3, "click", "disabled"], [1, "resize-handle", "n", 3, "pointerdown"], [1, "resize-handle", "s", 3, "pointerdown"], [1, "resize-handle", "e", 3, "pointerdown"], [1, "resize-handle", "w", 3, "pointerdown"], [1, "resize-handle", "ne", 3, "pointerdown"], [1, "resize-handle", "nw", 3, "pointerdown"], [1, "resize-handle", "se", 3, "pointerdown"], [1, "resize-handle", "sw", 3, "pointerdown"]], template: function WindowComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2, 0);
    \u0275\u0275listener("pointerdown", function WindowComponent_Template_div_pointerdown_0_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onFocus());
    });
    \u0275\u0275conditionalCreate(2, WindowComponent_Conditional_2_Template, 1, 0, "div", 3);
    \u0275\u0275elementStart(3, "div", 4);
    \u0275\u0275listener("pointerdown", function WindowComponent_Template_div_pointerdown_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onHeaderPointerDown($event));
    })("dblclick", function WindowComponent_Template_div_dblclick_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onTitlebarDblClick($event));
    });
    \u0275\u0275elementStart(4, "div", 5);
    \u0275\u0275template(5, WindowComponent_span_5_Template, 2, 1, "span", 6);
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 7);
    \u0275\u0275template(9, WindowComponent_button_9_Template, 3, 1, "button", 8)(10, WindowComponent_button_10_Template, 3, 2, "button", 9)(11, WindowComponent_button_11_Template, 3, 1, "button", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 11);
    \u0275\u0275template(13, WindowComponent_ng_container_13_Template, 1, 0, "ng-container", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(14, WindowComponent_Conditional_14_Template, 8, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "div", 13, 1);
  }
  if (rf & 2) {
    \u0275\u0275styleProp("z-index", ctx.window.zIndex)("top", (ctx.window.position == null ? null : ctx.window.position.y) ?? 50, "px")("left", (ctx.window.position == null ? null : ctx.window.position.x) ?? 50, "px")("width", ctx.window.width, "px")("height", ctx.window.height, "px");
    \u0275\u0275classProp("active", ctx.window.isActive)("blocked", ctx.window.blockedBy)("maximized", ctx.window.state === "maximized")("closing", ctx.window.state === "closing");
    \u0275\u0275property("hidden", ctx.window.state === "minimized")("@shake", ctx.shakeState);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.window.blockedBy ? 2 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx.window.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.window.title);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx.window.minimizable);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.window.maximizable);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.window.closable);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngComponentOutlet", ctx.window.component)("ngComponentOutletInputs", ctx.window.inputs);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.window.state !== "maximized" && ctx.window.state !== "closing" && !ctx.window.blockedBy ? 14 : -1);
  }
}, dependencies: [CommonModule, NgComponentOutlet, NgIf], styles: ['@charset "UTF-8";\n\n\n\n.window-frame[_ngcontent-%COMP%] {\n  position: fixed;\n  background: var(--bg-glass);\n  backdrop-filter: blur(20px) saturate(180%);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  border-radius: var(--radius-lg, 14px);\n  box-shadow:\n    0 10px 30px rgba(0, 0, 0, 0.2),\n    0 0 0 1px rgba(0, 0, 0, 0.05),\n    var(--shadow-glass);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  border: 1px solid var(--border-glass);\n}\n.window-frame.closing[_ngcontent-%COMP%] {\n  pointer-events: none;\n  animation: _ngcontent-%COMP%_windowClose 0.18s ease both;\n}\n@keyframes _ngcontent-%COMP%_windowClose {\n  from {\n    opacity: 1;\n    transform: scale(1) translateY(0);\n  }\n  to {\n    opacity: 0;\n    transform: scale(0.9) translateY(6px);\n  }\n}\n.window-frame[_ngcontent-%COMP%]:not(.resizing) {\n  transition: box-shadow 0.15s, transform 0.15s;\n}\n.window-frame.active[_ngcontent-%COMP%] {\n  background: var(--bg-glass-active);\n  box-shadow:\n    0 24px 48px rgba(0, 0, 0, 0.25),\n    0 0 0 1px rgba(0, 120, 212, 0.25),\n    inset 0 0 0 1px rgba(0, 120, 212, 0.35),\n    0 0 0 1px var(--border-active);\n  border-color: var(--border-active);\n  transform: translateY(-2px);\n}\n.window-frame.active[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%] {\n  box-shadow: inset 0 1px 0 rgba(0, 120, 212, 0.25);\n}\n.window-frame.maximized[_ngcontent-%COMP%] {\n  top: 0 !important;\n  left: 0 !important;\n  width: 100% !important;\n  height: calc(100vh - 70px) !important;\n  transform: none !important;\n  border-radius: 0;\n  -webkit-backdrop-filter: blur(30px) saturate(180%);\n  backdrop-filter: blur(30px) saturate(180%);\n}\nbody[data-taskbar-hidden][_nghost-%COMP%]   .window-frame.maximized[_ngcontent-%COMP%], body[data-taskbar-hidden]   [_nghost-%COMP%]   .window-frame.maximized[_ngcontent-%COMP%] {\n  height: calc(100vh - 8px) !important;\n}\n.window-header[_ngcontent-%COMP%] {\n  height: 40px;\n  background: var(--bg-secondary);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 0 0 14px;\n  cursor: default;\n  -webkit-user-select: none;\n  user-select: none;\n  border-bottom: 1px solid var(--border-color);\n  flex-shrink: 0;\n  transition: background 0.15s ease, box-shadow 0.15s ease;\n}\n.window-frame.active[_ngcontent-%COMP%]   .window-header[_ngcontent-%COMP%] {\n  background: var(--bg-active, rgba(0, 0, 0, 0.1));\n}\n.window-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 500;\n  font-size: 0.9rem;\n  color: var(--text-primary);\n}\n.window-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--text-secondary);\n}\n.window-controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.control-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  width: 46px;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 0;\n  cursor: pointer;\n  color: var(--text-secondary);\n  transition: background-color 0.1s ease, color 0.1s ease;\n}\n.control-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--bg-hover);\n  box-shadow: inset 0 0 0 1px rgba(0, 120, 212, 0.25), 0 0 12px rgba(0, 120, 212, 0.15);\n}\n.control-btn.close[_ngcontent-%COMP%]:hover {\n  background-color: #c42b1c;\n  color: white;\n  box-shadow: 0 0 14px rgba(196, 43, 28, 0.45);\n}\n.control-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.window-content[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: auto;\n  background: var(--bg-primary);\n  position: relative;\n}\n.window-frame.blocked[_ngcontent-%COMP%] {\n  opacity: 0.7;\n  pointer-events: none;\n}\n.blocked-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.05);\n  z-index: 999;\n  cursor: not-allowed;\n  pointer-events: all;\n}\n.control-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.resize-handle[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 100;\n}\n.resize-handle.n[_ngcontent-%COMP%] {\n  top: 0;\n  left: 8px;\n  right: 8px;\n  height: 6px;\n  cursor: n-resize;\n}\n.resize-handle.s[_ngcontent-%COMP%] {\n  bottom: 0;\n  left: 8px;\n  right: 8px;\n  height: 6px;\n  cursor: s-resize;\n}\n.resize-handle.e[_ngcontent-%COMP%] {\n  right: 0;\n  top: 8px;\n  bottom: 8px;\n  width: 6px;\n  cursor: e-resize;\n}\n.resize-handle.w[_ngcontent-%COMP%] {\n  left: 0;\n  top: 8px;\n  bottom: 8px;\n  width: 6px;\n  cursor: w-resize;\n}\n.resize-handle.ne[_ngcontent-%COMP%] {\n  top: 0;\n  right: 0;\n  width: 14px;\n  height: 14px;\n  cursor: ne-resize;\n}\n.resize-handle.nw[_ngcontent-%COMP%] {\n  top: 0;\n  left: 0;\n  width: 14px;\n  height: 14px;\n  cursor: nw-resize;\n}\n.resize-handle.se[_ngcontent-%COMP%] {\n  bottom: 0;\n  right: 0;\n  width: 14px;\n  height: 14px;\n  cursor: se-resize;\n}\n.resize-handle.sw[_ngcontent-%COMP%] {\n  bottom: 0;\n  left: 0;\n  width: 14px;\n  height: 14px;\n  cursor: sw-resize;\n}\n.resize-handle.s[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.2);\n  border-top: 1px solid rgba(255, 255, 255, 0.3);\n  transition: background 0.2s;\n}\n.resize-handle.s[_ngcontent-%COMP%]:hover {\n  background: var(--accent-primary);\n}\n.snap-preview[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 99998;\n  pointer-events: none;\n  border-radius: 10px;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.16),\n      rgba(15, 98, 254, 0.05));\n  border: 1.5px solid rgba(15, 98, 254, 0.55);\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1), 0 6px 28px rgba(15, 98, 254, 0.2);\n  animation: _ngcontent-%COMP%_snapPreviewIn 0.14s ease;\n}\n@keyframes _ngcontent-%COMP%_snapPreviewIn {\n  from {\n    opacity: 0;\n    transform: scale(0.98);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n/*# sourceMappingURL=window.component.css.map */'], data: { animation: [shakeAnimation] }, changeDetection: 0 });
var WindowComponent = _WindowComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WindowComponent, [{
    type: Component,
    args: [{ selector: "app-window", standalone: true, imports: [CommonModule], animations: [shakeAnimation], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div
      #windowFrame
      class="window-frame"
      (pointerdown)="onFocus()"
      [style.z-index]="window.zIndex"
      [style.top.px]="window.position?.y ?? 50"
      [style.left.px]="window.position?.x ?? 50"
      [style.width.px]="window.width"
      [style.height.px]="window.height"
      [class.active]="window.isActive"
      [class.blocked]="window.blockedBy"
      [class.maximized]="window.state === 'maximized'"
      [class.closing]="window.state === 'closing'"
      [hidden]="window.state === 'minimized'"
      [@shake]="shakeState">
      
      <!-- Blocked Overlay -->
      @if (window.blockedBy) {
        <div class="blocked-overlay" (click)="onBlockedClick()"></div>
      }
      
      <!-- Header / Title Bar -->
      <div class="window-header" (pointerdown)="onHeaderPointerDown($event)" (dblclick)="onTitlebarDblClick($event)">
        <div class="window-title">
          <span class="material-icons window-icon" *ngIf="window.icon">{{window.icon}}</span>
          <span>{{ window.title }}</span>
        </div>
        <div class="window-controls">
          <button class="control-btn minimize" (click)="minimize($event)" *ngIf="window.minimizable" [disabled]="window.blockedBy">
             <span class="material-icons">remove</span>
          </button>
          <button class="control-btn maximize" (click)="toggleMaximize($event)" *ngIf="window.maximizable" [disabled]="window.blockedBy">
             <span class="material-icons">{{ window.state === 'maximized' ? 'filter_none' : 'crop_square' }}</span>
          </button>
          <button class="control-btn close" (click)="close($event)" *ngIf="window.closable" [disabled]="window.blockedBy">
             <span class="material-icons">close</span>
          </button>
        </div>
      </div>

      <!-- Content Area -->
      <div class="window-content">
        <ng-container *ngComponentOutlet="window.component; inputs: window.inputs"></ng-container>
      </div>

      <!-- Resize Handles - Only when resizable (Net Metering: 8 handles, hidden when maximized) -->
      @if (window.state !== 'maximized' && window.state !== 'closing' && !window.blockedBy) {
          <div class="resize-handle n"  (pointerdown)="onResizeStart($event, 'n')"></div>
          <div class="resize-handle s"  (pointerdown)="onResizeStart($event, 's')"></div>
          <div class="resize-handle e"  (pointerdown)="onResizeStart($event, 'e')"></div>
          <div class="resize-handle w"  (pointerdown)="onResizeStart($event, 'w')"></div>
          <div class="resize-handle ne" (pointerdown)="onResizeStart($event, 'ne')"></div>
          <div class="resize-handle nw" (pointerdown)="onResizeStart($event, 'nw')"></div>
          <div class="resize-handle se" (pointerdown)="onResizeStart($event, 'se')"></div>
          <div class="resize-handle sw" (pointerdown)="onResizeStart($event, 'sw')"></div>
      }

    </div>

    <!-- Windows-11-style snap layout preview (drag near an edge/corner) -->
    <div #snapPreviewEl class="snap-preview" style="display:none" aria-hidden="true"></div>
  `, styles: ['@charset "UTF-8";\n\n/* angular:styles/component:scss;f43d98e6b1fef45ece7c08d93b43cba5820d958e2866876434f2d7cf39274f38;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/layout/window/window.component.ts */\n.window-frame {\n  position: fixed;\n  background: var(--bg-glass);\n  backdrop-filter: blur(20px) saturate(180%);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  border-radius: var(--radius-lg, 14px);\n  box-shadow:\n    0 10px 30px rgba(0, 0, 0, 0.2),\n    0 0 0 1px rgba(0, 0, 0, 0.05),\n    var(--shadow-glass);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  border: 1px solid var(--border-glass);\n}\n.window-frame.closing {\n  pointer-events: none;\n  animation: windowClose 0.18s ease both;\n}\n@keyframes windowClose {\n  from {\n    opacity: 1;\n    transform: scale(1) translateY(0);\n  }\n  to {\n    opacity: 0;\n    transform: scale(0.9) translateY(6px);\n  }\n}\n.window-frame:not(.resizing) {\n  transition: box-shadow 0.15s, transform 0.15s;\n}\n.window-frame.active {\n  background: var(--bg-glass-active);\n  box-shadow:\n    0 24px 48px rgba(0, 0, 0, 0.25),\n    0 0 0 1px rgba(0, 120, 212, 0.25),\n    inset 0 0 0 1px rgba(0, 120, 212, 0.35),\n    0 0 0 1px var(--border-active);\n  border-color: var(--border-active);\n  transform: translateY(-2px);\n}\n.window-frame.active .window-header {\n  box-shadow: inset 0 1px 0 rgba(0, 120, 212, 0.25);\n}\n.window-frame.maximized {\n  top: 0 !important;\n  left: 0 !important;\n  width: 100% !important;\n  height: calc(100vh - 70px) !important;\n  transform: none !important;\n  border-radius: 0;\n  -webkit-backdrop-filter: blur(30px) saturate(180%);\n  backdrop-filter: blur(30px) saturate(180%);\n}\n:host-context(body[data-taskbar-hidden]) .window-frame.maximized {\n  height: calc(100vh - 8px) !important;\n}\n.window-header {\n  height: 40px;\n  background: var(--bg-secondary);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 0 0 14px;\n  cursor: default;\n  -webkit-user-select: none;\n  user-select: none;\n  border-bottom: 1px solid var(--border-color);\n  flex-shrink: 0;\n  transition: background 0.15s ease, box-shadow 0.15s ease;\n}\n.window-frame.active .window-header {\n  background: var(--bg-active, rgba(0, 0, 0, 0.1));\n}\n.window-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 500;\n  font-size: 0.9rem;\n  color: var(--text-primary);\n}\n.window-icon {\n  font-size: 18px;\n  color: var(--text-secondary);\n}\n.window-controls {\n  display: flex;\n  align-items: center;\n}\n.control-btn {\n  background: transparent;\n  border: none;\n  width: 46px;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 0;\n  cursor: pointer;\n  color: var(--text-secondary);\n  transition: background-color 0.1s ease, color 0.1s ease;\n}\n.control-btn:hover {\n  background-color: var(--bg-hover);\n  box-shadow: inset 0 0 0 1px rgba(0, 120, 212, 0.25), 0 0 12px rgba(0, 120, 212, 0.15);\n}\n.control-btn.close:hover {\n  background-color: #c42b1c;\n  color: white;\n  box-shadow: 0 0 14px rgba(196, 43, 28, 0.45);\n}\n.control-btn .material-icons {\n  font-size: 18px;\n}\n.window-content {\n  flex: 1;\n  overflow: auto;\n  background: var(--bg-primary);\n  position: relative;\n}\n.window-frame.blocked {\n  opacity: 0.7;\n  pointer-events: none;\n}\n.blocked-overlay {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.05);\n  z-index: 999;\n  cursor: not-allowed;\n  pointer-events: all;\n}\n.control-btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.resize-handle {\n  position: absolute;\n  z-index: 100;\n}\n.resize-handle.n {\n  top: 0;\n  left: 8px;\n  right: 8px;\n  height: 6px;\n  cursor: n-resize;\n}\n.resize-handle.s {\n  bottom: 0;\n  left: 8px;\n  right: 8px;\n  height: 6px;\n  cursor: s-resize;\n}\n.resize-handle.e {\n  right: 0;\n  top: 8px;\n  bottom: 8px;\n  width: 6px;\n  cursor: e-resize;\n}\n.resize-handle.w {\n  left: 0;\n  top: 8px;\n  bottom: 8px;\n  width: 6px;\n  cursor: w-resize;\n}\n.resize-handle.ne {\n  top: 0;\n  right: 0;\n  width: 14px;\n  height: 14px;\n  cursor: ne-resize;\n}\n.resize-handle.nw {\n  top: 0;\n  left: 0;\n  width: 14px;\n  height: 14px;\n  cursor: nw-resize;\n}\n.resize-handle.se {\n  bottom: 0;\n  right: 0;\n  width: 14px;\n  height: 14px;\n  cursor: se-resize;\n}\n.resize-handle.sw {\n  bottom: 0;\n  left: 0;\n  width: 14px;\n  height: 14px;\n  cursor: sw-resize;\n}\n.resize-handle.s {\n  background: rgba(0, 0, 0, 0.2);\n  border-top: 1px solid rgba(255, 255, 255, 0.3);\n  transition: background 0.2s;\n}\n.resize-handle.s:hover {\n  background: var(--accent-primary);\n}\n.snap-preview {\n  position: fixed;\n  z-index: 99998;\n  pointer-events: none;\n  border-radius: 10px;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.16),\n      rgba(15, 98, 254, 0.05));\n  border: 1.5px solid rgba(15, 98, 254, 0.55);\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1), 0 6px 28px rgba(15, 98, 254, 0.2);\n  animation: snapPreviewIn 0.14s ease;\n}\n@keyframes snapPreviewIn {\n  from {\n    opacity: 0;\n    transform: scale(0.98);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n/*# sourceMappingURL=window.component.css.map */\n'] }]
  }], () => [], { window: [{
    type: Input,
    args: [{ required: true }]
  }], frameRef: [{
    type: ViewChild,
    args: ["windowFrame", { static: true }]
  }], snapPreviewEl: [{
    type: ViewChild,
    args: ["snapPreviewEl"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WindowComponent, { className: "WindowComponent", filePath: "app/core/layout/window/window.component.ts", lineNumber: 302 });
})();

// src/app/shared/ui/workflow-drawer/workflow-drawer.service.ts
var _WorkflowDrawerService = class _WorkflowDrawerService {
  constructor() {
    this.openSignal = signal(false, ...ngDevMode ? [{ debugName: "openSignal" }] : []);
    this.isOpen = this.openSignal.asReadonly();
  }
  open() {
    this.openSignal.set(true);
  }
  close() {
    this.openSignal.set(false);
  }
  toggle() {
    this.openSignal.update((v) => !v);
  }
};
_WorkflowDrawerService.\u0275fac = function WorkflowDrawerService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _WorkflowDrawerService)();
};
_WorkflowDrawerService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WorkflowDrawerService, factory: _WorkflowDrawerService.\u0275fac, providedIn: "root" });
var WorkflowDrawerService = _WorkflowDrawerService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowDrawerService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/core/workflows/workflow-fab.component.ts
var _forTrack03 = ($index, $item) => $item.id;
function WorkflowFabComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 7);
    \u0275\u0275domListener("click", function WorkflowFabComponent_Conditional_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275domElementEnd();
  }
}
function WorkflowFabComponent_Conditional_2_For_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "span", 33);
    \u0275\u0275domListener("dragstart", function WorkflowFabComponent_Conditional_2_For_8_Conditional_1_Template_span_dragstart_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const action_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onDragStart($event, action_r5.id));
    });
    \u0275\u0275text(1, "drag_indicator");
    \u0275\u0275domElementEnd();
  }
}
function WorkflowFabComponent_Conditional_2_For_8_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const action_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(action_r5.description);
  }
}
function WorkflowFabComponent_Conditional_2_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 27);
    \u0275\u0275domListener("click", function WorkflowFabComponent_Conditional_2_For_8_Template_button_click_0_listener() {
      const action_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.runAction(action_r5));
    })("keydown", function WorkflowFabComponent_Conditional_2_For_8_Template_button_keydown_0_listener($event) {
      const \u0275$index_19_r6 = \u0275\u0275restoreView(_r4).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onActionKeydown($event, \u0275$index_19_r6));
    })("keydown.alt.arrowup", function WorkflowFabComponent_Conditional_2_For_8_Template_button_keydown_alt_arrowup_0_listener($event) {
      const action_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.moveAction(action_r5.id, -1, $event));
    })("keydown.alt.arrowdown", function WorkflowFabComponent_Conditional_2_For_8_Template_button_keydown_alt_arrowdown_0_listener($event) {
      const action_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.moveAction(action_r5.id, 1, $event));
    })("dragover", function WorkflowFabComponent_Conditional_2_For_8_Template_button_dragover_0_listener($event) {
      const action_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onDragOver($event, action_r5.id));
    })("drop", function WorkflowFabComponent_Conditional_2_For_8_Template_button_drop_0_listener($event) {
      const action_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onDrop($event, action_r5.id));
    })("dragend", function WorkflowFabComponent_Conditional_2_For_8_Template_button_dragend_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onDragEnd());
    });
    \u0275\u0275conditionalCreate(1, WorkflowFabComponent_Conditional_2_For_8_Conditional_1_Template, 2, 0, "span", 28);
    \u0275\u0275domElementStart(2, "span", 29);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 30)(5, "span", 31);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(7, WorkflowFabComponent_Conditional_2_For_8_Conditional_7_Template, 2, 1, "span", 32);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const action_r5 = ctx.$implicit;
    const \u0275$index_19_r6 = ctx.$index;
    const grp_r8 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("animation-delay", 60 + \u0275$index_19_r6 * 45, "ms");
    \u0275\u0275classProp("dragging", ctx_r1.draggedId() === action_r5.id)("drop-target", ctx_r1.overId() === action_r5.id);
    \u0275\u0275attribute("aria-label", action_r5.label)("aria-keyshortcuts", grp_r8.actions.length > 1 ? "Alt+ArrowUp Alt+ArrowDown" : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(grp_r8.actions.length > 1 ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(action_r5.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(action_r5.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(action_r5.description ? 7 : -1);
  }
}
function WorkflowFabComponent_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 13);
    \u0275\u0275text(1, "No workflows registered for this module yet.");
    \u0275\u0275domElementEnd();
  }
}
function WorkflowFabComponent_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 14);
    \u0275\u0275text(1, "Drag to reorder \xB7 Alt + \u2191 / \u2193 to move");
    \u0275\u0275domElementEnd();
  }
}
function WorkflowFabComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 2)(1, "div", 8)(2, "span", 9);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 10);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "div", 11);
    \u0275\u0275repeaterCreate(7, WorkflowFabComponent_Conditional_2_For_8_Template, 8, 12, "button", 12, _forTrack03);
    \u0275\u0275conditionalCreate(9, WorkflowFabComponent_Conditional_2_Conditional_9_Template, 2, 0, "div", 13);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(10, WorkflowFabComponent_Conditional_2_Conditional_10_Template, 2, 0, "div", 14);
    \u0275\u0275domElementStart(11, "div", 15)(12, "button", 16);
    \u0275\u0275domListener("click", function WorkflowFabComponent_Conditional_2_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDrawer());
    });
    \u0275\u0275domElementStart(13, "span", 17);
    \u0275\u0275text(14, "view_agenda");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(15, "span", 18)(16, "span", 19);
    \u0275\u0275text(17, "Workflows drawer");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(18, "span", 20);
    \u0275\u0275text(19, "All shortcuts for this module");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(20, "span", 21);
    \u0275\u0275text(21, "chevron_right");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(22, "button", 22);
    \u0275\u0275domListener("click", function WorkflowFabComponent_Conditional_2_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleIntroHint());
    });
    \u0275\u0275domElementStart(23, "span", 23);
    \u0275\u0275text(24, "school");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(25, "span", 24);
    \u0275\u0275text(26, "Show onboarding hints");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(27, "span", 25);
    \u0275\u0275domElement(28, "span", 26);
    \u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const grp_r8 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(grp_r8.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(grp_r8.title);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", grp_r8.title + " workflows");
    \u0275\u0275advance();
    \u0275\u0275repeater(grp_r8.actions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(grp_r8.actions.length === 0 ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(grp_r8.actions.length > 1 ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", "Open workflows drawer for " + grp_r8.title);
    \u0275\u0275advance(10);
    \u0275\u0275attribute("aria-checked", ctx_r1.introEnabled())("aria-label", "Show onboarding hints");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("on", ctx_r1.introEnabled());
  }
}
function WorkflowFabComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 34);
    \u0275\u0275domListener("click", function WorkflowFabComponent_Conditional_3_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismissIntro());
    });
    \u0275\u0275domElementStart(1, "span", 35);
    \u0275\u0275text(2, "bolt");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 36)(4, "span", 37);
    \u0275\u0275text(5, "New: Workflows");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "span", 38);
    \u0275\u0275text(7, "Quick actions for every module. Open the dial, then drag or use Alt + \u2191 / \u2193 to reorder.");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(8, "button", 39);
    \u0275\u0275domListener("click", function WorkflowFabComponent_Conditional_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismissIntro());
    });
    \u0275\u0275text(9, "Got it");
    \u0275\u0275domElementEnd()();
  }
}
var _WorkflowFabComponent = class _WorkflowFabComponent {
  constructor() {
    this.registry = inject(WorkflowRegistryService);
    this.router = inject(Router);
    this.windowService = inject(WindowService);
    this.drawerService = inject(WorkflowDrawerService);
    this.elementRef = inject(ElementRef);
    this.isOpenSignal = signal(false, ...ngDevMode ? [{ debugName: "isOpenSignal" }] : []);
    this.isOpen = this.isOpenSignal.asReadonly();
    this.draggedId = signal(null, ...ngDevMode ? [{ debugName: "draggedId" }] : []);
    this.overId = signal(null, ...ngDevMode ? [{ debugName: "overId" }] : []);
    this.restoredKey = null;
    this.showIntro = computed(() => !this.registry.introDismissed() && !this.introSuppressed(), ...ngDevMode ? [{ debugName: "showIntro" }] : []);
    this.introEnabled = computed(() => !this.registry.introDismissed(), ...ngDevMode ? [{ debugName: "introEnabled" }] : []);
    this.introSuppressed = signal(false, ...ngDevMode ? [{ debugName: "introSuppressed" }] : []);
    this.group = computed(() => {
      if (this.isOpen() && this.restoredKey) {
        const restored = this.registry.workflowsForRoute(this.restoredKey);
        if (restored)
          return restored;
      }
      const ctx = this.currentContext();
      const matched = this.registry.workflowsForRoute(ctx);
      if (matched)
        return matched;
      return this.registry.workflowsForRoute("_quick");
    }, ...ngDevMode ? [{ debugName: "group" }] : []);
    this.currentContext = computed(() => {
      const activeWindow = this.windowService.windows().find((w) => w.isActive && !w.isModal && w.state !== "minimized");
      const baseRoute = activeWindow?.inputs?.["baseRoute"];
      if (baseRoute) {
        return baseRoute;
      }
      return this.router.url;
    }, ...ngDevMode ? [{ debugName: "currentContext" }] : []);
    this.justReEnabledIntro = false;
  }
  ngOnInit() {
    this.seedDefaultWorkflows();
    const saved = this.registry.loadDialState();
    if (saved) {
      this.restoredKey = saved.group;
      if (saved.open) {
        this.isOpenSignal.set(true);
      }
    }
    if (saved?.open) {
      this.introSuppressed.set(true);
    }
  }
  /** Persists the dismissal so the intro never shows again. */
  dismissIntro() {
    this.registry.dismissIntro();
  }
  /**
   * Settings-panel toggle for the one-time intro tooltip.
   * Turning hints back on closes the dial so the tooltip is immediately visible;
   * turning them off dismisses it for good (until re-enabled here).
   */
  toggleIntroHint() {
    if (this.registry.introDismissed()) {
      this.registry.reEnableIntro();
      this.introSuppressed.set(false);
      this.justReEnabledIntro = true;
      this.close();
    } else {
      this.registry.dismissIntro();
    }
  }
  toggle() {
    if (this.showIntro())
      this.dismissIntro();
    this.introSuppressed.set(false);
    const next = !this.isOpenSignal();
    this.restoredKey = null;
    this.isOpenSignal.set(next);
    this.saveDialState(next);
  }
  close() {
    const lastGroup = this.group()?.moduleKey ?? null;
    this.restoredKey = null;
    this.isOpenSignal.set(false);
    this.saveDialState(false, lastGroup);
    this.elementRef.nativeElement.querySelector(".wf-fab")?.focus();
  }
  runAction(action) {
    this.close();
    action.run();
  }
  /**
   * Opens the full WorkflowDrawerComponent for the current module context.
   * The drawer resolves its own context-aware group, so we only need to close
   * the dial and open it.
   */
  openDrawer() {
    this.close();
    this.drawerService.open();
  }
  saveDialState(open, group) {
    this.registry.saveDialState({ open, group: group ?? this.group()?.moduleKey ?? null });
  }
  /** Reorder the current group's shortcuts (keyboard: Alt + ArrowUp/Down). */
  moveAction(actionId, delta, event) {
    event?.preventDefault();
    const group = this.group();
    if (!group)
      return;
    const index = group.actions.findIndex((a) => a.id === actionId);
    const neighbor = group.actions[index + delta];
    if (neighbor) {
      this.registry.swapActions(group.moduleKey, actionId, neighbor.id);
    }
  }
  onDragStart(event, actionId) {
    this.draggedId.set(actionId);
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", actionId);
    }
  }
  onDragOver(event, targetId) {
    event.preventDefault();
    if (event.dataTransfer)
      event.dataTransfer.dropEffect = "move";
    this.overId.set(targetId);
  }
  onDrop(event, targetId) {
    event.preventDefault();
    const fromId = this.draggedId() ?? event.dataTransfer?.getData("text/plain");
    const group = this.group();
    if (fromId && group && fromId !== targetId) {
      this.registry.swapActions(group.moduleKey, fromId, targetId);
    }
    this.draggedId.set(null);
    this.overId.set(null);
  }
  onDragEnd() {
    this.draggedId.set(null);
    this.overId.set(null);
  }
  onActionKeydown(event, index) {
    const group = this.group();
    if (!group)
      return;
    const host = this.elementRef.nativeElement;
    const items = Array.from(host.querySelectorAll(".wf-action"));
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        if (event.altKey)
          break;
        event.preventDefault();
        items[(index + 1) % items.length]?.focus();
        break;
      case "ArrowUp":
      case "ArrowLeft":
        if (event.altKey)
          break;
        event.preventDefault();
        items[(index - 1 + items.length) % items.length]?.focus();
        break;
      case "Home":
        event.preventDefault();
        items[0]?.focus();
        break;
      case "End":
        event.preventDefault();
        items[items.length - 1]?.focus();
        break;
      case "Escape":
        event.preventDefault();
        this.close();
        break;
    }
  }
  onGlobalKeydown(event) {
    if (event.key === "Escape" && this.showIntro()) {
      this.dismissIntro();
    }
    if (event.key === "Escape" && this.isOpenSignal()) {
      this.close();
    }
  }
  onDocumentClick(event) {
    if (this.justReEnabledIntro) {
      this.justReEnabledIntro = false;
      return;
    }
    if (this.showIntro() && !this.elementRef.nativeElement.contains(event.target)) {
      this.dismissIntro();
    }
  }
  // ── Default registrations ─────────────────────────────────
  seedDefaultWorkflows() {
    const o = this.registry;
    o.register("_quick", [
      { id: "qa-admissions", label: "Admissions", icon: "person_add", run: () => o.openModule("/admissions") },
      { id: "qa-hr", label: "Human Resources", icon: "groups", run: () => o.openModule("/human-resource") },
      { id: "qa-finance", label: "Finance", icon: "account_balance_wallet", run: () => o.openModule("/financial-management") },
      { id: "qa-academics", label: "Academics", icon: "history_edu", run: () => o.openModule("/curriculum") },
      { id: "qa-parameters", label: "Parameters", icon: "tune", run: () => o.openModule("/parameters") }
    ], { title: "Quick Actions", icon: "bolt" });
    o.register("curriculum", [
      { id: "curriculum-open", label: "Open Academics", icon: "history_edu", run: () => o.openModule("/curriculum") },
      { id: "curriculum-courses", label: "Courses", icon: "menu_book", run: () => o.openModule("/curriculum") },
      { id: "curriculum-timetable", label: "Timetable", icon: "calendar_month", run: () => o.openModule("/curriculum") }
    ]);
    o.register("exam-management", [
      { id: "exams-open", label: "Open Examinations", icon: "quiz", run: () => o.openModule("/exams") },
      { id: "exams-results", label: "Results Entry", icon: "fact_check", run: () => o.openModule("/exams") }
    ]);
    o.register("exams", [
      { id: "exams-open", label: "Open Examinations", icon: "quiz", run: () => o.openModule("/exams") },
      { id: "exams-results", label: "Results Entry", icon: "fact_check", run: () => o.openModule("/exams") }
    ]);
    o.register("payroll", [
      { id: "payroll-open", label: "Open Payroll", icon: "payments", run: () => o.openModule("/human-resource") }
    ]);
    o.register("inventory", [
      { id: "inventory-open", label: "Open Inventory", icon: "inventory_2", run: () => o.openModule("/inventory") },
      { id: "inventory-stock", label: "Stock Control", icon: "inventory", run: () => o.openModule("/inventory") }
    ]);
    o.register("library", [
      { id: "library-open", label: "Open Library", icon: "local_library", run: () => o.openModule("/library") },
      { id: "library-catalogue", label: "Catalogue", icon: "menu_book", run: () => o.openModule("/library") }
    ]);
    o.register("student-portal", [
      { id: "students-open", label: "Open Student Management", icon: "person", run: () => o.openModule("/student-portal") }
    ]);
    o.register("students", [
      { id: "students-open", label: "Open Student Management", icon: "person", run: () => o.openModule("/student-portal") }
    ]);
    o.register("billing", [
      { id: "billing-open", label: "Open Billing", icon: "receipt_long", run: () => o.openModule("/billing") }
    ]);
    o.register("system-settings", [
      { id: "settings-users", label: "Active Users", icon: "manage_accounts", run: () => o.openModule("/system-settings") },
      { id: "settings-groups", label: "User Groups", icon: "groups", run: () => o.openModule("/system-settings") }
    ]);
    o.register("parameters", [
      { id: "parameters-open", label: "Open Parameters", icon: "tune", run: () => o.openModule("/parameters") },
      { id: "parameters-campus", label: "Campuses", icon: "location_city", run: () => o.openModule("/parameters") }
    ]);
    o.register("fleet-management", [
      { id: "fleet-open", label: "Open Fleet", icon: "local_shipping", run: () => o.openModule("/fleet") }
    ]);
    o.register("hostel-management", [
      { id: "hostel-open", label: "Open Hostel", icon: "night_shelter", run: () => o.openModule("/hostel-management") }
    ]);
    o.register("procurement", [
      { id: "procurement-open", label: "Open Procurement", icon: "shopping_basket", run: () => o.openModule("/procurement") }
    ]);
    o.register("file-management", [
      { id: "files-open", label: "Open File Management", icon: "folder_managed", run: () => o.openModule("/file-management") }
    ]);
  }
};
_WorkflowFabComponent.\u0275fac = function WorkflowFabComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _WorkflowFabComponent)();
};
_WorkflowFabComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WorkflowFabComponent, selectors: [["app-workflow-fab"]], hostBindings: function WorkflowFabComponent_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("keydown", function WorkflowFabComponent_keydown_HostBindingHandler($event) {
      return ctx.onGlobalKeydown($event);
    }, \u0275\u0275resolveWindow)("click", function WorkflowFabComponent_click_HostBindingHandler($event) {
      return ctx.onDocumentClick($event);
    }, \u0275\u0275resolveDocument);
  }
}, decls: 9, vars: 13, consts: [[1, "wf-fab-root"], [1, "wf-scrim"], [1, "wf-dial"], ["role", "status", 1, "wf-intro"], ["type", "button", 1, "wf-fab", 3, "click", "keydown.escape"], ["aria-hidden", "true", 1, "material-icons", "wf-fab__icon"], [1, "wf-fab__label"], [1, "wf-scrim", 3, "click"], [1, "wf-dial__header"], [1, "material-icons", "wf-dial__header-icon"], [1, "wf-dial__title"], ["role", "menu", 1, "wf-dial__actions"], ["type", "button", "role", "menuitem", 1, "wf-action", 3, "dragging", "drop-target", "animation-delay"], [1, "wf-empty"], [1, "wf-dial__tip"], [1, "wf-dial__footer"], ["type", "button", 1, "wf-drawer-link", 3, "click"], ["aria-hidden", "true", 1, "material-icons", "wf-drawer-link__icon"], [1, "wf-drawer-link__label"], [1, "wf-drawer-link__title"], [1, "wf-drawer-link__desc"], ["aria-hidden", "true", 1, "material-icons", "wf-drawer-link__chevron"], ["type", "button", "role", "switch", 1, "wf-setting", 3, "click"], ["aria-hidden", "true", 1, "material-icons", "wf-setting__icon"], [1, "wf-setting__label"], ["aria-hidden", "true", 1, "wf-setting__switch"], [1, "wf-setting__knob"], ["type", "button", "role", "menuitem", 1, "wf-action", 3, "click", "keydown", "keydown.alt.arrowup", "keydown.alt.arrowdown", "dragover", "drop", "dragend"], ["draggable", "true", "aria-hidden", "true", "title", "Drag to reorder, or Alt + Arrow Up/Down", 1, "material-icons", "wf-action__drag"], ["aria-hidden", "true", 1, "material-icons", "wf-action__icon"], [1, "wf-action__text"], [1, "wf-action__label"], [1, "wf-action__desc"], ["draggable", "true", "aria-hidden", "true", "title", "Drag to reorder, or Alt + Arrow Up/Down", 1, "material-icons", "wf-action__drag", 3, "dragstart"], ["role", "status", 1, "wf-intro", 3, "click"], ["aria-hidden", "true", 1, "material-icons", "wf-intro__icon"], [1, "wf-intro__text"], [1, "wf-intro__title"], [1, "wf-intro__desc"], ["type", "button", 1, "wf-intro__cta", 3, "click"]], template: function WorkflowFabComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 0);
    \u0275\u0275conditionalCreate(1, WorkflowFabComponent_Conditional_1_Template, 1, 0, "div", 1);
    \u0275\u0275conditionalCreate(2, WorkflowFabComponent_Conditional_2_Template, 29, 10, "div", 2);
    \u0275\u0275conditionalCreate(3, WorkflowFabComponent_Conditional_3_Template, 10, 0, "div", 3);
    \u0275\u0275domElementStart(4, "button", 4);
    \u0275\u0275domListener("click", function WorkflowFabComponent_Template_button_click_4_listener() {
      return ctx.toggle();
    })("keydown.escape", function WorkflowFabComponent_Template_button_keydown_escape_4_listener() {
      return ctx.close();
    });
    \u0275\u0275domElementStart(5, "span", 5);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "span", 6);
    \u0275\u0275text(8, "Workflows");
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    \u0275\u0275classProp("open", ctx.isOpen());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isOpen() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_2_0 = ctx.isOpen() && ctx.group()) ? 2 : -1, tmp_2_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.showIntro() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("intro-pulse", ctx.showIntro());
    \u0275\u0275attribute("aria-label", ctx.isOpen() ? "Close workflows" : "Open workflows")("aria-expanded", ctx.isOpen())("aria-haspopup", "menu");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.isOpen() ? "close" : "bolt");
    \u0275\u0275advance();
    \u0275\u0275classProp("visible", ctx.isOpen());
  }
}, dependencies: [CommonModule], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  position: fixed;\n  right: 24px;\n  bottom: 84px;\n  z-index: 8000;\n  display: block;\n  font-family:\n    "Segoe UI",\n    system-ui,\n    sans-serif;\n}\n.wf-fab-root[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n.wf-scrim[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(3, 10, 24, 0.35);\n  backdrop-filter: blur(2px);\n  -webkit-backdrop-filter: blur(2px);\n  z-index: 7998;\n  animation: _ngcontent-%COMP%_wfFadeIn 0.18s ease-out;\n}\n.wf-dial[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0;\n  bottom: calc(100% + 16px);\n  width: 320px;\n  max-width: calc(100vw - 48px);\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.92));\n  backdrop-filter: blur(24px) saturate(160%);\n  -webkit-backdrop-filter: blur(24px) saturate(160%);\n  border: 1px solid rgba(247, 201, 72, 0.22);\n  border-radius: 16px;\n  box-shadow:\n    0 12px 40px rgba(0, 0, 0, 0.45),\n    0 4px 16px rgba(0, 0, 0, 0.3),\n    inset 0 1px 0 rgba(255, 255, 255, 0.06);\n  padding: 10px;\n  z-index: 7999;\n  animation: _ngcontent-%COMP%_wfDialIn 0.22s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;\n  transform-origin: bottom right;\n  color: var(--edupack-text-primary, #f1f5f9);\n}\n.wf-dial__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 6px 8px 12px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n  margin-bottom: 8px;\n}\n.wf-dial__header-icon[_ngcontent-%COMP%] {\n  color: var(--edupack-gold-500, #f7c948);\n  font-size: 20px;\n}\n.wf-dial__title[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 1.1px;\n  color: var(--edupack-text-secondary, #b9c3d4);\n}\n.wf-action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  text-align: left;\n  background: transparent;\n  border: 1px solid transparent;\n  border-radius: 10px;\n  padding: 9px 10px;\n  cursor: pointer;\n  color: var(--edupack-text-primary, #f1f5f9);\n  transition:\n    background 0.16s ease,\n    border-color 0.16s ease,\n    transform 0.16s ease;\n  animation: _ngcontent-%COMP%_wfItemIn 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.1) both;\n}\n.wf-action[_ngcontent-%COMP%]:hover, \n.wf-action[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(15, 98, 254, 0.14);\n  border-color: rgba(15, 98, 254, 0.5);\n  outline: none;\n  transform: translateX(-2px);\n}\n.wf-action[_ngcontent-%COMP%]:focus-visible {\n  box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);\n}\n.wf-action__icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 38px;\n  height: 38px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  font-size: 20px;\n  color: var(--edupack-blue-600, #0f62fe);\n  background: rgba(15, 98, 254, 0.12);\n}\n.wf-action[_ngcontent-%COMP%]:hover   .wf-action__icon[_ngcontent-%COMP%] {\n  color: var(--edupack-gold-500, #f7c948);\n  background: rgba(247, 201, 72, 0.14);\n}\n.wf-action__drag[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 16px;\n  color: var(--edupack-text-muted, #8fa0b8);\n  cursor: grab;\n  opacity: 0.55;\n  padding: 2px;\n  border-radius: 6px;\n  transition: opacity 0.15s ease, color 0.15s ease;\n}\n.wf-action__drag[_ngcontent-%COMP%]:hover, \n.wf-action[_ngcontent-%COMP%]:hover   .wf-action__drag[_ngcontent-%COMP%] {\n  opacity: 1;\n  color: var(--edupack-gold-500, #f7c948);\n}\n.wf-action__drag[_ngcontent-%COMP%]:active {\n  cursor: grabbing;\n}\n.wf-action.dragging[_ngcontent-%COMP%] {\n  opacity: 0.45;\n}\n.wf-action.drop-target[_ngcontent-%COMP%] {\n  border-color: rgba(15, 98, 254, 0.7);\n  background: rgba(15, 98, 254, 0.1);\n}\n.wf-dial__tip[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  padding: 8px 10px 2px;\n  border-top: 1px solid rgba(255, 255, 255, 0.06);\n  font-size: 0.68rem;\n  color: var(--edupack-text-muted, #8fa0b8);\n  text-align: center;\n  letter-spacing: 0.3px;\n}\nbody.light-theme[_nghost-%COMP%]   .wf-dial__tip[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-dial__tip[_ngcontent-%COMP%] {\n  color: #64748b;\n  border-top-color: rgba(15, 98, 254, 0.12);\n}\n.wf-action__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n}\n.wf-action__label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n.wf-action__desc[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: var(--edupack-text-muted, #8fa0b8);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.wf-empty[_ngcontent-%COMP%] {\n  padding: 18px 12px;\n  text-align: center;\n  font-size: 0.8rem;\n  color: var(--edupack-text-muted, #8fa0b8);\n}\n.wf-fab[_ngcontent-%COMP%] {\n  position: relative;\n  width: 56px;\n  height: 56px;\n  border: none;\n  border-radius: 18px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background:\n    linear-gradient(\n      135deg,\n      var(--edupack-blue-600, #0f62fe),\n      #0b4fd0);\n  color: #fff;\n  box-shadow:\n    0 8px 24px rgba(15, 98, 254, 0.45),\n    0 4px 10px rgba(0, 0, 0, 0.3),\n    inset 0 1px 0 rgba(255, 255, 255, 0.25);\n  transition: transform 0.2s cubic-bezier(0.2, 0.9, 0.3, 1.3), box-shadow 0.2s ease;\n}\n.wf-fab[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px) scale(1.04);\n  box-shadow:\n    0 12px 32px rgba(15, 98, 254, 0.55),\n    0 6px 14px rgba(0, 0, 0, 0.35),\n    inset 0 1px 0 rgba(255, 255, 255, 0.3);\n}\n.wf-fab[_ngcontent-%COMP%]:active {\n  transform: translateY(0) scale(0.96);\n}\n.wf-fab[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 3px var(--edupack-focus-ring, #f7c948), 0 8px 24px rgba(15, 98, 254, 0.5);\n}\n.wf-fab__icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  transition: transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1.2);\n}\n.wf-fab-root.open[_ngcontent-%COMP%]   .wf-fab__icon[_ngcontent-%COMP%] {\n  transform: rotate(90deg);\n}\n.wf-fab__label[_ngcontent-%COMP%] {\n  position: absolute;\n  right: calc(100% + 12px);\n  top: 50%;\n  transform: translateY(-50%);\n  padding: 6px 12px;\n  border-radius: 8px;\n  background: rgba(10, 25, 50, 0.9);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(247, 201, 72, 0.25);\n  color: #fff;\n  font-size: 0.75rem;\n  font-weight: 600;\n  white-space: nowrap;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.18s ease, transform 0.18s ease;\n}\n.wf-fab__label.visible[_ngcontent-%COMP%] {\n  opacity: 1;\n  transform: translateY(-50%) translateX(-2px);\n}\n@keyframes _ngcontent-%COMP%_wfFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_wfDialIn {\n  from {\n    opacity: 0;\n    transform: scale(0.85) translateY(14px);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1) translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_wfItemIn {\n  from {\n    opacity: 0;\n    transform: translateX(14px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n.wf-dial__footer[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  padding: 8px 6px 4px;\n  border-top: 1px solid rgba(255, 255, 255, 0.06);\n}\n.wf-drawer-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 9px 10px;\n  margin-bottom: 6px;\n  border: 1px solid rgba(15, 98, 254, 0.4);\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.16),\n      rgba(247, 201, 72, 0.08));\n  cursor: pointer;\n  color: var(--edupack-text-primary, #f1f5f9);\n  text-align: left;\n  transition:\n    background 0.16s ease,\n    border-color 0.16s ease,\n    transform 0.16s ease;\n}\n.wf-drawer-link[_ngcontent-%COMP%]:hover, \n.wf-drawer-link[_ngcontent-%COMP%]:focus-visible {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.28),\n      rgba(247, 201, 72, 0.14));\n  border-color: rgba(15, 98, 254, 0.7);\n  outline: none;\n  transform: translateX(-2px);\n}\n.wf-drawer-link[_ngcontent-%COMP%]:focus-visible {\n  box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);\n}\n.wf-drawer-link__icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 34px;\n  height: 34px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 9px;\n  font-size: 18px;\n  color: var(--edupack-gold-500, #f7c948);\n  background: rgba(247, 201, 72, 0.14);\n}\n.wf-drawer-link__label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n  flex: 1;\n}\n.wf-drawer-link__title[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n.wf-drawer-link__desc[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: var(--edupack-text-muted, #8fa0b8);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.wf-drawer-link__chevron[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 18px;\n  color: var(--edupack-blue-600, #0f62fe);\n  transition: transform 0.16s ease;\n}\n.wf-drawer-link[_ngcontent-%COMP%]:hover   .wf-drawer-link__chevron[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n}\nbody.light-theme[_nghost-%COMP%]   .wf-drawer-link[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-drawer-link[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.1),\n      rgba(247, 201, 72, 0.12));\n  border-color: rgba(15, 98, 254, 0.35);\n  color: var(--edupack-navy-950, #071b34);\n}\nbody.light-theme[_nghost-%COMP%]   .wf-drawer-link__desc[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-drawer-link__desc[_ngcontent-%COMP%] {\n  color: #64748b;\n}\nbody.light-theme[_nghost-%COMP%]   .wf-drawer-link[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .wf-drawer-link[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.18),\n      rgba(247, 201, 72, 0.16));\n  border-color: rgba(15, 98, 254, 0.6);\n}\n.wf-setting[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 8px 10px;\n  border: 1px solid transparent;\n  border-radius: 10px;\n  background: transparent;\n  cursor: pointer;\n  color: var(--edupack-text-primary, #f1f5f9);\n  transition: background 0.16s ease, border-color 0.16s ease;\n}\n.wf-setting[_ngcontent-%COMP%]:hover, \n.wf-setting[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(15, 98, 254, 0.1);\n  border-color: rgba(15, 98, 254, 0.4);\n  outline: none;\n}\n.wf-setting[_ngcontent-%COMP%]:focus-visible {\n  box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);\n}\n.wf-setting__icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--edupack-blue-600, #0f62fe);\n}\n.wf-setting__label[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 0.78rem;\n  font-weight: 600;\n  text-align: left;\n}\n.wf-setting__switch[_ngcontent-%COMP%] {\n  position: relative;\n  width: 34px;\n  height: 19px;\n  border-radius: 999px;\n  background: rgba(143, 160, 184, 0.4);\n  transition: background 0.2s ease;\n  flex-shrink: 0;\n}\n.wf-setting__switch.on[_ngcontent-%COMP%] {\n  background: var(--edupack-blue-600, #0f62fe);\n}\n.wf-setting__knob[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 15px;\n  height: 15px;\n  border-radius: 50%;\n  background: #fff;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n  transition: transform 0.2s cubic-bezier(0.2, 0.9, 0.3, 1.2);\n}\n.wf-setting__switch.on[_ngcontent-%COMP%]   .wf-setting__knob[_ngcontent-%COMP%] {\n  transform: translateX(15px);\n}\nbody.light-theme[_nghost-%COMP%]   .wf-setting[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-setting[_ngcontent-%COMP%] {\n  color: var(--edupack-navy-950, #071b34);\n}\nbody.light-theme[_nghost-%COMP%]   .wf-dial__footer[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-dial__footer[_ngcontent-%COMP%] {\n  border-top-color: rgba(15, 98, 254, 0.12);\n}\nbody.light-theme[_nghost-%COMP%]   .wf-dial[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-dial[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.95);\n  border-color: rgba(15, 98, 254, 0.25);\n  color: var(--edupack-navy-950, #071b34);\n}\nbody.light-theme[_nghost-%COMP%]   .wf-dial__title[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-dial__title[_ngcontent-%COMP%] {\n  color: #4a5a70;\n}\nbody.light-theme[_nghost-%COMP%]   .wf-action[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-action[_ngcontent-%COMP%] {\n  color: var(--edupack-navy-950, #071b34);\n}\nbody.light-theme[_nghost-%COMP%]   .wf-action__desc[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-action__desc[_ngcontent-%COMP%] {\n  color: #64748b;\n}\nbody.light-theme[_nghost-%COMP%]   .wf-action[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .wf-action[_ngcontent-%COMP%]:hover {\n  background: rgba(15, 98, 254, 0.08);\n}\nbody.light-theme[_nghost-%COMP%]   .wf-fab__label[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-fab__label[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.95);\n  color: var(--edupack-navy-950, #071b34);\n  border-color: rgba(15, 98, 254, 0.3);\n}\n.wf-intro[_ngcontent-%COMP%] {\n  position: absolute;\n  right: calc(100% + 14px);\n  bottom: 2px;\n  width: 272px;\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px;\n  border-radius: 14px;\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));\n  backdrop-filter: blur(20px) saturate(160%);\n  -webkit-backdrop-filter: blur(20px) saturate(160%);\n  border: 1px solid rgba(247, 201, 72, 0.35);\n  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.45);\n  color: var(--edupack-text-primary, #f1f5f9);\n  cursor: pointer;\n  z-index: 8001;\n  animation: _ngcontent-%COMP%_wfIntroIn 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;\n}\n.wf-intro[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  right: -5px;\n  top: 50%;\n  transform: translateY(-50%) rotate(45deg);\n  width: 10px;\n  height: 10px;\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));\n  border-right: 1px solid rgba(247, 201, 72, 0.35);\n  border-top: 1px solid rgba(247, 201, 72, 0.35);\n}\n.wf-intro__icon[_ngcontent-%COMP%] {\n  color: var(--edupack-gold-500, #f7c948);\n  font-size: 20px;\n  margin-top: 1px;\n}\n.wf-intro__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  flex: 1;\n}\n.wf-intro__title[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  letter-spacing: 0.4px;\n}\n.wf-intro__desc[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  line-height: 1.45;\n  color: var(--edupack-text-muted, #8fa0b8);\n}\n.wf-intro__cta[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin-top: 2px;\n  border: none;\n  border-radius: 8px;\n  padding: 6px 12px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: #071b34;\n  background:\n    linear-gradient(\n      135deg,\n      var(--edupack-gold-500, #f7c948),\n      #eab308);\n  cursor: pointer;\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n.wf-intro__cta[_ngcontent-%COMP%]:hover, \n.wf-intro__cta[_ngcontent-%COMP%]:focus-visible {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(247, 201, 72, 0.4);\n}\n.wf-intro__cta[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);\n}\n.wf-fab.intro-pulse[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: -6px;\n  border-radius: 22px;\n  border: 2px solid rgba(247, 201, 72, 0.75);\n  animation: _ngcontent-%COMP%_wfPulse 1.8s ease-out infinite;\n  pointer-events: none;\n}\n@keyframes _ngcontent-%COMP%_wfPulse {\n  0% {\n    transform: scale(1);\n    opacity: 0.9;\n  }\n  70% {\n    transform: scale(1.4);\n    opacity: 0;\n  }\n  100% {\n    transform: scale(1.4);\n    opacity: 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_wfIntroIn {\n  from {\n    opacity: 0;\n    transform: translateX(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\nbody.light-theme[_nghost-%COMP%]   .wf-intro[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-intro[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.97);\n  border-color: rgba(15, 98, 254, 0.3);\n  color: var(--edupack-navy-950, #071b34);\n}\nbody.light-theme[_nghost-%COMP%]   .wf-intro[_ngcontent-%COMP%]::after, body.light-theme   [_nghost-%COMP%]   .wf-intro[_ngcontent-%COMP%]::after {\n  background: #fff;\n  border-right-color: rgba(15, 98, 254, 0.3);\n  border-top-color: rgba(15, 98, 254, 0.3);\n}\nbody.light-theme[_nghost-%COMP%]   .wf-intro__desc[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .wf-intro__desc[_ngcontent-%COMP%] {\n  color: #64748b;\n}\n@media (max-width: 640px) {\n  [_nghost-%COMP%] {\n    right: 14px;\n    bottom: 78px;\n  }\n  .wf-dial[_ngcontent-%COMP%] {\n    width: min(320px, 100vw - 28px);\n  }\n  .wf-fab[_ngcontent-%COMP%] {\n    width: 50px;\n    height: 50px;\n    border-radius: 16px;\n  }\n  .wf-intro[_ngcontent-%COMP%] {\n    right: 0;\n    bottom: calc(100% + 14px);\n    width: min(280px, 100vw - 28px);\n  }\n  .wf-intro[_ngcontent-%COMP%]::after {\n    right: 18px;\n    top: auto;\n    bottom: -5px;\n    transform: rotate(45deg);\n    border-right: 1px solid rgba(247, 201, 72, 0.35);\n    border-bottom: 1px solid rgba(247, 201, 72, 0.35);\n    border-top: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .wf-dial[_ngcontent-%COMP%], \n   .wf-action[_ngcontent-%COMP%], \n   .wf-scrim[_ngcontent-%COMP%], \n   .wf-fab[_ngcontent-%COMP%], \n   .wf-fab__icon[_ngcontent-%COMP%], \n   .wf-fab__label[_ngcontent-%COMP%], \n   .wf-intro[_ngcontent-%COMP%] {\n    animation: none !important;\n    transition: none !important;\n  }\n  .wf-fab.intro-pulse[_ngcontent-%COMP%]::after {\n    animation: none !important;\n  }\n}\n/*# sourceMappingURL=workflow-fab.component.css.map */'], changeDetection: 0 });
var WorkflowFabComponent = _WorkflowFabComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowFabComponent, [{
    type: Component,
    args: [{ selector: "app-workflow-fab", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule], template: `
        <div class="wf-fab-root" [class.open]="isOpen()">
            <!-- Scrim: click outside closes -->
            @if (isOpen()) {
                <div class="wf-scrim" (click)="close()"></div>
            }

            <!-- Speed dial -->
            @if (isOpen() && group(); as grp) {
                <div class="wf-dial">
                    <div class="wf-dial__header">
                        <span class="material-icons wf-dial__header-icon">{{ grp.icon }}</span>
                        <span class="wf-dial__title">{{ grp.title }}</span>
                    </div>

                    <div class="wf-dial__actions" role="menu" [attr.aria-label]="grp.title + ' workflows'">
                    @for (action of grp.actions; track action.id; let i = $index) {
                        <button
                            type="button"
                            class="wf-action"
                            [class.dragging]="draggedId() === action.id"
                            [class.drop-target]="overId() === action.id"
                            role="menuitem"
                            [attr.aria-label]="action.label"
                            [attr.aria-keyshortcuts]="grp.actions.length > 1 ? 'Alt+ArrowUp Alt+ArrowDown' : null"
                            [style.animation-delay.ms]="60 + i * 45"
                            (click)="runAction(action)"
                            (keydown)="onActionKeydown($event, i)"
                            (keydown.alt.arrowup)="moveAction(action.id, -1, $event)"
                            (keydown.alt.arrowdown)="moveAction(action.id, 1, $event)"
                            (dragover)="onDragOver($event, action.id)"
                            (drop)="onDrop($event, action.id)"
                            (dragend)="onDragEnd()">
                            @if (grp.actions.length > 1) {
                                <span
                                    class="material-icons wf-action__drag"
                                    draggable="true"
                                    aria-hidden="true"
                                    title="Drag to reorder, or Alt + Arrow Up/Down"
                                    (dragstart)="onDragStart($event, action.id)">drag_indicator</span>
                            }
                            <span class="material-icons wf-action__icon" aria-hidden="true">{{ action.icon }}</span>
                            <span class="wf-action__text">
                                <span class="wf-action__label">{{ action.label }}</span>
                                @if (action.description) {
                                    <span class="wf-action__desc">{{ action.description }}</span>
                                }
                            </span>
                        </button>
                    }

                    @if (grp.actions.length === 0) {
                        <div class="wf-empty">No workflows registered for this module yet.</div>
                    }
                    </div>

                    @if (grp.actions.length > 1) {
                        <div class="wf-dial__tip">Drag to reorder \xB7 Alt + \u2191 / \u2193 to move</div>
                    }

                    <!-- Footer: open the full workflows drawer + settings -->
                    <div class="wf-dial__footer">
                        <button
                            type="button"
                            class="wf-drawer-link"
                            [attr.aria-label]="'Open workflows drawer for ' + grp.title"
                            (click)="openDrawer()">
                            <span class="material-icons wf-drawer-link__icon" aria-hidden="true">view_agenda</span>
                            <span class="wf-drawer-link__label">
                                <span class="wf-drawer-link__title">Workflows drawer</span>
                                <span class="wf-drawer-link__desc">All shortcuts for this module</span>
                            </span>
                            <span class="material-icons wf-drawer-link__chevron" aria-hidden="true">chevron_right</span>
                        </button>
                        <button
                            type="button"
                            class="wf-setting"
                            role="switch"
                            [attr.aria-checked]="introEnabled()"
                            [attr.aria-label]="'Show onboarding hints'"
                            (click)="toggleIntroHint()">
                            <span class="material-icons wf-setting__icon" aria-hidden="true">school</span>
                            <span class="wf-setting__label">Show onboarding hints</span>
                            <span class="wf-setting__switch" [class.on]="introEnabled()" aria-hidden="true">
                                <span class="wf-setting__knob"></span>
                            </span>
                        </button>
                    </div>
                </div>
            }

            <!-- One-time intro tooltip (first visit only, dismissed via localStorage) -->
            @if (showIntro()) {
                <div class="wf-intro" role="status" (click)="dismissIntro()">
                    <span class="material-icons wf-intro__icon" aria-hidden="true">bolt</span>
                    <div class="wf-intro__text">
                        <span class="wf-intro__title">New: Workflows</span>
                        <span class="wf-intro__desc">Quick actions for every module. Open the dial, then drag or use Alt + \u2191 / \u2193 to reorder.</span>
                    </div>
                    <button type="button" class="wf-intro__cta" (click)="dismissIntro()">Got it</button>
                </div>
            }

            <!-- FAB button -->
            <button
                type="button"
                class="wf-fab"
                [class.intro-pulse]="showIntro()"
                [attr.aria-label]="isOpen() ? 'Close workflows' : 'Open workflows'"
                [attr.aria-expanded]="isOpen()"
                [attr.aria-haspopup]="'menu'"
                (click)="toggle()"
                (keydown.escape)="close()">
                <span class="material-icons wf-fab__icon" aria-hidden="true">{{ isOpen() ? 'close' : 'bolt' }}</span>
                <span class="wf-fab__label" [class.visible]="isOpen()">Workflows</span>
            </button>
        </div>
    `, styles: ['@charset "UTF-8";\n\n/* angular:styles/component:scss;5550637b6f18a968e5bb69cee0bf89646996774f0593a1a15321d7e78b7db718;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/workflows/workflow-fab.component.ts */\n:host {\n  position: fixed;\n  right: 24px;\n  bottom: 84px;\n  z-index: 8000;\n  display: block;\n  font-family:\n    "Segoe UI",\n    system-ui,\n    sans-serif;\n}\n.wf-fab-root {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n}\n.wf-scrim {\n  position: fixed;\n  inset: 0;\n  background: rgba(3, 10, 24, 0.35);\n  backdrop-filter: blur(2px);\n  -webkit-backdrop-filter: blur(2px);\n  z-index: 7998;\n  animation: wfFadeIn 0.18s ease-out;\n}\n.wf-dial {\n  position: absolute;\n  right: 0;\n  bottom: calc(100% + 16px);\n  width: 320px;\n  max-width: calc(100vw - 48px);\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.92));\n  backdrop-filter: blur(24px) saturate(160%);\n  -webkit-backdrop-filter: blur(24px) saturate(160%);\n  border: 1px solid rgba(247, 201, 72, 0.22);\n  border-radius: 16px;\n  box-shadow:\n    0 12px 40px rgba(0, 0, 0, 0.45),\n    0 4px 16px rgba(0, 0, 0, 0.3),\n    inset 0 1px 0 rgba(255, 255, 255, 0.06);\n  padding: 10px;\n  z-index: 7999;\n  animation: wfDialIn 0.22s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;\n  transform-origin: bottom right;\n  color: var(--edupack-text-primary, #f1f5f9);\n}\n.wf-dial__header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 6px 8px 12px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n  margin-bottom: 8px;\n}\n.wf-dial__header-icon {\n  color: var(--edupack-gold-500, #f7c948);\n  font-size: 20px;\n}\n.wf-dial__title {\n  font-size: 0.8rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 1.1px;\n  color: var(--edupack-text-secondary, #b9c3d4);\n}\n.wf-action {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  text-align: left;\n  background: transparent;\n  border: 1px solid transparent;\n  border-radius: 10px;\n  padding: 9px 10px;\n  cursor: pointer;\n  color: var(--edupack-text-primary, #f1f5f9);\n  transition:\n    background 0.16s ease,\n    border-color 0.16s ease,\n    transform 0.16s ease;\n  animation: wfItemIn 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.1) both;\n}\n.wf-action:hover,\n.wf-action:focus-visible {\n  background: rgba(15, 98, 254, 0.14);\n  border-color: rgba(15, 98, 254, 0.5);\n  outline: none;\n  transform: translateX(-2px);\n}\n.wf-action:focus-visible {\n  box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);\n}\n.wf-action__icon {\n  flex-shrink: 0;\n  width: 38px;\n  height: 38px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  font-size: 20px;\n  color: var(--edupack-blue-600, #0f62fe);\n  background: rgba(15, 98, 254, 0.12);\n}\n.wf-action:hover .wf-action__icon {\n  color: var(--edupack-gold-500, #f7c948);\n  background: rgba(247, 201, 72, 0.14);\n}\n.wf-action__drag {\n  flex-shrink: 0;\n  font-size: 16px;\n  color: var(--edupack-text-muted, #8fa0b8);\n  cursor: grab;\n  opacity: 0.55;\n  padding: 2px;\n  border-radius: 6px;\n  transition: opacity 0.15s ease, color 0.15s ease;\n}\n.wf-action__drag:hover,\n.wf-action:hover .wf-action__drag {\n  opacity: 1;\n  color: var(--edupack-gold-500, #f7c948);\n}\n.wf-action__drag:active {\n  cursor: grabbing;\n}\n.wf-action.dragging {\n  opacity: 0.45;\n}\n.wf-action.drop-target {\n  border-color: rgba(15, 98, 254, 0.7);\n  background: rgba(15, 98, 254, 0.1);\n}\n.wf-dial__tip {\n  margin-top: 8px;\n  padding: 8px 10px 2px;\n  border-top: 1px solid rgba(255, 255, 255, 0.06);\n  font-size: 0.68rem;\n  color: var(--edupack-text-muted, #8fa0b8);\n  text-align: center;\n  letter-spacing: 0.3px;\n}\n:host-context(body.light-theme) .wf-dial__tip {\n  color: #64748b;\n  border-top-color: rgba(15, 98, 254, 0.12);\n}\n.wf-action__text {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n}\n.wf-action__label {\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n.wf-action__desc {\n  font-size: 0.72rem;\n  color: var(--edupack-text-muted, #8fa0b8);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.wf-empty {\n  padding: 18px 12px;\n  text-align: center;\n  font-size: 0.8rem;\n  color: var(--edupack-text-muted, #8fa0b8);\n}\n.wf-fab {\n  position: relative;\n  width: 56px;\n  height: 56px;\n  border: none;\n  border-radius: 18px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background:\n    linear-gradient(\n      135deg,\n      var(--edupack-blue-600, #0f62fe),\n      #0b4fd0);\n  color: #fff;\n  box-shadow:\n    0 8px 24px rgba(15, 98, 254, 0.45),\n    0 4px 10px rgba(0, 0, 0, 0.3),\n    inset 0 1px 0 rgba(255, 255, 255, 0.25);\n  transition: transform 0.2s cubic-bezier(0.2, 0.9, 0.3, 1.3), box-shadow 0.2s ease;\n}\n.wf-fab:hover {\n  transform: translateY(-3px) scale(1.04);\n  box-shadow:\n    0 12px 32px rgba(15, 98, 254, 0.55),\n    0 6px 14px rgba(0, 0, 0, 0.35),\n    inset 0 1px 0 rgba(255, 255, 255, 0.3);\n}\n.wf-fab:active {\n  transform: translateY(0) scale(0.96);\n}\n.wf-fab:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 3px var(--edupack-focus-ring, #f7c948), 0 8px 24px rgba(15, 98, 254, 0.5);\n}\n.wf-fab__icon {\n  font-size: 26px;\n  transition: transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1.2);\n}\n.wf-fab-root.open .wf-fab__icon {\n  transform: rotate(90deg);\n}\n.wf-fab__label {\n  position: absolute;\n  right: calc(100% + 12px);\n  top: 50%;\n  transform: translateY(-50%);\n  padding: 6px 12px;\n  border-radius: 8px;\n  background: rgba(10, 25, 50, 0.9);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(247, 201, 72, 0.25);\n  color: #fff;\n  font-size: 0.75rem;\n  font-weight: 600;\n  white-space: nowrap;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.18s ease, transform 0.18s ease;\n}\n.wf-fab__label.visible {\n  opacity: 1;\n  transform: translateY(-50%) translateX(-2px);\n}\n@keyframes wfFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes wfDialIn {\n  from {\n    opacity: 0;\n    transform: scale(0.85) translateY(14px);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1) translateY(0);\n  }\n}\n@keyframes wfItemIn {\n  from {\n    opacity: 0;\n    transform: translateX(14px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n.wf-dial__footer {\n  margin-top: 8px;\n  padding: 8px 6px 4px;\n  border-top: 1px solid rgba(255, 255, 255, 0.06);\n}\n.wf-drawer-link {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 9px 10px;\n  margin-bottom: 6px;\n  border: 1px solid rgba(15, 98, 254, 0.4);\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.16),\n      rgba(247, 201, 72, 0.08));\n  cursor: pointer;\n  color: var(--edupack-text-primary, #f1f5f9);\n  text-align: left;\n  transition:\n    background 0.16s ease,\n    border-color 0.16s ease,\n    transform 0.16s ease;\n}\n.wf-drawer-link:hover,\n.wf-drawer-link:focus-visible {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.28),\n      rgba(247, 201, 72, 0.14));\n  border-color: rgba(15, 98, 254, 0.7);\n  outline: none;\n  transform: translateX(-2px);\n}\n.wf-drawer-link:focus-visible {\n  box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);\n}\n.wf-drawer-link__icon {\n  flex-shrink: 0;\n  width: 34px;\n  height: 34px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 9px;\n  font-size: 18px;\n  color: var(--edupack-gold-500, #f7c948);\n  background: rgba(247, 201, 72, 0.14);\n}\n.wf-drawer-link__label {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n  flex: 1;\n}\n.wf-drawer-link__title {\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n.wf-drawer-link__desc {\n  font-size: 0.7rem;\n  color: var(--edupack-text-muted, #8fa0b8);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.wf-drawer-link__chevron {\n  flex-shrink: 0;\n  font-size: 18px;\n  color: var(--edupack-blue-600, #0f62fe);\n  transition: transform 0.16s ease;\n}\n.wf-drawer-link:hover .wf-drawer-link__chevron {\n  transform: translateX(3px);\n}\n:host-context(body.light-theme) .wf-drawer-link {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.1),\n      rgba(247, 201, 72, 0.12));\n  border-color: rgba(15, 98, 254, 0.35);\n  color: var(--edupack-navy-950, #071b34);\n}\n:host-context(body.light-theme) .wf-drawer-link__desc {\n  color: #64748b;\n}\n:host-context(body.light-theme) .wf-drawer-link:hover {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.18),\n      rgba(247, 201, 72, 0.16));\n  border-color: rgba(15, 98, 254, 0.6);\n}\n.wf-setting {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 8px 10px;\n  border: 1px solid transparent;\n  border-radius: 10px;\n  background: transparent;\n  cursor: pointer;\n  color: var(--edupack-text-primary, #f1f5f9);\n  transition: background 0.16s ease, border-color 0.16s ease;\n}\n.wf-setting:hover,\n.wf-setting:focus-visible {\n  background: rgba(15, 98, 254, 0.1);\n  border-color: rgba(15, 98, 254, 0.4);\n  outline: none;\n}\n.wf-setting:focus-visible {\n  box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);\n}\n.wf-setting__icon {\n  font-size: 18px;\n  color: var(--edupack-blue-600, #0f62fe);\n}\n.wf-setting__label {\n  flex: 1;\n  font-size: 0.78rem;\n  font-weight: 600;\n  text-align: left;\n}\n.wf-setting__switch {\n  position: relative;\n  width: 34px;\n  height: 19px;\n  border-radius: 999px;\n  background: rgba(143, 160, 184, 0.4);\n  transition: background 0.2s ease;\n  flex-shrink: 0;\n}\n.wf-setting__switch.on {\n  background: var(--edupack-blue-600, #0f62fe);\n}\n.wf-setting__knob {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 15px;\n  height: 15px;\n  border-radius: 50%;\n  background: #fff;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n  transition: transform 0.2s cubic-bezier(0.2, 0.9, 0.3, 1.2);\n}\n.wf-setting__switch.on .wf-setting__knob {\n  transform: translateX(15px);\n}\n:host-context(body.light-theme) .wf-setting {\n  color: var(--edupack-navy-950, #071b34);\n}\n:host-context(body.light-theme) .wf-dial__footer {\n  border-top-color: rgba(15, 98, 254, 0.12);\n}\n:host-context(body.light-theme) .wf-dial {\n  background: rgba(255, 255, 255, 0.95);\n  border-color: rgba(15, 98, 254, 0.25);\n  color: var(--edupack-navy-950, #071b34);\n}\n:host-context(body.light-theme) .wf-dial__title {\n  color: #4a5a70;\n}\n:host-context(body.light-theme) .wf-action {\n  color: var(--edupack-navy-950, #071b34);\n}\n:host-context(body.light-theme) .wf-action__desc {\n  color: #64748b;\n}\n:host-context(body.light-theme) .wf-action:hover {\n  background: rgba(15, 98, 254, 0.08);\n}\n:host-context(body.light-theme) .wf-fab__label {\n  background: rgba(255, 255, 255, 0.95);\n  color: var(--edupack-navy-950, #071b34);\n  border-color: rgba(15, 98, 254, 0.3);\n}\n.wf-intro {\n  position: absolute;\n  right: calc(100% + 14px);\n  bottom: 2px;\n  width: 272px;\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px;\n  border-radius: 14px;\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));\n  backdrop-filter: blur(20px) saturate(160%);\n  -webkit-backdrop-filter: blur(20px) saturate(160%);\n  border: 1px solid rgba(247, 201, 72, 0.35);\n  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.45);\n  color: var(--edupack-text-primary, #f1f5f9);\n  cursor: pointer;\n  z-index: 8001;\n  animation: wfIntroIn 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;\n}\n.wf-intro::after {\n  content: "";\n  position: absolute;\n  right: -5px;\n  top: 50%;\n  transform: translateY(-50%) rotate(45deg);\n  width: 10px;\n  height: 10px;\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));\n  border-right: 1px solid rgba(247, 201, 72, 0.35);\n  border-top: 1px solid rgba(247, 201, 72, 0.35);\n}\n.wf-intro__icon {\n  color: var(--edupack-gold-500, #f7c948);\n  font-size: 20px;\n  margin-top: 1px;\n}\n.wf-intro__text {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  flex: 1;\n}\n.wf-intro__title {\n  font-size: 0.8rem;\n  font-weight: 700;\n  letter-spacing: 0.4px;\n}\n.wf-intro__desc {\n  font-size: 0.72rem;\n  line-height: 1.45;\n  color: var(--edupack-text-muted, #8fa0b8);\n}\n.wf-intro__cta {\n  flex-shrink: 0;\n  margin-top: 2px;\n  border: none;\n  border-radius: 8px;\n  padding: 6px 12px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: #071b34;\n  background:\n    linear-gradient(\n      135deg,\n      var(--edupack-gold-500, #f7c948),\n      #eab308);\n  cursor: pointer;\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n.wf-intro__cta:hover,\n.wf-intro__cta:focus-visible {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(247, 201, 72, 0.4);\n}\n.wf-intro__cta:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);\n}\n.wf-fab.intro-pulse::after {\n  content: "";\n  position: absolute;\n  inset: -6px;\n  border-radius: 22px;\n  border: 2px solid rgba(247, 201, 72, 0.75);\n  animation: wfPulse 1.8s ease-out infinite;\n  pointer-events: none;\n}\n@keyframes wfPulse {\n  0% {\n    transform: scale(1);\n    opacity: 0.9;\n  }\n  70% {\n    transform: scale(1.4);\n    opacity: 0;\n  }\n  100% {\n    transform: scale(1.4);\n    opacity: 0;\n  }\n}\n@keyframes wfIntroIn {\n  from {\n    opacity: 0;\n    transform: translateX(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n:host-context(body.light-theme) .wf-intro {\n  background: rgba(255, 255, 255, 0.97);\n  border-color: rgba(15, 98, 254, 0.3);\n  color: var(--edupack-navy-950, #071b34);\n}\n:host-context(body.light-theme) .wf-intro::after {\n  background: #fff;\n  border-right-color: rgba(15, 98, 254, 0.3);\n  border-top-color: rgba(15, 98, 254, 0.3);\n}\n:host-context(body.light-theme) .wf-intro__desc {\n  color: #64748b;\n}\n@media (max-width: 640px) {\n  :host {\n    right: 14px;\n    bottom: 78px;\n  }\n  .wf-dial {\n    width: min(320px, 100vw - 28px);\n  }\n  .wf-fab {\n    width: 50px;\n    height: 50px;\n    border-radius: 16px;\n  }\n  .wf-intro {\n    right: 0;\n    bottom: calc(100% + 14px);\n    width: min(280px, 100vw - 28px);\n  }\n  .wf-intro::after {\n    right: 18px;\n    top: auto;\n    bottom: -5px;\n    transform: rotate(45deg);\n    border-right: 1px solid rgba(247, 201, 72, 0.35);\n    border-bottom: 1px solid rgba(247, 201, 72, 0.35);\n    border-top: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .wf-dial,\n  .wf-action,\n  .wf-scrim,\n  .wf-fab,\n  .wf-fab__icon,\n  .wf-fab__label,\n  .wf-intro {\n    animation: none !important;\n    transition: none !important;\n  }\n  .wf-fab.intro-pulse::after {\n    animation: none !important;\n  }\n}\n/*# sourceMappingURL=workflow-fab.component.css.map */\n'] }]
  }], null, { onGlobalKeydown: [{
    type: HostListener,
    args: ["window:keydown", ["$event"]]
  }], onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WorkflowFabComponent, { className: "WorkflowFabComponent", filePath: "app/core/workflows/workflow-fab.component.ts", lineNumber: 797 });
})();

// src/app/core/layout/desktop-intro-tour/desktop-intro-tour.component.ts
function DesktopIntroTourComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 1)(1, "div", 2)(2, "span", 3);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 4);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "div", 5);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "div", 6);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "div", 7)(11, "button", 8);
    \u0275\u0275domListener("click", function DesktopIntroTourComponent_Conditional_0_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.skip());
    });
    \u0275\u0275text(12, "Skip tour");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(13, "button", 9);
    \u0275\u0275domListener("click", function DesktopIntroTourComponent_Conditional_0_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.next());
    });
    \u0275\u0275text(14);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    const step_r3 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("top", (tmp_2_0 = ctx_r1.pos()) == null ? null : tmp_2_0.top, "px")("left", (tmp_3_0 = ctx_r1.pos()) == null ? null : tmp_3_0.left, "px");
    \u0275\u0275classProp("dt-tooltip--top", ((tmp_4_0 = ctx_r1.pos()) == null ? null : tmp_4_0.placement) === "top")("dt-tooltip--left", ((tmp_5_0 = ctx_r1.pos()) == null ? null : tmp_5_0.placement) === "left");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(step_r3.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Step ", ctx_r1.currentIndex() + 1, " of ", ctx_r1.steps.length);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r3.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r3.description);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.isLastStep() ? "Got it" : "Next");
  }
}
var _DesktopIntroTourComponent = class _DesktopIntroTourComponent {
  constructor() {
    this.registry = inject(WorkflowRegistryService);
    this.elementRef = inject(ElementRef);
    this.steps = [
      {
        id: "start",
        targetSelector: ".start-button",
        placement: "top",
        icon: "home",
        title: "Start menu",
        description: "Launch any module, search the app grid, and jump back to your recent work from here."
      },
      {
        id: "notifications",
        targetSelector: 'button.tray-icon[title="Notifications"]',
        placement: "left",
        icon: "notifications_none",
        title: "Notifications",
        description: "Approvals, alerts and updates land here \u2014 open the bell to stay on top of what needs you."
      }
    ];
    this.activeStep = signal(null, ...ngDevMode ? [{ debugName: "activeStep" }] : []);
    this.pos = signal(null, ...ngDevMode ? [{ debugName: "pos" }] : []);
    this.currentIndex = signal(0, ...ngDevMode ? [{ debugName: "currentIndex" }] : []);
    this.tourStarted = false;
    this.dialogWaitTries = 0;
    effect(() => {
      if (this.registry.introDismissed()) {
        this.activeStep.set(null);
        return;
      }
      if (!this.tourStarted) {
        this.tourStarted = true;
        this.waitForOnboardingDialog(() => this.showFirstPendingStep());
      }
    });
  }
  /** On first login the shell opens a System Overview dialog — wait for it to close first. */
  waitForOnboardingDialog(callback) {
    const check = () => {
      const overlayOpen = !!document.querySelector(".cdk-overlay-container app-system-overview-dialog, .cdk-overlay-container .mat-mdc-dialog-container");
      if (!overlayOpen) {
        callback();
        return;
      }
      if (++this.dialogWaitTries > 50) {
        callback();
        return;
      }
      setTimeout(check, 400);
    };
    setTimeout(check, 600);
  }
  showFirstPendingStep() {
    const nextStep = this.steps.find((s) => !this.registry.isStepDismissed(s.id));
    if (nextStep)
      this.showStep(nextStep);
  }
  showStep(step) {
    this.currentIndex.set(this.steps.findIndex((s) => s.id === step.id));
    this.activeStep.set(step);
    this.pos.set(null);
    requestAnimationFrame(() => {
      const tooltip = this.elementRef.nativeElement.querySelector(".dt-tooltip");
      const target = document.querySelector(step.targetSelector);
      if (!tooltip || !target) {
        this.registry.dismissStep(step.id);
        this.showFirstPendingStep();
        return;
      }
      const tr = target.getBoundingClientRect();
      const tw = tooltip.offsetWidth;
      const th = tooltip.offsetHeight;
      const gap = 14;
      let top;
      let left;
      if (step.placement === "top") {
        top = tr.top - th - gap;
        left = tr.left + tr.width / 2 - tw / 2;
      } else {
        top = tr.top + tr.height / 2 - th / 2;
        left = tr.left - tw - gap;
      }
      top = Math.max(8, Math.min(top, window.innerHeight - th - 8));
      left = Math.max(8, Math.min(left, window.innerWidth - tw - 8));
      this.pos.set({ top, left, placement: step.placement });
    });
  }
  /** Dismiss the current step and move to the next pending one. */
  next() {
    const current = this.activeStep();
    if (current)
      this.registry.dismissStep(current.id);
    this.showFirstPendingStep();
  }
  /** Dismiss every remaining step and end the tour. */
  skip() {
    for (const step of this.steps) {
      this.registry.dismissStep(step.id);
    }
    this.activeStep.set(null);
  }
  isLastStep() {
    return this.currentIndex() >= this.steps.length - 1;
  }
  onDocumentClick(event) {
    if (this.activeStep() && !this.elementRef.nativeElement.contains(event.target)) {
      this.next();
    }
  }
  onGlobalKeydown(event) {
    if (event.key === "Escape" && this.activeStep()) {
      this.next();
    }
  }
};
_DesktopIntroTourComponent.\u0275fac = function DesktopIntroTourComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DesktopIntroTourComponent)();
};
_DesktopIntroTourComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DesktopIntroTourComponent, selectors: [["app-desktop-intro-tour"]], hostBindings: function DesktopIntroTourComponent_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("click", function DesktopIntroTourComponent_click_HostBindingHandler($event) {
      return ctx.onDocumentClick($event);
    }, \u0275\u0275resolveDocument)("keydown", function DesktopIntroTourComponent_keydown_HostBindingHandler($event) {
      return ctx.onGlobalKeydown($event);
    }, \u0275\u0275resolveWindow);
  }
}, decls: 1, vars: 1, consts: [["role", "status", 1, "dt-tooltip", 3, "dt-tooltip--top", "dt-tooltip--left", "top", "left"], ["role", "status", 1, "dt-tooltip"], [1, "dt-tooltip__head"], ["aria-hidden", "true", 1, "material-icons", "dt-tooltip__icon"], [1, "dt-tooltip__step"], [1, "dt-tooltip__title"], [1, "dt-tooltip__desc"], [1, "dt-tooltip__actions"], ["type", "button", 1, "dt-tooltip__skip", 3, "click"], ["type", "button", 1, "dt-tooltip__next", 3, "click"]], template: function DesktopIntroTourComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DesktopIntroTourComponent_Conditional_0_Template, 15, 14, "div", 0);
  }
  if (rf & 2) {
    let tmp_0_0;
    \u0275\u0275conditional((tmp_0_0 = ctx.activeStep()) ? 0 : -1, tmp_0_0);
  }
}, dependencies: [CommonModule], styles: ['\n\n[_nghost-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9000;\n  pointer-events: none;\n}\n.dt-tooltip[_ngcontent-%COMP%] {\n  position: fixed;\n  width: 264px;\n  max-width: calc(100vw - 24px);\n  padding: 14px;\n  border-radius: 14px;\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));\n  backdrop-filter: blur(20px) saturate(160%);\n  -webkit-backdrop-filter: blur(20px) saturate(160%);\n  border: 1px solid rgba(247, 201, 72, 0.35);\n  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.45);\n  color: var(--edupack-text-primary, #f1f5f9);\n  pointer-events: all;\n  animation: _ngcontent-%COMP%_dtIn 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;\n}\n.dt-tooltip--top[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  left: 50%;\n  bottom: -6px;\n  transform: translateX(-50%) rotate(45deg);\n  width: 11px;\n  height: 11px;\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));\n  border-right: 1px solid rgba(247, 201, 72, 0.35);\n  border-bottom: 1px solid rgba(247, 201, 72, 0.35);\n}\n.dt-tooltip--left[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  right: -6px;\n  top: 50%;\n  transform: translateY(-50%) rotate(45deg);\n  width: 11px;\n  height: 11px;\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));\n  border-top: 1px solid rgba(247, 201, 72, 0.35);\n  border-right: 1px solid rgba(247, 201, 72, 0.35);\n}\n.dt-tooltip__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 8px;\n}\n.dt-tooltip__icon[_ngcontent-%COMP%] {\n  color: var(--edupack-gold-500, #f7c948);\n  font-size: 20px;\n}\n.dt-tooltip__step[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 1px;\n  text-transform: uppercase;\n  color: var(--edupack-text-muted, #8fa0b8);\n}\n.dt-tooltip__title[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 700;\n  margin-bottom: 4px;\n}\n.dt-tooltip__desc[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  line-height: 1.5;\n  color: var(--edupack-text-muted, #8fa0b8);\n}\n.dt-tooltip__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 12px;\n}\n.dt-tooltip__skip[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  color: var(--edupack-text-muted, #8fa0b8);\n  font-size: 0.72rem;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 6px 10px;\n  border-radius: 8px;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.dt-tooltip__skip[_ngcontent-%COMP%]:hover, \n.dt-tooltip__skip[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(255, 255, 255, 0.08);\n  color: var(--edupack-text-primary, #f1f5f9);\n  outline: none;\n}\n.dt-tooltip__next[_ngcontent-%COMP%] {\n  border: none;\n  border-radius: 8px;\n  padding: 7px 14px;\n  font-size: 0.74rem;\n  font-weight: 700;\n  color: #071b34;\n  background:\n    linear-gradient(\n      135deg,\n      var(--edupack-gold-500, #f7c948),\n      #eab308);\n  cursor: pointer;\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n.dt-tooltip__next[_ngcontent-%COMP%]:hover, \n.dt-tooltip__next[_ngcontent-%COMP%]:focus-visible {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(247, 201, 72, 0.4);\n}\n.dt-tooltip__next[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);\n}\n@keyframes _ngcontent-%COMP%_dtIn {\n  from {\n    opacity: 0;\n    transform: translateY(8px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\nbody.light-theme[_nghost-%COMP%]   .dt-tooltip[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .dt-tooltip[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.97);\n  border-color: rgba(15, 98, 254, 0.3);\n  color: var(--edupack-navy-950, #071b34);\n}\nbody.light-theme[_nghost-%COMP%]   .dt-tooltip--top[_ngcontent-%COMP%]::after, body.light-theme   [_nghost-%COMP%]   .dt-tooltip--top[_ngcontent-%COMP%]::after, \nbody.light-theme[_nghost-%COMP%]   .dt-tooltip--left[_ngcontent-%COMP%]::after, body.light-theme   [_nghost-%COMP%]   .dt-tooltip--left[_ngcontent-%COMP%]::after {\n  background: #fff;\n  border-top-color: rgba(15, 98, 254, 0.3);\n  border-right-color: rgba(15, 98, 254, 0.3);\n  border-bottom-color: rgba(15, 98, 254, 0.3);\n}\nbody.light-theme[_nghost-%COMP%]   .dt-tooltip__desc[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .dt-tooltip__desc[_ngcontent-%COMP%], \nbody.light-theme[_nghost-%COMP%]   .dt-tooltip__step[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .dt-tooltip__step[_ngcontent-%COMP%], \nbody.light-theme[_nghost-%COMP%]   .dt-tooltip__skip[_ngcontent-%COMP%], body.light-theme   [_nghost-%COMP%]   .dt-tooltip__skip[_ngcontent-%COMP%] {\n  color: #64748b;\n}\nbody.light-theme[_nghost-%COMP%]   .dt-tooltip__skip[_ngcontent-%COMP%]:hover, body.light-theme   [_nghost-%COMP%]   .dt-tooltip__skip[_ngcontent-%COMP%]:hover, \nbody.light-theme[_nghost-%COMP%]   .dt-tooltip__skip[_ngcontent-%COMP%]:focus-visible, body.light-theme   [_nghost-%COMP%]   .dt-tooltip__skip[_ngcontent-%COMP%]:focus-visible {\n  background: rgba(15, 98, 254, 0.08);\n  color: var(--edupack-navy-950, #071b34);\n}\n@media (prefers-reduced-motion: reduce) {\n  .dt-tooltip[_ngcontent-%COMP%] {\n    animation: none !important;\n  }\n}\n/*# sourceMappingURL=desktop-intro-tour.component.css.map */'], changeDetection: 0 });
var DesktopIntroTourComponent = _DesktopIntroTourComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DesktopIntroTourComponent, [{
    type: Component,
    args: [{ selector: "app-desktop-intro-tour", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule], template: `
        @if (activeStep(); as step) {
            <div
                class="dt-tooltip"
                [class.dt-tooltip--top]="pos()?.placement === 'top'"
                [class.dt-tooltip--left]="pos()?.placement === 'left'"
                [style.top.px]="pos()?.top"
                [style.left.px]="pos()?.left"
                role="status">
                <div class="dt-tooltip__head">
                    <span class="material-icons dt-tooltip__icon" aria-hidden="true">{{ step.icon }}</span>
                    <span class="dt-tooltip__step">Step {{ currentIndex() + 1 }} of {{ steps.length }}</span>
                </div>
                <div class="dt-tooltip__title">{{ step.title }}</div>
                <div class="dt-tooltip__desc">{{ step.description }}</div>
                <div class="dt-tooltip__actions">
                    <button type="button" class="dt-tooltip__skip" (click)="skip()">Skip tour</button>
                    <button type="button" class="dt-tooltip__next" (click)="next()">{{ isLastStep() ? 'Got it' : 'Next' }}</button>
                </div>
            </div>
        }
    `, styles: ['/* angular:styles/component:scss;08a17866277d1db62a0c442342e6fd5153cd5d156a949e5dc64fb2b766862c91;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/layout/desktop-intro-tour/desktop-intro-tour.component.ts */\n:host {\n  position: fixed;\n  inset: 0;\n  z-index: 9000;\n  pointer-events: none;\n}\n.dt-tooltip {\n  position: fixed;\n  width: 264px;\n  max-width: calc(100vw - 24px);\n  padding: 14px;\n  border-radius: 14px;\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));\n  backdrop-filter: blur(20px) saturate(160%);\n  -webkit-backdrop-filter: blur(20px) saturate(160%);\n  border: 1px solid rgba(247, 201, 72, 0.35);\n  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.45);\n  color: var(--edupack-text-primary, #f1f5f9);\n  pointer-events: all;\n  animation: dtIn 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;\n}\n.dt-tooltip--top::after {\n  content: "";\n  position: absolute;\n  left: 50%;\n  bottom: -6px;\n  transform: translateX(-50%) rotate(45deg);\n  width: 11px;\n  height: 11px;\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));\n  border-right: 1px solid rgba(247, 201, 72, 0.35);\n  border-bottom: 1px solid rgba(247, 201, 72, 0.35);\n}\n.dt-tooltip--left::after {\n  content: "";\n  position: absolute;\n  right: -6px;\n  top: 50%;\n  transform: translateY(-50%) rotate(45deg);\n  width: 11px;\n  height: 11px;\n  background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));\n  border-top: 1px solid rgba(247, 201, 72, 0.35);\n  border-right: 1px solid rgba(247, 201, 72, 0.35);\n}\n.dt-tooltip__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 8px;\n}\n.dt-tooltip__icon {\n  color: var(--edupack-gold-500, #f7c948);\n  font-size: 20px;\n}\n.dt-tooltip__step {\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 1px;\n  text-transform: uppercase;\n  color: var(--edupack-text-muted, #8fa0b8);\n}\n.dt-tooltip__title {\n  font-size: 0.9rem;\n  font-weight: 700;\n  margin-bottom: 4px;\n}\n.dt-tooltip__desc {\n  font-size: 0.76rem;\n  line-height: 1.5;\n  color: var(--edupack-text-muted, #8fa0b8);\n}\n.dt-tooltip__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 12px;\n}\n.dt-tooltip__skip {\n  border: none;\n  background: transparent;\n  color: var(--edupack-text-muted, #8fa0b8);\n  font-size: 0.72rem;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 6px 10px;\n  border-radius: 8px;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.dt-tooltip__skip:hover,\n.dt-tooltip__skip:focus-visible {\n  background: rgba(255, 255, 255, 0.08);\n  color: var(--edupack-text-primary, #f1f5f9);\n  outline: none;\n}\n.dt-tooltip__next {\n  border: none;\n  border-radius: 8px;\n  padding: 7px 14px;\n  font-size: 0.74rem;\n  font-weight: 700;\n  color: #071b34;\n  background:\n    linear-gradient(\n      135deg,\n      var(--edupack-gold-500, #f7c948),\n      #eab308);\n  cursor: pointer;\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n.dt-tooltip__next:hover,\n.dt-tooltip__next:focus-visible {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(247, 201, 72, 0.4);\n}\n.dt-tooltip__next:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);\n}\n@keyframes dtIn {\n  from {\n    opacity: 0;\n    transform: translateY(8px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n:host-context(body.light-theme) .dt-tooltip {\n  background: rgba(255, 255, 255, 0.97);\n  border-color: rgba(15, 98, 254, 0.3);\n  color: var(--edupack-navy-950, #071b34);\n}\n:host-context(body.light-theme) .dt-tooltip--top::after,\n:host-context(body.light-theme) .dt-tooltip--left::after {\n  background: #fff;\n  border-top-color: rgba(15, 98, 254, 0.3);\n  border-right-color: rgba(15, 98, 254, 0.3);\n  border-bottom-color: rgba(15, 98, 254, 0.3);\n}\n:host-context(body.light-theme) .dt-tooltip__desc,\n:host-context(body.light-theme) .dt-tooltip__step,\n:host-context(body.light-theme) .dt-tooltip__skip {\n  color: #64748b;\n}\n:host-context(body.light-theme) .dt-tooltip__skip:hover,\n:host-context(body.light-theme) .dt-tooltip__skip:focus-visible {\n  background: rgba(15, 98, 254, 0.08);\n  color: var(--edupack-navy-950, #071b34);\n}\n@media (prefers-reduced-motion: reduce) {\n  .dt-tooltip {\n    animation: none !important;\n  }\n}\n/*# sourceMappingURL=desktop-intro-tour.component.css.map */\n'] }]
  }], () => [], { onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }], onGlobalKeydown: [{
    type: HostListener,
    args: ["window:keydown", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DesktopIntroTourComponent, { className: "DesktopIntroTourComponent", filePath: "app/core/layout/desktop-intro-tour/desktop-intro-tour.component.ts", lineNumber: 227 });
})();

// src/app/shared/ui/workflow-drawer/workflow-drawer.component.ts
var _forTrack04 = ($index, $item) => $item.id;
function WorkflowDrawerComponent_Conditional_0_Conditional_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 10);
    \u0275\u0275text(1, "No workflows registered for this module yet.");
    \u0275\u0275domElementEnd();
  }
}
function WorkflowDrawerComponent_Conditional_0_Conditional_15_Conditional_1_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 18);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const action_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(action_r4.description);
  }
}
function WorkflowDrawerComponent_Conditional_0_Conditional_15_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "li")(1, "button", 14);
    \u0275\u0275domListener("click", function WorkflowDrawerComponent_Conditional_0_Conditional_15_Conditional_1_For_2_Template_button_click_1_listener() {
      const action_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.run(action_r4));
    });
    \u0275\u0275domElementStart(2, "span", 15)(3, "span", 8);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(5, "span", 16)(6, "span", 17);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(8, WorkflowDrawerComponent_Conditional_0_Conditional_15_Conditional_1_For_2_Conditional_8_Template, 2, 1, "span", 18);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(9, "span", 19);
    \u0275\u0275text(10, "chevron_right");
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const action_r4 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(action_r4.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(action_r4.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(action_r4.description ? 8 : -1);
  }
}
function WorkflowDrawerComponent_Conditional_0_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "ul", 13);
    \u0275\u0275repeaterCreate(1, WorkflowDrawerComponent_Conditional_0_Conditional_15_Conditional_1_For_2_Template, 11, 3, "li", null, _forTrack04);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const grp_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(grp_r5.actions);
  }
}
function WorkflowDrawerComponent_Conditional_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, WorkflowDrawerComponent_Conditional_0_Conditional_15_Conditional_0_Template, 2, 0, "p", 10)(1, WorkflowDrawerComponent_Conditional_0_Conditional_15_Conditional_1_Template, 3, 0, "ul", 13);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.actions.length === 0 ? 0 : 1);
  }
}
function WorkflowDrawerComponent_Conditional_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 10);
    \u0275\u0275text(1, "No workflows available here yet.");
    \u0275\u0275domElementEnd();
  }
}
function WorkflowDrawerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 0);
    \u0275\u0275domListener("click", function WorkflowDrawerComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    })("contextmenu", function WorkflowDrawerComponent_Conditional_0_Template_div_contextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(1, "aside", 1)(2, "header", 2)(3, "div", 3)(4, "span", 4);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "div")(7, "div", 5);
    \u0275\u0275text(8, "Workflows");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(9, "h3", 6);
    \u0275\u0275text(10);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(11, "button", 7);
    \u0275\u0275domListener("click", function WorkflowDrawerComponent_Conditional_0_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275domElementStart(12, "span", 8);
    \u0275\u0275text(13, "close");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(14, "div", 9);
    \u0275\u0275conditionalCreate(15, WorkflowDrawerComponent_Conditional_0_Conditional_15_Template, 2, 1)(16, WorkflowDrawerComponent_Conditional_0_Conditional_16_Template, 2, 0, "p", 10);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(17, "footer", 11)(18, "span", 12);
    \u0275\u0275text(19, "lightbulb");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(20, "span");
    \u0275\u0275text(21, "Shortcuts are contextual to the open module window.");
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", (((tmp_1_0 = ctx_r1.group()) == null ? null : tmp_1_0.title) ?? "Workflows") + " workflows");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(((tmp_2_0 = ctx_r1.group()) == null ? null : tmp_2_0.icon) ?? "bolt");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(((tmp_3_0 = ctx_r1.group()) == null ? null : tmp_3_0.title) ?? "Module workflows");
    \u0275\u0275advance(5);
    \u0275\u0275conditional((tmp_4_0 = ctx_r1.group()) ? 15 : 16, tmp_4_0);
  }
}
var _WorkflowDrawerComponent = class _WorkflowDrawerComponent {
  constructor() {
    this.drawerService = inject(WorkflowDrawerService);
    this.registry = inject(WorkflowRegistryService);
    this.router = inject(Router);
    this.windowService = inject(WindowService);
    this.isOpen = this.drawerService.isOpen;
    this.group = computed(() => {
      if (!this.isOpen())
        return null;
      const ctx = this.currentContext();
      return this.registry.workflowsForRoute(ctx);
    }, ...ngDevMode ? [{ debugName: "group" }] : []);
    this.currentContext = computed(() => {
      const activeWindow = this.windowService.windows().find((w) => w.isActive && !w.isModal && w.state !== "minimized");
      const baseRoute = activeWindow?.inputs?.["baseRoute"];
      if (baseRoute)
        return baseRoute;
      return this.router.url;
    }, ...ngDevMode ? [{ debugName: "currentContext" }] : []);
  }
  run(action) {
    this.drawerService.close();
    action.run();
  }
  close() {
    this.drawerService.close();
  }
  onEscape() {
    this.close();
  }
};
_WorkflowDrawerComponent.\u0275fac = function WorkflowDrawerComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _WorkflowDrawerComponent)();
};
_WorkflowDrawerComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WorkflowDrawerComponent, selectors: [["app-workflow-drawer"]], hostBindings: function WorkflowDrawerComponent_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("keydown.escape", function WorkflowDrawerComponent_keydown_escape_HostBindingHandler() {
      return ctx.onEscape();
    }, \u0275\u0275resolveDocument);
  }
}, decls: 1, vars: 1, consts: [[1, "wd-backdrop", 3, "click", "contextmenu"], ["role", "dialog", "aria-modal", "true", 1, "wd-drawer"], [1, "wd-header"], [1, "wd-title"], ["aria-hidden", "true", 1, "material-icons", "wd-icon"], [1, "wd-eyebrow"], [1, "wd-heading"], ["aria-label", "Close workflows drawer", 1, "wd-close", 3, "click"], [1, "material-icons"], [1, "wd-body"], [1, "wd-empty"], [1, "wd-footer"], ["aria-hidden", "true", 1, "material-icons"], [1, "wd-list"], [1, "wd-item", 3, "click"], ["aria-hidden", "true", 1, "wd-item-icon"], [1, "wd-item-text"], [1, "wd-item-label"], [1, "wd-item-desc"], ["aria-hidden", "true", 1, "material-icons", "wd-item-arrow"]], template: function WorkflowDrawerComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, WorkflowDrawerComponent_Conditional_0_Template, 22, 4);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.isOpen() ? 0 : -1);
  }
}, dependencies: [CommonModule], styles: ["\n\n[_nghost-%COMP%] {\n  --wd-primary: var(--primary, #0f62fe);\n  --wd-gold: var(--gold, #f7c948);\n  --wd-navy: var(--navy, #071b34);\n  --wd-text: var(--light-text, #e8eef7);\n  --wd-muted: var(--muted-text, #94a3b8);\n  --wd-border: var(--glass-border, rgba(255, 255, 255, 0.12));\n  display: block;\n}\n.wd-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9000;\n  background: rgba(7, 27, 52, 0.45);\n  backdrop-filter: blur(3px);\n  -webkit-backdrop-filter: blur(3px);\n  animation: _ngcontent-%COMP%_wd-fade 0.2s ease-out;\n}\n.wd-drawer[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 9001;\n  width: min(380px, 92vw);\n  display: flex;\n  flex-direction: column;\n  background: rgba(13, 28, 52, 0.92);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-left: 1px solid var(--wd-border);\n  box-shadow: -16px 0 48px rgba(0, 0, 0, 0.5);\n  color: var(--wd-text);\n  animation: _ngcontent-%COMP%_wd-slide 0.28s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.wd-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px 20px 14px;\n  border-bottom: 1px solid var(--wd-border);\n}\n.wd-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.wd-icon[_ngcontent-%COMP%] {\n  font-size: 30px;\n  width: 44px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.28),\n      rgba(247, 201, 72, 0.16));\n  border: 1px solid rgba(15, 98, 254, 0.4);\n  color: var(--wd-gold);\n}\n.wd-eyebrow[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 1.2px;\n  text-transform: uppercase;\n  color: var(--wd-gold);\n}\n.wd-heading[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.wd-close[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 8px;\n  background: rgba(255, 255, 255, 0.06);\n  color: var(--wd-muted);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.wd-close[_ngcontent-%COMP%]:hover {\n  background: rgba(220, 53, 69, 0.16);\n  color: #ff7b86;\n}\n.wd-body[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 14px 12px;\n}\n.wd-list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.wd-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  padding: 12px 14px;\n  border: 1px solid transparent;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.04);\n  color: var(--wd-text);\n  cursor: pointer;\n  text-align: left;\n  transition:\n    background 0.15s ease,\n    border-color 0.15s ease,\n    transform 0.12s ease;\n}\n.wd-item[_ngcontent-%COMP%]:hover {\n  background: rgba(15, 98, 254, 0.14);\n  border-color: rgba(15, 98, 254, 0.4);\n  transform: translateX(3px);\n}\n.wd-item-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 9px;\n  background: rgba(15, 98, 254, 0.16);\n  color: var(--wd-primary);\n}\n.wd-item[_ngcontent-%COMP%]:hover   .wd-item-icon[_ngcontent-%COMP%] {\n  color: var(--wd-gold);\n}\n.wd-item-icon[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 19px;\n}\n.wd-item-text[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.wd-item-label[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n}\n.wd-item-desc[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--wd-muted);\n}\n.wd-item-arrow[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--wd-muted);\n  opacity: 0;\n  transition: opacity 0.15s ease;\n}\n.wd-item[_ngcontent-%COMP%]:hover   .wd-item-arrow[_ngcontent-%COMP%] {\n  opacity: 1;\n  color: var(--wd-gold);\n}\n.wd-empty[_ngcontent-%COMP%] {\n  padding: 24px 16px;\n  text-align: center;\n  color: var(--wd-muted);\n  font-size: 13px;\n}\n.wd-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px;\n  border-top: 1px solid var(--wd-border);\n  font-size: 11.5px;\n  color: var(--wd-muted);\n}\n.wd-footer[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--wd-gold);\n}\n@keyframes _ngcontent-%COMP%_wd-slide {\n  from {\n    transform: translateX(100%);\n    opacity: 0.4;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_wd-fade {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .wd-drawer[_ngcontent-%COMP%], \n   .wd-backdrop[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=workflow-drawer.component.css.map */"] });
var WorkflowDrawerComponent = _WorkflowDrawerComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowDrawerComponent, [{
    type: Component,
    args: [{ selector: "app-workflow-drawer", standalone: true, imports: [CommonModule], template: `@if (isOpen()) {
<div class="wd-backdrop" (click)="close()" (contextmenu)="$event.preventDefault(); close()"></div>

<aside
  class="wd-drawer"
  role="dialog"
  aria-modal="true"
  [attr.aria-label]="(group()?.title ?? 'Workflows') + ' workflows'"
>
  <header class="wd-header">
    <div class="wd-title">
      <span class="material-icons wd-icon" aria-hidden="true">{{ group()?.icon ?? 'bolt' }}</span>
      <div>
        <div class="wd-eyebrow">Workflows</div>
        <h3 class="wd-heading">{{ group()?.title ?? 'Module workflows' }}</h3>
      </div>
    </div>
    <button class="wd-close" (click)="close()" aria-label="Close workflows drawer">
      <span class="material-icons">close</span>
    </button>
  </header>

  <div class="wd-body">
    @if (group(); as grp) {
      @if (grp.actions.length === 0) {
      <p class="wd-empty">No workflows registered for this module yet.</p>
      } @else {
      <ul class="wd-list">
        @for (action of grp.actions; track action.id) {
        <li>
          <button class="wd-item" (click)="run(action)">
            <span class="wd-item-icon" aria-hidden="true">
              <span class="material-icons">{{ action.icon }}</span>
            </span>
            <span class="wd-item-text">
              <span class="wd-item-label">{{ action.label }}</span>
              @if (action.description) {
              <span class="wd-item-desc">{{ action.description }}</span>
              }
            </span>
            <span class="material-icons wd-item-arrow" aria-hidden="true">chevron_right</span>
          </button>
        </li>
        }
      </ul>
      }
    } @else {
      <p class="wd-empty">No workflows available here yet.</p>
    }
  </div>

  <footer class="wd-footer">
    <span class="material-icons" aria-hidden="true">lightbulb</span>
    <span>Shortcuts are contextual to the open module window.</span>
  </footer>
</aside>
}
`, styles: ["/* src/app/shared/ui/workflow-drawer/workflow-drawer.component.scss */\n:host {\n  --wd-primary: var(--primary, #0f62fe);\n  --wd-gold: var(--gold, #f7c948);\n  --wd-navy: var(--navy, #071b34);\n  --wd-text: var(--light-text, #e8eef7);\n  --wd-muted: var(--muted-text, #94a3b8);\n  --wd-border: var(--glass-border, rgba(255, 255, 255, 0.12));\n  display: block;\n}\n.wd-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 9000;\n  background: rgba(7, 27, 52, 0.45);\n  backdrop-filter: blur(3px);\n  -webkit-backdrop-filter: blur(3px);\n  animation: wd-fade 0.2s ease-out;\n}\n.wd-drawer {\n  position: fixed;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 9001;\n  width: min(380px, 92vw);\n  display: flex;\n  flex-direction: column;\n  background: rgba(13, 28, 52, 0.92);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-left: 1px solid var(--wd-border);\n  box-shadow: -16px 0 48px rgba(0, 0, 0, 0.5);\n  color: var(--wd-text);\n  animation: wd-slide 0.28s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.wd-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px 20px 14px;\n  border-bottom: 1px solid var(--wd-border);\n}\n.wd-title {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.wd-icon {\n  font-size: 30px;\n  width: 44px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(15, 98, 254, 0.28),\n      rgba(247, 201, 72, 0.16));\n  border: 1px solid rgba(15, 98, 254, 0.4);\n  color: var(--wd-gold);\n}\n.wd-eyebrow {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 1.2px;\n  text-transform: uppercase;\n  color: var(--wd-gold);\n}\n.wd-heading {\n  margin: 2px 0 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.wd-close {\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 8px;\n  background: rgba(255, 255, 255, 0.06);\n  color: var(--wd-muted);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.wd-close:hover {\n  background: rgba(220, 53, 69, 0.16);\n  color: #ff7b86;\n}\n.wd-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 14px 12px;\n}\n.wd-list {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.wd-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  padding: 12px 14px;\n  border: 1px solid transparent;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.04);\n  color: var(--wd-text);\n  cursor: pointer;\n  text-align: left;\n  transition:\n    background 0.15s ease,\n    border-color 0.15s ease,\n    transform 0.12s ease;\n}\n.wd-item:hover {\n  background: rgba(15, 98, 254, 0.14);\n  border-color: rgba(15, 98, 254, 0.4);\n  transform: translateX(3px);\n}\n.wd-item-icon {\n  width: 36px;\n  height: 36px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 9px;\n  background: rgba(15, 98, 254, 0.16);\n  color: var(--wd-primary);\n}\n.wd-item:hover .wd-item-icon {\n  color: var(--wd-gold);\n}\n.wd-item-icon .material-icons {\n  font-size: 19px;\n}\n.wd-item-text {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.wd-item-label {\n  font-size: 13.5px;\n  font-weight: 600;\n}\n.wd-item-desc {\n  font-size: 11.5px;\n  color: var(--wd-muted);\n}\n.wd-item-arrow {\n  font-size: 18px;\n  color: var(--wd-muted);\n  opacity: 0;\n  transition: opacity 0.15s ease;\n}\n.wd-item:hover .wd-item-arrow {\n  opacity: 1;\n  color: var(--wd-gold);\n}\n.wd-empty {\n  padding: 24px 16px;\n  text-align: center;\n  color: var(--wd-muted);\n  font-size: 13px;\n}\n.wd-footer {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px;\n  border-top: 1px solid var(--wd-border);\n  font-size: 11.5px;\n  color: var(--wd-muted);\n}\n.wd-footer .material-icons {\n  font-size: 16px;\n  color: var(--wd-gold);\n}\n@keyframes wd-slide {\n  from {\n    transform: translateX(100%);\n    opacity: 0.4;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n@keyframes wd-fade {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .wd-drawer,\n  .wd-backdrop {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=workflow-drawer.component.css.map */\n"] }]
  }], null, { onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WorkflowDrawerComponent, { className: "WorkflowDrawerComponent", filePath: "app/shared/ui/workflow-drawer/workflow-drawer.component.ts", lineNumber: 22 });
})();

// src/app/core/components/system-overview-dialog/system-overview-dialog.component.ts
var _SystemOverviewDialogComponent = class _SystemOverviewDialogComponent {
  constructor(dialogRef) {
    this.dialogRef = dialogRef;
  }
  close() {
    this.dialogRef.close();
  }
};
_SystemOverviewDialogComponent.\u0275fac = function SystemOverviewDialogComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SystemOverviewDialogComponent)(\u0275\u0275directiveInject(MatDialogRef));
};
_SystemOverviewDialogComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SystemOverviewDialogComponent, selectors: [["app-system-overview-dialog"]], decls: 31, vars: 0, consts: [["mat-dialog-title", ""], [1, "mat-typography"], ["align", "end"], ["mat-raised-button", "", "color", "primary", 3, "click"]], template: function SystemOverviewDialogComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 0);
    \u0275\u0275text(1, "Welcome to EduPack System");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-dialog-content", 1)(3, "h3");
    \u0275\u0275text(4, "Getting Started");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Welcome to your new workspace! This system is designed to provide a familiar, desktop-like experience within your browser.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "h4");
    \u0275\u0275text(8, "Key Features:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "ul")(10, "li")(11, "strong");
    \u0275\u0275text(12, "Desktop Interface:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13, " Navigate using icons on your desktop, similar to Windows.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "li")(15, "strong");
    \u0275\u0275text(16, "Start Menu:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17, " Access all applications and system settings from the bottom-left Start button.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "li")(19, "strong");
    \u0275\u0275text(20, "Multi-Window:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(21, " Open multiple modules simultaneously in separate windows. Use Alt+Tab to switch between them.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "li")(23, "strong");
    \u0275\u0275text(24, "Context Menus:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(25, " Right-click on the desktop or icons for quick actions and settings.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "p");
    \u0275\u0275text(27, 'You can access this overview anytime from the "System Overview" option in the desktop context menu.');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "mat-dialog-actions", 2)(29, "button", 3);
    \u0275\u0275listener("click", function SystemOverviewDialogComponent_Template_button_click_29_listener() {
      return ctx.close();
    });
    \u0275\u0275text(30, "Got it");
    \u0275\u0275elementEnd()();
  }
}, dependencies: [MatDialogContent, MatDialogActions, MatDialogTitle, MatButtonModule, MatButton], styles: ["\n\nul[_ngcontent-%COMP%] {\n  padding-left: 20px;\n  margin-bottom: 16px;\n}\nli[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n/*# sourceMappingURL=system-overview-dialog.component.css.map */"] });
var SystemOverviewDialogComponent = _SystemOverviewDialogComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SystemOverviewDialogComponent, [{
    type: Component,
    args: [{ selector: "app-system-overview-dialog", template: `
    <h2 mat-dialog-title>Welcome to EduPack System</h2>
    <mat-dialog-content class="mat-typography">
      <h3>Getting Started</h3>
      <p>Welcome to your new workspace! This system is designed to provide a familiar, desktop-like experience within your browser.</p>
      
      <h4>Key Features:</h4>
      <ul>
        <li><strong>Desktop Interface:</strong> Navigate using icons on your desktop, similar to Windows.</li>
        <li><strong>Start Menu:</strong> Access all applications and system settings from the bottom-left Start button.</li>
        <li><strong>Multi-Window:</strong> Open multiple modules simultaneously in separate windows. Use Alt+Tab to switch between them.</li>
        <li><strong>Context Menus:</strong> Right-click on the desktop or icons for quick actions and settings.</li>
      </ul>
      
      <p>You can access this overview anytime from the "System Overview" option in the desktop context menu.</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-raised-button color="primary" (click)="close()">Got it</button>
    </mat-dialog-actions>
  `, standalone: true, imports: [MatDialogContent, MatDialogActions, MatDialogTitle, MatButtonModule], styles: ["/* angular:styles/component:scss;525c84fba58d949797e49535241b1d00db6548a9b12df96cd0f6463dd3d47ad9;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/components/system-overview-dialog/system-overview-dialog.component.ts */\nul {\n  padding-left: 20px;\n  margin-bottom: 16px;\n}\nli {\n  margin-bottom: 8px;\n}\n/*# sourceMappingURL=system-overview-dialog.component.css.map */\n"] }]
  }], () => [{ type: MatDialogRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SystemOverviewDialogComponent, { className: "SystemOverviewDialogComponent", filePath: "app/core/components/system-overview-dialog/system-overview-dialog.component.ts", lineNumber: 39 });
})();

// src/app/core/layout/desktop-layout/desktop-layout.component.ts
var _forTrack05 = ($index, $item) => $item.id;
var _forTrack12 = ($index, $item) => $item.route;
function DesktopLayoutComponent_For_10_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275listener("click", function DesktopLayoutComponent_For_10_For_7_Template_div_click_0_listener() {
      const mod_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.launch(mod_r2));
    })("contextmenu", function DesktopLayoutComponent_For_10_For_7_Template_div_contextmenu_0_listener($event) {
      const mod_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onIconRightClick($event, mod_r2));
    });
    \u0275\u0275elementStart(1, "div", 18)(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 20);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 21);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const mod_r2 = ctx.$implicit;
    \u0275\u0275styleProp("--tile-accent", "#0078d4");
    \u0275\u0275property("title", mod_r2.description || mod_r2.displayName);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", mod_r2.color || "linear-gradient(135deg,#3b82f6,#1d4ed8)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(mod_r2.iconName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(mod_r2.displayName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(mod_r2.description);
  }
}
function DesktopLayoutComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 13);
    \u0275\u0275element(2, "span", 14);
    \u0275\u0275elementStart(3, "h4");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 15);
    \u0275\u0275repeaterCreate(6, DesktopLayoutComponent_For_10_For_7_Template, 8, 8, "div", 16, _forTrack12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const category_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(category_r4);
    \u0275\u0275advance();
    \u0275\u0275classMap("size-" + ctx_r2.iconSize);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.groupedModules()[category_r4]);
  }
}
function DesktopLayoutComponent_Conditional_11_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275listener("mouseenter", function DesktopLayoutComponent_Conditional_11_Conditional_12_Template_div_mouseenter_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.keepSubmenuOpen());
    })("mouseleave", function DesktopLayoutComponent_Conditional_11_Conditional_12_Template_div_mouseleave_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.hideSubmenu());
    });
    \u0275\u0275elementStart(1, "div", 23);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Conditional_11_Conditional_12_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.changeView("large"));
    });
    \u0275\u0275elementStart(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Large icons");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 23);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Conditional_11_Conditional_12_Template_div_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.changeView("medium"));
    });
    \u0275\u0275elementStart(7, "span", 19);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "Medium icons");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 23);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Conditional_11_Conditional_12_Template_div_click_11_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.changeView("small"));
    });
    \u0275\u0275elementStart(12, "span", 19);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15, "Small icons");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.iconSize === "large" ? "check" : "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.iconSize === "medium" ? "check" : "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.iconSize === "small" ? "check" : "");
  }
}
function DesktopLayoutComponent_Conditional_11_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275listener("mouseenter", function DesktopLayoutComponent_Conditional_11_Conditional_18_Template_div_mouseenter_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.keepSubmenuOpen());
    })("mouseleave", function DesktopLayoutComponent_Conditional_11_Conditional_18_Template_div_mouseleave_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.hideSubmenu());
    });
    \u0275\u0275elementStart(1, "div", 23);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Conditional_11_Conditional_18_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.sortIcons("name"));
    });
    \u0275\u0275elementStart(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Name");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 23);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Conditional_11_Conditional_18_Template_div_click_6_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.sortIcons("category"));
    });
    \u0275\u0275elementStart(7, "span", 19);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "Category");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 23);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Conditional_11_Conditional_18_Template_div_click_11_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.sortIcons("type"));
    });
    \u0275\u0275elementStart(12, "span", 19);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15, "Type");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.sortBy === "name" ? "check" : "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.sortBy === "category" ? "check" : "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.sortBy === "type" ? "check" : "");
  }
}
function DesktopLayoutComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Conditional_11_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "div", 23);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Conditional_11_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.contextMenuAction("refresh"));
    });
    \u0275\u0275elementStart(2, "span", 19);
    \u0275\u0275text(3, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Refresh");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "div", 24);
    \u0275\u0275elementStart(7, "div", 25);
    \u0275\u0275listener("mouseenter", function DesktopLayoutComponent_Conditional_11_Template_div_mouseenter_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showSubmenu("view"));
    })("mouseleave", function DesktopLayoutComponent_Conditional_11_Template_div_mouseleave_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.hideSubmenu());
    });
    \u0275\u0275elementStart(8, "span", 19);
    \u0275\u0275text(9, "view_module");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11, "View");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, DesktopLayoutComponent_Conditional_11_Conditional_12_Template, 16, 3, "div", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 25);
    \u0275\u0275listener("mouseenter", function DesktopLayoutComponent_Conditional_11_Template_div_mouseenter_13_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showSubmenu("sort"));
    })("mouseleave", function DesktopLayoutComponent_Conditional_11_Template_div_mouseleave_13_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.hideSubmenu());
    });
    \u0275\u0275elementStart(14, "span", 19);
    \u0275\u0275text(15, "sort");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17, "Sort by");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, DesktopLayoutComponent_Conditional_11_Conditional_18_Template, 16, 3, "div", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "div", 24);
    \u0275\u0275elementStart(20, "div", 23);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Conditional_11_Template_div_click_20_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showSystemOverview());
    });
    \u0275\u0275elementStart(21, "span", 19);
    \u0275\u0275text(22, "help_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span");
    \u0275\u0275text(24, "System Overview");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 23);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Conditional_11_Template_div_click_25_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openSettings(ctx_r2.contextMenu.item));
    });
    \u0275\u0275elementStart(26, "span", 19);
    \u0275\u0275text(27, "settings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span");
    \u0275\u0275text(29, "Settings");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("top", ctx_r2.contextMenu.y, "px")("left", ctx_r2.contextMenu.x, "px");
    \u0275\u0275advance(12);
    \u0275\u0275conditional(ctx_r2.activeSubmenu === "view" ? 12 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r2.activeSubmenu === "sort" ? 18 : -1);
  }
}
function DesktopLayoutComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-window", 11);
  }
  if (rf & 2) {
    const window_r8 = ctx.$implicit;
    \u0275\u0275property("window", window_r8);
  }
}
function DesktopLayoutComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-start-menu", 28);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Conditional_15_Template_app_start_menu_click_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    })("closeMenu", function DesktopLayoutComponent_Conditional_15_Template_app_start_menu_closeMenu_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeStartMenu());
    });
    \u0275\u0275elementEnd();
  }
}
var _DesktopLayoutComponent = class _DesktopLayoutComponent {
  constructor() {
    this.windowService = inject(WindowService);
    this.authService = inject(AuthService);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.isStartMenuOpen = false;
    this.filteredModules = signal([], ...ngDevMode ? [{ debugName: "filteredModules" }] : []);
    this.groupedModules = computed(() => {
      const modules = this.filteredModules();
      const grouped = {};
      const order = ["Administration", "Academics", "Financial", "Fleet", "IT & Settings"];
      const otherKey = "Other";
      modules.forEach((mod) => {
        const cat = mod.category || otherKey;
        if (!grouped[cat]) {
          grouped[cat] = [];
        }
        grouped[cat].push(mod);
      });
      return grouped;
    }, ...ngDevMode ? [{ debugName: "groupedModules" }] : []);
    this.categoryKeys = computed(() => {
      const groups = this.groupedModules();
      const order = ["Administration", "Academics", "Financial", "Fleet", "IT & Settings", "Other"];
      return Object.keys(groups).sort((a, b) => {
        const idxA = order.indexOf(a);
        const idxB = order.indexOf(b);
        if (idxA !== -1 && idxB !== -1)
          return idxA - idxB;
        if (idxA !== -1)
          return -1;
        if (idxB !== -1)
          return 1;
        return a.localeCompare(b);
      });
    }, ...ngDevMode ? [{ debugName: "categoryKeys" }] : []);
    this.activeSubmenu = null;
    this.submenuTimeout = null;
    this.iconSize = "medium";
    this.sortBy = "name";
    this.contextMenu = {
      visible: false,
      x: 0,
      y: 0,
      item: null
    };
  }
  ngOnInit() {
    this.filteredModules.set(this.getModulesBoundByRole());
    this.checkOnboarding();
    this.startParticleField();
  }
  /** Ambient particle field with connecting lines (Net Metering desktop effect). */
  startParticleField() {
    const canvas = document.getElementById("desktop-particle-canvas");
    if (!canvas)
      return;
    const ctx = canvas.getContext("2d");
    if (!ctx)
      return;
    const colors = ["rgba(0,174,239,", "rgba(0,200,83,", "rgba(139,92,246,", "rgba(255,193,7,"];
    let particles = [];
    let raf = 0;
    const resize = () => {
      canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };
    const seed = () => {
      particles = [];
      for (let i = 0; i < 35; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          r: Math.random() * 2 + 0.5,
          cl: colors[Math.floor(Math.random() * colors.length)],
          a: Math.random() * 0.5 + 0.1
        });
      }
    };
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0)
          p.x = canvas.width;
        if (p.x > canvas.width)
          p.x = 0;
        if (p.y < 0)
          p.y = canvas.height;
        if (p.y > canvas.height)
          p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.cl + p.a + ")";
        ctx.fill();
      }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = "rgba(0,174,239," + 0.06 * (1 - dist / 120) + ")";
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    resize();
    seed();
    draw();
    window.addEventListener("resize", () => {
      resize();
      seed();
    });
  }
  checkOnboarding() {
    const user = this.authService.user();
    if (user && user.username) {
      const hasViewed = localStorage.getItem(`hasViewedOnboarding_${user.username}`);
      if (!hasViewed) {
        this.showSystemOverview();
      }
    }
  }
  showSystemOverview() {
    this.closeContextMenu();
    const dialogRef = this.dialog.open(SystemOverviewDialogComponent, {
      width: "600px",
      disableClose: false
    });
    dialogRef.afterClosed().subscribe(() => {
      const user = this.authService.user();
      if (user && user.username) {
        localStorage.setItem(`hasViewedOnboarding_${user.username}`, "true");
      }
    });
  }
  handleKeyboardShortcuts(event) {
    if (event.key === "Meta" || event.ctrlKey && event.key === "Escape") {
      event.preventDefault();
      this.toggleStartMenu();
    }
    if (event.altKey && event.key === "Tab") {
      event.preventDefault();
      const windows = this.windowService.windows();
      if (windows.length > 0) {
        const currentIndex = windows.findIndex((w) => w.isActive);
        const nextIndex = (currentIndex + 1) % windows.length;
        this.windowService.focus(windows[nextIndex].id);
      }
    }
    if (event.key === "Escape") {
      this.closeStartMenu();
      this.closeContextMenu();
    }
    if (event.ctrlKey && event.key === "w") {
      event.preventDefault();
      const activeWindow = this.windowService.windows().find((w) => w.isActive);
      if (activeWindow) {
        this.windowService.close(activeWindow.id);
      }
    }
  }
  toggleStartMenu() {
    this.isStartMenuOpen = !this.isStartMenuOpen;
    if (this.isStartMenuOpen) {
      this.closeContextMenu();
    }
  }
  closeStartMenu() {
    this.isStartMenuOpen = false;
  }
  onDesktopRightClick(event) {
    event.preventDefault();
    this.contextMenu = {
      visible: true,
      x: event.clientX,
      y: event.clientY,
      item: null
    };
  }
  onIconRightClick(event, mod) {
    event.preventDefault();
    event.stopPropagation();
    this.contextMenu = {
      visible: true,
      x: event.clientX,
      y: event.clientY,
      item: mod
    };
  }
  closeContextMenu() {
    this.contextMenu = __spreadProps(__spreadValues({}, this.contextMenu), { visible: false });
    this.activeSubmenu = null;
    if (this.submenuTimeout) {
      clearTimeout(this.submenuTimeout);
    }
  }
  showSubmenu(menu) {
    if (this.submenuTimeout) {
      clearTimeout(this.submenuTimeout);
    }
    this.activeSubmenu = menu;
  }
  hideSubmenu() {
    this.submenuTimeout = setTimeout(() => {
      this.activeSubmenu = null;
    }, 200);
  }
  keepSubmenuOpen() {
    if (this.submenuTimeout) {
      clearTimeout(this.submenuTimeout);
    }
  }
  changeView(size) {
    this.iconSize = size;
    this.closeContextMenu();
  }
  sortIcons(sortBy) {
    this.sortBy = sortBy;
    this.closeContextMenu();
    const modules = [...this.filteredModules()];
    switch (sortBy) {
      case "name":
        modules.sort((a, b) => a.displayName.localeCompare(b.displayName));
        break;
      case "type":
        modules.sort((a, b) => a.route.localeCompare(b.route));
        break;
    }
    this.filteredModules.set(modules);
  }
  contextMenuAction(action) {
    console.log("Context menu action:", action);
    this.closeContextMenu();
    switch (action) {
      case "refresh":
        this.filteredModules.set(this.getModulesBoundByRole());
        break;
    }
  }
  openSettings(mod) {
    this.closeContextMenu();
    import("./chunk-V7KHY3GI.js").then((c) => {
      this.windowService.open(c.ContentPlaceholderComponent, {
        title: `${mod.displayName} Settings`,
        icon: "settings",
        inputs: {
          route: `${mod.route}/settings`,
          moduleName: `${mod.displayName} Settings`
        }
      });
    });
  }
  launch(mod) {
    this.closeContextMenu();
    const windowId = `module-${mod.route}`;
    const existingWindow = this.windowService.windows().find((w) => w.id === windowId);
    if (existingWindow) {
      if (existingWindow.state === "minimized") {
        this.windowService.restore(existingWindow.id);
      } else {
        this.windowService.focus(existingWindow.id);
      }
      return;
    }
    const moduleFolderName = mod.route.replace(/^\//, "");
    const config = getModuleConfig(moduleFolderName);
    const hasContent = config.menu && config.menu.length > 0 || config.moduleList && config.moduleList.length > 0 || config.subModuleMenus && Object.keys(config.subModuleMenus).length > 0;
    if (!hasContent) {
      this.router.navigate([mod.route]);
      return;
    }
    this.windowService.open(ModuleWindowComponent, {
      id: windowId,
      title: mod.displayName,
      icon: mod.iconName,
      width: 1200,
      height: 800,
      inputs: {
        baseRoute: mod.route,
        moduleName: mod.displayName,
        moduleConfig: mod,
        menuItems: config.menu || [],
        moduleList: config.moduleList || [],
        subModuleMenus: config.subModuleMenus || {}
      }
    });
  }
  getModulesBoundByRole() {
    return filterImplementedModules(moduleList);
  }
};
_DesktopLayoutComponent.\u0275fac = function DesktopLayoutComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DesktopLayoutComponent)();
};
_DesktopLayoutComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DesktopLayoutComponent, selectors: [["app-desktop-layout"]], hostBindings: function DesktopLayoutComponent_HostBindings(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275listener("keydown", function DesktopLayoutComponent_keydown_HostBindingHandler($event) {
      return ctx.handleKeyboardShortcuts($event);
    }, \u0275\u0275resolveWindow);
  }
}, decls: 20, vars: 2, consts: [[1, "desktop-container", 3, "click", "contextmenu"], ["aria-hidden", "true", 1, "desktop-bg"], [1, "bg-orb", "bg-orb-cyan"], [1, "bg-orb", "bg-orb-purple"], [1, "bg-orb", "bg-orb-green"], [1, "bg-grid"], ["id", "desktop-particle-canvas"], [1, "desktop-workspace"], [1, "desktop-layout-container"], [1, "module-category"], [1, "context-menu", 3, "top", "left"], [3, "window"], [3, "toggleStart"], [1, "module-category__header"], [1, "header-line"], [1, "desktop-icons-grid"], [1, "desktop-icon", 3, "title", "--tile-accent"], [1, "desktop-icon", 3, "click", "contextmenu", "title"], [1, "icon-tile"], [1, "material-icons"], [1, "icon-label"], [1, "icon-desc"], [1, "context-menu", 3, "click"], [1, "context-item", 3, "click"], [1, "context-separator"], [1, "context-item", "context-submenu", 3, "mouseenter", "mouseleave"], [1, "submenu"], [1, "submenu", 3, "mouseenter", "mouseleave"], [3, "click", "closeMenu"]], template: function DesktopLayoutComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275listener("click", function DesktopLayoutComponent_Template_div_click_0_listener() {
      ctx.closeStartMenu();
      return ctx.closeContextMenu();
    })("contextmenu", function DesktopLayoutComponent_Template_div_contextmenu_0_listener($event) {
      return ctx.onDesktopRightClick($event);
    });
    \u0275\u0275elementStart(1, "div", 1);
    \u0275\u0275element(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "canvas", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 7)(8, "div", 8);
    \u0275\u0275repeaterCreate(9, DesktopLayoutComponent_For_10_Template, 8, 3, "div", 9, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, DesktopLayoutComponent_Conditional_11_Template, 30, 6, "div", 10);
    \u0275\u0275repeaterCreate(12, DesktopLayoutComponent_For_13_Template, 1, 1, "app-window", 11, _forTrack05);
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "app-desktop-calendar-widget");
    \u0275\u0275conditionalCreate(15, DesktopLayoutComponent_Conditional_15_Template, 1, 0, "app-start-menu");
    \u0275\u0275elementStart(16, "app-taskbar", 12);
    \u0275\u0275listener("toggleStart", function DesktopLayoutComponent_Template_app_taskbar_toggleStart_16_listener() {
      return ctx.toggleStartMenu();
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "app-workflow-fab")(18, "app-desktop-intro-tour")(19, "app-workflow-drawer");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx.categoryKeys());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.contextMenu.visible ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx.windowService.windows());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.isStartMenuOpen ? 15 : -1);
  }
}, dependencies: [
  CommonModule,
  TaskbarComponent,
  StartMenuComponent,
  DesktopCalendarWidgetComponent,
  WindowComponent,
  WorkflowFabComponent,
  DesktopIntroTourComponent,
  WorkflowDrawerComponent
], styles: ['@charset "UTF-8";\n\n\n\n.desktop-container[_ngcontent-%COMP%] {\n  height: 100vh;\n  width: 100vw;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      135deg,\n      #0a1628 0%,\n      #0d1f3c 25%,\n      #0b1e3a 45%,\n      #0f2847 65%,\n      #1a1a3e 85%,\n      #0d1f3c 100%);\n  -webkit-user-select: none;\n  user-select: none;\n}\n.desktop-bg[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  overflow: hidden;\n  pointer-events: none;\n  z-index: 0;\n}\n.bg-orb[_ngcontent-%COMP%] {\n  position: absolute;\n  border-radius: 50%;\n  filter: blur(80px);\n  opacity: 0.12;\n  animation: _ngcontent-%COMP%_eosOrbFloat 20s ease-in-out infinite;\n}\n.bg-orb-cyan[_ngcontent-%COMP%] {\n  width: 600px;\n  height: 600px;\n  top: -10%;\n  left: -5%;\n  background:\n    radial-gradient(\n      circle,\n      #00AEEF 0%,\n      transparent 70%);\n}\n.bg-orb-purple[_ngcontent-%COMP%] {\n  width: 500px;\n  height: 500px;\n  bottom: -5%;\n  right: 20%;\n  background:\n    radial-gradient(\n      circle,\n      #8B5CF6 0%,\n      transparent 70%);\n  animation-delay: -7s;\n}\n.bg-orb-green[_ngcontent-%COMP%] {\n  width: 400px;\n  height: 400px;\n  top: 40%;\n  left: 50%;\n  background:\n    radial-gradient(\n      circle,\n      #00C853 0%,\n      transparent 70%);\n  animation-delay: -14s;\n}\n.bg-grid[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background-image:\n    linear-gradient(rgba(0, 174, 239, 0.03) 1px, transparent 1px),\n    linear-gradient(\n      90deg,\n      rgba(0, 174, 239, 0.03) 1px,\n      transparent 1px);\n  background-size: 60px 60px;\n  mask-image:\n    radial-gradient(\n      ellipse at 50% 40%,\n      black 30%,\n      transparent 70%);\n  -webkit-mask-image:\n    radial-gradient(\n      ellipse at 50% 40%,\n      black 30%,\n      transparent 70%);\n}\n#desktop-particle-canvas[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n}\n@keyframes _ngcontent-%COMP%_eosOrbFloat {\n  0%, 100% {\n    transform: translate(0, 0) scale(1);\n  }\n  33% {\n    transform: translate(40px, -30px) scale(1.06);\n  }\n  66% {\n    transform: translate(-30px, 25px) scale(0.95);\n  }\n}\n.desktop-workspace[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  flex: 1;\n  overflow: auto;\n  padding: 20px 40px;\n}\n.desktop-layout-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n  padding-bottom: 76px;\n  max-width: 1600px;\n}\n.module-category[_ngcontent-%COMP%] {\n  margin-bottom: 1px;\n}\n.module-category__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  margin-bottom: 12px;\n  color: rgba(255, 255, 255, 0.9);\n}\n.header-line[_ngcontent-%COMP%] {\n  width: 4px;\n  height: 16px;\n  background: #0078d4;\n  margin-right: 12px;\n  border-radius: 2px;\n  box-shadow: 0 0 8px rgba(0, 120, 212, 0.6);\n}\n.module-category__header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 500;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);\n  font-family: "Segoe UI", sans-serif;\n}\n.desktop-icons-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.desktop-icon[_ngcontent-%COMP%] {\n  --tile-accent: #0078d4;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  cursor: pointer;\n  padding: 12px 10px 10px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.055);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  border: 1px solid rgba(255, 255, 255, 0.07);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\n  transition:\n    transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),\n    box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1),\n    background 0.28s ease,\n    border-color 0.28s ease;\n  width: 132px;\n  position: relative;\n  overflow: hidden;\n}\n.desktop-icon[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background:\n    radial-gradient(\n      120% 90% at 20% 0%,\n      rgba(255, 255, 255, 0.05) 0%,\n      transparent 55%);\n  pointer-events: none;\n}\n.desktop-icon[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px) scale(1.03);\n  background: rgba(255, 255, 255, 0.1);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow:\n    0 16px 40px rgba(0, 0, 0, 0.22),\n    0 0 0 1px var(--tile-accent),\n    0 0 26px -4px var(--tile-accent);\n}\n.desktop-icon[_ngcontent-%COMP%]:active {\n  transform: translateY(0) scale(0.98);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);\n}\n.desktop-icon[_ngcontent-%COMP%]:active {\n  transform: translateY(0) scale(0.96);\n}\n.icon-tile[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 8px;\n  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.18);\n  transition: box-shadow 0.18s ease, transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);\n  flex-shrink: 0;\n}\n.desktop-icon[_ngcontent-%COMP%]:hover   .icon-tile[_ngcontent-%COMP%] {\n  transform: scale(1.14) rotate(-3deg);\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25), 0 0 18px -2px var(--tile-accent);\n}\n.icon-desc[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 400;\n  color: rgba(255, 255, 255, 0.42);\n  line-height: 1.25;\n  text-align: center;\n  width: 100%;\n  max-height: 24px;\n  overflow: hidden;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  margin-top: 2px;\n}\n.icon-tile[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 30px;\n  color: #ffffff;\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);\n}\n.size-large[_ngcontent-%COMP%]   .desktop-icon[_ngcontent-%COMP%] {\n  width: 148px;\n}\n.size-large[_ngcontent-%COMP%]   .icon-tile[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n}\n.size-large[_ngcontent-%COMP%]   .icon-tile[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 30px;\n}\n.size-large[_ngcontent-%COMP%]   .icon-label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n}\n.size-medium[_ngcontent-%COMP%]   .desktop-icon[_ngcontent-%COMP%] {\n  width: 132px;\n}\n.size-small[_ngcontent-%COMP%]   .desktop-icon[_ngcontent-%COMP%] {\n  width: 108px;\n}\n.size-small[_ngcontent-%COMP%]   .icon-tile[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n}\n.size-small[_ngcontent-%COMP%]   .icon-tile[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.size-small[_ngcontent-%COMP%]   .icon-label[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n}\n.size-small[_ngcontent-%COMP%]   .icon-desc[_ngcontent-%COMP%] {\n  display: none;\n}\n.icon-label[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  text-align: center;\n  color: #ffffff;\n  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);\n  line-height: 1.3;\n  width: 100%;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-weight: 500;\n  font-family: "Segoe UI", sans-serif;\n  margin-top: 2px;\n}\n.context-menu[_ngcontent-%COMP%] {\n  position: absolute;\n  background: var(--bg-glass, rgba(30, 30, 30, 0.85));\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 8px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);\n  min-width: 220px;\n  padding: 4px;\n  z-index: 10000;\n  color: #fff;\n}\n.context-item[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 0.875rem;\n  border-radius: 4px;\n  transition: all 0.15s;\n  color: #eee;\n}\n.context-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n.context-item[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: #aaa;\n}\n.context-separator[_ngcontent-%COMP%] {\n  height: 1px;\n  background: rgba(255, 255, 255, 0.1);\n  margin: 4px 0;\n}\n.context-submenu[_ngcontent-%COMP%] {\n  position: relative;\n}\n.context-submenu[_ngcontent-%COMP%]::after {\n  content: "chevron_right";\n  font-family: "Material Icons";\n  position: absolute;\n  right: 8px;\n  font-size: 18px;\n  color: #aaa;\n}\n.submenu[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 100%;\n  top: -4px;\n  margin-left: 4px;\n  background: var(--bg-glass, rgba(30, 30, 30, 0.85));\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 8px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);\n  min-width: 180px;\n  padding: 4px;\n  z-index: 10001;\n  animation: _ngcontent-%COMP%_submenuSlideIn 0.15s ease-out;\n}\n@keyframes _ngcontent-%COMP%_submenuSlideIn {\n  from {\n    opacity: 0;\n    transform: translateX(-8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n.submenu[_ngcontent-%COMP%]   .context-item[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n}\n.submenu[_ngcontent-%COMP%]   .context-item[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  width: 18px;\n  font-size: 18px;\n}\n/*# sourceMappingURL=desktop-layout.component.css.map */'], changeDetection: 0 });
var DesktopLayoutComponent = _DesktopLayoutComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DesktopLayoutComponent, [{
    type: Component,
    args: [{ selector: "app-desktop-layout", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [
      CommonModule,
      TaskbarComponent,
      StartMenuComponent,
      DesktopCalendarWidgetComponent,
      WindowComponent,
      WorkflowFabComponent,
      DesktopIntroTourComponent,
      WorkflowDrawerComponent
    ], template: `
        <div class="desktop-container" (click)="closeStartMenu(); closeContextMenu()" (contextmenu)="onDesktopRightClick($event)">
            <!-- Animated background: gradient + orbs + grid + particles -->
            <div class="desktop-bg" aria-hidden="true">
                <div class="bg-orb bg-orb-cyan"></div>
                <div class="bg-orb bg-orb-purple"></div>
                <div class="bg-orb bg-orb-green"></div>
                <div class="bg-grid"></div>
                <canvas id="desktop-particle-canvas"></canvas>
            </div>
            <!-- Desktop Workspace Area - Windows + Icons -->
            <div class="desktop-workspace">

                <!-- Desktop Icons Grid (Grouped) -->
                <div class="desktop-layout-container">
                    @for (category of categoryKeys(); track category) {
                        <div class="module-category">
                            <div class="module-category__header">
                                <span class="header-line"></span>
                                <h4>{{ category }}</h4>
                            </div>
                            <div class="desktop-icons-grid" [class]="'size-' + iconSize">
                                @for (mod of groupedModules()[category]; track mod.route) {
                                    <div class="desktop-icon"
                                         (click)="launch(mod)"
                                         (contextmenu)="onIconRightClick($event, mod)"
                                         [title]="mod.description || mod.displayName"
                                         [style.--tile-accent]="'#0078d4'">
                                        <div class="icon-tile" [style.background]="mod.color || 'linear-gradient(135deg,#3b82f6,#1d4ed8)'">
                                            <span class="material-icons">{{mod.iconName}}</span>
                                        </div>
                                        <div class="icon-label">{{mod.displayName}}</div>
                                        <div class="icon-desc">{{mod.description}}</div>
                                    </div>
                                }
                            </div>
                        </div>
                    }
                </div>

                <!-- Context Menu -->
                @if (contextMenu.visible) {
                    <div class="context-menu"
                         [style.top.px]="contextMenu.y"
                         [style.left.px]="contextMenu.x"
                         (click)="$event.stopPropagation()">
                        <div class="context-item" (click)="contextMenuAction('refresh')">
                            <span class="material-icons">refresh</span>
                            <span>Refresh</span>
                        </div>
                        <div class="context-separator"></div>

                        <!-- View submenu -->
                        <div class="context-item context-submenu"
                             (mouseenter)="showSubmenu('view')"
                             (mouseleave)="hideSubmenu()">
                            <span class="material-icons">view_module</span>
                            <span>View</span>

                            @if (activeSubmenu === 'view') {
                                <div class="submenu" (mouseenter)="keepSubmenuOpen()" (mouseleave)="hideSubmenu()">
                                    <div class="context-item" (click)="changeView('large')">
                                        <span class="material-icons">{{ iconSize === 'large' ? 'check' : '' }}</span>
                                        <span>Large icons</span>
                                    </div>
                                    <div class="context-item" (click)="changeView('medium')">
                                        <span class="material-icons">{{ iconSize === 'medium' ? 'check' : '' }}</span>
                                        <span>Medium icons</span>
                                    </div>
                                    <div class="context-item" (click)="changeView('small')">
                                        <span class="material-icons">{{ iconSize === 'small' ? 'check' : '' }}</span>
                                        <span>Small icons</span>
                                    </div>
                                </div>
                            }
                        </div>

                        <!-- Sort by submenu -->
                        <div class="context-item context-submenu"
                             (mouseenter)="showSubmenu('sort')"
                             (mouseleave)="hideSubmenu()">
                            <span class="material-icons">sort</span>
                            <span>Sort by</span>

                            @if (activeSubmenu === 'sort') {
                                <div class="submenu" (mouseenter)="keepSubmenuOpen()" (mouseleave)="hideSubmenu()">
                                    <div class="context-item" (click)="sortIcons('name')">
                                        <span class="material-icons">{{ sortBy === 'name' ? 'check' : '' }}</span>
                                        <span>Name</span>
                                    </div>
                                    <div class="context-item" (click)="sortIcons('category')">
                                        <span class="material-icons">{{ sortBy === 'category' ? 'check' : '' }}</span>
                                        <span>Category</span>
                                    </div>
                                    <div class="context-item" (click)="sortIcons('type')">
                                        <span class="material-icons">{{ sortBy === 'type' ? 'check' : '' }}</span>
                                        <span>Type</span>
                                    </div>
                                </div>
                            }
                        </div>

                        <div class="context-separator"></div>
                        <div class="context-item" (click)="showSystemOverview()">
                            <span class="material-icons">help_outline</span>
                            <span>System Overview</span>
                        </div>
                        <div class="context-item" (click)="openSettings(contextMenu.item)">
                            <span class="material-icons">settings</span>
                            <span>Settings</span>
                        </div>
                    </div>
                }

                <!-- Windows -->
                @for (window of windowService.windows(); track window.id) {
                    <app-window [window]="window"></app-window>
                }
            </div>

            <!-- Calendar Widget -->
            <app-desktop-calendar-widget></app-desktop-calendar-widget>

            <!-- Start Menu -->
            @if (isStartMenuOpen) {
                <app-start-menu (click)="$event.stopPropagation()" (closeMenu)="closeStartMenu()"></app-start-menu>
            }

            <!-- Taskbar - Bottom -->
            <app-taskbar
                (toggleStart)="toggleStartMenu()">
            </app-taskbar>

            <!-- Global Workflow FAB -->
            <app-workflow-fab></app-workflow-fab>

            <!-- One-time desktop shell tour (Start menu + notifications) -->
            <app-desktop-intro-tour></app-desktop-intro-tour>

            <!-- Global workflow drawer -->
            <app-workflow-drawer></app-workflow-drawer>
        </div>
    `, styles: ['@charset "UTF-8";\n\n/* angular:styles/component:scss;6057d66984785d1946ead1d03560eeeec7fee643b5824bad851f217dd9177c18;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/layout/desktop-layout/desktop-layout.component.ts */\n.desktop-container {\n  height: 100vh;\n  width: 100vw;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      135deg,\n      #0a1628 0%,\n      #0d1f3c 25%,\n      #0b1e3a 45%,\n      #0f2847 65%,\n      #1a1a3e 85%,\n      #0d1f3c 100%);\n  -webkit-user-select: none;\n  user-select: none;\n}\n.desktop-bg {\n  position: absolute;\n  inset: 0;\n  overflow: hidden;\n  pointer-events: none;\n  z-index: 0;\n}\n.bg-orb {\n  position: absolute;\n  border-radius: 50%;\n  filter: blur(80px);\n  opacity: 0.12;\n  animation: eosOrbFloat 20s ease-in-out infinite;\n}\n.bg-orb-cyan {\n  width: 600px;\n  height: 600px;\n  top: -10%;\n  left: -5%;\n  background:\n    radial-gradient(\n      circle,\n      #00AEEF 0%,\n      transparent 70%);\n}\n.bg-orb-purple {\n  width: 500px;\n  height: 500px;\n  bottom: -5%;\n  right: 20%;\n  background:\n    radial-gradient(\n      circle,\n      #8B5CF6 0%,\n      transparent 70%);\n  animation-delay: -7s;\n}\n.bg-orb-green {\n  width: 400px;\n  height: 400px;\n  top: 40%;\n  left: 50%;\n  background:\n    radial-gradient(\n      circle,\n      #00C853 0%,\n      transparent 70%);\n  animation-delay: -14s;\n}\n.bg-grid {\n  position: absolute;\n  inset: 0;\n  background-image:\n    linear-gradient(rgba(0, 174, 239, 0.03) 1px, transparent 1px),\n    linear-gradient(\n      90deg,\n      rgba(0, 174, 239, 0.03) 1px,\n      transparent 1px);\n  background-size: 60px 60px;\n  mask-image:\n    radial-gradient(\n      ellipse at 50% 40%,\n      black 30%,\n      transparent 70%);\n  -webkit-mask-image:\n    radial-gradient(\n      ellipse at 50% 40%,\n      black 30%,\n      transparent 70%);\n}\n#desktop-particle-canvas {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n}\n@keyframes eosOrbFloat {\n  0%, 100% {\n    transform: translate(0, 0) scale(1);\n  }\n  33% {\n    transform: translate(40px, -30px) scale(1.06);\n  }\n  66% {\n    transform: translate(-30px, 25px) scale(0.95);\n  }\n}\n.desktop-workspace {\n  position: relative;\n  z-index: 1;\n  flex: 1;\n  overflow: auto;\n  padding: 20px 40px;\n}\n.desktop-layout-container {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n  padding-bottom: 76px;\n  max-width: 1600px;\n}\n.module-category {\n  margin-bottom: 1px;\n}\n.module-category__header {\n  display: flex;\n  align-items: center;\n  margin-bottom: 12px;\n  color: rgba(255, 255, 255, 0.9);\n}\n.header-line {\n  width: 4px;\n  height: 16px;\n  background: #0078d4;\n  margin-right: 12px;\n  border-radius: 2px;\n  box-shadow: 0 0 8px rgba(0, 120, 212, 0.6);\n}\n.module-category__header h4 {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 500;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);\n  font-family: "Segoe UI", sans-serif;\n}\n.desktop-icons-grid {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.desktop-icon {\n  --tile-accent: #0078d4;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  cursor: pointer;\n  padding: 12px 10px 10px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.055);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  border: 1px solid rgba(255, 255, 255, 0.07);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\n  transition:\n    transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),\n    box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1),\n    background 0.28s ease,\n    border-color 0.28s ease;\n  width: 132px;\n  position: relative;\n  overflow: hidden;\n}\n.desktop-icon::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background:\n    radial-gradient(\n      120% 90% at 20% 0%,\n      rgba(255, 255, 255, 0.05) 0%,\n      transparent 55%);\n  pointer-events: none;\n}\n.desktop-icon:hover {\n  transform: translateY(-4px) scale(1.03);\n  background: rgba(255, 255, 255, 0.1);\n  border-color: rgba(255, 255, 255, 0.16);\n  box-shadow:\n    0 16px 40px rgba(0, 0, 0, 0.22),\n    0 0 0 1px var(--tile-accent),\n    0 0 26px -4px var(--tile-accent);\n}\n.desktop-icon:active {\n  transform: translateY(0) scale(0.98);\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);\n}\n.desktop-icon:active {\n  transform: translateY(0) scale(0.96);\n}\n.icon-tile {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 8px;\n  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.18);\n  transition: box-shadow 0.18s ease, transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);\n  flex-shrink: 0;\n}\n.desktop-icon:hover .icon-tile {\n  transform: scale(1.14) rotate(-3deg);\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25), 0 0 18px -2px var(--tile-accent);\n}\n.icon-desc {\n  font-size: 10px;\n  font-weight: 400;\n  color: rgba(255, 255, 255, 0.42);\n  line-height: 1.25;\n  text-align: center;\n  width: 100%;\n  max-height: 24px;\n  overflow: hidden;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  margin-top: 2px;\n}\n.icon-tile .material-icons {\n  font-size: 30px;\n  color: #ffffff;\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);\n}\n.size-large .desktop-icon {\n  width: 148px;\n}\n.size-large .icon-tile {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n}\n.size-large .icon-tile .material-icons {\n  font-size: 30px;\n}\n.size-large .icon-label {\n  font-size: 0.8rem;\n}\n.size-medium .desktop-icon {\n  width: 132px;\n}\n.size-small .desktop-icon {\n  width: 108px;\n}\n.size-small .icon-tile {\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n}\n.size-small .icon-tile .material-icons {\n  font-size: 20px;\n}\n.size-small .icon-label {\n  font-size: 0.7rem;\n}\n.size-small .icon-desc {\n  display: none;\n}\n.icon-label {\n  font-size: 0.72rem;\n  text-align: center;\n  color: #ffffff;\n  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);\n  line-height: 1.3;\n  width: 100%;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-weight: 500;\n  font-family: "Segoe UI", sans-serif;\n  margin-top: 2px;\n}\n.context-menu {\n  position: absolute;\n  background: var(--bg-glass, rgba(30, 30, 30, 0.85));\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 8px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);\n  min-width: 220px;\n  padding: 4px;\n  z-index: 10000;\n  color: #fff;\n}\n.context-item {\n  padding: 8px 12px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 0.875rem;\n  border-radius: 4px;\n  transition: all 0.15s;\n  color: #eee;\n}\n.context-item:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n.context-item .material-icons {\n  font-size: 18px;\n  color: #aaa;\n}\n.context-separator {\n  height: 1px;\n  background: rgba(255, 255, 255, 0.1);\n  margin: 4px 0;\n}\n.context-submenu {\n  position: relative;\n}\n.context-submenu::after {\n  content: "chevron_right";\n  font-family: "Material Icons";\n  position: absolute;\n  right: 8px;\n  font-size: 18px;\n  color: #aaa;\n}\n.submenu {\n  position: absolute;\n  left: 100%;\n  top: -4px;\n  margin-left: 4px;\n  background: var(--bg-glass, rgba(30, 30, 30, 0.85));\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 8px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);\n  min-width: 180px;\n  padding: 4px;\n  z-index: 10001;\n  animation: submenuSlideIn 0.15s ease-out;\n}\n@keyframes submenuSlideIn {\n  from {\n    opacity: 0;\n    transform: translateX(-8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n.submenu .context-item {\n  padding: 8px 12px;\n}\n.submenu .context-item .material-icons {\n  width: 18px;\n  font-size: 18px;\n}\n/*# sourceMappingURL=desktop-layout.component.css.map */\n'] }]
  }], null, { handleKeyboardShortcuts: [{
    type: HostListener,
    args: ["window:keydown", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DesktopLayoutComponent, { className: "DesktopLayoutComponent", filePath: "app/core/layout/desktop-layout/desktop-layout.component.ts", lineNumber: 515 });
})();
export {
  DesktopLayoutComponent
};
//# sourceMappingURL=chunk-NGEX7XBF.js.map
