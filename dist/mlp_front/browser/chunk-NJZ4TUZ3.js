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

// src/app/modules/admission/services/admissions.service.ts
var _AdmissionsService = class _AdmissionsService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/api/v1/admissions`;
  }
  getDashboardMetrics() {
    return this.http.get(`${this.apiUrl}/dashboard/metrics`);
  }
  getFunnelData() {
    return this.http.get(`${this.apiUrl}/dashboard/funnel`);
  }
  getRecentActivity() {
    return this.http.get(`${this.apiUrl}/dashboard/activity`);
  }
  getPipelineData() {
    return this.http.get(`${this.apiUrl}/pipeline`);
  }
  updateApplicationStatus(id, status) {
    return this.http.patch(`${this.apiUrl}/application/${id}/status`, status);
  }
  // Setup: Stages
  getStages() {
    return this.http.get(`${this.apiUrl}/public/stages`);
  }
  createStage(stage) {
    return this.http.post(`${this.apiUrl}/setup/stages`, stage);
  }
  updateStage(id, stage) {
    return this.http.put(`${this.apiUrl}/setup/stages/${id}`, stage);
  }
  deleteStage(id) {
    return this.http.delete(`${this.apiUrl}/setup/stages/${id}`);
  }
  reorderStages(orderedIds) {
    return this.http.put(`${this.apiUrl}/setup/stages/reorder`, orderedIds);
  }
  // Setup: Programs
  getPrograms() {
    return this.http.get(`${this.apiUrl}/setup/programs/all`);
  }
  createProgram(program) {
    return this.http.post(`${this.apiUrl}/setup/programs`, program);
  }
  updateProgram(id, program) {
    return this.http.put(`${this.apiUrl}/setup/programs/${id}`, program);
  }
  activateProgram(id, status) {
    return this.http.put(`${this.apiUrl}/setup/programs/${id}/activate`, {}, { params: { status: status.toString() } });
  }
  getProgramsSearch(page, size, query) {
    let url = `${this.apiUrl}/setup/programs?page=${page}&size=${size}`;
    if (query) {
      url += `&query=${query}`;
    }
    return this.http.get(url);
  }
  deleteProgram(id) {
    return this.http.delete(`${this.apiUrl}/setup/programs/${id}`);
  }
  // Setup: Academic Years
  getAcademicYears() {
    return this.http.get(`${this.apiUrl}/setup/academic-years/all`);
  }
  createAcademicYear(year) {
    return this.http.post(`${this.apiUrl}/setup/academic-years`, year);
  }
  updateAcademicYear(id, year) {
    return this.http.put(`${this.apiUrl}/setup/academic-years/${id}`, year);
  }
  deleteAcademicYear(id) {
    return this.http.delete(`${this.apiUrl}/setup/academic-years/${id}`);
  }
  getAcademicYearsSearch(page, size, query) {
    let url = `${this.apiUrl}/setup/academic-years?page=${page}&size=${size}`;
    if (query) {
      url += `&query=${query}`;
    }
    return this.http.get(url);
  }
  // Setup: Semesters
  getSemesters() {
    return this.http.get(`${this.apiUrl}/setup/semesters/all`);
  }
  createSemester(semester) {
    return this.http.post(`${this.apiUrl}/setup/semesters`, semester);
  }
  updateSemester(id, semester) {
    return this.http.put(`${this.apiUrl}/setup/semesters/${id}`, semester);
  }
  deleteSemester(id) {
    return this.http.delete(`${this.apiUrl}/setup/semesters/${id}`);
  }
  getSemestersSearch(page, size, query) {
    let url = `${this.apiUrl}/setup/semesters?page=${page}&size=${size}`;
    if (query) {
      url += `&query=${query}`;
    }
    return this.http.get(url);
  }
  // Setup: Sessions
  getSessions() {
    return this.http.get(`${this.apiUrl}/setup/sessions/all`);
  }
  createSession(session) {
    return this.http.post(`${this.apiUrl}/setup/sessions`, session);
  }
  updateSession(id, session) {
    return this.http.put(`${this.apiUrl}/setup/sessions/${id}`, session);
  }
  activateSession(id, status) {
    return this.http.put(`${this.apiUrl}/setup/sessions/${id}/activate`, {}, { params: { status: status.toString() } });
  }
  deleteSession(id) {
    return this.http.delete(`${this.apiUrl}/setup/sessions/${id}`);
  }
  getSessionsSearch(page, size, query) {
    let url = `${this.apiUrl}/setup/sessions?page=${page}&size=${size}`;
    if (query) {
      url += `&query=${query}`;
    }
    return this.http.get(url);
  }
  // Setup: Quotas
  getAllQuotas() {
    return this.http.get(`${this.apiUrl}/setup/quotas/all`);
  }
  getQuotasByProgram(programId) {
    return this.http.get(`${this.apiUrl}/setup/quotas/by-program/${programId}`);
  }
  createQuota(quota) {
    return this.http.post(`${this.apiUrl}/setup/quotas`, quota);
  }
  updateQuota(id, quota) {
    return this.http.put(`${this.apiUrl}/setup/quotas/${id}`, quota);
  }
  deleteQuota(id) {
    return this.http.delete(`${this.apiUrl}/setup/quotas/${id}`);
  }
  getQuotasSearch(page, size, query) {
    let url = `${this.apiUrl}/setup/quotas?page=${page}&size=${size}`;
    if (query) {
      url += `&query=${query}`;
    }
    return this.http.get(url);
  }
  // Setup: Selection Criteria
  getSelectionCriteria() {
    return this.http.get(`${this.apiUrl}/setup/selection-criteria/all`);
  }
  createSelectionCriteria(criteria) {
    return this.http.post(`${this.apiUrl}/setup/selection-criteria`, criteria);
  }
  updateSelectionCriteria(id, criteria) {
    return this.http.put(`${this.apiUrl}/setup/selection-criteria/${id}`, criteria);
  }
  deleteSelectionCriteria(id) {
    return this.http.delete(`${this.apiUrl}/setup/selection-criteria/${id}`);
  }
  getSelectionCriteriaSearch(page, size, query) {
    let url = `${this.apiUrl}/setup/selection-criteria?page=${page}&size=${size}`;
    if (query) {
      url += `&query=${query}`;
    }
    return this.http.get(url);
  }
  // Operations: Applicant List
  getApplicants(page, size, query = "") {
    let url = `${this.apiUrl}/applications?page=${page}&size=${size}`;
    if (query) {
      url += `&query=${query}`;
    }
    return this.http.get(url);
  }
  getApplicantById(id) {
    return this.http.get(`${this.apiUrl}/applications/${id}`);
  }
  // Operations: Document Verification
  getPendingDocuments() {
    return this.http.get(`${this.apiUrl}/applications/documents/pending`);
  }
  verifyDocument(id, status) {
    return this.http.patch(`${this.apiUrl}/applications/documents/${id}/verify`, { status });
  }
  // Operations: Interview Management
  getInterviews() {
    return this.http.get(`${this.apiUrl}/interviews`);
  }
  scheduleInterview(interview) {
    return this.http.post(`${this.apiUrl}/interviews`, interview);
  }
  saveInterviewScore(id, score, comments) {
    return this.http.patch(`${this.apiUrl}/interviews/${id}/score`, { score, comments });
  }
  // Operations: Selection Committee
  getSelectionCandidates() {
    return this.http.get(`${this.apiUrl}/selection/candidates`);
  }
  approveCandidates(ids) {
    return this.http.post(`${this.apiUrl}/selection/approve`, ids);
  }
  rejectCandidates(ids) {
    return this.http.post(`${this.apiUrl}/selection/reject`, ids);
  }
  // Operations: Offer Management
  getOffers() {
    return this.http.get(`${this.apiUrl}/offers`);
  }
  updateOfferStatus(id, status) {
    return this.http.patch(`${this.apiUrl}/offers/${id}/status`, { status });
  }
  // --- Student / Application Detail Extensions ---
  getStudentQualifications(studentId) {
    return this.http.get(`${this.apiUrl}/students/${studentId}/qualifications`);
  }
  getApplicationDocuments(applicationId) {
    return this.http.get(`${this.apiUrl}/application/${applicationId}/documents`);
  }
};
_AdmissionsService.\u0275fac = function AdmissionsService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionsService)(\u0275\u0275inject(HttpClient));
};
_AdmissionsService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdmissionsService, factory: _AdmissionsService.\u0275fac, providedIn: "root" });
var AdmissionsService = _AdmissionsService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionsService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  AdmissionsService
};
//# sourceMappingURL=chunk-NJZ4TUZ3.js.map
