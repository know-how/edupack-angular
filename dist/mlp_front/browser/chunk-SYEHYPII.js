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

// src/app/modules/curriculum/services/curriculum-program/curriculum-program.service.ts
var _CurriculumProgramService = class _CurriculumProgramService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/v1/curriculum/programs";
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
_CurriculumProgramService.\u0275fac = function CurriculumProgramService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumProgramService)();
};
_CurriculumProgramService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurriculumProgramService, factory: _CurriculumProgramService.\u0275fac, providedIn: "root" });
var CurriculumProgramService = _CurriculumProgramService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumProgramService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  CurriculumProgramService
};
//# sourceMappingURL=chunk-SYEHYPII.js.map
