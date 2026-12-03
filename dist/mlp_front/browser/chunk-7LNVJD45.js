import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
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

// src/app/modules/receipting/services/receipting.service.ts
var _ReceiptingService = class _ReceiptingService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/api/receipting/receipts";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all",
      create: "capture",
      findById: "",
      delete: ""
    });
  }
  /** Captures a payment as a receipt (auto receipt number, allocation, journal). */
  capture(payload) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/capture`, payload);
  }
  allocations(receiptId) {
    return this.http.get(`${environment.apiUrl}${this.endpoint}/${receiptId}/allocations`);
  }
  cancel(receiptId) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${receiptId}/cancel`, {});
  }
};
_ReceiptingService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275ReceiptingService_BaseFactory;
  return function ReceiptingService_Factory(__ngFactoryType__) {
    return (\u0275ReceiptingService_BaseFactory || (\u0275ReceiptingService_BaseFactory = \u0275\u0275getInheritedFactory(_ReceiptingService)))(__ngFactoryType__ || _ReceiptingService);
  };
})();
_ReceiptingService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReceiptingService, factory: _ReceiptingService.\u0275fac, providedIn: "root" });
var ReceiptingService = _ReceiptingService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReceiptingService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  ReceiptingService
};
//# sourceMappingURL=chunk-7LNVJD45.js.map
