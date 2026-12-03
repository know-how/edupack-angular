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

// src/app/modules/human-resource/services/engagement-and-satisfaction/survey-answer-category/survey-answer-category.service.ts
var _SurveyAnswerCategoryService = class _SurveyAnswerCategoryService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/v1/hr/engagement-and-satisfaction";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-answer-categories-pageable",
      create: "create-answer-category",
      update: "update-answer-category",
      findById: "get-answer-category-by-id",
      findAll: "all-answer-category",
      delete: "delete-answer-category",
      softDelete: "soft-delete-answer-category",
      activate: "activate-answer-category"
      // Custom action for activating/deactivating
    });
  }
};
_SurveyAnswerCategoryService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275SurveyAnswerCategoryService_BaseFactory;
  return function SurveyAnswerCategoryService_Factory(__ngFactoryType__) {
    return (\u0275SurveyAnswerCategoryService_BaseFactory || (\u0275SurveyAnswerCategoryService_BaseFactory = \u0275\u0275getInheritedFactory(_SurveyAnswerCategoryService)))(__ngFactoryType__ || _SurveyAnswerCategoryService);
  };
})();
_SurveyAnswerCategoryService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SurveyAnswerCategoryService, factory: _SurveyAnswerCategoryService.\u0275fac, providedIn: "root" });
var SurveyAnswerCategoryService = _SurveyAnswerCategoryService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SurveyAnswerCategoryService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  SurveyAnswerCategoryService
};
//# sourceMappingURL=chunk-BXTCRGU5.js.map
