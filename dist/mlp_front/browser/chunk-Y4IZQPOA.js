import {
  environment
} from "./chunk-KR6IUXAB.js";
import {
  HttpClient
} from "./chunk-BJJCOLQ5.js";
import {
  Injectable,
  catchError,
  inject,
  map,
  of,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-K6SHDSEK.js";

// src/app/modules/hostel-management/services/hostel.service.ts
var _HostelService = class _HostelService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiUrl = environment.apiUrl + "/api/v1/hostel";
    this.analyticsUrl = environment.apiUrl + "/api/v1/hostel/analytics";
  }
  getDashboardMetrics() {
    return this.http.get(this.analyticsUrl).pipe(map((data) => [
      { title: "Total Hostels", value: data.totalHostels || 0, icon: "ti-home", color: "primary" },
      { title: "Total Rooms", value: data.totalRooms || 0, icon: "ti-key", color: "accent" },
      { title: "Total Requests", value: data.totalRequests || 0, icon: "ti-files", color: "warn" },
      { title: "Total Allocations", value: data.totalAllocations || 0, icon: "ti-user", color: "primary" }
    ]), catchError((err) => {
      console.error("Frontend: Error fetching dashboard metrics", err);
      return of([
        { title: "Total Hostels", value: "Error", icon: "ti-alert", color: "warn" },
        { title: "Total Rooms", value: "Error", icon: "ti-alert", color: "warn" },
        { title: "Total Requests", value: "Error", icon: "ti-alert", color: "warn" },
        { title: "Total Allocations", value: "Error", icon: "ti-alert", color: "warn" }
      ]);
    }));
  }
  getRequests() {
    return this.http.get(`${this.apiUrl}/all-hostel-request`).pipe(catchError((err) => {
      console.error("Frontend: Error fetching requests", err);
      return of([]);
    }));
  }
  getHistory() {
    return this.http.get(`${this.apiUrl}/all-hostel-history`).pipe(catchError((err) => {
      console.error("Frontend: Error fetching history", err);
      return of([]);
    }));
  }
  getHostels() {
    return this.http.get(`${this.apiUrl}/all-hostel`).pipe(catchError((err) => {
      console.error("Frontend: Error fetching hostels", err);
      return of([]);
    }));
  }
  getCategories() {
    return this.http.get(`${this.apiUrl}/all-hostel-room-category`).pipe(catchError((err) => {
      console.error("Frontend: Error fetching categories", err);
      return of([]);
    }));
  }
  getCategoryPage(page, size, searchQuery, sort) {
    const params = {
      page: page.toString(),
      size: size.toString(),
      searchQuery,
      sort
    };
    return this.http.get(`${this.apiUrl}/all-hostel-room-category-pageable`, { params });
  }
  createCategory(data) {
    return this.http.post(`${this.apiUrl}/create-hostel-room-category-record`, data);
  }
  updateCategory(id, data) {
    return this.http.put(`${this.apiUrl}/update-hostel-room-category/${id}`, data);
  }
  softDeleteCategory(id) {
    return this.http.delete(`${this.apiUrl}/soft-delete-hostel-room-category/${id}`);
  }
  activateOrDeactivateCategory(id, status) {
    return this.http.get(`${this.apiUrl}/activate-hostel-room-category/${id}/${status}`);
  }
};
_HostelService.\u0275fac = function HostelService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HostelService)();
};
_HostelService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HostelService, factory: _HostelService.\u0275fac, providedIn: "root" });
var HostelService = _HostelService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HostelService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  HostelService
};
//# sourceMappingURL=chunk-Y4IZQPOA.js.map
