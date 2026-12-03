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

// src/app/modules/curriculum/services/curriculum-course/curriculum-course.service.ts
var _CurriculumCourseService = class _CurriculumCourseService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/v1/curriculum/courses";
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
_CurriculumCourseService.\u0275fac = function CurriculumCourseService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumCourseService)();
};
_CurriculumCourseService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurriculumCourseService, factory: _CurriculumCourseService.\u0275fac, providedIn: "root" });
var CurriculumCourseService = _CurriculumCourseService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumCourseService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  CurriculumCourseService
};
//# sourceMappingURL=chunk-U4XYUYKX.js.map
