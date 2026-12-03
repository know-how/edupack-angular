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

// src/app/modules/system-admin/user-management/services/access-control.service.ts
var _AccessControlService = class _AccessControlService {
  constructor(http) {
    this.http = http;
    this.baseUrl = `${environment.apiUrl}/v1/access-control`;
    this.groupsUrl = `${environment.apiUrl}/v1/groups`;
  }
  // --- Assigned route catalogue (user-specific; never cached across sessions) ---
  getSystemRoutes() {
    return this.http.get(`${this.baseUrl}/functions`);
  }
  syncModulePermissions() {
    return this.http.post(`${this.baseUrl}/modules/sync`, {});
  }
  // --- Routes grouped by module (group creation) ---
  getRouteCatalogue() {
    return this.http.get(`${this.baseUrl}/routes/tree`);
  }
  // --- Groups ---
  getAllGroups() {
    return this.http.get(`${this.groupsUrl}/all`);
  }
  createGroup(name, routeIds) {
    return this.http.post(`${this.groupsUrl}/create-group`, { name, routeIds });
  }
  updateGroup(id, name, routeIds) {
    return this.http.put(`${this.groupsUrl}/update-group/${id}`, { id, name, routeIds });
  }
  deleteGroup(id) {
    return this.http.delete(`${this.groupsUrl}/delete-group/${id}`);
  }
  getGroupRoutes(groupId) {
    return this.http.get(`${this.groupsUrl}/${groupId}/routes`);
  }
  setGroupRoutes(groupId, routeIds) {
    return this.http.put(`${this.groupsUrl}/${groupId}/routes`, routeIds);
  }
  // --- User assignment ---
  assignUserGroups(userId, groupIds) {
    return this.http.patch(`${this.baseUrl}/assign-user-groups`, { userId, groupIds });
  }
  getUserGroups(userId) {
    return this.http.get(`${this.baseUrl}/user-groups/${userId}`);
  }
};
_AccessControlService.\u0275fac = function AccessControlService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AccessControlService)(\u0275\u0275inject(HttpClient));
};
_AccessControlService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AccessControlService, factory: _AccessControlService.\u0275fac, providedIn: "root" });
var AccessControlService = _AccessControlService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessControlService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  AccessControlService
};
//# sourceMappingURL=chunk-GKEAEXZK.js.map
