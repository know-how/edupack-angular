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

// src/app/modules/human-resource/services/sub-department/sub-department.service.ts
var _SubDepartmentService = class _SubDepartmentService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-sub-departments-pageable",
      create: "create-sub-department",
      update: "update-sub-department",
      findById: "get-by-id-sub-department",
      findAll: "all-sub-department",
      softDelete: "soft-delete-sub-department",
      delete: "delete-sub-department",
      activate: "activate-sub-department"
    });
  }
};
_SubDepartmentService.\u0275fac = function SubDepartmentService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SubDepartmentService)();
};
_SubDepartmentService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SubDepartmentService, factory: _SubDepartmentService.\u0275fac, providedIn: "root" });
var SubDepartmentService = _SubDepartmentService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SubDepartmentService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  SubDepartmentService
};
//# sourceMappingURL=chunk-SN2LTH5A.js.map
