import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import {
  Injectable,
  catchError,
  of,
  setClassMetadata,
  signal,
  tap,
  throwError,
  ɵɵdefineInjectable
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/services/leave-approval/leave-approval-stage.service.ts
var _LeaveApprovalStageService = class _LeaveApprovalStageService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/leave";
    this._leaveApprovalStages = signal(null, ...ngDevMode ? [{ debugName: "_leaveApprovalStages" }] : []);
    this._leaveApprovalStagesHistories = signal(null, ...ngDevMode ? [{ debugName: "_leaveApprovalStagesHistories" }] : []);
  }
  get recruitmentApprovalStages() {
    return this._leaveApprovalStages;
  }
  createLeaveApprovalStage(leaveApprovalStages) {
    return this.http.post(`${environment.apiUrl}/v1/hr/leave/create-leave-approval-stage`, leaveApprovalStages).pipe(catchError((error) => {
      console.error("Error creating leave approval stage", error);
      return throwError(() => error);
    }));
  }
  createLeaveApprovalStageHistory(leaveApprovalStagesHistory) {
    return this.http.post(`${environment.apiUrl}/v1/hr/leave/create-leave-approval-stage-history`, leaveApprovalStagesHistory).pipe(catchError((error) => {
      console.error("Error creating leave approval stage history", error);
      return throwError(() => error);
    }));
  }
  getLeaveTypeApplicationStageAndHistories(parameter) {
    return this.http.get(`${environment.apiUrl}/v1/hr/leave/get-applicant-vacant-stage-and-histories/${parameter.applicantId}/${parameter.leaveId}`).pipe(catchError((error) => {
      console.error("Error fetching all leave approval stage histories", error);
      this._leaveApprovalStages.set(null);
      return of(null);
    }), tap((data) => {
      console.log(data);
    }));
  }
  getLeaveFinalStage() {
    return this.http.get(`${environment.apiUrl}/v1/hr/leave/get-final-leave-stage-by-priority`).pipe(catchError((error) => {
      console.error("Error fetching leave approval stage", error);
      return of(null);
    }), tap((data) => {
      console.log(data);
    }));
  }
  addStageApprovers(approvers) {
    console.log(approvers);
    return this.http.post(`${environment.apiUrl}/v1/hr/leave/create-leave-stage-approver`, approvers).pipe(catchError((error) => {
      console.error("Error adding leave approver to the stage", error);
      return throwError(() => error);
    }));
  }
  removeStageApprover(data) {
    console.log(data);
    return this.http.delete(`${environment.apiUrl}/v1/hr/leave/remove-leave-stage-approver/${data.stageId}/${data.approver}`).pipe(catchError((error) => {
      console.error("Error deleting approver from stage", error);
      return throwError(() => error);
    }));
  }
  loadAllLeaveApprovalStages() {
    return this.http.get(`${environment.apiUrl}/v1/hr/leave/get-all-leave-approval-stages`).pipe(catchError((error) => {
      console.error("Error fetching all leave approval stages", error);
      this._leaveApprovalStages.set(null);
      return of(null);
    }), tap((data) => {
      this._leaveApprovalStages.set(data);
    }));
  }
  loadAllLeaveApprovalStagesHistory(applicant, leave) {
    return this.http.get(`${environment.apiUrl}/v1/hr/leave/get-all-leave-approval-stage-histories/${applicant}/${leave}`).pipe(catchError((error) => {
      console.error("Error fetching all leave approval stage histories", error);
      this._leaveApprovalStagesHistories.set(null);
      return of(null);
    }), tap((data) => {
      this._leaveApprovalStagesHistories.set(data);
    }));
  }
  getRecruitmentLatestStageHistory(applicant, vacant) {
    return this.http.get(`${environment.apiUrl}/v1/hr/leave/get-applicant-vacant-latest-stage-history/${applicant}/${vacant}`).pipe(catchError((error) => {
      console.error("Error fetching all recruitment approval stage latest history", error);
      return of(null);
    }), tap((data) => {
      console.log(data);
    }));
  }
  deactivateLeaveApprovalStage(id, status) {
    return this.http.get(`${environment.apiUrl}/v1/hr/leave/activate-leave-approval-stage/${id}/${status}`).pipe(catchError((error) => {
      console.error("Error deactivating leave approval stage with id", id, error);
      return of(null);
    }), tap((leaveApprovalStages) => {
      const currentLeaveApprovalStages = this._leaveApprovalStages();
      if (currentLeaveApprovalStages && leaveApprovalStages) {
        this._leaveApprovalStages.set(currentLeaveApprovalStages.map((g) => g.id === id ? leaveApprovalStages : g));
      }
    }));
  }
  deleteLeaveApprovalStage(id) {
    return this.http.delete(`${environment.apiUrl}/v1/hr/leave/soft-delete-leave-approval-stage/${id}`).pipe(catchError((error) => {
      console.error("Error deleting leave approval stage with id", id, error);
      return of(false);
    }), tap(() => {
      const currentLeaveApprovalStages = this._leaveApprovalStages();
      if (currentLeaveApprovalStages) {
        this._leaveApprovalStages.set(currentLeaveApprovalStages.filter((recruitmentApprovalStage) => recruitmentApprovalStage.id !== id));
      }
    }));
  }
  recruitApplicant(applicantId, vacantId) {
    return this.http.get(`${environment.apiUrl}/v1/hr/recruitment/add-applicant-to-employee-database/${applicantId}/${vacantId}`).pipe(catchError((error) => {
      return throwError(() => error);
    }));
  }
};
_LeaveApprovalStageService.\u0275fac = function LeaveApprovalStageService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LeaveApprovalStageService)();
};
_LeaveApprovalStageService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LeaveApprovalStageService, factory: _LeaveApprovalStageService.\u0275fac, providedIn: "root" });
var LeaveApprovalStageService = _LeaveApprovalStageService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveApprovalStageService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  LeaveApprovalStageService
};
//# sourceMappingURL=chunk-I5LE6UUF.js.map
