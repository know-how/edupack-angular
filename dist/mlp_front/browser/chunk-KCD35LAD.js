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
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/services/recruitment-approval/recruitment-approval-stage.service.ts
var _RecruitmentApprovalStageService = class _RecruitmentApprovalStageService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/recruitment";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      // Start with the defaults
      getPage: "all-recruitment-approval-stages-pageable",
      create: "create-applicant-approval-stage",
      update: "update-applicant-approval-stage",
      findById: "get-applicant-approval-stage-by-id",
      findAll: "get-all-recruitment-approval-stages",
      softDelete: "soft-delete-recruitment-approval-stage",
      delete: "delete-approval-stage",
      activate: "activate-recruitment-approval-stage"
    });
    this._recruitmentApprovalStages = signal(null, ...ngDevMode ? [{ debugName: "_recruitmentApprovalStages" }] : []);
    this._recruitmentApprovalStagesHistories = signal(null, ...ngDevMode ? [{ debugName: "_recruitmentApprovalStagesHistories" }] : []);
  }
  // get recruitmentApprovalStages(): WritableSignal<RecruitmentApplicantApprovalStageInterface[] | null> {
  //   return this._recruitmentApprovalStages;
  // }
  // createRecruitmentApprovalStage(recruitmentApprovalStages:{}): Observable<RecruitmentApplicantApprovalStageInterface | HttpErrorResponse> {
  //   return this.http.post<RecruitmentApplicantApprovalStageInterface>(`${environment.apiUrl}/v1/hr/recruitment/create-applicant-approval-stage`, recruitmentApprovalStages)
  //     .pipe(
  //       catchError((error: HttpErrorResponse) => {
  //         console.error('Error creating recruitment approval stage', error);
  //         return throwError(()=>error)
  //       })
  //     );
  // }
  createRecruitmentApprovalStageHistory(recruitmentApprovalStagesHistory) {
    return this.http.post(`${environment.apiUrl}/v1/hr/recruitment/create-approval-stage-history`, recruitmentApprovalStagesHistory).pipe(catchError((error) => {
      console.error("Error creating recruitment approval stage history", error);
      return throwError(() => error);
    }));
  }
  getApplicantJobVacantStageAndHistories(parameter) {
    return this.http.get(`${environment.apiUrl}/v1/hr/recruitment/get-applicant-vacant-stage-and-histories/${parameter.applicantId}/${parameter.vacantId}`).pipe(catchError((error) => {
      console.error("Error fetching all recruitment approval stage histories", error);
      this._recruitmentApprovalStages.set(null);
      return of(null);
    }), tap((data) => {
      console.log(data);
    }));
  }
  getRecruitmentFinalStage() {
    return this.http.get(`${environment.apiUrl}/v1/hr/recruitment/get-final-recruitment-stage-by-priority`).pipe(catchError((error) => {
      console.error("Error fetching all recruitment approval stage", error);
      return of(null);
    }), tap((data) => {
      console.log(data);
    }));
  }
  addStageApprovers(approvers) {
    console.log(approvers);
    return this.http.post(`${environment.apiUrl}/v1/hr/recruitment/create-recruitment-stage-approver`, approvers).pipe(catchError((error) => {
      console.error("Error creating recruitment approval stage", error);
      return throwError(() => error);
    }));
  }
  removeStageApprover(data) {
    console.log(data);
    return this.http.delete(`${environment.apiUrl}/v1/hr/recruitment/remove-recruitment-stage-approver/${data.stageId}/${data.approver}`).pipe(catchError((error) => {
      console.error("Error deleting recruitment approval stage", error);
      return throwError(() => error);
    }));
  }
  // loadAllRecruitmentApprovalStages(): Observable<RecruitmentApplicantApprovalStageInterface[] | null> {
  //   return this.http.get<RecruitmentApplicantApprovalStageInterface[]>(`${environment.apiUrl}/v1/hr/recruitment/get-all-recruitment-approval-stages`)
  //     .pipe(
  //       catchError((error: HttpErrorResponse) => {
  //         console.error('Error fetching all recruitment approval stages', error);
  //         this._recruitmentApprovalStages.set(null);
  //         return of(null);
  //       }),
  //       tap((data) => {
  //         this._recruitmentApprovalStages.set(data);
  //       })
  //     );
  // }
  loadAllRecruitmentApprovalStagesHistory(applicant, vacant) {
    return this.http.get(`${environment.apiUrl}/v1/hr/recruitment/get-all-recruitment-approval-stage-histories/${applicant}/${vacant}`).pipe(catchError((error) => {
      console.error("Error fetching all recruitment approval stage histories", error);
      this._recruitmentApprovalStages.set(null);
      return of(null);
    }), tap((data) => {
      this._recruitmentApprovalStagesHistories.set(data);
    }));
  }
  getRecruitmentLatestStageHistory(applicant, vacant) {
    return this.http.get(`${environment.apiUrl}/v1/hr/recruitment/get-applicant-vacant-latest-stage-history/${applicant}/${vacant}`).pipe(catchError((error) => {
      console.error("Error fetching all recruitment approval stage latest history", error);
      return of(null);
    }), tap((data) => {
      console.log(data);
    }));
  }
  // deactivateRecruitmentApprovalStage(id: number, status: boolean): Observable<RecruitmentApplicantApprovalStageInterface | null> {
  //   return this.http.get<RecruitmentApplicantApprovalStageInterface>(`${environment.apiUrl}/v1/hr/recruitment/activate-recruitment-approval-stage/${id}/${status}`)
  //     .pipe(
  //       catchError((error: HttpErrorResponse) => {
  //         console.error('Error deactivating recruitment approval stage with id', id, error);
  //         return of(null);
  //       }),
  //       tap((recruitmentApprovalStages) => {
  //         const currentRecruitmentApprovalStages = this._recruitmentApprovalStages();
  //         if(currentRecruitmentApprovalStages && recruitmentApprovalStages){
  //           this._recruitmentApprovalStages.set(currentRecruitmentApprovalStages.map(g => g.id === id ? recruitmentApprovalStages : g))
  //         }
  //       })
  //     );
  // }
  // deleteRecruitmentApprovalStage(id: number): Observable<boolean> {
  //   return this.http.delete<any>(`${environment.apiUrl}/v1/hr/recruitment/soft-delete-job-category/${id}`)
  //     .pipe(
  //       catchError((error: HttpErrorResponse) => {
  //         console.error('Error deleting job category with id', id, error);
  //         return of(false);
  //       }),
  //       tap(() => {
  //         const currentRecruitmentApprovalStages = this._recruitmentApprovalStages();
  //         if(currentRecruitmentApprovalStages){
  //           this._recruitmentApprovalStages.set(currentRecruitmentApprovalStages.filter((recruitmentApprovalStage) => recruitmentApprovalStage.id !== id))
  //         }
  //       })
  //     );
  // }
  recruitApplicant(applicantId, vacantId) {
    return this.http.get(`${environment.apiUrl}/v1/hr/recruitment/add-applicant-to-employee-database/${applicantId}/${vacantId}`).pipe(catchError((error) => {
      return throwError(() => error);
    }));
  }
};
_RecruitmentApprovalStageService.\u0275fac = function RecruitmentApprovalStageService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RecruitmentApprovalStageService)();
};
_RecruitmentApprovalStageService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _RecruitmentApprovalStageService, factory: _RecruitmentApprovalStageService.\u0275fac, providedIn: "root" });
var RecruitmentApprovalStageService = _RecruitmentApprovalStageService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RecruitmentApprovalStageService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  RecruitmentApprovalStageService
};
//# sourceMappingURL=chunk-KCD35LAD.js.map
