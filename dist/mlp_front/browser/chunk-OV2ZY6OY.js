import {
  IS_PUBLIC
} from "./chunk-3XTJNT34.js";
import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  HttpContext
} from "./chunk-BJJCOLQ5.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/parameters/services/holiday.service.ts
var _HolidayService = class _HolidayService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/parameters/holidays-definition";
    this.PUBLIC_CONTEXT = { context: new HttpContext().set(IS_PUBLIC, true) };
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      getPage: "all-pageable",
      findAll: "all-holiday-definitions",
      findById: "get-by-id",
      create: "save",
      update: "update",
      // Assuming update follows standard or needs to be mapped if it exists
      activate: "activate",
      delete: "delete",
      softDelete: "soft-delete"
    });
  }
  findAll() {
    return this.http.get(this.getUrl(this.actions.findAll), this.PUBLIC_CONTEXT);
  }
  // Override save to match the create method name if needed, or update component aliases
  save(holiday) {
    return this.create(holiday);
  }
};
_HolidayService.\u0275fac = function HolidayService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HolidayService)();
};
_HolidayService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HolidayService, factory: _HolidayService.\u0275fac, providedIn: "root" });
var HolidayService = _HolidayService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HolidayService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  HolidayService
};
//# sourceMappingURL=chunk-OV2ZY6OY.js.map
