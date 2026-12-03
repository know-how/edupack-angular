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

// src/app/modules/human-resource/services/department/department.service.ts
var _DepartmentService = class _DepartmentService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-departments-pageable",
      create: "create-department",
      update: "update-department",
      findById: "get-department-by-id",
      findAll: "all-departments",
      softDelete: "soft-delete-department",
      delete: "delete-department",
      activate: "activate-department"
    });
  }
};
_DepartmentService.\u0275fac = function DepartmentService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DepartmentService)();
};
_DepartmentService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DepartmentService, factory: _DepartmentService.\u0275fac, providedIn: "root" });
var DepartmentService = _DepartmentService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DepartmentService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  DepartmentService
};
//# sourceMappingURL=chunk-DWVVVYDE.js.map
