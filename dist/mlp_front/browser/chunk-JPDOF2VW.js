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

// src/app/modules/financials/services/financial-currency/financial-currency.service.ts
var _FinancialCurrencyService = class _FinancialCurrencyService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/financials";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-currencies-pageable",
      create: "create-currency",
      update: "update-currency",
      findById: "get-currency-by-id",
      findAll: "all-currencies",
      softDelete: "soft-delete-currency",
      delete: "permenantly-delete-currency",
      activate: "activate-currency"
    });
  }
};
_FinancialCurrencyService.\u0275fac = function FinancialCurrencyService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FinancialCurrencyService)();
};
_FinancialCurrencyService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FinancialCurrencyService, factory: _FinancialCurrencyService.\u0275fac, providedIn: "root" });
var FinancialCurrencyService = _FinancialCurrencyService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FinancialCurrencyService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  FinancialCurrencyService
};
//# sourceMappingURL=chunk-JPDOF2VW.js.map
