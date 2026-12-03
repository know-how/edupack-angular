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

// src/app/modules/parameters/services/currency.service.ts
var _CurrencyService = class _CurrencyService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/financials";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      getPage: "all-currencies-pageable",
      findAll: "all-currencies",
      findById: "get-currency-by-id",
      create: "create-currency",
      update: "update-currency",
      activate: "activate-currency",
      delete: "permenantly-delete-currency",
      softDelete: "soft-delete-currency"
    });
  }
};
_CurrencyService.\u0275fac = function CurrencyService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurrencyService)();
};
_CurrencyService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurrencyService, factory: _CurrencyService.\u0275fac, providedIn: "root" });
var CurrencyService = _CurrencyService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurrencyService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  CurrencyService
};
//# sourceMappingURL=chunk-FKWSKNU2.js.map
