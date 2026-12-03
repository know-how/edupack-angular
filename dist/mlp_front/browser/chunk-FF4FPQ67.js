import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  HttpParams
} from "./chunk-BJJCOLQ5.js";
import {
  Injectable,
  catchError,
  map,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵgetInheritedFactory
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/services/engagement-and-satisfaction/survey/survey.service.ts
var _SurveyService = class _SurveyService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/v1/hr/engagement-and-satisfaction";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-surveys-pageable",
      create: "create-survey",
      update: "update-survey",
      findById: "get-survey-by-id",
      findAll: "all-survey",
      delete: "delete-survey",
      softDelete: "soft-delete-survey",
      activate: "activate-survey"
      // Custom action for activating/deactivating
    });
  }
};
_SurveyService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275SurveyService_BaseFactory;
  return function SurveyService_Factory(__ngFactoryType__) {
    return (\u0275SurveyService_BaseFactory || (\u0275SurveyService_BaseFactory = \u0275\u0275getInheritedFactory(_SurveyService)))(__ngFactoryType__ || _SurveyService);
  };
})();
_SurveyService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SurveyService, factory: _SurveyService.\u0275fac, providedIn: "root" });
var SurveyService = _SurveyService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SurveyService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/modules/human-resource/services/engagement-and-satisfaction/survey-question/survey-question.service.ts
var _SurveyQuestionService = class _SurveyQuestionService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/engagement-and-satisfaction";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-questions-pageable",
      create: "create-question",
      update: "update-question",
      findById: "get-question-by-id",
      findAll: "all-question",
      delete: "delete-question",
      softDelete: "soft-delete-question",
      activate: "activate-question"
      // Custom action for activating/deactivating
    });
  }
  getQuestionsBySection(sectionId) {
    return this.http.get(this.getUrl(`get-section-questions`, sectionId)).pipe(catchError(this.handleError));
  }
  batchDeleteQuestions(questionIds) {
    const url = this.getUrl("batch-delete");
    console.log("Sending POST to delete questions with IDs:", questionIds);
    return this.http.post(url, { ids: questionIds });
  }
  /**
   * CORRECTED: Sends a POST request to save/update multiple questions.
   * Expects an array of question objects and returns the updated array from the server.
   * @param questions The array of question data to save.
   */
  batchSaveOrUpdate(questions) {
    const url = this.getUrl("batch-save-or-update-questions");
    console.log(url);
    console.log(questions);
    return this.http.post(url, questions);
  }
};
_SurveyQuestionService.\u0275fac = function SurveyQuestionService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SurveyQuestionService)();
};
_SurveyQuestionService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SurveyQuestionService, factory: _SurveyQuestionService.\u0275fac, providedIn: "root" });
var SurveyQuestionService = _SurveyQuestionService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SurveyQuestionService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/engagement-and-satisfaction/survey-section/survey-section.service.ts
var _SurveySectionService = class _SurveySectionService extends BaseCrudService {
  constructor() {
    super(...arguments);
    this.endpoint = "/v1/hr/engagement-and-satisfaction";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-engagement-section-pageable",
      create: "create-engagement-section",
      update: "update-engagement-section",
      findById: "get-engagement-section-by-id",
      findAll: "all-engagement-section",
      delete: "delete-engagement-section",
      softDelete: "soft-delete-engagement-section",
      activate: "activate-engagement-section"
      // Custom action for activating/deactivating
    });
  }
  getPage(page, size, searchQuery, sort) {
    let params = new HttpParams().set("page", page.toString()).set("size", size.toString());
    if (searchQuery)
      params = params.set("searchQuery", searchQuery);
    params = params.append("sort", sort.length === 2 ? `${sort[0]},${sort[1]}` : "id,asc");
    return this.http.get(this.getUrl(this.actions.getPage), { params, responseType: "text" }).pipe(map((response) => {
      try {
        if (!response || response.trim() === "") {
          return { content: [], totalElements: 0, totalPages: 0, number: page, size };
        }
        try {
          return JSON.parse(response);
        } catch (e) {
          const sanitized = this.sanitizeCircularJson(response);
          try {
            return JSON.parse(sanitized);
          } catch (sanitizedError) {
            console.warn("SurveySectionService: Sanitized JSON parse also failed. Returning empty.", sanitizedError);
            return { content: [], totalElements: 0, totalPages: 0, number: page, size };
          }
        }
      } catch (e) {
        console.error("SurveySectionService: Critical error in parsing.", e);
        return { content: [], totalElements: 0, totalPages: 0, number: page, size };
      }
    }), catchError(this.handleError));
  }
  /**
   * Helper to remove recursive "section": { ... } structures from the JSON string.
   * This is a client-side fix for a backend Circular Dependency issue.
   */
  sanitizeCircularJson(json) {
    let result = "";
    let i = 0;
    const len = json.length;
    let inString = false;
    let skipMode = false;
    let skipDepth = 0;
    const targetKey = '"section":';
    while (i < len) {
      if (skipMode) {
        const char2 = json[i];
        if (!inString) {
          if (char2 === "{")
            skipDepth++;
          if (char2 === "}")
            skipDepth--;
        }
        if (char2 === '"' && json[i - 1] !== "\\") {
          inString = !inString;
        }
        i++;
        if (skipDepth === 0 && !inString) {
          skipMode = false;
        }
        continue;
      }
      const char = json[i];
      if (char === '"' && (i === 0 || json[i - 1] !== "\\")) {
        inString = !inString;
      }
      if (!inString && json.startsWith(targetKey, i)) {
        let peekIndex = i + targetKey.length;
        while (peekIndex < len && json[peekIndex] <= " ")
          peekIndex++;
        if (peekIndex < len && json[peekIndex] === "{") {
          result += targetKey + "null";
          skipMode = true;
          skipDepth = 1;
          i = peekIndex + 1;
          continue;
        }
      }
      result += char;
      i++;
    }
    return result;
  }
};
_SurveySectionService.\u0275fac = /* @__PURE__ */ (() => {
  let \u0275SurveySectionService_BaseFactory;
  return function SurveySectionService_Factory(__ngFactoryType__) {
    return (\u0275SurveySectionService_BaseFactory || (\u0275SurveySectionService_BaseFactory = \u0275\u0275getInheritedFactory(_SurveySectionService)))(__ngFactoryType__ || _SurveySectionService);
  };
})();
_SurveySectionService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SurveySectionService, factory: _SurveySectionService.\u0275fac, providedIn: "root" });
var SurveySectionService = _SurveySectionService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SurveySectionService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/modules/human-resource/services/payroll-contribution/payroll-contribution.service.ts
var _PayrollContributionService = class _PayrollContributionService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-payroll-contributions-pageable",
      create: "create-contribution",
      update: "update-contribution",
      findById: "get-contribution-by-id",
      findAll: "all-contributions",
      delete: "delete-contribution",
      softDelete: "soft-delete-contribution"
    });
  }
  assignBatchEmployees(batchCommand) {
    return this.http.post(this.getUrl("batch-add-contribution-employees"), batchCommand).pipe(catchError(this.handleError));
  }
  getAssignedEmployees(id) {
    return this.http.get(this.getUrl(`all-contribution-employees-by-component`, id)).pipe(catchError(this.handleError));
  }
  removeBatchEmployees(batchCommand) {
    console.log("contributions batch command:");
    return this.http.post(this.getUrl("batch-remove-contribution-employees"), batchCommand).pipe(catchError(this.handleError));
  }
  getContributionByComponentAndEmployee(componentTypeId, employeeId) {
    return this.http.get(this.getUrl(`get-contribution-by-component-and-employee`, componentTypeId, employeeId)).pipe(catchError(this.handleError));
  }
};
_PayrollContributionService.\u0275fac = function PayrollContributionService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollContributionService)();
};
_PayrollContributionService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollContributionService, factory: _PayrollContributionService.\u0275fac, providedIn: "root" });
var PayrollContributionService = _PayrollContributionService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollContributionService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-contribution-type/payroll-contribution-type.service.ts
var _PayrollContributionTypeService = class _PayrollContributionTypeService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-payroll-contribution-types-pageable",
      create: "create-contribution-type",
      update: "update-contribution-type",
      findById: "get-contribution-type-by-id",
      findAll: "all-contribution-types",
      delete: "delete-contribution-type",
      softDelete: "soft-delete-contribution-type"
    });
  }
};
_PayrollContributionTypeService.\u0275fac = function PayrollContributionTypeService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollContributionTypeService)();
};
_PayrollContributionTypeService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollContributionTypeService, factory: _PayrollContributionTypeService.\u0275fac, providedIn: "root" });
var PayrollContributionTypeService = _PayrollContributionTypeService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollContributionTypeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-deduction-type/payroll-deduction-type.service.ts
var _PayrollDeductionTypeService = class _PayrollDeductionTypeService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-payroll-deduction-types-pageable",
      create: "create-deduction-type",
      update: "update-deduction-type",
      findById: "get-deduction-type-by-id",
      findAll: "all-deduction-types",
      delete: "delete-deduction-type",
      softDelete: "soft-delete-deduction-type"
    });
  }
};
_PayrollDeductionTypeService.\u0275fac = function PayrollDeductionTypeService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollDeductionTypeService)();
};
_PayrollDeductionTypeService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollDeductionTypeService, factory: _PayrollDeductionTypeService.\u0275fac, providedIn: "root" });
var PayrollDeductionTypeService = _PayrollDeductionTypeService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollDeductionTypeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-deduction/payroll-deduction.service.ts
var _PayrollDeductionService = class _PayrollDeductionService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-payroll-deductions-pageable",
      create: "create-deduction",
      update: "update-deduction",
      findById: "get-deduction-by-id",
      findAll: "all-deductions",
      delete: "delete-vacant",
      softDelete: "soft-delete-deduction"
    });
  }
  assignBatchEmployees(batchCommand) {
    return this.http.post(this.getUrl(`batch-add-deduction-employees`), batchCommand).pipe(map(() => void 0), catchError(this.handleError));
  }
  getAssignedEmployees(id) {
    console.log("getting employees for deduction component with id: " + id);
    return this.http.get(this.getUrl(`all-deductions-employees-by-component`, id)).pipe(catchError(this.handleError));
  }
  removeBatchEmployees(batchCommand) {
    console.log("deductions batch command:");
    return this.http.post(this.getUrl("batch-remove-deduction-employees"), batchCommand).pipe(map(() => void 0), catchError(this.handleError));
  }
  getDeductionByComponentAndEmployee(componentTypeId, employeeId) {
    console.log(this.getUrl(`get-deduction-by-component-and-employee`, componentTypeId, employeeId));
    return this.http.get(this.getUrl(`get-deduction-by-component-and-employee`, componentTypeId, employeeId)).pipe(catchError(this.handleError));
  }
};
_PayrollDeductionService.\u0275fac = function PayrollDeductionService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollDeductionService)();
};
_PayrollDeductionService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollDeductionService, factory: _PayrollDeductionService.\u0275fac, providedIn: "root" });
var PayrollDeductionService = _PayrollDeductionService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollDeductionService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-pay-period/payroll-pay-period.service.ts
var _PayrollPayPeriodService = class _PayrollPayPeriodService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-pay-periods-pageable",
      create: "create-pay-period",
      update: "update-pay-period",
      findById: "get-pay-period-by-id",
      findAll: "all-pay-periods",
      softDelete: "soft-delete-payroll",
      delete: "delete-pay-period",
      activate: "activate-pay-period"
    });
  }
};
_PayrollPayPeriodService.\u0275fac = function PayrollPayPeriodService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollPayPeriodService)();
};
_PayrollPayPeriodService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollPayPeriodService, factory: _PayrollPayPeriodService.\u0275fac, providedIn: "root" });
var PayrollPayPeriodService = _PayrollPayPeriodService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollPayPeriodService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-pay-rate/payroll-pay-rate.service.ts
var _PayrollPayRateService = class _PayrollPayRateService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-payroll-pay-rate-pageable",
      create: "create-pay-rate",
      update: "update-pay-rate",
      findById: "get-pay-rate-by-id",
      findAll: "all-pay-rates",
      softDelete: "soft-delete-pay-rate",
      delete: "delete-pay-rate",
      activate: "activate-pay-rate"
    });
  }
};
_PayrollPayRateService.\u0275fac = function PayrollPayRateService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollPayRateService)();
};
_PayrollPayRateService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollPayRateService, factory: _PayrollPayRateService.\u0275fac, providedIn: "root" });
var PayrollPayRateService = _PayrollPayRateService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollPayRateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-pay-tax/payroll-pay-tax.service.ts
var _PayrollPayTaxService = class _PayrollPayTaxService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-payroll-tax-bracket-pageable",
      create: "create-tax-bracket",
      update: "update-tax-bracket",
      findById: "get-tax-bracket-by-id",
      findAll: "all-tax-brackets",
      softDelete: "soft-delete-tax-bracket",
      activate: "activate-payroll-tax-bracket",
      delete: "delete-tax-bracket"
    });
  }
};
_PayrollPayTaxService.\u0275fac = function PayrollPayTaxService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollPayTaxService)();
};
_PayrollPayTaxService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollPayTaxService, factory: _PayrollPayTaxService.\u0275fac, providedIn: "root" });
var PayrollPayTaxService = _PayrollPayTaxService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollPayTaxService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-time-off/payroll-time-off.service.ts
var _PayrollTimeOffService = class _PayrollTimeOffService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-payroll-time-off-pageable",
      create: "create-time-off",
      update: "update-time-off",
      findById: "get-time-off-by-id",
      findAll: "all-time-offs",
      softDelete: "soft-delete-time-off",
      delete: "delete-time-off",
      activate: "activate-time-off"
    });
  }
};
_PayrollTimeOffService.\u0275fac = function PayrollTimeOffService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollTimeOffService)();
};
_PayrollTimeOffService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollTimeOffService, factory: _PayrollTimeOffService.\u0275fac, providedIn: "root" });
var PayrollTimeOffService = _PayrollTimeOffService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollTimeOffService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-time-off-type/payroll-time-off-type.service.ts
var _PayrollTimeOffTypeService = class _PayrollTimeOffTypeService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-time-off-types-pageable",
      create: "create-time-off-type",
      update: "update-time-off-type",
      findById: "get-time-off-type-by-id",
      findAll: "all-time-off-types",
      delete: "delete-time-off-type",
      activate: "activate-payroll-time-off-type"
    });
  }
};
_PayrollTimeOffTypeService.\u0275fac = function PayrollTimeOffTypeService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollTimeOffTypeService)();
};
_PayrollTimeOffTypeService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollTimeOffTypeService, factory: _PayrollTimeOffTypeService.\u0275fac, providedIn: "root" });
var PayrollTimeOffTypeService = _PayrollTimeOffTypeService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollTimeOffTypeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-component/payroll-component.service.ts
var _PayrollComponentService = class _PayrollComponentService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-pay-components-pageable",
      create: "create-pay-component",
      update: "update-pay-component",
      findById: "get-pay-component-by-id",
      findAll: "all-pay-components",
      activate: "activate-pay-component",
      delete: "delete-pay-component",
      softDelete: "soft-delete-payroll"
    });
  }
};
_PayrollComponentService.\u0275fac = function PayrollComponentService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollComponentService)();
};
_PayrollComponentService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollComponentService, factory: _PayrollComponentService.\u0275fac, providedIn: "root" });
var PayrollComponentService = _PayrollComponentService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollComponentService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-pay-grade/payroll-pay-grade.service.ts
var _PayrollPayGradeService = class _PayrollPayGradeService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-pay-grades-pageable",
      create: "create-pay-grade",
      update: "update-pay-grade",
      findById: "get-pay-grade-by-id",
      findAll: "all-pay-grades",
      activate: "activate-pay-grade",
      delete: "delete-pay-grade",
      softDelete: "soft-delete-pay-grade"
    });
  }
};
_PayrollPayGradeService.\u0275fac = function PayrollPayGradeService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollPayGradeService)();
};
_PayrollPayGradeService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollPayGradeService, factory: _PayrollPayGradeService.\u0275fac, providedIn: "root" });
var PayrollPayGradeService = _PayrollPayGradeService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollPayGradeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-item/payroll-item.service.ts
var _PayrollItemService = class _PayrollItemService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-payroll-items-pageable",
      create: "create-payroll-item",
      update: "update-payroll-item",
      findById: "get-payroll-item-by-id",
      findAll: "all-payroll-items",
      activate: "activate-payroll-Item",
      delete: "delete-payroll-item",
      softDelete: "soft-delete-payroll-item"
    });
  }
};
_PayrollItemService.\u0275fac = function PayrollItemService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollItemService)();
};
_PayrollItemService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollItemService, factory: _PayrollItemService.\u0275fac, providedIn: "root" });
var PayrollItemService = _PayrollItemService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollItemService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/payroll-management/payroll-dashboard.service.ts
var _PayrollDashboardService = class _PayrollDashboardService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/payroll";
  }
};
_PayrollDashboardService.\u0275fac = function PayrollDashboardService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PayrollDashboardService)();
};
_PayrollDashboardService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PayrollDashboardService, factory: _PayrollDashboardService.\u0275fac, providedIn: "root" });
var PayrollDashboardService = _PayrollDashboardService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayrollDashboardService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  PayrollContributionService,
  PayrollDeductionService,
  PayrollPayPeriodService,
  PayrollPayRateService,
  PayrollPayTaxService,
  PayrollTimeOffService,
  PayrollTimeOffTypeService,
  PayrollComponentService,
  PayrollPayGradeService,
  PayrollItemService,
  SurveyService,
  SurveyQuestionService,
  SurveySectionService
};
//# sourceMappingURL=chunk-FF4FPQ67.js.map
