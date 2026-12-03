import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import {
  HttpParams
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

// src/app/modules/human-resource/services/employee/employee.service.ts
var _EmployeeService = class _EmployeeService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "employees/paginated",
      create: "create-employee",
      update: "update",
      findById: "get-employee-by-id",
      findAll: "get-all-employees",
      softDelete: "soft-delete-employee",
      delete: "delete-employee"
      // changeStatus: 'employee', // Assuming this is a specific action for toggling status
      // updateMyAccount: 'my-account',
      // getProfile: 'profile',
    });
  }
  /**
   * Fetches a paginated list of employees with dynamic filters.
   * @param page The page number (0-indexed).
   * @param size The number of items per page.
   * @param filters An object containing filter key-value pairs.
   * Example: { searchQuery: 'john', 'department.name': 'IT' }
   * @param sort An array with the sort field and direction.
   */
  deepFilter(page, size, filters, sort) {
    let params = new HttpParams().set("page", page.toString()).set("size", size.toString());
    if (sort && sort.length === 2) {
      params = params.set("sort", `${sort[0]},${sort[1]}`);
    }
    for (const key in filters) {
      if (filters.hasOwnProperty(key) && filters[key]) {
        params = params.set(key, filters[key]);
      }
    }
    console.log("Final URL with params:", `${environment.apiUrl}${this.endpoint}/all-employees-pageable`, params.toString());
    return this.http.get(`${environment.apiUrl}${this.endpoint}/all-employees-pageable`, { params });
  }
};
_EmployeeService.\u0275fac = function EmployeeService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _EmployeeService)();
};
_EmployeeService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EmployeeService, factory: _EmployeeService.\u0275fac, providedIn: "root" });
var EmployeeService = _EmployeeService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmployeeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  EmployeeService
};
//# sourceMappingURL=chunk-FREN7R2N.js.map
