import {
  AccessControlService
} from "./chunk-GKEAEXZK.js";
import {
  takeUntilDestroyed
} from "./chunk-YBHQ3YYH.js";
import {
  WindowInteractionService
} from "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-YC6KSLAI.js";
import {
  CommonModule,
  NgClass,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  Subject,
  debounceTime,
  distinctUntilChanged,
  finalize,
  inject,
  setClassMetadata,
  timeout,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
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
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-K6SHDSEK.js";

// src/app/modules/system-admin/user-management/components/permission-matrix/permission-matrix.component.ts
function PermissionMatrixComponent_button_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function PermissionMatrixComponent_button_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275elementStart(1, "span", 4);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function PermissionMatrixComponent_div_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "span", 4);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 21);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 22);
    \u0275\u0275listener("click", function PermissionMatrixComponent_div_44_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadFunctions());
    });
    \u0275\u0275text(6, "Retry");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.errorMessage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loading);
  }
}
function PermissionMatrixComponent_div_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "span", 4);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 21);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 24);
    \u0275\u0275listener("click", function PermissionMatrixComponent_div_45_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.syncMessage = "");
    });
    \u0275\u0275elementStart(6, "span", 4);
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.syncMessage);
  }
}
function PermissionMatrixComponent_div_46_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275element(1, "span", 29)(2, "span", 30)(3, "span", 31);
    \u0275\u0275elementEnd();
  }
}
function PermissionMatrixComponent_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275template(1, PermissionMatrixComponent_div_46_div_1_Template, 4, 0, "div", 26);
    \u0275\u0275elementStart(2, "p", 27);
    \u0275\u0275text(3, "Loading the route catalogue...");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.skeletonRows);
  }
}
function PermissionMatrixComponent_div_47_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function PermissionMatrixComponent_div_47_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275text(1, "Clear search");
    \u0275\u0275elementEnd();
  }
}
function PermissionMatrixComponent_div_47_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 36);
    \u0275\u0275listener("click", function PermissionMatrixComponent_div_47_button_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.syncPermissions());
    });
    \u0275\u0275elementStart(1, "span", 4);
    \u0275\u0275text(2, "sync");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.syncing);
    \u0275\u0275advance();
    \u0275\u0275classProp("pm-spin", ctx_r1.syncing);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.syncing ? "Syncing\xE2\u20AC\xA6" : "Sync permissions");
  }
}
function PermissionMatrixComponent_div_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "span", 9);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, PermissionMatrixComponent_div_47_button_7_Template, 2, 0, "button", 33)(8, PermissionMatrixComponent_div_47_button_8_Template, 5, 4, "button", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.search ? "search_off" : "inventory_2");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.search ? "No matches found" : "No routes discovered");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.search ? "Try a different module, route, HTTP method or route name." : "Sync permissions to mirror the live API surface into this catalogue.");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.search);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.search);
  }
}
function PermissionMatrixComponent_section_48_article_1_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    \u0275\u0275property("ngClass", "pm-method--" + item_r9.method.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r9.method, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r9.count);
  }
}
function PermissionMatrixComponent_section_48_article_1_div_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "span", 48);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 53);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 54);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const fn_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "pm-method--" + fn_r10.method.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(fn_r10.method);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(fn_r10.path);
    \u0275\u0275advance();
    \u0275\u0275property("title", fn_r10.functionName || fn_r10.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.displayFunctionName(fn_r10));
  }
}
function PermissionMatrixComponent_section_48_article_1_div_12_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function PermissionMatrixComponent_section_48_article_1_div_12_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const module_r8 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showAllFunctions(module_r8));
    });
    \u0275\u0275elementStart(1, "span", 4);
    \u0275\u0275text(2, "expand_more");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const module_r8 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Show all ", module_r8.functions.length, " routes ");
  }
}
function PermissionMatrixComponent_section_48_article_1_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275template(1, PermissionMatrixComponent_section_48_article_1_div_12_div_1_Template, 7, 5, "div", 50)(2, PermissionMatrixComponent_section_48_article_1_div_12_button_2_Template, 4, 1, "button", 51);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const module_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", module_r8.visible)("ngForTrackBy", ctx_r1.trackFunction);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hiddenCount(module_r8) > 0);
  }
}
function PermissionMatrixComponent_section_48_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 39)(1, "button", 40);
    \u0275\u0275listener("click", function PermissionMatrixComponent_section_48_article_1_Template_button_click_1_listener() {
      const module_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleModule(module_r8.name));
    });
    \u0275\u0275elementStart(2, "span", 41);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 42);
    \u0275\u0275text(5, "folder_open");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 43);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 44);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 45);
    \u0275\u0275template(11, PermissionMatrixComponent_section_48_article_1_span_11_Template, 4, 3, "span", 46);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, PermissionMatrixComponent_section_48_article_1_div_12_Template, 3, 3, "div", 47);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const module_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-expanded", !ctx_r1.isCollapsed(module_r8.name));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isCollapsed(module_r8.name) ? "chevron_right" : "expand_more", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(module_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", module_r8.functions.length, " ", module_r8.functions.length === 1 ? "route" : "routes");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", module_r8.methods);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isCollapsed(module_r8.name));
  }
}
function PermissionMatrixComponent_section_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 37);
    \u0275\u0275template(1, PermissionMatrixComponent_section_48_article_1_Template, 13, 7, "article", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.filteredModules)("ngForTrackBy", ctx_r1.trackModule);
  }
}
var PREVIEW_LIMIT = 40;
var METHOD_ORDER = ["GET", "POST", "PUT", "PATCH", "DELETE", "ANY"];
var _PermissionMatrixComponent = class _PermissionMatrixComponent {
  constructor(accessControlService) {
    this.accessControlService = accessControlService;
    this.functions = [];
    this.filteredModules = [];
    this.loading = false;
    this.refreshing = false;
    this.syncing = false;
    this.search = "";
    this.errorMessage = "";
    this.syncMessage = "";
    this.filteredFunctionCount = 0;
    this.lastUpdated = null;
    this.skeletonRows = [0, 1, 2, 3, 4];
    this.expandedModules = /* @__PURE__ */ new Set();
    this.showAllModules = /* @__PURE__ */ new Set();
    this.searchInput = new Subject();
    this.destroyRef = inject(DestroyRef);
    this.cdr = inject(ChangeDetectorRef);
    this.windowInteractionService = inject(WindowInteractionService);
    this.previewLimit = PREVIEW_LIMIT;
    this.viewDestroyed = false;
    this.destroyRef.onDestroy(() => {
      this.viewDestroyed = true;
      this.windowInteractionService.resetConfig();
    });
    this.searchInput.pipe(debounceTime(180), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.applyFilter();
      this.detectChanges();
    });
  }
  ngOnInit() {
    this.windowInteractionService.updateConfig({
      showSearch: false,
      showRefresh: true,
      showExport: false,
      primaryButtons: [
        { label: "Sync permissions", icon: "sync", actionId: "sync-routes" }
      ]
    });
    this.windowInteractionService.action$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((action) => {
      if (action === "refresh")
        this.loadFunctions();
    });
    this.windowInteractionService.customAction$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((actionId) => {
      if (actionId === "sync-routes")
        this.syncPermissions();
    });
    this.loadFunctions();
  }
  loadFunctions() {
    if (this.loading || this.refreshing)
      return;
    if (this.functions.length)
      this.refreshing = true;
    else
      this.loading = true;
    this.errorMessage = "";
    this.syncMessage = "";
    this.detectChanges();
    this.accessControlService.getSystemRoutes().pipe(timeout(6e4), takeUntilDestroyed(this.destroyRef), finalize(() => {
      this.loading = false;
      this.refreshing = false;
      this.detectChanges();
    })).subscribe({
      next: (functions) => {
        this.functions = functions ?? [];
        this.lastUpdated = /* @__PURE__ */ new Date();
        this.applyFilter();
        this.detectChanges();
      },
      error: (err) => {
        this.errorMessage = this.loadErrorText(err);
        this.detectChanges();
      }
    });
  }
  loadErrorText(err) {
    const status = err?.status;
    if (err?.name === "TimeoutError")
      return "Discovery is taking too long. The backend may be starting up \xE2\u20AC\u201D please retry.";
    if (status === 0)
      return "Cannot reach backend. Check the connection banner below and retry.";
    if (status === 401)
      return "Session expired. Please log in again.";
    if (status === 403)
      return "Access denied. An administrator role is required.";
    if (status === 404)
      return "Endpoint not found. Is the backend up to date?";
    if (typeof status === "number" && status >= 500)
      return "Backend error. Check the server log and retry.";
    return "Failed to load the system routes. Please try again.";
  }
  /** Provisions modules and routes from the live API surface. */
  syncPermissions() {
    if (this.syncing)
      return;
    this.syncing = true;
    this.errorMessage = "";
    this.syncMessage = "";
    this.detectChanges();
    this.accessControlService.syncModulePermissions().pipe(timeout(12e4), takeUntilDestroyed(this.destroyRef), finalize(() => {
      this.syncing = false;
      this.detectChanges();
    })).subscribe({
      next: (result) => {
        this.syncMessage = `Synced ${result.modules} modules and ${result.routes} new routes. ${result.skipped} routes already present. Assign routes to groups in User Groups.`;
        this.detectChanges();
      },
      error: (err) => {
        this.errorMessage = this.loadErrorText(err);
        this.detectChanges();
      }
    });
  }
  onSearchChange(value) {
    this.search = value;
    this.searchInput.next(value);
  }
  clearSearch() {
    this.search = "";
    this.searchInput.next("");
    this.applyFilter();
    this.detectChanges();
  }
  detectChanges() {
    if (this.viewDestroyed)
      return;
    this.cdr.markForCheck();
    this.cdr.detectChanges();
  }
  applyFilter() {
    const query = this.search.trim().toLowerCase();
    const matchingFunctions = query ? this.functions.filter((fn) => fn.module.toLowerCase().includes(query) || fn.path.toLowerCase().includes(query) || fn.method.toLowerCase().includes(query) || fn.name.toLowerCase().includes(query)) : this.functions;
    const byModule = /* @__PURE__ */ new Map();
    for (const fn of matchingFunctions) {
      const moduleFunctions = byModule.get(fn.module) ?? [];
      moduleFunctions.push(fn);
      byModule.set(fn.module, moduleFunctions);
    }
    this.filteredModules = [...byModule.entries()].sort(([first], [second]) => first.localeCompare(second)).map(([name, moduleFunctions]) => ({
      name,
      functions: moduleFunctions,
      visible: this.showAllModules.has(name) ? moduleFunctions : moduleFunctions.slice(0, this.previewLimit),
      methods: this.summarizeMethods(moduleFunctions)
    }));
    this.filteredFunctionCount = matchingFunctions.length;
  }
  displayFunctionName(fn) {
    return this.humanize(fn.functionName || fn.name);
  }
  humanize(value) {
    return (value || "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim().replace(/^./, (first) => first.toUpperCase());
  }
  summarizeMethods(functions) {
    const counts = /* @__PURE__ */ new Map();
    for (const fn of functions) {
      counts.set(fn.method, (counts.get(fn.method) ?? 0) + 1);
    }
    return [...counts.keys()].sort((first, second) => {
      const firstIndex = METHOD_ORDER.indexOf(first);
      const secondIndex = METHOD_ORDER.indexOf(second);
      const rank = (firstIndex === -1 ? METHOD_ORDER.length : firstIndex) - (secondIndex === -1 ? METHOD_ORDER.length : secondIndex);
      return rank || first.localeCompare(second);
    }).map((method) => ({ method, count: counts.get(method) ?? 0 }));
  }
  get updatedLabel() {
    if (this.loading)
      return "Discovering live API";
    if (!this.lastUpdated)
      return this.errorMessage ? "Discovery failed" : "Awaiting first discovery";
    const time = this.lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return `Updated ${time}`;
  }
  toggleModule(name) {
    if (this.expandedModules.has(name))
      this.expandedModules.delete(name);
    else
      this.expandedModules.add(name);
    this.detectChanges();
  }
  isCollapsed(name) {
    if (this.search.trim())
      return false;
    return !this.expandedModules.has(name);
  }
  expandAllModules() {
    this.filteredModules.forEach((module) => this.expandedModules.add(module.name));
    this.detectChanges();
  }
  collapseAllModules() {
    this.expandedModules.clear();
    this.detectChanges();
  }
  showAllFunctions(module) {
    module.visible = module.functions;
    this.showAllModules.add(module.name);
    this.detectChanges();
  }
  hiddenCount(module) {
    return module.functions.length - module.visible.length;
  }
  trackModule(_index, module) {
    return module.name;
  }
  trackFunction(_index, fn) {
    return `${fn.method}:${fn.path}:${fn.name}`;
  }
};
_PermissionMatrixComponent.\u0275fac = function PermissionMatrixComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PermissionMatrixComponent)(\u0275\u0275directiveInject(AccessControlService));
};
_PermissionMatrixComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PermissionMatrixComponent, selectors: [["app-permission-matrix"]], decls: 49, vars: 13, consts: [[1, "pm-page"], ["aria-label", "Permission matrix summary", 1, "pm-stats"], [1, "pm-stat"], ["aria-hidden", "true", 1, "pm-stat__icon"], [1, "material-icons"], ["aria-hidden", "true", 1, "pm-stat__icon", "pm-stat__icon--route"], ["aria-hidden", "true", 1, "pm-stat__icon", "pm-stat__icon--live"], [1, "pm-toolbar"], [1, "pm-search"], ["aria-hidden", "true", 1, "material-icons"], ["type", "search", "placeholder", "Search modules, routes, methods or names", "aria-label", "Search permission routes", 3, "ngModelChange", "ngModel"], ["type", "button", "class", "pm-search__clear", "aria-label", "Clear search", 3, "click", 4, "ngIf"], [1, "pm-toolbar__actions"], ["type", "button", 1, "pm-chip-btn", 3, "click"], ["class", "pm-banner pm-banner--error", "role", "alert", 4, "ngIf"], ["class", "pm-banner pm-banner--success", "role", "status", 4, "ngIf"], ["class", "pm-skeleton-grid", "aria-live", "polite", 4, "ngIf"], ["class", "pm-empty", 4, "ngIf"], ["class", "pm-modules", 4, "ngIf"], ["type", "button", "aria-label", "Clear search", 1, "pm-search__clear", 3, "click"], ["role", "alert", 1, "pm-banner", "pm-banner--error"], [1, "pm-banner__text"], ["type", "button", 1, "pm-banner__action", 3, "click", "disabled"], ["role", "status", 1, "pm-banner", "pm-banner--success"], ["type", "button", "aria-label", "Dismiss", 1, "pm-banner__close", 3, "click"], ["aria-live", "polite", 1, "pm-skeleton-grid"], ["class", "pm-skeleton-card", 4, "ngFor", "ngForOf"], [1, "pm-loading-caption"], [1, "pm-skeleton-card"], [1, "pm-skeleton", "pm-skeleton--icon"], [1, "pm-skeleton", "pm-skeleton--title"], [1, "pm-skeleton", "pm-skeleton--pill"], [1, "pm-empty"], ["type", "button", "class", "pm-btn", 3, "click", 4, "ngIf"], ["type", "button", "class", "pm-btn pm-btn--primary", 3, "disabled", "click", 4, "ngIf"], ["type", "button", 1, "pm-btn", 3, "click"], ["type", "button", 1, "pm-btn", "pm-btn--primary", 3, "click", "disabled"], [1, "pm-modules"], ["class", "pm-module", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "pm-module"], ["type", "button", 1, "pm-module__header", 3, "click"], ["aria-hidden", "true", 1, "material-icons", "pm-module__chevron"], ["aria-hidden", "true", 1, "material-icons", "pm-module__folder"], [1, "pm-module__name"], [1, "pm-module__count"], [1, "pm-module__methods"], ["class", "pm-method", 3, "ngClass", 4, "ngFor", "ngForOf"], ["class", "pm-module__body", 4, "ngIf"], [1, "pm-method", 3, "ngClass"], [1, "pm-module__body"], ["class", "pm-fn", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["type", "button", "class", "pm-show-more", 3, "click", 4, "ngIf"], [1, "pm-fn"], [1, "pm-fn__path"], [1, "pm-fn__name", 3, "title"], ["type", "button", 1, "pm-show-more", 3, "click"]], template: function PermissionMatrixComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0)(1, "section", 1)(2, "article", 2)(3, "span", 3)(4, "span", 4);
    \u0275\u0275text(5, "apps");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "Modules");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "article", 2)(12, "span", 5)(13, "span", 4);
    \u0275\u0275text(14, "alt_route");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div")(16, "strong");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "article", 2)(21, "span", 6)(22, "span", 4);
    \u0275\u0275text(23, "bolt");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div")(25, "strong");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(29, "section", 7)(30, "label", 8)(31, "span", 9);
    \u0275\u0275text(32, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "input", 10);
    \u0275\u0275listener("ngModelChange", function PermissionMatrixComponent_Template_input_ngModelChange_33_listener($event) {
      return ctx.onSearchChange($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(34, PermissionMatrixComponent_button_34_Template, 3, 0, "button", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 12)(36, "button", 13);
    \u0275\u0275listener("click", function PermissionMatrixComponent_Template_button_click_36_listener() {
      return ctx.expandAllModules();
    });
    \u0275\u0275elementStart(37, "span", 4);
    \u0275\u0275text(38, "unfold_more");
    \u0275\u0275elementEnd();
    \u0275\u0275text(39, " Expand all ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "button", 13);
    \u0275\u0275listener("click", function PermissionMatrixComponent_Template_button_click_40_listener() {
      return ctx.collapseAllModules();
    });
    \u0275\u0275elementStart(41, "span", 4);
    \u0275\u0275text(42, "unfold_less");
    \u0275\u0275elementEnd();
    \u0275\u0275text(43, " Collapse all ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(44, PermissionMatrixComponent_div_44_Template, 7, 2, "div", 14)(45, PermissionMatrixComponent_div_45_Template, 8, 1, "div", 15)(46, PermissionMatrixComponent_div_46_Template, 4, 1, "div", 16)(47, PermissionMatrixComponent_div_47_Template, 9, 5, "div", 17)(48, PermissionMatrixComponent_section_48_Template, 2, 2, "section", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-busy", ctx.loading);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx.filteredModules.length);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx.filteredFunctionCount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.search ? "Matching routes" : "Routes");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx.loading ? "Discovering" : ctx.errorMessage ? "Unavailable" : "Live");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.updatedLabel);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx.search);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.search);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngIf", ctx.errorMessage);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.syncMessage);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading && !ctx.errorMessage && ctx.filteredModules.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading && ctx.filteredModules.length > 0);
  }
}, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  color: var(--text-primary, #1f2937);\n  font-family:\n    "Segoe UI Variable",\n    "Segoe UI",\n    system-ui,\n    -apple-system,\n    sans-serif;\n}\n.pm-page[_ngcontent-%COMP%] {\n  width: min(100%, 1080px);\n  margin: 0 auto;\n  padding: 6px 2px 48px;\n  box-sizing: border-box;\n}\n.pm-hero[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 24px;\n  flex-wrap: wrap;\n  margin-bottom: 22px;\n}\n.pm-hero__identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  min-width: 0;\n}\n.pm-hero__icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 52px;\n  flex-shrink: 0;\n  border-radius: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #6d28d9 0%,\n      #8b5cf6 55%,\n      #a78bfa 100%);\n  box-shadow: 0 10px 24px rgba(109, 40, 217, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.28);\n}\n.pm-hero__icon[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 26px;\n}\n.pm-hero__copy[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.pm-eyebrow[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 4px;\n  color: #7c3aed;\n  font-size: 10px;\n  font-weight: 750;\n  letter-spacing: 1.6px;\n  text-transform: uppercase;\n}\n.pm-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: clamp(24px, 3vw, 30px);\n  line-height: 1.15;\n  letter-spacing: -0.5px;\n}\n.pm-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  max-width: 640px;\n  color: var(--text-secondary, #6b7280);\n  font-size: 13px;\n  line-height: 1.5;\n}\n.pm-hero__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  padding-top: 4px;\n}\n.pm-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 40px;\n  padding: 0 16px;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.12));\n  border-radius: 10px;\n  background: var(--surface, #fff);\n  color: var(--text-primary, #1f2937);\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 650;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    transform 0.15s ease,\n    box-shadow 0.15s ease,\n    background 0.15s ease,\n    border-color 0.15s ease;\n}\n.pm-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 17px;\n}\n.pm-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-1px);\n  border-color: rgba(124, 58, 237, 0.35);\n  box-shadow: var(--elev-1, 0 2px 8px rgba(15, 23, 42, 0.08));\n}\n.pm-btn[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(0);\n}\n.pm-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.pm-btn--primary[_ngcontent-%COMP%] {\n  border-color: transparent;\n  background:\n    linear-gradient(\n      135deg,\n      #6d28d9,\n      #8b5cf6);\n  color: #fff;\n  box-shadow: 0 6px 16px rgba(109, 40, 217, 0.24);\n}\n.pm-btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: transparent;\n  box-shadow: 0 10px 22px rgba(109, 40, 217, 0.32);\n}\n.pm-stats[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.pm-stat[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n  padding: 14px 16px;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.1));\n  border-radius: 14px;\n  background: var(--surface, #fff);\n  box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.05));\n}\n.pm-stat__icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  border-radius: 12px;\n  background: rgba(124, 58, 237, 0.12);\n  color: #7c3aed;\n}\n.pm-stat__icon--route[_ngcontent-%COMP%] {\n  background: rgba(14, 165, 233, 0.12);\n  color: #0284c7;\n}\n.pm-stat__icon--live[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.12);\n  color: #15803d;\n}\n.pm-stat__icon[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.pm-stat[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.pm-stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--text-primary, #1f2937);\n  font-size: 20px;\n  line-height: 1.1;\n  letter-spacing: -0.3px;\n}\n.pm-stat[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  overflow: hidden;\n  color: var(--text-secondary, #6b7280);\n  font-size: 11.5px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.pm-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 14px;\n}\n.pm-search[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 240px;\n  max-width: 560px;\n  height: 42px;\n  padding: 0 12px;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.12));\n  border-radius: 12px;\n  background: var(--surface, #fff);\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.pm-search[_ngcontent-%COMP%]:focus-within {\n  border-color: #8b5cf6;\n  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.16);\n}\n.pm-search[_ngcontent-%COMP%]    > .material-icons[_ngcontent-%COMP%] {\n  color: var(--text-secondary, #6b7280);\n  font-size: 19px;\n}\n.pm-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  border: 0;\n  outline: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-size: 13px;\n}\n.pm-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-tertiary, #9ca3af);\n}\n.pm-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-webkit-search-cancel-button {\n  -webkit-appearance: none;\n}\n.pm-search__clear[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--text-secondary, #6b7280);\n  cursor: pointer;\n}\n.pm-search__clear[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.06));\n}\n.pm-search__clear[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.pm-toolbar__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.pm-chip-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 34px;\n  padding: 0 12px;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.12));\n  border-radius: 9px;\n  background: transparent;\n  color: var(--text-secondary, #6b7280);\n  font: inherit;\n  font-size: 11.5px;\n  font-weight: 650;\n  cursor: pointer;\n  transition:\n    background 0.15s ease,\n    color 0.15s ease,\n    border-color 0.15s ease;\n}\n.pm-chip-btn[_ngcontent-%COMP%]:hover {\n  border-color: rgba(124, 58, 237, 0.35);\n  background: var(--bg-hover, rgba(0, 0, 0, 0.04));\n  color: var(--text-primary, #1f2937);\n}\n.pm-chip-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.pm-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-bottom: 14px;\n  padding: 12px 14px;\n  border: 1px solid transparent;\n  border-radius: 11px;\n  font-size: 12.5px;\n  line-height: 1.5;\n}\n.pm-banner[_ngcontent-%COMP%]    > .material-icons[_ngcontent-%COMP%] {\n  margin-top: 1px;\n  font-size: 18px;\n}\n.pm-banner__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.pm-banner--error[_ngcontent-%COMP%] {\n  border-color: rgba(239, 68, 68, 0.22);\n  background: rgba(239, 68, 68, 0.08);\n  color: #b91c1c;\n}\n.pm-banner--success[_ngcontent-%COMP%] {\n  border-color: rgba(34, 197, 94, 0.24);\n  background: rgba(34, 197, 94, 0.09);\n  color: #15803d;\n}\n.pm-banner__action[_ngcontent-%COMP%] {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-weight: 750;\n  text-decoration: underline;\n  cursor: pointer;\n}\n.pm-banner__close[_ngcontent-%COMP%] {\n  display: flex;\n  padding: 2px;\n  border: 0;\n  border-radius: 5px;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n}\n.pm-banner__close[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.06);\n}\n.pm-banner__close[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.pm-skeleton-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 12px;\n}\n.pm-skeleton-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.1));\n  border-radius: 14px;\n  background: var(--surface, #fff);\n}\n.pm-skeleton[_ngcontent-%COMP%] {\n  display: inline-block;\n  border-radius: 6px;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(148, 163, 184, 0.16) 25%,\n      rgba(148, 163, 184, 0.32) 37%,\n      rgba(148, 163, 184, 0.16) 63%);\n  background-size: 400% 100%;\n  animation: _ngcontent-%COMP%_pm-shimmer 1.3s ease infinite;\n}\n.pm-skeleton--icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  flex-shrink: 0;\n  border-radius: 10px;\n}\n.pm-skeleton--title[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 12px;\n}\n.pm-skeleton--pill[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 20px;\n  border-radius: 999px;\n}\n.pm-loading-caption[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n  margin: 6px 0 0;\n  color: var(--text-secondary, #6b7280);\n  font-size: 12px;\n  text-align: center;\n}\n@keyframes _ngcontent-%COMP%_pm-shimmer {\n  0% {\n    background-position: 100% 0;\n  }\n  100% {\n    background-position: 0 0;\n  }\n}\n.pm-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  padding: 56px 24px;\n  border: 1px dashed var(--border-color, rgba(15, 23, 42, 0.16));\n  border-radius: 16px;\n  background: var(--surface, #fff);\n  text-align: center;\n}\n.pm-empty[_ngcontent-%COMP%]    > .material-icons[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n  color: #a78bfa;\n  font-size: 42px;\n}\n.pm-empty[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 17px;\n}\n.pm-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 420px;\n  margin: 0 0 14px;\n  color: var(--text-secondary, #6b7280);\n  font-size: 12.5px;\n  line-height: 1.55;\n}\n.pm-modules[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.pm-module[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.1));\n  border-radius: 14px;\n  background: var(--surface, #fff);\n  box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.05));\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.pm-module[_ngcontent-%COMP%]:hover {\n  border-color: rgba(124, 58, 237, 0.28);\n  box-shadow: var(--elev-2, 0 4px 16px rgba(15, 23, 42, 0.07));\n}\n.pm-module__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 13px 16px;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.pm-module__header[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.035));\n}\n.pm-module__header[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #8b5cf6;\n  outline-offset: -2px;\n}\n.pm-module__chevron[_ngcontent-%COMP%] {\n  color: var(--text-secondary, #6b7280);\n  font-size: 20px;\n}\n.pm-module__folder[_ngcontent-%COMP%] {\n  color: #7c3aed;\n  font-size: 19px;\n}\n.pm-module__name[_ngcontent-%COMP%] {\n  overflow: hidden;\n  color: var(--text-primary, #1f2937);\n  font-size: 13.5px;\n  font-weight: 700;\n  letter-spacing: -0.1px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.pm-module__count[_ngcontent-%COMP%] {\n  color: var(--text-secondary, #6b7280);\n  font-size: 11px;\n  white-space: nowrap;\n}\n.pm-module__methods[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 4px;\n  margin-left: auto;\n  flex-wrap: wrap;\n}\n.pm-method[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  padding: 3px 7px;\n  border-radius: 6px;\n  background: rgba(100, 116, 139, 0.12);\n  color: #475569;\n  font-size: 9.5px;\n  font-weight: 750;\n  letter-spacing: 0.4px;\n  line-height: 1.2;\n  white-space: nowrap;\n}\n.pm-method[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  font-weight: 750;\n  opacity: 0.72;\n}\n.pm-method--get[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.12);\n  color: #1d4ed8;\n}\n.pm-method--post[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.12);\n  color: #15803d;\n}\n.pm-method--put[_ngcontent-%COMP%], \n.pm-method--patch[_ngcontent-%COMP%] {\n  background: rgba(217, 119, 6, 0.13);\n  color: #b45309;\n}\n.pm-method--delete[_ngcontent-%COMP%] {\n  background: rgba(220, 38, 38, 0.11);\n  color: #b91c1c;\n}\n.pm-method--any[_ngcontent-%COMP%] {\n  background: rgba(100, 116, 139, 0.14);\n  color: #475569;\n}\n.pm-module__body[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--border-color, rgba(15, 23, 42, 0.08));\n  animation: _ngcontent-%COMP%_pm-reveal 0.18s ease;\n}\n.pm-fn[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 62px minmax(0, 1fr) minmax(110px, 200px);\n  align-items: center;\n  gap: 12px;\n  padding: 9px 16px 9px 46px;\n  border-bottom: 1px solid var(--border-color, rgba(15, 23, 42, 0.06));\n  transition: background 0.12s ease;\n}\n.pm-fn[_ngcontent-%COMP%]:last-of-type {\n  border-bottom: 0;\n}\n.pm-fn[_ngcontent-%COMP%]:hover {\n  background: rgba(124, 58, 237, 0.045);\n}\n.pm-fn[_ngcontent-%COMP%]   .pm-method[_ngcontent-%COMP%] {\n  justify-self: start;\n  min-width: 50px;\n}\n.pm-fn__path[_ngcontent-%COMP%] {\n  overflow-wrap: anywhere;\n  color: var(--text-primary, #1f2937);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Consolas,\n    monospace;\n  font-size: 11.5px;\n}\n.pm-fn__name[_ngcontent-%COMP%] {\n  overflow: hidden;\n  color: var(--text-secondary, #6b7280);\n  font-size: 10.5px;\n  white-space: nowrap;\n  text-align: right;\n  text-overflow: ellipsis;\n}\n.pm-show-more[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  width: 100%;\n  padding: 10px;\n  border: 0;\n  border-top: 1px dashed var(--border-color, rgba(15, 23, 42, 0.12));\n  background: transparent;\n  color: #7c3aed;\n  font: inherit;\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.pm-show-more[_ngcontent-%COMP%]:hover {\n  background: rgba(124, 58, 237, 0.06);\n}\n.pm-show-more[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n@keyframes _ngcontent-%COMP%_pm-reveal {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n.pm-spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_pm-spin 0.9s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_pm-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\nbody.dark-theme[_nghost-%COMP%]   .pm-eyebrow[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-eyebrow[_ngcontent-%COMP%] {\n  color: #c4b5fd;\n}\nbody.dark-theme[_nghost-%COMP%]   .pm-stat__icon[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-stat__icon[_ngcontent-%COMP%] {\n  color: #c4b5fd;\n}\nbody.dark-theme[_nghost-%COMP%]   .pm-stat__icon--route[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-stat__icon--route[_ngcontent-%COMP%] {\n  color: #7dd3fc;\n}\nbody.dark-theme[_nghost-%COMP%]   .pm-stat__icon--live[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-stat__icon--live[_ngcontent-%COMP%] {\n  color: #86efac;\n}\nbody.dark-theme[_nghost-%COMP%]   .pm-method--get[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-method--get[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.18);\n  color: #93c5fd;\n}\nbody.dark-theme[_nghost-%COMP%]   .pm-method--post[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-method--post[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.16);\n  color: #86efac;\n}\nbody.dark-theme[_nghost-%COMP%]   .pm-method--put[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-method--put[_ngcontent-%COMP%], \nbody.dark-theme[_nghost-%COMP%]   .pm-method--patch[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-method--patch[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.16);\n  color: #fcd34d;\n}\nbody.dark-theme[_nghost-%COMP%]   .pm-method--delete[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-method--delete[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.16);\n  color: #fca5a5;\n}\nbody.dark-theme[_nghost-%COMP%]   .pm-method--any[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-method--any[_ngcontent-%COMP%] {\n  background: rgba(148, 163, 184, 0.18);\n  color: #cbd5e1;\n}\nbody.dark-theme[_nghost-%COMP%]   .pm-banner--error[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-banner--error[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\nbody.dark-theme[_nghost-%COMP%]   .pm-banner--success[_ngcontent-%COMP%], body.dark-theme   [_nghost-%COMP%]   .pm-banner--success[_ngcontent-%COMP%] {\n  color: #86efac;\n}\n@media (max-width: 760px) {\n  .pm-hero[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .pm-hero__actions[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .pm-stats[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .pm-toolbar[_ngcontent-%COMP%] {\n    align-items: stretch;\n  }\n  .pm-search[_ngcontent-%COMP%] {\n    max-width: none;\n  }\n  .pm-module__methods[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .pm-fn[_ngcontent-%COMP%] {\n    grid-template-columns: 62px minmax(0, 1fr);\n    padding-left: 16px;\n  }\n  .pm-fn__name[_ngcontent-%COMP%] {\n    grid-column: 2;\n    text-align: left;\n  }\n}\n@media (max-width: 520px) {\n  .pm-module__count[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .pm-hero__actions[_ngcontent-%COMP%]   .pm-btn[_ngcontent-%COMP%] {\n    flex: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .pm-module__body[_ngcontent-%COMP%], \n   .pm-skeleton[_ngcontent-%COMP%], \n   .pm-spin[_ngcontent-%COMP%] {\n    animation: none;\n  }\n  .pm-btn[_ngcontent-%COMP%], \n   .pm-module[_ngcontent-%COMP%], \n   .pm-fn[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=permission-matrix.component.css.map */'] });
var PermissionMatrixComponent = _PermissionMatrixComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PermissionMatrixComponent, [{
    type: Component,
    args: [{ selector: "app-permission-matrix", standalone: true, imports: [CommonModule, FormsModule], template: `
    <main class="pm-page" [attr.aria-busy]="loading">

        <section class="pm-stats" aria-label="Permission matrix summary">
            <article class="pm-stat">
                <span class="pm-stat__icon" aria-hidden="true"><span class="material-icons">apps</span></span>
                <div>
                    <strong>{{ filteredModules.length }}</strong>
                    <span>Modules</span>
                </div>
            </article>
            <article class="pm-stat">
                <span class="pm-stat__icon pm-stat__icon--route" aria-hidden="true"><span class="material-icons">alt_route</span></span>
                <div>
                    <strong>{{ filteredFunctionCount }}</strong>
                    <span>{{ search ? 'Matching routes' : 'Routes' }}</span>
                </div>
            </article>
            <article class="pm-stat">
                <span class="pm-stat__icon pm-stat__icon--live" aria-hidden="true"><span class="material-icons">bolt</span></span>
                <div>
                    <strong>{{ loading ? 'Discovering' : (errorMessage ? 'Unavailable' : 'Live') }}</strong>
                    <span>{{ updatedLabel }}</span>
                </div>
            </article>
        </section>

        <section class="pm-toolbar">
            <label class="pm-search">
                <span class="material-icons" aria-hidden="true">search</span>
                <input type="search" [ngModel]="search" (ngModelChange)="onSearchChange($event)"
                       placeholder="Search modules, routes, methods or names"
                       aria-label="Search permission routes" />
                <button *ngIf="search" type="button" class="pm-search__clear" (click)="clearSearch()"
                        aria-label="Clear search">
                    <span class="material-icons">close</span>
                </button>
            </label>
            <div class="pm-toolbar__actions">
                <button type="button" class="pm-chip-btn" (click)="expandAllModules()">
                    <span class="material-icons">unfold_more</span>
                    Expand all
                </button>
                <button type="button" class="pm-chip-btn" (click)="collapseAllModules()">
                    <span class="material-icons">unfold_less</span>
                    Collapse all
                </button>
            </div>
        </section>

        <div *ngIf="errorMessage" class="pm-banner pm-banner--error" role="alert">
            <span class="material-icons">error_outline</span>
            <span class="pm-banner__text">{{ errorMessage }}</span>
            <button type="button" class="pm-banner__action" (click)="loadFunctions()" [disabled]="loading">Retry</button>
        </div>

        <div *ngIf="syncMessage" class="pm-banner pm-banner--success" role="status">
            <span class="material-icons">check_circle</span>
            <span class="pm-banner__text">{{ syncMessage }}</span>
            <button type="button" class="pm-banner__close" (click)="syncMessage = ''" aria-label="Dismiss">
                <span class="material-icons">close</span>
            </button>
        </div>

        <div *ngIf="loading" class="pm-skeleton-grid" aria-live="polite">
            <div *ngFor="let row of skeletonRows" class="pm-skeleton-card">
                <span class="pm-skeleton pm-skeleton--icon"></span>
                <span class="pm-skeleton pm-skeleton--title"></span>
                <span class="pm-skeleton pm-skeleton--pill"></span>
            </div>
            <p class="pm-loading-caption">Loading the route catalogue...</p>
        </div>

        <div *ngIf="!loading && !errorMessage && filteredModules.length === 0" class="pm-empty">
            <span class="material-icons" aria-hidden="true">{{ search ? 'search_off' : 'inventory_2' }}</span>
            <h2>{{ search ? 'No matches found' : 'No routes discovered' }}</h2>
            <p>{{ search
                ? 'Try a different module, route, HTTP method or route name.'
                : 'Sync permissions to mirror the live API surface into this catalogue.' }}</p>
            <button *ngIf="search" type="button" class="pm-btn" (click)="clearSearch()">Clear search</button>
            <button *ngIf="!search" type="button" class="pm-btn pm-btn--primary" (click)="syncPermissions()"
                    [disabled]="syncing">
                <span class="material-icons" [class.pm-spin]="syncing">sync</span>
                <span>{{ syncing ? 'Syncing\xE2\u20AC\xA6' : 'Sync permissions' }}</span>
            </button>
        </div>

        <section class="pm-modules" *ngIf="!loading && filteredModules.length > 0">
            <article class="pm-module" *ngFor="let module of filteredModules; trackBy: trackModule">
                <button type="button" class="pm-module__header" (click)="toggleModule(module.name)"
                        [attr.aria-expanded]="!isCollapsed(module.name)">
                    <span class="material-icons pm-module__chevron" aria-hidden="true">
                        {{ isCollapsed(module.name) ? 'chevron_right' : 'expand_more' }}
                    </span>
                    <span class="material-icons pm-module__folder" aria-hidden="true">folder_open</span>
                    <span class="pm-module__name">{{ module.name }}</span>
                    <span class="pm-module__count">{{ module.functions.length }} {{ module.functions.length === 1 ? 'route' : 'routes' }}</span>
                    <span class="pm-module__methods">
                        <span *ngFor="let item of module.methods" class="pm-method"
                              [ngClass]="'pm-method--' + item.method.toLowerCase()">
                            {{ item.method }} <b>{{ item.count }}</b>
                        </span>
                    </span>
                </button>

                <div class="pm-module__body" *ngIf="!isCollapsed(module.name)">
                    <div class="pm-fn" *ngFor="let fn of module.visible; trackBy: trackFunction">
                        <span class="pm-method" [ngClass]="'pm-method--' + fn.method.toLowerCase()">{{ fn.method }}</span>
                        <code class="pm-fn__path">{{ fn.path }}</code>
                        <span class="pm-fn__name" [title]="fn.functionName || fn.name">{{ displayFunctionName(fn) }}</span>
                    </div>
                    <button *ngIf="hiddenCount(module) > 0" type="button" class="pm-show-more"
                            (click)="showAllFunctions(module)">
                        <span class="material-icons">expand_more</span>
                        Show all {{ module.functions.length }} routes
                    </button>
                </div>
            </article>
        </section>
    </main>
    `, styles: ['/* angular:styles/component:scss;e2db98d49fb6f64c89bb17106ea2ec664538907c479d5f85173fc8f331ebc7b4;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/modules/system-admin/user-management/components/permission-matrix/permission-matrix.component.ts */\n:host {\n  display: block;\n  color: var(--text-primary, #1f2937);\n  font-family:\n    "Segoe UI Variable",\n    "Segoe UI",\n    system-ui,\n    -apple-system,\n    sans-serif;\n}\n.pm-page {\n  width: min(100%, 1080px);\n  margin: 0 auto;\n  padding: 6px 2px 48px;\n  box-sizing: border-box;\n}\n.pm-hero {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 24px;\n  flex-wrap: wrap;\n  margin-bottom: 22px;\n}\n.pm-hero__identity {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  min-width: 0;\n}\n.pm-hero__icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 52px;\n  flex-shrink: 0;\n  border-radius: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #6d28d9 0%,\n      #8b5cf6 55%,\n      #a78bfa 100%);\n  box-shadow: 0 10px 24px rgba(109, 40, 217, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.28);\n}\n.pm-hero__icon .material-icons {\n  color: #fff;\n  font-size: 26px;\n}\n.pm-hero__copy {\n  min-width: 0;\n}\n.pm-eyebrow {\n  display: block;\n  margin-bottom: 4px;\n  color: #7c3aed;\n  font-size: 10px;\n  font-weight: 750;\n  letter-spacing: 1.6px;\n  text-transform: uppercase;\n}\n.pm-hero h1 {\n  margin: 0;\n  font-size: clamp(24px, 3vw, 30px);\n  line-height: 1.15;\n  letter-spacing: -0.5px;\n}\n.pm-hero p {\n  margin: 6px 0 0;\n  max-width: 640px;\n  color: var(--text-secondary, #6b7280);\n  font-size: 13px;\n  line-height: 1.5;\n}\n.pm-hero__actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  padding-top: 4px;\n}\n.pm-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 40px;\n  padding: 0 16px;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.12));\n  border-radius: 10px;\n  background: var(--surface, #fff);\n  color: var(--text-primary, #1f2937);\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 650;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    transform 0.15s ease,\n    box-shadow 0.15s ease,\n    background 0.15s ease,\n    border-color 0.15s ease;\n}\n.pm-btn .material-icons {\n  font-size: 17px;\n}\n.pm-btn:hover:not(:disabled) {\n  transform: translateY(-1px);\n  border-color: rgba(124, 58, 237, 0.35);\n  box-shadow: var(--elev-1, 0 2px 8px rgba(15, 23, 42, 0.08));\n}\n.pm-btn:active:not(:disabled) {\n  transform: translateY(0);\n}\n.pm-btn:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.pm-btn--primary {\n  border-color: transparent;\n  background:\n    linear-gradient(\n      135deg,\n      #6d28d9,\n      #8b5cf6);\n  color: #fff;\n  box-shadow: 0 6px 16px rgba(109, 40, 217, 0.24);\n}\n.pm-btn--primary:hover:not(:disabled) {\n  border-color: transparent;\n  box-shadow: 0 10px 22px rgba(109, 40, 217, 0.32);\n}\n.pm-stats {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.pm-stat {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n  padding: 14px 16px;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.1));\n  border-radius: 14px;\n  background: var(--surface, #fff);\n  box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.05));\n}\n.pm-stat__icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  border-radius: 12px;\n  background: rgba(124, 58, 237, 0.12);\n  color: #7c3aed;\n}\n.pm-stat__icon--route {\n  background: rgba(14, 165, 233, 0.12);\n  color: #0284c7;\n}\n.pm-stat__icon--live {\n  background: rgba(22, 163, 74, 0.12);\n  color: #15803d;\n}\n.pm-stat__icon .material-icons {\n  font-size: 20px;\n}\n.pm-stat div {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.pm-stat strong {\n  color: var(--text-primary, #1f2937);\n  font-size: 20px;\n  line-height: 1.1;\n  letter-spacing: -0.3px;\n}\n.pm-stat div span {\n  margin-top: 2px;\n  overflow: hidden;\n  color: var(--text-secondary, #6b7280);\n  font-size: 11.5px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.pm-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 14px;\n}\n.pm-search {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 240px;\n  max-width: 560px;\n  height: 42px;\n  padding: 0 12px;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.12));\n  border-radius: 12px;\n  background: var(--surface, #fff);\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.pm-search:focus-within {\n  border-color: #8b5cf6;\n  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.16);\n}\n.pm-search > .material-icons {\n  color: var(--text-secondary, #6b7280);\n  font-size: 19px;\n}\n.pm-search input {\n  flex: 1;\n  min-width: 0;\n  border: 0;\n  outline: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-size: 13px;\n}\n.pm-search input::placeholder {\n  color: var(--text-tertiary, #9ca3af);\n}\n.pm-search input::-webkit-search-cancel-button {\n  -webkit-appearance: none;\n}\n.pm-search__clear {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--text-secondary, #6b7280);\n  cursor: pointer;\n}\n.pm-search__clear:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.06));\n}\n.pm-search__clear .material-icons {\n  font-size: 16px;\n}\n.pm-toolbar__actions {\n  display: flex;\n  gap: 8px;\n}\n.pm-chip-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 34px;\n  padding: 0 12px;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.12));\n  border-radius: 9px;\n  background: transparent;\n  color: var(--text-secondary, #6b7280);\n  font: inherit;\n  font-size: 11.5px;\n  font-weight: 650;\n  cursor: pointer;\n  transition:\n    background 0.15s ease,\n    color 0.15s ease,\n    border-color 0.15s ease;\n}\n.pm-chip-btn:hover {\n  border-color: rgba(124, 58, 237, 0.35);\n  background: var(--bg-hover, rgba(0, 0, 0, 0.04));\n  color: var(--text-primary, #1f2937);\n}\n.pm-chip-btn .material-icons {\n  font-size: 16px;\n}\n.pm-banner {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-bottom: 14px;\n  padding: 12px 14px;\n  border: 1px solid transparent;\n  border-radius: 11px;\n  font-size: 12.5px;\n  line-height: 1.5;\n}\n.pm-banner > .material-icons {\n  margin-top: 1px;\n  font-size: 18px;\n}\n.pm-banner__text {\n  flex: 1;\n  min-width: 0;\n}\n.pm-banner--error {\n  border-color: rgba(239, 68, 68, 0.22);\n  background: rgba(239, 68, 68, 0.08);\n  color: #b91c1c;\n}\n.pm-banner--success {\n  border-color: rgba(34, 197, 94, 0.24);\n  background: rgba(34, 197, 94, 0.09);\n  color: #15803d;\n}\n.pm-banner__action {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-weight: 750;\n  text-decoration: underline;\n  cursor: pointer;\n}\n.pm-banner__close {\n  display: flex;\n  padding: 2px;\n  border: 0;\n  border-radius: 5px;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n}\n.pm-banner__close:hover {\n  background: rgba(0, 0, 0, 0.06);\n}\n.pm-banner__close .material-icons {\n  font-size: 16px;\n}\n.pm-skeleton-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 12px;\n}\n.pm-skeleton-card {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.1));\n  border-radius: 14px;\n  background: var(--surface, #fff);\n}\n.pm-skeleton {\n  display: inline-block;\n  border-radius: 6px;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(148, 163, 184, 0.16) 25%,\n      rgba(148, 163, 184, 0.32) 37%,\n      rgba(148, 163, 184, 0.16) 63%);\n  background-size: 400% 100%;\n  animation: pm-shimmer 1.3s ease infinite;\n}\n.pm-skeleton--icon {\n  width: 36px;\n  height: 36px;\n  flex-shrink: 0;\n  border-radius: 10px;\n}\n.pm-skeleton--title {\n  flex: 1;\n  height: 12px;\n}\n.pm-skeleton--pill {\n  width: 56px;\n  height: 20px;\n  border-radius: 999px;\n}\n.pm-loading-caption {\n  grid-column: 1/-1;\n  margin: 6px 0 0;\n  color: var(--text-secondary, #6b7280);\n  font-size: 12px;\n  text-align: center;\n}\n@keyframes pm-shimmer {\n  0% {\n    background-position: 100% 0;\n  }\n  100% {\n    background-position: 0 0;\n  }\n}\n.pm-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  padding: 56px 24px;\n  border: 1px dashed var(--border-color, rgba(15, 23, 42, 0.16));\n  border-radius: 16px;\n  background: var(--surface, #fff);\n  text-align: center;\n}\n.pm-empty > .material-icons {\n  margin-bottom: 8px;\n  color: #a78bfa;\n  font-size: 42px;\n}\n.pm-empty h2 {\n  margin: 0;\n  font-size: 17px;\n}\n.pm-empty p {\n  max-width: 420px;\n  margin: 0 0 14px;\n  color: var(--text-secondary, #6b7280);\n  font-size: 12.5px;\n  line-height: 1.55;\n}\n.pm-modules {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.pm-module {\n  overflow: hidden;\n  border: 1px solid var(--border-color, rgba(15, 23, 42, 0.1));\n  border-radius: 14px;\n  background: var(--surface, #fff);\n  box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.05));\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.pm-module:hover {\n  border-color: rgba(124, 58, 237, 0.28);\n  box-shadow: var(--elev-2, 0 4px 16px rgba(15, 23, 42, 0.07));\n}\n.pm-module__header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 13px 16px;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.pm-module__header:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.035));\n}\n.pm-module__header:focus-visible {\n  outline: 2px solid #8b5cf6;\n  outline-offset: -2px;\n}\n.pm-module__chevron {\n  color: var(--text-secondary, #6b7280);\n  font-size: 20px;\n}\n.pm-module__folder {\n  color: #7c3aed;\n  font-size: 19px;\n}\n.pm-module__name {\n  overflow: hidden;\n  color: var(--text-primary, #1f2937);\n  font-size: 13.5px;\n  font-weight: 700;\n  letter-spacing: -0.1px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.pm-module__count {\n  color: var(--text-secondary, #6b7280);\n  font-size: 11px;\n  white-space: nowrap;\n}\n.pm-module__methods {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 4px;\n  margin-left: auto;\n  flex-wrap: wrap;\n}\n.pm-method {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  padding: 3px 7px;\n  border-radius: 6px;\n  background: rgba(100, 116, 139, 0.12);\n  color: #475569;\n  font-size: 9.5px;\n  font-weight: 750;\n  letter-spacing: 0.4px;\n  line-height: 1.2;\n  white-space: nowrap;\n}\n.pm-method b {\n  font-weight: 750;\n  opacity: 0.72;\n}\n.pm-method--get {\n  background: rgba(37, 99, 235, 0.12);\n  color: #1d4ed8;\n}\n.pm-method--post {\n  background: rgba(22, 163, 74, 0.12);\n  color: #15803d;\n}\n.pm-method--put,\n.pm-method--patch {\n  background: rgba(217, 119, 6, 0.13);\n  color: #b45309;\n}\n.pm-method--delete {\n  background: rgba(220, 38, 38, 0.11);\n  color: #b91c1c;\n}\n.pm-method--any {\n  background: rgba(100, 116, 139, 0.14);\n  color: #475569;\n}\n.pm-module__body {\n  border-top: 1px solid var(--border-color, rgba(15, 23, 42, 0.08));\n  animation: pm-reveal 0.18s ease;\n}\n.pm-fn {\n  display: grid;\n  grid-template-columns: 62px minmax(0, 1fr) minmax(110px, 200px);\n  align-items: center;\n  gap: 12px;\n  padding: 9px 16px 9px 46px;\n  border-bottom: 1px solid var(--border-color, rgba(15, 23, 42, 0.06));\n  transition: background 0.12s ease;\n}\n.pm-fn:last-of-type {\n  border-bottom: 0;\n}\n.pm-fn:hover {\n  background: rgba(124, 58, 237, 0.045);\n}\n.pm-fn .pm-method {\n  justify-self: start;\n  min-width: 50px;\n}\n.pm-fn__path {\n  overflow-wrap: anywhere;\n  color: var(--text-primary, #1f2937);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Consolas,\n    monospace;\n  font-size: 11.5px;\n}\n.pm-fn__name {\n  overflow: hidden;\n  color: var(--text-secondary, #6b7280);\n  font-size: 10.5px;\n  white-space: nowrap;\n  text-align: right;\n  text-overflow: ellipsis;\n}\n.pm-show-more {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  width: 100%;\n  padding: 10px;\n  border: 0;\n  border-top: 1px dashed var(--border-color, rgba(15, 23, 42, 0.12));\n  background: transparent;\n  color: #7c3aed;\n  font: inherit;\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.pm-show-more:hover {\n  background: rgba(124, 58, 237, 0.06);\n}\n.pm-show-more .material-icons {\n  font-size: 16px;\n}\n@keyframes pm-reveal {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n.pm-spin {\n  animation: pm-spin 0.9s linear infinite;\n}\n@keyframes pm-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n:host-context(body.dark-theme) .pm-eyebrow {\n  color: #c4b5fd;\n}\n:host-context(body.dark-theme) .pm-stat__icon {\n  color: #c4b5fd;\n}\n:host-context(body.dark-theme) .pm-stat__icon--route {\n  color: #7dd3fc;\n}\n:host-context(body.dark-theme) .pm-stat__icon--live {\n  color: #86efac;\n}\n:host-context(body.dark-theme) .pm-method--get {\n  background: rgba(59, 130, 246, 0.18);\n  color: #93c5fd;\n}\n:host-context(body.dark-theme) .pm-method--post {\n  background: rgba(34, 197, 94, 0.16);\n  color: #86efac;\n}\n:host-context(body.dark-theme) .pm-method--put,\n:host-context(body.dark-theme) .pm-method--patch {\n  background: rgba(245, 158, 11, 0.16);\n  color: #fcd34d;\n}\n:host-context(body.dark-theme) .pm-method--delete {\n  background: rgba(239, 68, 68, 0.16);\n  color: #fca5a5;\n}\n:host-context(body.dark-theme) .pm-method--any {\n  background: rgba(148, 163, 184, 0.18);\n  color: #cbd5e1;\n}\n:host-context(body.dark-theme) .pm-banner--error {\n  color: #fca5a5;\n}\n:host-context(body.dark-theme) .pm-banner--success {\n  color: #86efac;\n}\n@media (max-width: 760px) {\n  .pm-hero {\n    flex-direction: column;\n  }\n  .pm-hero__actions {\n    width: 100%;\n  }\n  .pm-stats {\n    grid-template-columns: 1fr;\n  }\n  .pm-toolbar {\n    align-items: stretch;\n  }\n  .pm-search {\n    max-width: none;\n  }\n  .pm-module__methods {\n    display: none;\n  }\n  .pm-fn {\n    grid-template-columns: 62px minmax(0, 1fr);\n    padding-left: 16px;\n  }\n  .pm-fn__name {\n    grid-column: 2;\n    text-align: left;\n  }\n}\n@media (max-width: 520px) {\n  .pm-module__count {\n    display: none;\n  }\n  .pm-hero__actions .pm-btn {\n    flex: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .pm-module__body,\n  .pm-skeleton,\n  .pm-spin {\n    animation: none;\n  }\n  .pm-btn,\n  .pm-module,\n  .pm-fn {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=permission-matrix.component.css.map */\n'] }]
  }], () => [{ type: AccessControlService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PermissionMatrixComponent, { className: "PermissionMatrixComponent", filePath: "app/modules/system-admin/user-management/components/permission-matrix/permission-matrix.component.ts", lineNumber: 651 });
})();

export {
  PermissionMatrixComponent
};
//# sourceMappingURL=chunk-QII7UQGE.js.map
