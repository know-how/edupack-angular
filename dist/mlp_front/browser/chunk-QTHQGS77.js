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

// src/app/modules/curriculum/services/curriculum-outcome/curriculum-outcome.service.ts
var _CurriculumOutcomeService = class _CurriculumOutcomeService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/v1/curriculum/setup/outcomes";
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
_CurriculumOutcomeService.\u0275fac = function CurriculumOutcomeService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumOutcomeService)();
};
_CurriculumOutcomeService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurriculumOutcomeService, factory: _CurriculumOutcomeService.\u0275fac, providedIn: "root" });
var CurriculumOutcomeService = _CurriculumOutcomeService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumOutcomeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  CurriculumOutcomeService
};
//# sourceMappingURL=chunk-QTHQGS77.js.map
