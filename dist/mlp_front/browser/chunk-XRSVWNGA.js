import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  Injectable,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/services/grade/grade.service.ts
var _GradeService = class _GradeService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-grades-pageable",
      create: "create-grade",
      update: "update-grade",
      findById: "get-by-id-grade",
      findAll: "all-grades",
      softDelete: "soft-delete-grade",
      delete: "delete-grade",
      activate: "activate-grade"
    });
    this._grades = signal(null, ...ngDevMode ? [{ debugName: "_grades" }] : []);
  }
  get grades() {
    return this._grades;
  }
};
_GradeService.\u0275fac = function GradeService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _GradeService)();
};
_GradeService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _GradeService, factory: _GradeService.\u0275fac, providedIn: "root" });
var GradeService = _GradeService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GradeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  GradeService
};
//# sourceMappingURL=chunk-XRSVWNGA.js.map
