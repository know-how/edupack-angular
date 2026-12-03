import {
  BehaviorSubject,
  Injectable,
  Subject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-K6SHDSEK.js";
import {
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/core/layout/services/window-interaction.service.ts
var _WindowInteractionService = class _WindowInteractionService {
  constructor() {
    this.action$ = new Subject();
    this.customAction$ = new Subject();
    this.searchQuery$ = new BehaviorSubject("");
    this.config$ = new BehaviorSubject({
      showSearch: false,
      showRefresh: false,
      showExport: false,
      primaryButtons: []
    });
    this.modalState$ = new BehaviorSubject(null);
  }
  /**
   * Called by the Window Frame when user types
   */
  setSearch(query) {
    this.searchQuery$.next(query);
  }
  /**
   * Called by the Window Frame when user clicks a button
   */
  triggerAction(action) {
    this.action$.next(action);
  }
  triggerCustomAction(actionId) {
    this.customAction$.next(actionId);
  }
  /**
   * Called by the Content (e.g., Table) to configure the Window Frame
   */
  updateConfig(config) {
    this.config$.next(__spreadValues(__spreadValues({}, this.config$.value), config));
  }
  /**
   * Reset config to default (hidden)
   */
  resetConfig() {
    this.config$.next({
      showSearch: false,
      showRefresh: false,
      showExport: false,
      primaryButtons: []
    });
    this.searchQuery$.next("");
    this.closeModal();
  }
  /**
   * Modal Management
   */
  openModal(config) {
    this.modalState$.next(config);
  }
  closeModal() {
    this.modalState$.next(null);
  }
};
_WindowInteractionService.\u0275fac = function WindowInteractionService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _WindowInteractionService)();
};
_WindowInteractionService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WindowInteractionService, factory: _WindowInteractionService.\u0275fac, providedIn: "root" });
var WindowInteractionService = _WindowInteractionService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WindowInteractionService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  WindowInteractionService
};
//# sourceMappingURL=chunk-3QIPOKS5.js.map
