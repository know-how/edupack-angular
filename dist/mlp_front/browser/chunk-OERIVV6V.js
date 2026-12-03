import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import {
  HttpClient
} from "./chunk-BJJCOLQ5.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵgetInheritedFactory
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/fleet-management/services/fleet.service.ts
var _FleetVehicleService = class _FleetVehicleService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/api/fleet/vehicles";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all",
      create: "",
      findById: "",
      update: "",
      delete: ""
    });
  }
  /** Maintenance scheduler: license/insurance expiring within N days. */
  getMaintenanceSchedule(days = 30) {
    return this.http.get(`${environment.apiUrl}${this.endpoint}/maintenance-schedule?days=${days}`);
  }
};
_FleetVehicleService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275FleetVehicleService_BaseFactory;
  return function FleetVehicleService_Factory(__ngFactoryType__) {
    return (\u0275FleetVehicleService_BaseFactory || (\u0275FleetVehicleService_BaseFactory = \u0275\u0275getInheritedFactory(_FleetVehicleService)))(__ngFactoryType__ || _FleetVehicleService);
  };
})();
_FleetVehicleService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FleetVehicleService, factory: _FleetVehicleService.\u0275fac, providedIn: "root" });
var FleetVehicleService = _FleetVehicleService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetVehicleService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var _FleetRequestService = class _FleetRequestService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/api/fleet/requests";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all",
      create: "",
      findById: "",
      update: "",
      delete: ""
    });
  }
  /** REQUESTED -> APPROVED */
  approve(id, comment) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${id}/approve`, { comment });
  }
  /** REQUESTED -> REJECTED */
  reject(id, comment) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${id}/reject`, { comment });
  }
  /** APPROVED -> ASSIGNED (picks an available vehicle + driver) */
  assign(id, decision) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${id}/assign`, decision);
  }
  /** ASSIGNED -> COMPLETED (releases the vehicle back to AVAILABLE) */
  complete(id) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${id}/complete`, {});
  }
  /** REQUESTED / APPROVED -> CANCELLED */
  cancel(id) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${id}/cancel`, {});
  }
};
_FleetRequestService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275FleetRequestService_BaseFactory;
  return function FleetRequestService_Factory(__ngFactoryType__) {
    return (\u0275FleetRequestService_BaseFactory || (\u0275FleetRequestService_BaseFactory = \u0275\u0275getInheritedFactory(_FleetRequestService)))(__ngFactoryType__ || _FleetRequestService);
  };
})();
_FleetRequestService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FleetRequestService, factory: _FleetRequestService.\u0275fac, providedIn: "root" });
var FleetRequestService = _FleetRequestService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetRequestService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var _FleetLogService = class _FleetLogService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/api/fleet/daily-logs";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all",
      create: "",
      findById: "",
      update: "",
      delete: ""
    });
  }
};
_FleetLogService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275FleetLogService_BaseFactory;
  return function FleetLogService_Factory(__ngFactoryType__) {
    return (\u0275FleetLogService_BaseFactory || (\u0275FleetLogService_BaseFactory = \u0275\u0275getInheritedFactory(_FleetLogService)))(__ngFactoryType__ || _FleetLogService);
  };
})();
_FleetLogService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FleetLogService, factory: _FleetLogService.\u0275fac, providedIn: "root" });
var FleetLogService = _FleetLogService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetLogService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var _FleetDashboardService = class _FleetDashboardService {
  constructor() {
    this.http = inject(HttpClient);
    this.endpoint = "/api/fleet/dashboard";
  }
  getStats() {
    return this.http.get(`${environment.apiUrl}${this.endpoint}/stats`);
  }
};
_FleetDashboardService.\u0275fac = function FleetDashboardService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FleetDashboardService)();
};
_FleetDashboardService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FleetDashboardService, factory: _FleetDashboardService.\u0275fac, providedIn: "root" });
var FleetDashboardService = _FleetDashboardService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetDashboardService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  FleetVehicleService,
  FleetRequestService,
  FleetLogService,
  FleetDashboardService
};
//# sourceMappingURL=chunk-OERIVV6V.js.map
