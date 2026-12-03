import {
  environment
} from "./chunk-KR6IUXAB.js";
import {
  HttpClient
} from "./chunk-BJJCOLQ5.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-K6SHDSEK.js";

// src/app/modules/system-admin/user-management/services/user.service.ts
var _UserService = class _UserService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/v1/user`;
  }
  getAllUsers() {
    return this.http.get(`${this.apiUrl}/all-users`);
  }
  getPaginatedUsers(page = 0, size = 10, sort = "username", order = "ASC", search = "") {
    const params = { page, size, sort, order };
    if (search)
      params["search"] = search;
    return this.http.get(`${this.apiUrl}/v1/users`, { params });
  }
  activateUser(userId, status) {
    return this.http.patch(`${this.apiUrl}/activate-user/${userId}?status=${status}`, {});
  }
  updateUser(userId, command) {
    return this.http.put(`${this.apiUrl}/update-user/${userId}`, command);
  }
  getProvisionCandidates() {
    return this.http.get(`${environment.apiUrl}/v1/hr/get-all-employees`);
  }
  getStudentProvisionCandidates() {
    return this.http.get(`${environment.apiUrl}/v1/admission/admission-student`, {
      params: { page: 0, size: 500, sort: "lastname,asc" }
    });
  }
  lock(userId) {
    return this.http.patch(`${this.apiUrl}/lock-user/${userId}`, {});
  }
  unlock(userId) {
    return this.http.patch(`${this.apiUrl}/unlock-user/${userId}`, {});
  }
  adminResetPassword(userId, password) {
    return this.http.put(`${this.apiUrl}/update-user/${userId}`, { password, confirmPassword: password });
  }
  resetToDefault(userId) {
    return this.http.patch(`${this.apiUrl}/reset-default/${userId}`, {});
  }
  provisionUser(command) {
    return this.http.post(`${this.apiUrl}/create-user`, command);
  }
};
_UserService.\u0275fac = function UserService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _UserService)(\u0275\u0275inject(HttpClient));
};
_UserService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserService, factory: _UserService.\u0275fac, providedIn: "root" });
var UserService = _UserService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  UserService
};
//# sourceMappingURL=chunk-6XCACLT4.js.map
