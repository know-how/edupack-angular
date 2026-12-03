import {
  Injectable,
  computed,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/core/services/window.service.ts
var _WindowService = class _WindowService {
  constructor() {
    this.windowsSigs = signal([], ...ngDevMode ? [{ debugName: "windowsSigs" }] : []);
    this.windows = this.windowsSigs.asReadonly();
    this.activeWindowId = computed(() => {
      const active = this.windowsSigs().find((w) => w.isActive);
      return active ? active.id : null;
    }, ...ngDevMode ? [{ debugName: "activeWindowId" }] : []);
    this.baseZIndex = 100;
    this.STORAGE_KEY = "edupack_windows_state";
    this.MAX_VISIBLE_WINDOWS = 6;
    this.loadWindowState();
  }
  open(component, options = {}) {
    const id = options.id || crypto.randomUUID();
    const existing = this.windowsSigs().find((w) => w.id === id);
    if (existing) {
      this.focus(id);
      return id;
    }
    const width = Math.min(options.width || 800, window.innerWidth - 40);
    const height = Math.min(options.height || 600, window.innerHeight - 80);
    const newWindow = {
      id,
      title: options.title || "Window",
      icon: options.icon || "window_maximize",
      component,
      inputs: options.inputs || {},
      minimizable: options.minimizable ?? true,
      maximizable: options.maximizable ?? true,
      closable: options.closable ?? true,
      width,
      height,
      zIndex: this.getNextZIndex(),
      state: "open",
      isActive: true,
      position: options.position || this.calculateStaggeredPosition(width, height),
      parentId: options.parentId,
      isModal: options.isModal ?? false
    };
    this.windowsSigs.update((windows) => {
      const visible = windows.filter((w) => !w.isModal && w.state !== "minimized" && w.state !== "closing");
      const suspendedId = !newWindow.isModal && visible.length >= this.MAX_VISIBLE_WINDOWS ? visible.filter((w) => !w.isActive).sort((first, second) => first.zIndex - second.zIndex)[0]?.id : void 0;
      let updated = windows.map((w) => {
        if (w.id === suspendedId) {
          return __spreadProps(__spreadValues({}, w), { state: "minimized", isActive: false });
        }
        if (newWindow.isModal && newWindow.parentId) {
          return w.id === newWindow.parentId ? __spreadProps(__spreadValues({}, w), { blockedBy: id, isActive: false }) : __spreadProps(__spreadValues({}, w), { isActive: false });
        }
        return __spreadProps(__spreadValues({}, w), { isActive: false });
      });
      return [...updated, newWindow];
    });
    return id;
  }
  close(id) {
    const window2 = this.windowsSigs().find((w) => w.id === id);
    if (!window2)
      return false;
    if (window2.blockedBy) {
      console.warn(`Cannot close window "${window2.title}" - blocked by child window`);
      this.focus(window2.blockedBy);
      return false;
    }
    const childWindows = this.windowsSigs().filter((w) => w.parentId === id);
    if (childWindows.length > 0 && window2.isModal === false) {
      childWindows.forEach((child) => this.close(child.id));
    }
    this.windowsSigs.update((windows) => windows.map((w) => w.id === id ? __spreadProps(__spreadValues({}, w), { state: "closing", isActive: false }) : w));
    const wasActive = window2.isActive;
    const wasModal = window2.isModal;
    const parentId = window2.parentId;
    setTimeout(() => {
      this.windowsSigs.update((windows) => {
        const filtered = windows.filter((w) => w.id !== id);
        let result = filtered;
        if (wasModal && parentId) {
          result = filtered.map((w) => w.id === parentId ? __spreadProps(__spreadValues({}, w), { blockedBy: void 0, isActive: true, zIndex: this.getNextZIndex() }) : w);
        } else if (wasActive) {
          const next = filtered.reduce((acc, w) => !acc || w.zIndex > acc.zIndex ? w : acc, null);
          if (next) {
            result = filtered.map((w) => w.id === next.id ? __spreadProps(__spreadValues({}, w), { isActive: true }) : w);
          }
        }
        return result;
      });
    }, 190);
    return true;
  }
  /** Updates a window's inputs (re-renders content via the ngComponentOutlet inputs binding). */
  setWindowInputs(id, inputs) {
    this.windowsSigs.update((windows) => windows.map((w) => w.id === id ? __spreadProps(__spreadValues({}, w), { inputs: __spreadValues(__spreadValues({}, w.inputs), inputs) }) : w));
  }
  updatePosition(id, position) {
    const updated = this.windowsSigs().map((w) => w.id === id ? __spreadProps(__spreadValues({}, w), { position }) : w);
    this.windowsSigs.set(updated);
    this.saveWindowState(updated);
  }
  /** Sets a window's full bounds (position + size) — used by snap assist. */
  setBounds(id, bounds) {
    const updated = this.windowsSigs().map((w) => w.id === id ? __spreadProps(__spreadValues({}, w), { position: { x: bounds.x, y: bounds.y }, width: bounds.width, height: bounds.height }) : w);
    this.windowsSigs.set(updated);
    this.saveWindowState(updated);
  }
  /** Snap a window into a layout zone and persist its resulting bounds. */
  setSnap(id, zone, bounds) {
    const updated = this.windowsSigs().map((w) => w.id === id ? __spreadProps(__spreadValues({}, w), { snapZone: zone, state: "open", position: { x: bounds.x, y: bounds.y }, width: bounds.width, height: bounds.height }) : w);
    this.windowsSigs.set(updated);
    this.saveWindowState(updated);
  }
  clearSnap(id, bounds) {
    const updated = this.windowsSigs().map((w) => w.id === id ? __spreadProps(__spreadValues({}, w), { snapZone: void 0, position: { x: bounds.x, y: bounds.y }, width: bounds.width, height: bounds.height }) : w);
    this.windowsSigs.set(updated);
    this.saveWindowState(updated);
  }
  minimize(id) {
    this.windowsSigs.update((windows) => windows.map((w) => w.id === id ? __spreadProps(__spreadValues({}, w), { state: "minimized", isActive: false }) : w));
  }
  maximize(id) {
    this.windowsSigs.update((windows) => windows.map((w) => w.id === id ? __spreadProps(__spreadValues({}, w), { state: "maximized", isActive: true, zIndex: this.getNextZIndex() }) : w));
  }
  restore(id) {
    this.windowsSigs.update((windows) => windows.map((w) => w.id === id ? __spreadProps(__spreadValues({}, w), { state: "open", isActive: true, zIndex: this.getNextZIndex() }) : w));
  }
  focus(id) {
    this.windowsSigs.update((windows) => {
      const target = windows.find((w) => w.id === id);
      if (!target)
        return windows;
      if (target.isActive && target.state !== "minimized" && !target.blockedBy) {
        return windows;
      }
      if (target.blockedBy) {
        const blockingWindow = windows.find((w) => w.id === target.blockedBy);
        if (blockingWindow) {
          return windows.map((w) => {
            if (w.id === target.blockedBy) {
              return __spreadProps(__spreadValues({}, w), { isActive: true, zIndex: this.getNextZIndex() });
            }
            return __spreadProps(__spreadValues({}, w), { isActive: false });
          });
        }
      }
      const newState = target.state === "minimized" ? "open" : target.state;
      return windows.map((w) => {
        if (w.id === id) {
          return __spreadProps(__spreadValues({}, w), { isActive: true, zIndex: this.getNextZIndex(), state: newState });
        }
        return __spreadProps(__spreadValues({}, w), { isActive: false });
      });
    });
  }
  getNextZIndex() {
    const currentMax = Math.max(...this.windowsSigs().map((w) => w.zIndex), this.baseZIndex);
    return currentMax + 1;
  }
  calculateStaggeredPosition(width, height) {
    const openCount = this.windowsSigs().length;
    const step = 30;
    const base = 24;
    const x = base + openCount * step;
    const y = base + openCount * step;
    const maxX = Math.max(0, window.innerWidth - (width || 800) - 10);
    const maxY = Math.max(0, window.innerHeight - (height || 600) - 70);
    return { x: Math.min(x, maxX), y: Math.min(y, maxY) };
  }
  openModal(component, parentId, options = {}) {
    return this.open(component, __spreadProps(__spreadValues({}, options), {
      parentId,
      isModal: true,
      width: options.width || 600,
      height: options.height || 400
    }));
  }
  hasBlockingChildren(id) {
    const window2 = this.windowsSigs().find((w) => w.id === id);
    return !!window2?.blockedBy;
  }
  saveWindowState(windows) {
    try {
      const windowsToSave = windows.map((w) => ({
        id: w.id,
        title: w.title,
        icon: w.icon,
        width: w.width,
        height: w.height,
        position: w.position,
        state: w.state,
        zIndex: w.zIndex,
        isActive: w.isActive,
        parentId: w.parentId,
        isModal: w.isModal,
        blockedBy: w.blockedBy,
        // Store component route/type info for restoration
        componentType: w.inputs?.["moduleName"] || w.title,
        route: w.inputs?.["route"]
      }));
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(windowsToSave));
    } catch (error) {
      console.error("Failed to save window state:", error);
    }
  }
  loadWindowState() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (!saved)
        return;
      const savedWindows = JSON.parse(saved);
      localStorage.removeItem(this.STORAGE_KEY);
    } catch (error) {
      console.error("Failed to load window state:", error);
    }
  }
};
_WindowService.\u0275fac = function WindowService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _WindowService)();
};
_WindowService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WindowService, factory: _WindowService.\u0275fac, providedIn: "root" });
var WindowService = _WindowService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WindowService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  WindowService
};
//# sourceMappingURL=chunk-OJZYU3MB.js.map
