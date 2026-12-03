import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/curriculum/services/curriculum-grading-criteria/grading-criteria.service.ts
var _CurriculumGradingCriteriaService = class _CurriculumGradingCriteriaService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/v1/curriculum/setup/grading-criteria";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "",
      create: "",
      update: "",
      findById: "",
      findAll: "all",
      softDelete: "",
      delete: "hard",
      activate: "activate"
    });
  }
};
_CurriculumGradingCriteriaService.\u0275fac = function CurriculumGradingCriteriaService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumGradingCriteriaService)();
};
_CurriculumGradingCriteriaService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurriculumGradingCriteriaService, factory: _CurriculumGradingCriteriaService.\u0275fac, providedIn: "root" });
var CurriculumGradingCriteriaService = _CurriculumGradingCriteriaService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumGradingCriteriaService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  CurriculumGradingCriteriaService
};
//# sourceMappingURL=chunk-3E2KPMAH.js.map
