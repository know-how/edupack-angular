import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵgetInheritedFactory
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/services/job-category/job-category.service.ts
var _JobCategoryService = class _JobCategoryService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/v1/hr/recruitment";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-job-categories-pageable",
      create: "create-job-category",
      update: "update-job-category",
      findById: "get-job-category-by-id",
      findAll: "all-job-categories",
      softDelete: "soft-delete-job-category",
      delete: "delete-job-category",
      activate: "activate-job-category"
    });
  }
};
_JobCategoryService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275JobCategoryService_BaseFactory;
  return function JobCategoryService_Factory(__ngFactoryType__) {
    return (\u0275JobCategoryService_BaseFactory || (\u0275JobCategoryService_BaseFactory = \u0275\u0275getInheritedFactory(_JobCategoryService)))(__ngFactoryType__ || _JobCategoryService);
  };
})();
_JobCategoryService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _JobCategoryService, factory: _JobCategoryService.\u0275fac, providedIn: "root" });
var JobCategoryService = _JobCategoryService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JobCategoryService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  JobCategoryService
};
//# sourceMappingURL=chunk-7SSXCBFM.js.map
