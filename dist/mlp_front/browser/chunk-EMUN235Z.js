import {
  Injectable,
  of,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-K6SHDSEK.js";

// src/app/modules/procurement/services/procurement.service.ts
var _ProcurementService = class _ProcurementService {
  getDashboardMetrics() {
    return of([
      { title: "Pending Requisitions", value: "12", trend: "+2 this week", icon: "ti-files", color: "primary" },
      { title: "Active Purchase Orders", value: "5", trend: "Value: $15k", icon: "ti-shopping-cart", color: "accent" },
      { title: "Low Stock Alerts", value: "3", trend: "Urgent", icon: "ti-alert", color: "warn" },
      { title: "Total Spend (YTD)", value: "$120k", trend: "+10% vs last year", icon: "ti-wallet", color: "primary" }
    ]);
  }
  getRequisitions() {
    return of([
      { id: 101, title: "Office Supplies", department: "HR", amount: 500, status: "Pending", date: "2025-10-01" },
      { id: 102, title: "Lab Equipment", department: "Science", amount: 12e3, status: "Approved", date: "2025-10-02" },
      { id: 103, title: "IT Peripherals", department: "IT", amount: 250, status: "Rejected", date: "2025-10-03" },
      { id: 104, title: "New Laptops", department: "IT", amount: 4500, status: "Pending", date: "2025-10-05" }
    ]);
  }
  getPurchaseOrders() {
    return of([
      { id: 201, supplier: "Office Depot", date: "2025-09-15", total: 4500, status: "Released" },
      { id: 202, supplier: "Tech Solutions", date: "2025-09-20", total: 12500, status: "Draft" },
      { id: 203, supplier: "Furniture Co", date: "2025-09-25", total: 3200, status: "Released" }
    ]);
  }
};
_ProcurementService.\u0275fac = function ProcurementService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ProcurementService)();
};
_ProcurementService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProcurementService, factory: _ProcurementService.\u0275fac, providedIn: "root" });
var ProcurementService = _ProcurementService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProcurementService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  ProcurementService
};
//# sourceMappingURL=chunk-EMUN235Z.js.map
