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

// src/app/modules/curriculum/services/curriculum-category/curriculum-category.service.ts
var _CurriculumCategoryService = class _CurriculumCategoryService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/v1/curriculum/setup/categories";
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
_CurriculumCategoryService.\u0275fac = function CurriculumCategoryService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumCategoryService)();
};
_CurriculumCategoryService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurriculumCategoryService, factory: _CurriculumCategoryService.\u0275fac, providedIn: "root" });
var CurriculumCategoryService = _CurriculumCategoryService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumCategoryService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  CurriculumCategoryService
};
//# sourceMappingURL=chunk-M3GSYQVM.js.map
