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

// src/app/modules/human-resource/services/designation/designation.service.ts
var _DesignationService = class _DesignationService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-designations-pageable",
      create: "create-designation",
      update: "update-designation",
      findById: "get-by-id-designation",
      findAll: "all-designations",
      softDelete: "soft-delete-designation",
      activate: "activate-designation",
      delete: "delete-designation"
    });
  }
};
_DesignationService.\u0275fac = function DesignationService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DesignationService)();
};
_DesignationService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DesignationService, factory: _DesignationService.\u0275fac, providedIn: "root" });
var DesignationService = _DesignationService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DesignationService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/job-vacant/job-vacant.service.ts
var _JobVacantService = class _JobVacantService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/recruitment";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-job-vacancies-pageable",
      create: "create-job-vacant",
      update: "update-job-vacant",
      findById: "get-job-vacant-by-id",
      findAll: "all-job-vacancies",
      softDelete: "soft-delete-vacant",
      delete: "delete-vacant",
      activate: "activate-job-vacant"
    });
  }
};
_JobVacantService.\u0275fac = function JobVacantService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _JobVacantService)();
};
_JobVacantService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _JobVacantService, factory: _JobVacantService.\u0275fac, providedIn: "root" });
var JobVacantService = _JobVacantService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JobVacantService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  DesignationService,
  JobVacantService
};
//# sourceMappingURL=chunk-D2MLZFPM.js.map
