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

// src/app/modules/human-resource/services/leave-type/leave-type-attachment.service.ts
var _LeaveTypeAttachmentService = class _LeaveTypeAttachmentService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/v1/hr/leave";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-leave-attachment-types-pageable",
      create: "create-leave-attachment-type",
      update: "update-leave-attachment-type",
      findById: "get-leave-attachment-type-by-id",
      findAll: "all-leave-attachment-types",
      activate: "activate-leave-attachment-type",
      delete: "delete-leave-attachment-type",
      softDelete: "soft-delete-leave-attachment"
    });
  }
};
_LeaveTypeAttachmentService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275LeaveTypeAttachmentService_BaseFactory;
  return function LeaveTypeAttachmentService_Factory(__ngFactoryType__) {
    return (\u0275LeaveTypeAttachmentService_BaseFactory || (\u0275LeaveTypeAttachmentService_BaseFactory = \u0275\u0275getInheritedFactory(_LeaveTypeAttachmentService)))(__ngFactoryType__ || _LeaveTypeAttachmentService);
  };
})();
_LeaveTypeAttachmentService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LeaveTypeAttachmentService, factory: _LeaveTypeAttachmentService.\u0275fac, providedIn: "root" });
var LeaveTypeAttachmentService = _LeaveTypeAttachmentService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveTypeAttachmentService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  LeaveTypeAttachmentService
};
//# sourceMappingURL=chunk-7WYOIEO7.js.map
