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

// src/app/modules/human-resource/services/leave-type/leave-type.service.ts
var _LeaveTypeService = class _LeaveTypeService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/leave";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-leave-types-pageable",
      create: "create-leave-type",
      update: "update-leave-type",
      findById: "get-leave-type-by-id",
      findAll: "all-leave-type",
      activate: "activate-leave-type",
      delete: "delete-leave-type",
      softDelete: "soft-delete-leave-type"
    });
  }
};
_LeaveTypeService.\u0275fac = function LeaveTypeService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LeaveTypeService)();
};
_LeaveTypeService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LeaveTypeService, factory: _LeaveTypeService.\u0275fac, providedIn: "root" });
var LeaveTypeService = _LeaveTypeService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveTypeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  LeaveTypeService
};
//# sourceMappingURL=chunk-UV7JQ2ML.js.map
