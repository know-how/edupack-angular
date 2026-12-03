import {
  environment
} from "./chunk-MIKBIBK7.js";
import {
  Router
} from "./chunk-JQSNJEU4.js";
import {
  HttpClient
} from "./chunk-BJJCOLQ5.js";
import {
  Injectable,
  catchError,
  inject,
  of,
  setClassMetadata,
  signal,
  tap,
  ɵɵdefineInjectable
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/services/vacancy-applicant/vacancy-applicant.service.ts
var _VacancyApplicantService = class _VacancyApplicantService {
  constructor() {
    this.http = inject(HttpClient);
    this.router = inject(Router);
    this._applicants = signal(null, ...ngDevMode ? [{ debugName: "_applicants" }] : []);
  }
  get applicants() {
    return this._applicants;
  }
  loadAllApplicants() {
    return this.http.get(`${environment.apiUrl}/v1/hr/recruitment/all-applicants`).pipe(catchError((error) => {
      console.error("Error fetching all vacancy applicant", error);
      this._applicants.set(null);
      return of(null);
    }), tap((data) => {
      this._applicants.set(data);
    }));
  }
  deleteApplicant(id) {
    return this.http.delete(`${environment.apiUrl}/v1/hr/recruitment/soft-delete-job-category/${id}`).pipe(catchError((error) => {
      console.error("Error deleting applicant with id", id, error);
      return of(false);
    }), tap(() => {
      const currentApplicants = this._applicants();
      if (currentApplicants) {
        this._applicants.set(currentApplicants.filter((applicant) => applicant.id !== id));
      }
    }));
  }
};
_VacancyApplicantService.\u0275fac = function VacancyApplicantService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _VacancyApplicantService)();
};
_VacancyApplicantService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _VacancyApplicantService, factory: _VacancyApplicantService.\u0275fac, providedIn: "root" });
var VacancyApplicantService = _VacancyApplicantService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VacancyApplicantService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  VacancyApplicantService
};
//# sourceMappingURL=chunk-C2EJ4WH2.js.map
