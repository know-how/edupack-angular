import {
  TranslateModule,
  TranslatePipe
} from "./chunk-KM65GPLP.js";
import {
  WindowInteractionService
} from "./chunk-3QIPOKS5.js";
import {
  Router,
  RouterModule
} from "./chunk-JQSNJEU4.js";
import {
  CommonModule,
  NgComponentOutlet,
  NgIf,
  NgTemplateOutlet
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import {
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/core/layout/window/module-window/module-window.component.ts
var _forTrack0 = ($index, $item) => $item.actionId;
var _forTrack1 = ($index, $item) => $item.route;
var _forTrack2 = ($index, $item) => $item.route || $index;
function ModuleWindowComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1, "home");
    \u0275\u0275elementEnd();
  }
}
function ModuleWindowComponent_span_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.activeSubtitle);
  }
}
function ModuleWindowComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1, "chevron_right");
    \u0275\u0275elementEnd();
  }
}
function ModuleWindowComponent_div_27_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function ModuleWindowComponent_div_27_For_2_Template_button_click_0_listener() {
      const btn_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onCustomAction(btn_r3.actionId));
    });
    \u0275\u0275elementStart(1, "span", 4);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const btn_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(btn_r3.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, btn_r3.label || ""));
  }
}
function ModuleWindowComponent_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275repeaterCreate(1, ModuleWindowComponent_div_27_For_2_Template, 6, 4, "button", 29, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.primaryButtons);
  }
}
function ModuleWindowComponent_div_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "span", 4);
    \u0275\u0275text(2, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 32);
    \u0275\u0275listener("input", function ModuleWindowComponent_div_28_Template_input_input_3_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSearchInput($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275interpolate1("Search ", ctx_r0.moduleName));
  }
}
function ModuleWindowComponent_div_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28)(1, "button", 30);
    \u0275\u0275listener("click", function ModuleWindowComponent_div_29_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onAction("copy"));
    });
    \u0275\u0275elementStart(2, "span", 4);
    \u0275\u0275text(3, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Copy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 30);
    \u0275\u0275listener("click", function ModuleWindowComponent_div_29_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onAction("csv"));
    });
    \u0275\u0275elementStart(7, "span", 4);
    \u0275\u0275text(8, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "CSV");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 30);
    \u0275\u0275listener("click", function ModuleWindowComponent_div_29_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onAction("print"));
    });
    \u0275\u0275elementStart(12, "span", 4);
    \u0275\u0275text(13, "print");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15, "Print");
    \u0275\u0275elementEnd()()();
  }
}
function ModuleWindowComponent_div_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 5);
  }
}
function ModuleWindowComponent_div_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28)(1, "button", 33);
    \u0275\u0275listener("click", function ModuleWindowComponent_div_31_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onAction("refresh"));
    });
    \u0275\u0275elementStart(2, "span", 4);
    \u0275\u0275text(3, "refresh");
    \u0275\u0275elementEnd()()();
  }
}
function ModuleWindowComponent_Conditional_34_For_8_Conditional_9_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const menuItem_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, menuItem_r9.navCap || ""));
  }
}
function ModuleWindowComponent_Conditional_34_For_8_Conditional_9_For_2_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const menuItem_r9 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(menuItem_r9.iconName);
  }
}
function ModuleWindowComponent_Conditional_34_For_8_Conditional_9_For_2_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i");
  }
  if (rf & 2) {
    const menuItem_r9 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classMap(menuItem_r9.iconName || "");
  }
}
function ModuleWindowComponent_Conditional_34_For_8_Conditional_9_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275listener("click", function ModuleWindowComponent_Conditional_34_For_8_Conditional_9_For_2_Conditional_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const menuItem_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.navigate(menuItem_r9));
    });
    \u0275\u0275elementStart(1, "span", 45);
    \u0275\u0275conditionalCreate(2, ModuleWindowComponent_Conditional_34_For_8_Conditional_9_For_2_Conditional_1_Conditional_2_Template, 2, 1, "span", 4)(3, ModuleWindowComponent_Conditional_34_For_8_Conditional_9_For_2_Conditional_1_Conditional_3_Template, 1, 2, "i", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 47);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const menuItem_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("active", ctx_r0.isActive(menuItem_r9));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isMaterialIcon(menuItem_r9.iconName) ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, menuItem_r9.displayName || ""));
  }
}
function ModuleWindowComponent_Conditional_34_For_8_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ModuleWindowComponent_Conditional_34_For_8_Conditional_9_For_2_Conditional_0_Template, 3, 3, "div", 42)(1, ModuleWindowComponent_Conditional_34_For_8_Conditional_9_For_2_Conditional_1_Template, 7, 6, "div", 43);
  }
  if (rf & 2) {
    const menuItem_r9 = ctx.$implicit;
    \u0275\u0275conditional(menuItem_r9.navCap ? 0 : 1);
  }
}
function ModuleWindowComponent_Conditional_34_For_8_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275repeaterCreate(1, ModuleWindowComponent_Conditional_34_For_8_Conditional_9_For_2_Template, 2, 1, null, null, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subMod_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.getSubModuleMenuItems(subMod_r8.route));
  }
}
function ModuleWindowComponent_Conditional_34_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 37);
    \u0275\u0275listener("click", function ModuleWindowComponent_Conditional_34_For_8_Template_div_click_1_listener() {
      const subMod_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleSubModule(subMod_r8));
    });
    \u0275\u0275elementStart(2, "span", 38);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 39);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 40);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, ModuleWindowComponent_Conditional_34_For_8_Conditional_9_Template, 3, 0, "div", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subMod_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r0.activeSubModule === subMod_r8.route);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(subMod_r8.iconName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 6, subMod_r8.displayName || ""));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.expandedSubModules.has(subMod_r8.route) ? "expand_more" : "chevron_right", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.expandedSubModules.has(subMod_r8.route) ? 9 : -1);
  }
}
function ModuleWindowComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 34)(2, "span", 4);
    \u0275\u0275text(3, "apps");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "SUB-MODULES");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 35);
    \u0275\u0275repeaterCreate(7, ModuleWindowComponent_Conditional_34_For_8_Template, 10, 8, "div", 36, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r0.moduleList);
  }
}
function ModuleWindowComponent_Conditional_35_For_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, item_r11.navCap || ""));
  }
}
function ModuleWindowComponent_Conditional_35_For_9_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r11.iconName);
  }
}
function ModuleWindowComponent_Conditional_35_For_9_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i");
  }
  if (rf & 2) {
    const item_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classMap(item_r11.iconName || "");
  }
}
function ModuleWindowComponent_Conditional_35_For_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275listener("click", function ModuleWindowComponent_Conditional_35_For_9_Conditional_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const item_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.navigate(item_r11));
    });
    \u0275\u0275elementStart(1, "span", 45);
    \u0275\u0275conditionalCreate(2, ModuleWindowComponent_Conditional_35_For_9_Conditional_1_Conditional_2_Template, 2, 1, "span", 4)(3, ModuleWindowComponent_Conditional_35_For_9_Conditional_1_Conditional_3_Template, 1, 2, "i", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 47);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r0.isActive(item_r11));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isMaterialIcon(item_r11.iconName) ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, item_r11.displayName || ""));
  }
}
function ModuleWindowComponent_Conditional_35_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ModuleWindowComponent_Conditional_35_For_9_Conditional_0_Template, 3, 3, "div", 42)(1, ModuleWindowComponent_Conditional_35_For_9_Conditional_1_Template, 7, 6, "div", 43);
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    \u0275\u0275conditional(item_r11.navCap ? 0 : 1);
  }
}
function ModuleWindowComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 34)(2, "span", 4);
    \u0275\u0275text(3, "folder");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 48);
    \u0275\u0275repeaterCreate(8, ModuleWindowComponent_Conditional_35_For_9_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 1, ctx_r0.moduleName || ""));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.menuItems);
  }
}
function ModuleWindowComponent_ng_container_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function ModuleWindowComponent_div_38_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function ModuleWindowComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49)(1, "div", 50)(2, "div", 51)(3, "span", 52);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 53);
    \u0275\u0275listener("click", function ModuleWindowComponent_div_38_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeModal());
    });
    \u0275\u0275elementStart(6, "span", 4);
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 54);
    \u0275\u0275template(9, ModuleWindowComponent_div_38_ng_container_9_Template, 1, 0, "ng-container", 55);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", ctx_r0.modalConfig.width)("height", ctx_r0.modalConfig.height);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.modalConfig.title);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngTemplateOutlet", ctx_r0.modalConfig.template)("ngTemplateOutletContext", ctx_r0.modalConfig.context);
  }
}
var _ModuleWindowComponent = class _ModuleWindowComponent {
  constructor() {
    this.menuItems = [];
    this.moduleList = [];
    this.subModuleMenus = {};
    this.baseRoute = "";
    this.moduleName = "Module";
    this.windowId = "";
    this.parentModuleName = "";
    this.initialScreen = "";
    this.screenRequest = null;
    this.router = inject(Router);
    this.cdr = inject(ChangeDetectorRef);
    this.windowInteractionService = inject(WindowInteractionService);
    this.activeComponent = null;
    this.hasModuleList = false;
    this.expandedSubModules = /* @__PURE__ */ new Set();
    this.activeSubModule = "";
    this.activeTitle = "";
    this.activeSubtitle = "";
    this.historyStack = [];
    this.forwardStack = [];
    this.isSidebarCollapsed = false;
    this.showSearch = false;
    this.showRefresh = false;
    this.showExport = false;
    this.primaryButtons = [];
    this.modalConfig = null;
    this.initialized = false;
  }
  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
  closeModal() {
    this.windowInteractionService.closeModal();
  }
  ngOnInit() {
    this.hasModuleList = this.moduleList && this.moduleList.length > 0;
    this.initialized = true;
    if (!this.activeComponent) {
      if (this.screenRequest?.route) {
        this.resolveScreen(this.screenRequest.route);
      } else if (this.initialScreen) {
        this.resolveScreen(this.initialScreen);
      } else {
        this.initDefaultComponent();
      }
    }
    this.windowInteractionService.config$.subscribe((config) => {
      this.showSearch = config.showSearch;
      this.showRefresh = config.showRefresh;
      this.showExport = config.showExport;
      this.primaryButtons = config.primaryButtons;
      this.primaryButtons = config.primaryButtons;
      this.cdr.detectChanges();
    });
    this.windowInteractionService.modalState$.subscribe((config) => {
      this.modalConfig = config;
      this.cdr.detectChanges();
    });
  }
  ngOnChanges(changes) {
    if (this.initialized && changes["screenRequest"] && this.screenRequest?.route) {
      this.resolveScreen(this.screenRequest.route);
    }
  }
  /** Lands the window on a specific screen (menu item route) if it exists. */
  resolveScreen(target) {
    if (!target) {
      this.initDefaultComponent();
      return;
    }
    const flat = this.menuItems.find((i) => i.route === target && (i.component || i.componentLoader));
    if (flat) {
      this.navigate(flat);
      return;
    }
    for (const mod of this.moduleList) {
      const subItems = this.subModuleMenus?.[mod.route] || [];
      const direct = subItems.find((i) => i.route === target && (i.component || i.componentLoader));
      if (direct) {
        this.expandedSubModules.add(mod.route);
        this.activeSubModule = mod.route;
        this.navigate(direct);
        return;
      }
      if (mod.route === target) {
        const first = subItems.find((i) => i.component || i.componentLoader);
        if (first) {
          this.expandedSubModules.add(mod.route);
          this.activeSubModule = mod.route;
          this.navigate(first);
          return;
        }
      }
    }
    this.initDefaultComponent();
  }
  initDefaultComponent() {
    if (this.menuItems && this.menuItems.length > 0) {
      const firstItem = this.menuItems.find((item) => (item.component || item.componentLoader) && !item.navCap);
      if (firstItem) {
        this.navigate(firstItem);
      }
    }
  }
  onSearchInput(event) {
    this.windowInteractionService.setSearch(event.target.value);
  }
  onAction(action) {
    this.windowInteractionService.triggerAction(action);
  }
  onCustomAction(actionId) {
    this.windowInteractionService.triggerCustomAction(actionId);
  }
  toggleSubModule(subMod) {
    if (this.expandedSubModules.has(subMod.route)) {
      this.expandedSubModules.delete(subMod.route);
    } else {
      this.expandedSubModules.add(subMod.route);
    }
    this.activeSubModule = subMod.route;
    const menu = this.getSubModuleMenuItems(subMod.route);
    const firstItem = menu.find((item) => item.component || item.componentLoader);
    if (firstItem) {
      this.navigate(firstItem);
    }
    this.cdr.detectChanges();
  }
  // Navigation Logic
  goBack() {
    if (this.historyStack.length > 0) {
      const prev = this.historyStack.pop();
      if (this.activeComponent) {
        this.forwardStack.push(this.activeComponent);
      }
      if (prev) {
        this.navigateToComponent(prev, false);
      }
    }
  }
  goForward() {
    if (this.forwardStack.length > 0) {
      const next = this.forwardStack.pop();
      if (this.activeComponent) {
        this.historyStack.push(this.activeComponent);
      }
      if (next) {
        this.navigateToComponent(next, false);
      }
    }
  }
  goUp() {
    const allItems = this.getAllSelectableItems();
    if (allItems.length === 0)
      return;
    const currentIndex = allItems.findIndex((item) => item.component === this.activeComponent);
    let nextIndex = currentIndex - 1;
    if (nextIndex < 0) {
      nextIndex = allItems.length - 1;
    }
    this.navigate(allItems[nextIndex]);
  }
  getAllSelectableItems() {
    let items = [];
    if (this.hasModuleList) {
      this.moduleList.forEach((mod) => {
        if (mod.component || mod.componentLoader)
          items.push(__spreadValues({}, mod));
        const subItems = this.subModuleMenus[mod.route] || [];
        items = items.concat(subItems.filter((i) => (i.component || i.componentLoader) && !i.navCap));
      });
    } else {
      items = this.menuItems.filter((i) => (i.component || i.componentLoader) && !i.navCap);
    }
    return items;
  }
  getSubModuleMenuItems(subModRoute) {
    const menu = this.subModuleMenus?.[subModRoute] || [];
    return menu;
  }
  navigate(item) {
    this.activeTitle = item.displayName || this.moduleName;
    this.activeSubtitle = this.subtitleFor(item);
    const component = item.component;
    if (component) {
      if (this.activeComponent && this.activeComponent !== component) {
        this.historyStack.push(this.activeComponent);
        this.forwardStack = [];
      }
      this.navigateToComponent(component, true);
      return;
    }
    if (item.componentLoader) {
      item.componentLoader().then((loaded) => {
        item.component = loaded;
        if (this.activeComponent && this.activeComponent !== loaded) {
          this.historyStack.push(this.activeComponent);
          this.forwardStack = [];
        }
        this.navigateToComponent(loaded, true);
      });
    }
  }
  navigateToComponent(component, resetConfig) {
    this.activeComponent = component;
    const match = this.findItemByComponent(component);
    if (match) {
      this.activeTitle = match.displayName || this.moduleName;
      this.activeSubtitle = this.subtitleFor(match);
    }
    if (resetConfig) {
      this.windowInteractionService.resetConfig();
    }
    this.cdr.detectChanges();
  }
  /** The module's default/landing screen (first selectable item, respecting
      sub-module structure). Used by the toolbar title's home affordance. */
  getDefaultItem() {
    const all = this.getAllSelectableItems();
    return all.length > 0 ? all[0] : null;
  }
  /** Module accent gradient from the module config (desktop icon color). */
  get moduleAccent() {
    const color = this.moduleConfig?.color;
    if (color && typeof color === "string")
      return color;
    return "linear-gradient(135deg, #0078d4, #005a9e)";
  }
  /** Title of the default screen (for the home tooltip/aria-label). */
  get defaultScreenTitle() {
    const def = this.getDefaultItem();
    return def ? def.displayName || this.moduleName : this.moduleName;
  }
  /** True when the window is showing a screen other than the default one. */
  get canGoHome() {
    const def = this.getDefaultItem();
    return !!def && this.activeComponent !== def.component;
  }
  /** Toolbar title click → return to the module's default screen. */
  goToDefault() {
    const def = this.getDefaultItem();
    if (def && this.activeComponent !== def.component) {
      this.navigate(def);
    }
  }
  /** Returns the module / sub-module name that owns the given menu item. */
  subtitleFor(item) {
    if (this.hasModuleList) {
      for (const mod of this.moduleList) {
        const subItems = this.subModuleMenus?.[mod.route] || [];
        if (subItems.includes(item)) {
          return mod.displayName;
        }
      }
    }
    return this.moduleName;
  }
  /** Finds the menu item (flat or sub-module) whose component matches. */
  findItemByComponent(component) {
    const flat = this.menuItems.find((i) => i.component === component);
    if (flat)
      return flat;
    for (const mod of this.moduleList) {
      const found = (this.subModuleMenus?.[mod.route] || []).find((i) => i.component === component);
      if (found)
        return found;
    }
    return null;
  }
  isActive(item) {
    return this.activeComponent === item.component;
  }
  isMaterialIcon(iconName) {
    if (!iconName)
      return false;
    return !iconName.startsWith("ti-");
  }
  getItemCount() {
    if (this.hasModuleList) {
      return this.moduleList.length;
    }
    return this.menuItems.filter((item) => !item.navCap).length;
  }
};
_ModuleWindowComponent.\u0275fac = function ModuleWindowComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ModuleWindowComponent)();
};
_ModuleWindowComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModuleWindowComponent, selectors: [["app-module-window"]], inputs: { menuItems: "menuItems", moduleList: "moduleList", subModuleMenus: "subModuleMenus", baseRoute: "baseRoute", moduleName: "moduleName", windowId: "windowId", parentModuleName: "parentModuleName", moduleConfig: "moduleConfig", initialScreen: "initialScreen", screenRequest: "screenRequest" }, features: [\u0275\u0275ProvidersFeature([WindowInteractionService]), \u0275\u0275NgOnChangesFeature], decls: 39, vars: 28, consts: [[1, "explorer-container"], [1, "toolbar-row"], [1, "toolbar-left"], ["title", "Toggle Menu", 1, "nav-btn", 3, "click"], [1, "material-icons"], [1, "separator"], ["title", "Back", 1, "nav-btn", 3, "click", "disabled"], ["title", "Forward", 1, "nav-btn", 3, "click", "disabled"], ["title", "Up", 1, "nav-btn", 3, "click"], [1, "toolbar-center"], ["type", "button", 1, "page-title-block", 3, "click"], ["aria-hidden", "true", 1, "material-icons", "title-home-icon"], [1, "title-texts"], [1, "page-title"], ["class", "page-subtitle", 4, "ngIf"], ["aria-hidden", "true", 1, "module-accent"], ["aria-hidden", "true", 1, "material-icons", "title-crumb"], [1, "toolbar-right"], ["class", "command-group", 4, "ngIf"], ["class", "search-box", 4, "ngIf"], ["class", "separator", 4, "ngIf"], [1, "content-area"], [1, "sidebar"], [1, "sidebar-section"], [1, "main-view"], [4, "ngComponentOutlet"], ["class", "modal-overlay", 4, "ngIf"], [1, "page-subtitle"], [1, "command-group"], [1, "cmd-btn"], [1, "cmd-btn", 3, "click"], [1, "search-box"], ["type", "text", 3, "input", "placeholder"], ["title", "Refresh", 1, "cmd-btn-icon", 3, "click"], [1, "section-header"], [1, "sub-modules"], [1, "sub-module-item"], [1, "sub-module-header", 3, "click"], [1, "material-icons", "sub-icon"], [1, "sub-name"], [1, "material-icons", "arrow"], [1, "sub-module-menu"], [1, "menu-caption"], [1, "menu-item", 3, "active"], [1, "menu-item", 3, "click"], [1, "menu-icon"], [3, "class"], [1, "menu-label"], [1, "menu-items"], [1, "modal-overlay"], [1, "modal-dialog"], [1, "modal-header"], [1, "modal-title"], [1, "modal-close-btn", 3, "click"], [1, "modal-content-body"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"]], template: function ModuleWindowComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
    \u0275\u0275listener("click", function ModuleWindowComponent_Template_button_click_3_listener() {
      return ctx.toggleSidebar();
    });
    \u0275\u0275elementStart(4, "span", 4);
    \u0275\u0275text(5, "menu");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "div", 5);
    \u0275\u0275elementStart(7, "button", 6);
    \u0275\u0275listener("click", function ModuleWindowComponent_Template_button_click_7_listener() {
      return ctx.goBack();
    });
    \u0275\u0275elementStart(8, "span", 4);
    \u0275\u0275text(9, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 7);
    \u0275\u0275listener("click", function ModuleWindowComponent_Template_button_click_10_listener() {
      return ctx.goForward();
    });
    \u0275\u0275elementStart(11, "span", 4);
    \u0275\u0275text(12, "arrow_forward");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 8);
    \u0275\u0275listener("click", function ModuleWindowComponent_Template_button_click_13_listener() {
      return ctx.goUp();
    });
    \u0275\u0275elementStart(14, "span", 4);
    \u0275\u0275text(15, "arrow_upward");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 9)(17, "button", 10);
    \u0275\u0275listener("click", function ModuleWindowComponent_Template_button_click_17_listener() {
      return ctx.goToDefault();
    });
    \u0275\u0275conditionalCreate(18, ModuleWindowComponent_Conditional_18_Template, 2, 0, "span", 11);
    \u0275\u0275elementStart(19, "span", 12)(20, "span", 13);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, ModuleWindowComponent_span_23_Template, 2, 1, "span", 14);
    \u0275\u0275element(24, "span", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(25, ModuleWindowComponent_Conditional_25_Template, 2, 0, "span", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 17);
    \u0275\u0275template(27, ModuleWindowComponent_div_27_Template, 3, 0, "div", 18)(28, ModuleWindowComponent_div_28_Template, 4, 2, "div", 19)(29, ModuleWindowComponent_div_29_Template, 16, 0, "div", 18)(30, ModuleWindowComponent_div_30_Template, 1, 0, "div", 20)(31, ModuleWindowComponent_div_31_Template, 4, 0, "div", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 21)(33, "div", 22);
    \u0275\u0275conditionalCreate(34, ModuleWindowComponent_Conditional_34_Template, 9, 0, "div", 23)(35, ModuleWindowComponent_Conditional_35_Template, 10, 3, "div", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 24);
    \u0275\u0275template(37, ModuleWindowComponent_ng_container_37_Template, 1, 0, "ng-container", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(38, ModuleWindowComponent_div_38_Template, 10, 7, "div", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx.historyStack.length === 0);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-gray-400", ctx.historyStack.length === 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx.forwardStack.length === 0);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-gray-400", ctx.forwardStack.length === 0);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("title-clickable", ctx.canGoHome);
    \u0275\u0275attribute("title", ctx.canGoHome ? "Go to " + ctx.defaultScreenTitle : "")("aria-label", ctx.canGoHome ? "Go to " + ctx.defaultScreenTitle : ctx.activeTitle);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.canGoHome ? 18 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.activeTitle || \u0275\u0275pipeBind1(22, 26, ctx.moduleName || ""));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx.activeSubtitle);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx.moduleAccent);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.canGoHome ? 25 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx.primaryButtons.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.showSearch);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.showExport);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.showExport && ctx.showRefresh);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.showRefresh);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("collapsed", ctx.isSidebarCollapsed);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.hasModuleList ? 34 : 35);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngComponentOutlet", ctx.activeComponent);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.modalConfig);
  }
}, dependencies: [CommonModule, NgComponentOutlet, NgIf, NgTemplateOutlet, RouterModule, TranslateModule, TranslatePipe], styles: ['@charset "UTF-8";\n\n\n\n.explorer-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  font-family:\n    "Segoe UI",\n    Tahoma,\n    Geneva,\n    Verdana,\n    sans-serif;\n}\n.toolbar-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 0 12px;\n  background: var(--bg-secondary);\n  border-bottom: 1px solid var(--border-color);\n  height: 44px;\n  flex-shrink: 0;\n}\n.toolbar-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  min-width: 0;\n}\n.toolbar-center[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n  min-width: 0;\n  margin: 0 8px;\n}\n.page-title-block[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  border: none;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  padding: 4px 10px;\n  border-radius: 8px;\n  min-width: 0;\n  max-width: 100%;\n  cursor: default;\n  transition: background 0.15s ease, box-shadow 0.15s ease;\n}\n.page-title-block.title-clickable[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.page-title-block.title-clickable[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover);\n  box-shadow: inset 0 0 0 1px var(--border-color);\n}\n.page-title-block.title-clickable[_ngcontent-%COMP%]:active {\n  background: var(--bg-active, rgba(0, 120, 212, 0.14));\n}\n.title-home-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: var(--accent-primary, #0078d4);\n  flex-shrink: 0;\n}\n.title-crumb[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--text-secondary);\n  opacity: 0.7;\n  flex-shrink: 0;\n}\n.title-texts[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  line-height: 1.25;\n  min-width: 0;\n  max-width: 100%;\n  text-align: center;\n  overflow: hidden;\n}\n.module-accent[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 3px;\n  border-radius: 3px;\n  margin-top: 3px;\n  flex-shrink: 0;\n  box-shadow: 0 0 6px rgba(0, 120, 212, 0.35);\n}\n.page-title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-primary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n.page-subtitle[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-secondary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n.toolbar-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.nav-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 30px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.2s;\n  flex-shrink: 0;\n}\n.nav-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover);\n}\n.nav-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: default;\n}\n.nav-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--text-primary);\n}\n.search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 0 10px;\n  width: 200px;\n  height: 30px;\n  background: var(--bg-primary);\n  border: 1px solid var(--border-color);\n  border-radius: 8px;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.search-box[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--accent-primary, #0078d4);\n  box-shadow: 0 0 0 2px rgba(0, 120, 212, 0.16);\n}\n.search-box[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--text-secondary);\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  flex: 1;\n  font-size: 12px;\n  background: transparent;\n  color: var(--text-primary);\n}\n.command-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.cmd-btn[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 4px 8px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  border-radius: 6px;\n  min-width: 50px;\n  transition: background 0.15s ease;\n}\n.cmd-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover);\n}\n.cmd-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--text-primary);\n}\n.cmd-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:not(.material-icons) {\n  font-size: 11px;\n  margin-top: 2px;\n  color: var(--text-secondary);\n}\n.cmd-btn-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s ease;\n}\n.cmd-btn-icon[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover);\n}\n.cmd-btn-icon[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--text-primary);\n}\n.separator[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 24px;\n  background: var(--border-color);\n  margin: 0 4px;\n}\n.spacer[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.content-area[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  overflow: hidden;\n}\n.sidebar[_ngcontent-%COMP%] {\n  width: 260px;\n  background: var(--bg-secondary);\n  backdrop-filter: blur(16px) saturate(140%);\n  -webkit-backdrop-filter: blur(16px) saturate(140%);\n  border-right: 1px solid var(--border-color);\n  overflow-y: auto;\n  overflow-x: hidden;\n  padding: 0;\n  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  display: flex;\n  flex-direction: column;\n}\n.sidebar.collapsed[_ngcontent-%COMP%] {\n  width: 50px;\n}\n.sidebar.collapsed[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(2), \n.sidebar.collapsed[_ngcontent-%COMP%]   .sub-name[_ngcontent-%COMP%], \n.sidebar.collapsed[_ngcontent-%COMP%]   .arrow[_ngcontent-%COMP%], \n.sidebar.collapsed[_ngcontent-%COMP%]   .menu-caption[_ngcontent-%COMP%], \n.sidebar.collapsed[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   .menu-label[_ngcontent-%COMP%] {\n  display: none;\n}\n.sidebar.collapsed[_ngcontent-%COMP%]   .sub-module-header[_ngcontent-%COMP%] {\n  justify-content: center;\n  padding: 8px 0;\n}\n.sidebar.collapsed[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%] {\n  justify-content: center;\n  padding: 8px 0;\n  margin: 1px 0;\n}\n.sidebar.collapsed[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   .menu-icon[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n}\n.sidebar.collapsed[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   .menu-icon[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.sidebar.collapsed[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]::before {\n  display: none;\n}\n.sidebar.collapsed[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%] {\n  justify-content: center;\n  padding: 8px 0;\n}\n.sidebar.collapsed[_ngcontent-%COMP%]   .sub-module-menu[_ngcontent-%COMP%] {\n  padding-left: 0;\n}\n.sidebar-section[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px 6px;\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n  letter-spacing: 1.2px;\n  border-bottom: 1px solid var(--border-color);\n  margin-bottom: 4px;\n}\n.section-header[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--accent-primary, #0078d4);\n}\n.sub-modules[_ngcontent-%COMP%] {\n  padding: 0 4px;\n}\n.sub-module-item[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n}\n.sub-module-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 12px;\n  cursor: pointer;\n  border-radius: 4px;\n  transition: background 0.2s;\n}\n.sub-module-header[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover);\n}\n.sub-module-header.active[_ngcontent-%COMP%] {\n  background: #0078d4;\n  color: white;\n}\n.sub-module-header.active[_ngcontent-%COMP%]   .sub-icon[_ngcontent-%COMP%], \n.sub-module-header.active[_ngcontent-%COMP%]   .arrow[_ngcontent-%COMP%] {\n  color: white;\n}\n.sub-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: var(--accent-primary, #0078d4);\n}\n.sub-name[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 13px;\n  font-weight: 500;\n}\n.arrow[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--text-secondary);\n}\n.sub-module-menu[_ngcontent-%COMP%] {\n  padding-left: 12px;\n  margin-top: 4px;\n}\n.menu-items[_ngcontent-%COMP%] {\n  padding-left: 8px;\n}\n.menu-caption[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-secondary);\n  padding: 10px 16px 4px 18px;\n  text-transform: uppercase;\n  letter-spacing: 1.4px;\n  opacity: 0.75;\n}\n.menu-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 7px 12px 7px 12px;\n  cursor: pointer;\n  font-size: 13px;\n  color: var(--text-primary);\n  border-radius: 6px;\n  margin: 1px 6px;\n  transition: background 0.15s, color 0.15s;\n  position: relative;\n}\n.menu-item[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  left: 0px;\n  top: 5px;\n  bottom: 5px;\n  width: 3px;\n  border-radius: 3px;\n  background: transparent;\n  transition: background 0.15s;\n}\n.menu-item[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover);\n}\n.menu-item[_ngcontent-%COMP%]:hover::before {\n  background: rgba(0, 120, 212, 0.35);\n}\n.menu-item.active[_ngcontent-%COMP%] {\n  background: rgba(0, 120, 212, 0.12);\n  color: #0078d4;\n  font-weight: 600;\n  box-shadow: inset 3px 0 0 #0078d4;\n}\n.menu-item.active[_ngcontent-%COMP%]::before {\n  background: #0078d4;\n}\n.menu-icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.menu-icon[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--text-secondary);\n  transition: color 0.15s;\n}\n.menu-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: var(--text-secondary);\n  transition: color 0.15s;\n}\n.menu-item.active[_ngcontent-%COMP%]   .menu-icon[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%], \n.menu-item.active[_ngcontent-%COMP%]   .menu-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #0078d4;\n}\n.menu-label[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.main-view[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  margin: 8px;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  overflow-y: auto;\n  overflow-x: hidden;\n  padding: 12px;\n  box-sizing: border-box;\n  border: 1px solid rgba(128, 128, 128, 0.16);\n  border-radius: 12px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06);\n}\n[_nghost-%COMP%]     .main-view app-breadcrumb {\n  display: none;\n}\n.sidebar[_ngcontent-%COMP%]::-webkit-scrollbar, \n.main-view[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 8px;\n}\n.sidebar[_ngcontent-%COMP%]::-webkit-scrollbar-track, \n.main-view[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.sidebar[_ngcontent-%COMP%]::-webkit-scrollbar-thumb, \n.main-view[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: var(--border-color);\n  border-radius: 4px;\n}\n.sidebar[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover, \n.main-view[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: var(--text-secondary);\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.4);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease-out;\n}\n.modal-dialog[_ngcontent-%COMP%] {\n  background: var(--bg-secondary);\n  backdrop-filter: blur(20px) saturate(180%);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  width: auto;\n  min-width: 400px;\n  max-width: 90%;\n  border-radius: 14px;\n  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.05);\n  border: 1px solid var(--border-color);\n  display: flex;\n  flex-direction: column;\n  animation: _ngcontent-%COMP%_scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);\n  overflow: hidden;\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 16px;\n  background: var(--bg-primary);\n  border-bottom: 1px solid var(--border-color);\n}\n.modal-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n}\n.modal-close-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 4px;\n  border-radius: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover);\n}\n.modal-close-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.modal-content-body[_ngcontent-%COMP%] {\n  padding: 16px;\n  max-height: 80vh;\n  overflow-y: auto;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_scaleUp {\n  from {\n    transform: scale(0.95);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=module-window.component.css.map */'], changeDetection: 0 });
var ModuleWindowComponent = _ModuleWindowComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModuleWindowComponent, [{
    type: Component,
    args: [{ selector: "app-module-window", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, RouterModule, NgIf, NgTemplateOutlet, TranslateModule], providers: [WindowInteractionService], template: `
    <div class="explorer-container">
      <!-- Toolbar Row \u2014 the active page title lives in the CENTER (target layout):
           left = menu toggle + back/forward/up,
           center = page title + module context,
           right = primary actions + search + refresh + export -->
      <div class="toolbar-row">
        <div class="toolbar-left">
          <button class="nav-btn" title="Toggle Menu" (click)="toggleSidebar()">
            <span class="material-icons">menu</span>
          </button>
          <div class="separator"></div>
          <button class="nav-btn" title="Back" (click)="goBack()" [disabled]="historyStack.length === 0">
            <span class="material-icons" [class.text-gray-400]="historyStack.length === 0">arrow_back</span>
          </button>
          <button class="nav-btn" title="Forward" (click)="goForward()" [disabled]="forwardStack.length === 0">
            <span class="material-icons" [class.text-gray-400]="forwardStack.length === 0">arrow_forward</span>
          </button>
          <button class="nav-btn" title="Up" (click)="goUp()">
            <span class="material-icons">arrow_upward</span>
          </button>
        </div>

        <!-- Center: active page / workspace title \u2014 clickable breadcrumb root
             that returns to the module's default screen (home affordance). -->
        <div class="toolbar-center">
          <button type="button" class="page-title-block"
                  [class.title-clickable]="canGoHome"
                  [attr.title]="canGoHome ? ('Go to ' + defaultScreenTitle) : ''"
                  [attr.aria-label]="canGoHome ? ('Go to ' + defaultScreenTitle) : activeTitle"
                  (click)="goToDefault()">
            @if (canGoHome) {
              <span class="material-icons title-home-icon" aria-hidden="true">home</span>
            }
            <span class="title-texts">
              <span class="page-title">{{ activeTitle || ((moduleName || '') | translate) }}</span>
              <span class="page-subtitle" *ngIf="activeSubtitle">{{ activeSubtitle }}</span>
              <span class="module-accent" [style.background]="moduleAccent" aria-hidden="true"></span>
            </span>
            @if (canGoHome) {
              <span class="material-icons title-crumb" aria-hidden="true">chevron_right</span>
            }
          </button>
        </div>

        <div class="toolbar-right">
          <div class="command-group" *ngIf="primaryButtons.length > 0">
            @for (btn of primaryButtons; track btn.actionId) {
              <button class="cmd-btn" (click)="onCustomAction(btn.actionId)">
                <span class="material-icons">{{ btn.icon }}</span>
                <span>{{ (btn.label || '') | translate }}</span>
              </button>
            }
          </div>

          <div class="search-box" *ngIf="showSearch">
            <span class="material-icons">search</span>
            <input type="text" placeholder="Search {{ moduleName }}" (input)="onSearchInput($event)"/>
          </div>

          <div class="command-group" *ngIf="showExport">
            <button class="cmd-btn" (click)="onAction('copy')">
              <span class="material-icons">content_copy</span>
              <span>Copy</span>
            </button>
            <button class="cmd-btn" (click)="onAction('csv')">
              <span class="material-icons">download</span>
              <span>CSV</span>
            </button>
            <button class="cmd-btn" (click)="onAction('print')">
              <span class="material-icons">print</span>
              <span>Print</span>
            </button>
          </div>

          <div class="separator" *ngIf="showExport && showRefresh"></div>

          <div class="command-group" *ngIf="showRefresh">
            <button class="cmd-btn-icon" title="Refresh" (click)="onAction('refresh')">
              <span class="material-icons">refresh</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Main Content Area -->
      <div class="content-area">
        <!-- Left Sidebar -->
        <div class="sidebar" [class.collapsed]="isSidebarCollapsed">
          @if (hasModuleList) {
            <!-- Sub-Modules Section (for parent modules like HR) -->
            <div class="sidebar-section">
              <div class="section-header">
                <span class="material-icons">apps</span>
                <span>SUB-MODULES</span>
              </div>
              <div class="sub-modules">
                @for (subMod of moduleList; track subMod.route) {
                  <div class="sub-module-item">
                    <div class="sub-module-header" 
                         [class.active]="activeSubModule === subMod.route"
                         (click)="toggleSubModule(subMod)">
                      <span class="material-icons sub-icon">{{ subMod.iconName }}</span>
                      <span class="sub-name">{{ (subMod.displayName || '') | translate }}</span>
                      <span class="material-icons arrow">
                        {{ expandedSubModules.has(subMod.route) ? 'expand_more' : 'chevron_right' }}
                      </span>
                    </div>
                    @if (expandedSubModules.has(subMod.route)) {
                      <div class="sub-module-menu">
                        @for (menuItem of getSubModuleMenuItems(subMod.route); track menuItem.route || $index) {
                          @if (menuItem.navCap) {
                            <div class="menu-caption">{{ (menuItem.navCap || '') | translate }}</div>
                          } @else {
                            <div class="menu-item"
                                 [class.active]="isActive(menuItem)"
                                 (click)="navigate(menuItem)">
                              <span class="menu-icon">
                                @if (isMaterialIcon(menuItem.iconName)) {
                                  <span class="material-icons">{{ menuItem.iconName }}</span>
                                } @else {
                                  <i class="{{ menuItem.iconName || '' }}"></i>
                                }
                              </span>
                              <span class="menu-label">{{ (menuItem.displayName || '') | translate }}</span>
                            </div>
                          }
                        }
                      </div>
                    }
                  </div>
                }
              </div>
            </div>
          } @else {
            <!-- Regular Module Menu -->
            <div class="sidebar-section">
              <div class="section-header">
                <span class="material-icons">folder</span>
                 <span>{{ (moduleName || '') | translate }}</span>
              </div>
              <div class="menu-items">
                @for (item of menuItems; track $index) {
                  @if (item.navCap) {
                     <div class="menu-caption">{{ (item.navCap || '') | translate }}</div>
                  } @else {
                    <div class="menu-item"
                         [class.active]="isActive(item)"
                         (click)="navigate(item)">
                      <span class="menu-icon">
                        @if (isMaterialIcon(item.iconName)) {
                          <span class="material-icons">{{ item.iconName }}</span>
                        } @else {
                          <i class="{{ item.iconName || '' }}"></i>
                        }
                      </span>
                      <span class="menu-label">{{ (item.displayName || '') | translate }}</span>
                    </div>
                  }
                }
              </div>
            </div>
          }
        </div>

        <!-- Main View Area -->
        <div class="main-view">
           <ng-container *ngComponentOutlet="activeComponent"></ng-container>
        </div>
      </div>

      <!-- System Modal Overlay -->
      <div class="modal-overlay" *ngIf="modalConfig">
        <div class="modal-dialog" [style.width]="modalConfig.width" [style.height]="modalConfig.height">
          <div class="modal-header">
            <span class="modal-title">{{ modalConfig.title }}</span>
            <button class="modal-close-btn" (click)="closeModal()">
              <span class="material-icons">close</span>
            </button>
          </div>
          <div class="modal-content-body">
             <ng-container *ngTemplateOutlet="modalConfig.template; context: modalConfig.context"></ng-container>
          </div>
        </div>
      </div>
    </div>
  `, styles: ['@charset "UTF-8";\n\n/* angular:styles/component:scss;dd85d3d18c91afca8f116b2da64e6c1c7e75a4fef95b4f9238ac3c43d4d7d577;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/layout/window/module-window/module-window.component.ts */\n.explorer-container {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  font-family:\n    "Segoe UI",\n    Tahoma,\n    Geneva,\n    Verdana,\n    sans-serif;\n}\n.toolbar-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 0 12px;\n  background: var(--bg-secondary);\n  border-bottom: 1px solid var(--border-color);\n  height: 44px;\n  flex-shrink: 0;\n}\n.toolbar-left {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  min-width: 0;\n}\n.toolbar-center {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n  min-width: 0;\n  margin: 0 8px;\n}\n.page-title-block {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  border: none;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  padding: 4px 10px;\n  border-radius: 8px;\n  min-width: 0;\n  max-width: 100%;\n  cursor: default;\n  transition: background 0.15s ease, box-shadow 0.15s ease;\n}\n.page-title-block.title-clickable {\n  cursor: pointer;\n}\n.page-title-block.title-clickable:hover {\n  background: var(--bg-hover);\n  box-shadow: inset 0 0 0 1px var(--border-color);\n}\n.page-title-block.title-clickable:active {\n  background: var(--bg-active, rgba(0, 120, 212, 0.14));\n}\n.title-home-icon {\n  font-size: 15px;\n  color: var(--accent-primary, #0078d4);\n  flex-shrink: 0;\n}\n.title-crumb {\n  font-size: 16px;\n  color: var(--text-secondary);\n  opacity: 0.7;\n  flex-shrink: 0;\n}\n.title-texts {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  line-height: 1.25;\n  min-width: 0;\n  max-width: 100%;\n  text-align: center;\n  overflow: hidden;\n}\n.module-accent {\n  width: 36px;\n  height: 3px;\n  border-radius: 3px;\n  margin-top: 3px;\n  flex-shrink: 0;\n  box-shadow: 0 0 6px rgba(0, 120, 212, 0.35);\n}\n.page-title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-primary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n.page-subtitle {\n  font-size: 11px;\n  color: var(--text-secondary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n.toolbar-right {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.nav-btn {\n  width: 32px;\n  height: 30px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.2s;\n  flex-shrink: 0;\n}\n.nav-btn:hover {\n  background: var(--bg-hover);\n}\n.nav-btn:disabled {\n  opacity: 0.4;\n  cursor: default;\n}\n.nav-btn .material-icons {\n  font-size: 16px;\n  color: var(--text-primary);\n}\n.search-box {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 0 10px;\n  width: 200px;\n  height: 30px;\n  background: var(--bg-primary);\n  border: 1px solid var(--border-color);\n  border-radius: 8px;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.search-box:focus-within {\n  border-color: var(--accent-primary, #0078d4);\n  box-shadow: 0 0 0 2px rgba(0, 120, 212, 0.16);\n}\n.search-box .material-icons {\n  font-size: 16px;\n  color: var(--text-secondary);\n}\n.search-box input {\n  border: none;\n  outline: none;\n  flex: 1;\n  font-size: 12px;\n  background: transparent;\n  color: var(--text-primary);\n}\n.command-group {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.cmd-btn {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 4px 8px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  border-radius: 6px;\n  min-width: 50px;\n  transition: background 0.15s ease;\n}\n.cmd-btn:hover {\n  background: var(--bg-hover);\n}\n.cmd-btn .material-icons {\n  font-size: 16px;\n  color: var(--text-primary);\n}\n.cmd-btn span:not(.material-icons) {\n  font-size: 11px;\n  margin-top: 2px;\n  color: var(--text-secondary);\n}\n.cmd-btn-icon {\n  width: 32px;\n  height: 32px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s ease;\n}\n.cmd-btn-icon:hover {\n  background: var(--bg-hover);\n}\n.cmd-btn-icon .material-icons {\n  font-size: 16px;\n  color: var(--text-primary);\n}\n.separator {\n  width: 1px;\n  height: 24px;\n  background: var(--border-color);\n  margin: 0 4px;\n}\n.spacer {\n  flex: 1;\n}\n.content-area {\n  display: flex;\n  flex: 1;\n  overflow: hidden;\n}\n.sidebar {\n  width: 260px;\n  background: var(--bg-secondary);\n  backdrop-filter: blur(16px) saturate(140%);\n  -webkit-backdrop-filter: blur(16px) saturate(140%);\n  border-right: 1px solid var(--border-color);\n  overflow-y: auto;\n  overflow-x: hidden;\n  padding: 0;\n  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  display: flex;\n  flex-direction: column;\n}\n.sidebar.collapsed {\n  width: 50px;\n}\n.sidebar.collapsed .section-header span:nth-child(2),\n.sidebar.collapsed .sub-name,\n.sidebar.collapsed .arrow,\n.sidebar.collapsed .menu-caption,\n.sidebar.collapsed .menu-item .menu-label {\n  display: none;\n}\n.sidebar.collapsed .sub-module-header {\n  justify-content: center;\n  padding: 8px 0;\n}\n.sidebar.collapsed .menu-item {\n  justify-content: center;\n  padding: 8px 0;\n  margin: 1px 0;\n}\n.sidebar.collapsed .menu-item .menu-icon {\n  width: 22px;\n  height: 22px;\n}\n.sidebar.collapsed .menu-item .menu-icon .material-icons {\n  font-size: 20px;\n}\n.sidebar.collapsed .menu-item::before {\n  display: none;\n}\n.sidebar.collapsed .section-header {\n  justify-content: center;\n  padding: 8px 0;\n}\n.sidebar.collapsed .sub-module-menu {\n  padding-left: 0;\n}\n.sidebar-section {\n  margin-bottom: 12px;\n}\n.section-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px 6px;\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n  letter-spacing: 1.2px;\n  border-bottom: 1px solid var(--border-color);\n  margin-bottom: 4px;\n}\n.section-header .material-icons {\n  font-size: 16px;\n  color: var(--accent-primary, #0078d4);\n}\n.sub-modules {\n  padding: 0 4px;\n}\n.sub-module-item {\n  margin-bottom: 4px;\n}\n.sub-module-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 12px;\n  cursor: pointer;\n  border-radius: 4px;\n  transition: background 0.2s;\n}\n.sub-module-header:hover {\n  background: var(--bg-hover);\n}\n.sub-module-header.active {\n  background: #0078d4;\n  color: white;\n}\n.sub-module-header.active .sub-icon,\n.sub-module-header.active .arrow {\n  color: white;\n}\n.sub-icon {\n  font-size: 20px;\n  color: var(--accent-primary, #0078d4);\n}\n.sub-name {\n  flex: 1;\n  font-size: 13px;\n  font-weight: 500;\n}\n.arrow {\n  font-size: 18px;\n  color: var(--text-secondary);\n}\n.sub-module-menu {\n  padding-left: 12px;\n  margin-top: 4px;\n}\n.menu-items {\n  padding-left: 8px;\n}\n.menu-caption {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-secondary);\n  padding: 10px 16px 4px 18px;\n  text-transform: uppercase;\n  letter-spacing: 1.4px;\n  opacity: 0.75;\n}\n.menu-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 7px 12px 7px 12px;\n  cursor: pointer;\n  font-size: 13px;\n  color: var(--text-primary);\n  border-radius: 6px;\n  margin: 1px 6px;\n  transition: background 0.15s, color 0.15s;\n  position: relative;\n}\n.menu-item::before {\n  content: "";\n  position: absolute;\n  left: 0px;\n  top: 5px;\n  bottom: 5px;\n  width: 3px;\n  border-radius: 3px;\n  background: transparent;\n  transition: background 0.15s;\n}\n.menu-item:hover {\n  background: var(--bg-hover);\n}\n.menu-item:hover::before {\n  background: rgba(0, 120, 212, 0.35);\n}\n.menu-item.active {\n  background: rgba(0, 120, 212, 0.12);\n  color: #0078d4;\n  font-weight: 600;\n  box-shadow: inset 3px 0 0 #0078d4;\n}\n.menu-item.active::before {\n  background: #0078d4;\n}\n.menu-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.menu-icon .material-icons {\n  font-size: 18px;\n  color: var(--text-secondary);\n  transition: color 0.15s;\n}\n.menu-icon i {\n  font-size: 15px;\n  color: var(--text-secondary);\n  transition: color 0.15s;\n}\n.menu-item.active .menu-icon .material-icons,\n.menu-item.active .menu-icon i {\n  color: #0078d4;\n}\n.menu-label {\n  flex: 1;\n}\n.main-view {\n  flex: 1;\n  min-width: 0;\n  margin: 8px;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  overflow-y: auto;\n  overflow-x: hidden;\n  padding: 12px;\n  box-sizing: border-box;\n  border: 1px solid rgba(128, 128, 128, 0.16);\n  border-radius: 12px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06);\n}\n:host ::ng-deep .main-view app-breadcrumb {\n  display: none;\n}\n.sidebar::-webkit-scrollbar,\n.main-view::-webkit-scrollbar {\n  width: 8px;\n}\n.sidebar::-webkit-scrollbar-track,\n.main-view::-webkit-scrollbar-track {\n  background: transparent;\n}\n.sidebar::-webkit-scrollbar-thumb,\n.main-view::-webkit-scrollbar-thumb {\n  background: var(--border-color);\n  border-radius: 4px;\n}\n.sidebar::-webkit-scrollbar-thumb:hover,\n.main-view::-webkit-scrollbar-thumb:hover {\n  background: var(--text-secondary);\n}\n.modal-overlay {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.4);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: fadeIn 0.2s ease-out;\n}\n.modal-dialog {\n  background: var(--bg-secondary);\n  backdrop-filter: blur(20px) saturate(180%);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  width: auto;\n  min-width: 400px;\n  max-width: 90%;\n  border-radius: 14px;\n  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.05);\n  border: 1px solid var(--border-color);\n  display: flex;\n  flex-direction: column;\n  animation: scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);\n  overflow: hidden;\n}\n.modal-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 16px;\n  background: var(--bg-primary);\n  border-bottom: 1px solid var(--border-color);\n}\n.modal-title {\n  font-size: 14px;\n  font-weight: 600;\n}\n.modal-close-btn {\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 4px;\n  border-radius: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-close-btn:hover {\n  background: var(--bg-hover);\n}\n.modal-close-btn .material-icons {\n  font-size: 18px;\n}\n.modal-content-body {\n  padding: 16px;\n  max-height: 80vh;\n  overflow-y: auto;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes scaleUp {\n  from {\n    transform: scale(0.95);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=module-window.component.css.map */\n'] }]
  }], null, { menuItems: [{
    type: Input
  }], moduleList: [{
    type: Input
  }], subModuleMenus: [{
    type: Input
  }], baseRoute: [{
    type: Input
  }], moduleName: [{
    type: Input
  }], windowId: [{
    type: Input
  }], parentModuleName: [{
    type: Input
  }], moduleConfig: [{
    type: Input
  }], initialScreen: [{
    type: Input
  }], screenRequest: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModuleWindowComponent, { className: "ModuleWindowComponent", filePath: "app/core/layout/window/module-window/module-window.component.ts", lineNumber: 832 });
})();

export {
  ModuleWindowComponent
};
//# sourceMappingURL=chunk-SOQM5ZOF.js.map
