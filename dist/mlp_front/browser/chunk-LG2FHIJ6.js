import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵgetInheritedFactory
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/billing/services/billing.service.ts
var _StudentAccountService = class _StudentAccountService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/api/billing/accounts";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all",
      create: "",
      findById: "",
      update: "",
      delete: ""
    });
  }
  byStudent(studentId) {
    return this.http.get(`${environment.apiUrl}${this.endpoint}/student/${studentId}`);
  }
};
_StudentAccountService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275StudentAccountService_BaseFactory;
  return function StudentAccountService_Factory(__ngFactoryType__) {
    return (\u0275StudentAccountService_BaseFactory || (\u0275StudentAccountService_BaseFactory = \u0275\u0275getInheritedFactory(_StudentAccountService)))(__ngFactoryType__ || _StudentAccountService);
  };
})();
_StudentAccountService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StudentAccountService, factory: _StudentAccountService.\u0275fac, providedIn: "root" });
var StudentAccountService = _StudentAccountService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StudentAccountService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var _InvoiceService = class _InvoiceService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/api/billing/invoices";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all",
      create: "",
      findById: "",
      update: "",
      delete: ""
    });
  }
  lines(invoiceId) {
    return this.http.get(`${environment.apiUrl}${this.endpoint}/${invoiceId}/lines`);
  }
  issue(invoiceId, issuedBy) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${invoiceId}/issue`, issuedBy ? { issuedBy } : {});
  }
};
_InvoiceService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275InvoiceService_BaseFactory;
  return function InvoiceService_Factory(__ngFactoryType__) {
    return (\u0275InvoiceService_BaseFactory || (\u0275InvoiceService_BaseFactory = \u0275\u0275getInheritedFactory(_InvoiceService)))(__ngFactoryType__ || _InvoiceService);
  };
})();
_InvoiceService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _InvoiceService, factory: _InvoiceService.\u0275fac, providedIn: "root" });
var InvoiceService = _InvoiceService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InvoiceService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var _CreditNoteService = class _CreditNoteService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/api/billing/credit-notes";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all",
      create: "",
      findById: "",
      delete: ""
    });
  }
  approve(id, approvedBy) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${id}/approve`, approvedBy ? { approvedBy } : {});
  }
  post(id) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${id}/post`, {});
  }
};
_CreditNoteService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275CreditNoteService_BaseFactory;
  return function CreditNoteService_Factory(__ngFactoryType__) {
    return (\u0275CreditNoteService_BaseFactory || (\u0275CreditNoteService_BaseFactory = \u0275\u0275getInheritedFactory(_CreditNoteService)))(__ngFactoryType__ || _CreditNoteService);
  };
})();
_CreditNoteService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CreditNoteService, factory: _CreditNoteService.\u0275fac, providedIn: "root" });
var CreditNoteService = _CreditNoteService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CreditNoteService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var _DebitNoteService = class _DebitNoteService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/api/billing/debit-notes";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all",
      create: "",
      findById: "",
      delete: ""
    });
  }
  approve(id, approvedBy) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${id}/approve`, approvedBy ? { approvedBy } : {});
  }
  post(id) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${id}/post`, {});
  }
};
_DebitNoteService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275DebitNoteService_BaseFactory;
  return function DebitNoteService_Factory(__ngFactoryType__) {
    return (\u0275DebitNoteService_BaseFactory || (\u0275DebitNoteService_BaseFactory = \u0275\u0275getInheritedFactory(_DebitNoteService)))(__ngFactoryType__ || _DebitNoteService);
  };
})();
_DebitNoteService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DebitNoteService, factory: _DebitNoteService.\u0275fac, providedIn: "root" });
var DebitNoteService = _DebitNoteService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DebitNoteService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var _PaymentAllocationService = class _PaymentAllocationService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/api/billing/allocations";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all",
      create: "",
      findById: "",
      delete: ""
    });
  }
};
_PaymentAllocationService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275PaymentAllocationService_BaseFactory;
  return function PaymentAllocationService_Factory(__ngFactoryType__) {
    return (\u0275PaymentAllocationService_BaseFactory || (\u0275PaymentAllocationService_BaseFactory = \u0275\u0275getInheritedFactory(_PaymentAllocationService)))(__ngFactoryType__ || _PaymentAllocationService);
  };
})();
_PaymentAllocationService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PaymentAllocationService, factory: _PaymentAllocationService.\u0275fac, providedIn: "root" });
var PaymentAllocationService = _PaymentAllocationService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentAllocationService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var _BillingRunService = class _BillingRunService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/api/billing/runs";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all",
      create: "",
      findById: "",
      delete: ""
    });
  }
  execute(id) {
    return this.http.post(`${environment.apiUrl}${this.endpoint}/${id}/execute`, {});
  }
};
_BillingRunService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275BillingRunService_BaseFactory;
  return function BillingRunService_Factory(__ngFactoryType__) {
    return (\u0275BillingRunService_BaseFactory || (\u0275BillingRunService_BaseFactory = \u0275\u0275getInheritedFactory(_BillingRunService)))(__ngFactoryType__ || _BillingRunService);
  };
})();
_BillingRunService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BillingRunService, factory: _BillingRunService.\u0275fac, providedIn: "root" });
var BillingRunService = _BillingRunService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BillingRunService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  StudentAccountService,
  InvoiceService,
  CreditNoteService,
  DebitNoteService,
  PaymentAllocationService,
  BillingRunService
};
//# sourceMappingURL=chunk-LG2FHIJ6.js.map
