import {
  WindowService
} from "./chunk-OJZYU3MB.js";
import {
  getModuleConfig
} from "./chunk-E45IPHTM.js";
import {
  Router
} from "./chunk-JQSNJEU4.js";
import {
  Injectable,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/core/workflows/workflow-registry.service.ts
var MODULE_TITLES = {
  "admissions": { title: "Admissions", icon: "person_add" },
  "curriculum": { title: "Academics", icon: "history_edu" },
  "exam-management": { title: "Examinations", icon: "quiz" },
  "exams": { title: "Examinations", icon: "quiz" },
  "financial-management": { title: "Finance", icon: "account_balance_wallet" },
  "financials": { title: "Finance", icon: "account_balance_wallet" },
  "billing": { title: "Billing", icon: "receipt_long" },
  "human-resource": { title: "Human Resources", icon: "groups" },
  "payroll": { title: "Payroll", icon: "payments" },
  "inventory": { title: "Inventory", icon: "inventory_2" },
  "library": { title: "Library", icon: "local_library" },
  "student-portal": { title: "Student Management", icon: "person" },
  "students": { title: "Student Management", icon: "person" },
  "fleet-management": { title: "Fleet", icon: "local_shipping" },
  "fleet": { title: "Fleet", icon: "local_shipping" },
  "file-management": { title: "File Management", icon: "folder_managed" },
  "hostel-management": { title: "Hostel", icon: "night_shelter" },
  "parameters": { title: "Parameters", icon: "tune" },
  "procurement": { title: "Procurement", icon: "shopping_basket" },
  "system-settings": { title: "System Settings", icon: "admin_panel_settings" }
};
var DIAL_STATE_KEY = "edupack.wf.dial-state";
var ACTION_ORDER_KEY = "edupack.wf.action-order";
var INTRO_DISMISSED_KEY = "edupack.wf.intro-dismissed";
var INTRO_STEP_KEY_PREFIX = "edupack.intro.step-";
var _WorkflowRegistryService = class _WorkflowRegistryService {
  constructor(router, windowService) {
    this.router = router;
    this.windowService = windowService;
    this.groups = signal([], ...ngDevMode ? [{ debugName: "groups" }] : []);
    this.preferredOrder = {};
    this.all = this.groups.asReadonly();
    this.screenRequestToken = 0;
    this.introDismissedSignal = signal(this.readIntroDismissed(), ...ngDevMode ? [{ debugName: "introDismissedSignal" }] : []);
    this.introDismissed = this.introDismissedSignal.asReadonly();
    try {
      const raw = localStorage.getItem(ACTION_ORDER_KEY);
      if (raw)
        this.preferredOrder = JSON.parse(raw) ?? {};
    } catch {
      this.preferredOrder = {};
    }
  }
  /**
   * Register (or replace) the workflow group for a module key.
   * A module may call this multiple times; later registrations win for that key.
   */
  register(moduleKey, actions, meta) {
    const known = MODULE_TITLES[moduleKey] ?? { title: moduleKey, icon: "work" };
    const group = {
      moduleKey,
      title: meta?.title ?? known.title,
      icon: meta?.icon ?? known.icon,
      actions
    };
    this.groups.update((existing) => {
      const idx = existing.findIndex((g) => g.moduleKey === moduleKey);
      if (idx === -1)
        return [...existing, group];
      const next = [...existing];
      next[idx] = group;
      return next;
    });
  }
  /** Add actions to an existing group (idempotent by action id), creating it if needed. */
  addActions(moduleKey, actions) {
    this.groups.update((existing) => {
      const idx = existing.findIndex((g) => g.moduleKey === moduleKey);
      if (idx === -1) {
        const known = MODULE_TITLES[moduleKey] ?? { title: moduleKey, icon: "work" };
        return [...existing, {
          moduleKey,
          title: known.title,
          icon: known.icon,
          actions: [...actions]
        }];
      }
      const next = [...existing];
      const merged = [...next[idx].actions];
      for (const action of actions) {
        if (!merged.some((a) => a.id === action.id))
          merged.push(action);
      }
      next[idx] = __spreadProps(__spreadValues({}, next[idx]), { actions: merged });
      return next;
    });
  }
  /** Workflows relevant to a route path (e.g. '/admissions/applications/list'). */
  workflowsForRoute(route) {
    const groups = this.groups();
    if (groups.length === 0)
      return null;
    const segments = route.split("/").filter(Boolean);
    for (let len = segments.length; len >= 1; len--) {
      const key = segments.slice(0, len).join("/");
      const hit = groups.find((g) => g.moduleKey === key);
      if (hit)
        return this.applyPreferredOrder(hit);
    }
    return null;
  }
  /** Re-orders a group's actions according to the user's saved preference (stable: unknown ids keep their registration order). */
  applyPreferredOrder(group) {
    const order = this.preferredOrder[group.moduleKey];
    if (!order || order.length === 0)
      return group;
    const remaining = new Map(group.actions.map((a) => [a.id, a]));
    const reordered = [];
    for (const id of order) {
      const action = remaining.get(id);
      if (action) {
        reordered.push(action);
        remaining.delete(id);
      }
    }
    for (const action of group.actions) {
      if (remaining.has(action.id))
        reordered.push(action);
    }
    return __spreadProps(__spreadValues({}, group), { actions: reordered });
  }
  /**
   * Open a module window from anywhere, optionally landing on a specific screen.
   * `screen` is a menu item route within the module (e.g. '/admissions/applications/list');
   * when the window is already open it is focused and re-targeted to that screen.
   */
  openModule(route, screen) {
    const moduleFolderName = route.replace(/^\//, "");
    const config = getModuleConfig(moduleFolderName);
    const known = MODULE_TITLES[moduleFolderName];
    const hasContent = config.menu && config.menu.length > 0 || config.moduleList && config.moduleList.length > 0 || config.subModuleMenus && Object.keys(config.subModuleMenus).length > 0;
    if (!hasContent) {
      this.router.navigate([route]);
      return;
    }
    const id = `module-${route}`;
    const request = { route: screen ?? "", token: ++this.screenRequestToken };
    const existing = this.windowService.windows().find((w) => w.id === id);
    if (existing) {
      this.windowService.focus(id);
      this.windowService.setWindowInputs(id, { screenRequest: request });
      return;
    }
    import("./chunk-UEV4JJ4E.js").then((c) => {
      this.windowService.open(c.ModuleWindowComponent, {
        id,
        title: known?.title ?? moduleFolderName,
        icon: known?.icon ?? "work",
        width: 900,
        height: 650,
        inputs: {
          baseRoute: route,
          moduleName: known?.title ?? moduleFolderName,
          moduleConfig: { route },
          menuItems: config.menu || [],
          moduleList: config.moduleList || [],
          subModuleMenus: config.subModuleMenus || {},
          initialScreen: screen ?? "",
          screenRequest: request
        }
      });
    });
  }
  /** Swaps two shortcuts within a module's group and persists the new order. */
  swapActions(moduleKey, fromId, toId) {
    if (fromId === toId)
      return;
    const groups = this.groups();
    const idx = groups.findIndex((g) => g.moduleKey === moduleKey);
    if (idx === -1)
      return;
    const actions = [...groups[idx].actions];
    const from = actions.findIndex((a) => a.id === fromId);
    const to = actions.findIndex((a) => a.id === toId);
    if (from === -1 || to === -1)
      return;
    [actions[from], actions[to]] = [actions[to], actions[from]];
    this.groups.update((list) => list.map((g, i) => i === idx ? __spreadProps(__spreadValues({}, g), { actions }) : g));
    this.persistPreferredOrder(moduleKey, actions.map((a) => a.id));
  }
  persistPreferredOrder(moduleKey, ids) {
    this.preferredOrder[moduleKey] = ids;
    try {
      localStorage.setItem(ACTION_ORDER_KEY, JSON.stringify(this.preferredOrder));
    } catch {
    }
  }
  /** Last-opened dial state (open + displayed group), persisted across reloads. */
  loadDialState() {
    try {
      const raw = localStorage.getItem(DIAL_STATE_KEY);
      if (!raw)
        return null;
      const parsed = JSON.parse(raw);
      return { open: !!parsed.open, group: typeof parsed.group === "string" ? parsed.group : null };
    } catch {
      return null;
    }
  }
  saveDialState(state) {
    try {
      localStorage.setItem(DIAL_STATE_KEY, JSON.stringify(state));
    } catch {
    }
  }
  readIntroDismissed() {
    try {
      return localStorage.getItem(INTRO_DISMISSED_KEY) === "1";
    } catch {
      return true;
    }
  }
  /** Whether the one-time FAB intro tooltip has already been dismissed. */
  isIntroDismissed() {
    return this.introDismissedSignal();
  }
  /** Persists the intro dismissal so it never shows again. */
  dismissIntro() {
    this.introDismissedSignal.set(true);
    try {
      localStorage.setItem(INTRO_DISMISSED_KEY, "1");
    } catch {
    }
  }
  /**
   * Re-enables the one-time intro tooltip (e.g. the user turned "Show
   * onboarding hints" back on in the settings panel after dismissing it by
   * accident). Also re-arms every per-step intro (the desktop shell tour) so
   * the full guided tour plays again.
   */
  reEnableIntro() {
    this.introDismissedSignal.set(false);
    try {
      localStorage.removeItem(INTRO_DISMISSED_KEY);
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (key && key.startsWith(INTRO_STEP_KEY_PREFIX)) {
          localStorage.removeItem(key);
        }
      }
    } catch {
    }
  }
  /** Whether a specific one-time intro step (e.g. a shell-tour tooltip) is dismissed. */
  isStepDismissed(stepId) {
    try {
      return localStorage.getItem(`${INTRO_STEP_KEY_PREFIX}${stepId}`) === "1";
    } catch {
      return true;
    }
  }
  /** Persists the dismissal of a specific one-time intro step. */
  dismissStep(stepId) {
    try {
      localStorage.setItem(`${INTRO_STEP_KEY_PREFIX}${stepId}`, "1");
    } catch {
    }
  }
};
_WorkflowRegistryService.\u0275fac = function WorkflowRegistryService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _WorkflowRegistryService)(\u0275\u0275inject(Router), \u0275\u0275inject(WindowService));
};
_WorkflowRegistryService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WorkflowRegistryService, factory: _WorkflowRegistryService.\u0275fac, providedIn: "root" });
var WorkflowRegistryService = _WorkflowRegistryService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowRegistryService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: Router }, { type: WindowService }], null);
})();

export {
  WorkflowRegistryService
};
//# sourceMappingURL=chunk-DGZWDG4A.js.map
