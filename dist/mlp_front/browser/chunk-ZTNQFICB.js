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

// src/app/modules/human-resource/services/section/section.service.ts
var _SectionService = class _SectionService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-sections-pageable",
      create: "create-section",
      update: "update-section",
      findById: "get-by-id-section",
      findAll: "all-sections",
      softDelete: "soft-delete-section",
      delete: "delete-section",
      activate: "activate-section"
    });
  }
};
_SectionService.\u0275fac = function SectionService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SectionService)();
};
_SectionService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SectionService, factory: _SectionService.\u0275fac, providedIn: "root" });
var SectionService = _SectionService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SectionService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  SectionService
};
//# sourceMappingURL=chunk-ZTNQFICB.js.map
