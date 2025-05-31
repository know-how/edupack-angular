import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {RecruitmentApplicantApprovalStageInterface} from "../../recruitment/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {RecruitmentApplicantApproverInterface} from "../../recruitment/interfaces/RecruitmentApplicantApproverInterface";
import {
  RecruitmentApplicantApprovalStageHistoryInterface
} from "../../recruitment/interfaces/RecruitmentApplicantApprovalStageHistoryInterface";
import {
  ApplicantJobVacantStageHistoryInterface
} from "../../recruitment/interfaces/ApplicantJobVacantStageHistoryInterface";
import {ApplicantInterviewInterface} from "../../recruitment/interfaces/applicant-interview-inerface";
import {EmployeeInterface} from "../../hr/interfaces";

@Injectable({
  providedIn: 'root'
})
export class RecruitmentApprovalStageService {

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _recruitmentApprovalStages: WritableSignal<RecruitmentApplicantApprovalStageInterface[] | null> = signal(null);
  private _recruitmentApprovalStagesHistories: WritableSignal<RecruitmentApplicantApprovalStageHistoryInterface[] | null> = signal(null);

  constructor() { }

  get recruitmentApprovalStages(): WritableSignal<RecruitmentApplicantApprovalStageInterface[] | null> {
    return this._recruitmentApprovalStages;
  }

  createRecruitmentApprovalStage(recruitmentApprovalStages:{}): Observable<RecruitmentApplicantApprovalStageInterface | HttpErrorResponse> {
    return this.http.post<RecruitmentApplicantApprovalStageInterface>(`${environment.apiUrl}/v1/hr/recruitment/create-applicant-approval-stage`, recruitmentApprovalStages)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating recruitment approval stage', error);
          return throwError(()=>error)
        })
      );
  }

  createRecruitmentApprovalStageHistory(recruitmentApprovalStagesHistory:{}): Observable<RecruitmentApplicantApprovalStageHistoryInterface | HttpErrorResponse> {
    return this.http.post<RecruitmentApplicantApprovalStageHistoryInterface>(`${environment.apiUrl}/v1/hr/recruitment/create-applicant-approval-stage-history`, recruitmentApprovalStagesHistory)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating recruitment approval stage history', error);
          return throwError(()=>error)
        })
      );
  }

  getApplicantJobVacantStageAndHistories(parameter: { vacantId: any; applicantId: number | null | undefined }){
    return this.http.get<ApplicantJobVacantStageHistoryInterface>(`${environment.apiUrl}/v1/hr/recruitment/get-applicant-vacant-stage-and-histories/${parameter.applicantId}/${parameter.vacantId}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all recruitment approval stage histories', error);
          this._recruitmentApprovalStages.set(null);
          return of(null);
        }),
        tap((data) => {
          console.log(data)
          //this._recruitmentApprovalStagesHistories.set(data);
        })
      );
  }

  getRecruitmentFinalStage(){
    return this.http.get<RecruitmentApplicantApprovalStageInterface>(`${environment.apiUrl}/v1/hr/recruitment/get-final-recruitment-stage-by-priority`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all recruitment approval stage', error);
          // this._recruitmentApprovalStages.set(null);
          return of(null);
        }),
        tap((data) => {
          console.log(data)
          //this._recruitmentApprovalStagesHistories.set(data);
        })
      );
  }

  addStageApprovers(approvers: RecruitmentApplicantApproverInterface[]): Observable<any>{
    console.log(approvers)
    return this.http.post<RecruitmentApplicantApprovalStageInterface>(`${environment.apiUrl}/v1/hr/recruitment/create-recruitment-stage-approver`, approvers)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating recruitment approval stage', error);
          return throwError(()=>error)
        })
      );
  }

  removeStageApprover(data:{approver: number, stageId: number}): Observable<any>{
    console.log(data)
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/recruitment/remove-recruitment-stage-approver/${data.stageId}/${data.approver}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting recruitment approval stage', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllRecruitmentApprovalStages(): Observable<RecruitmentApplicantApprovalStageInterface[] | null> {
    return this.http.get<RecruitmentApplicantApprovalStageInterface[]>(`${environment.apiUrl}/v1/hr/recruitment/get-all-recruitment-approval-stages`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all recruitment approval stages', error);
          this._recruitmentApprovalStages.set(null);
          return of(null);
        }),
        tap((data) => {
          this._recruitmentApprovalStages.set(data);
        })
      );
  }

  loadAllRecruitmentApprovalStagesHistory(applicant: number, vacant: number): Observable<RecruitmentApplicantApprovalStageHistoryInterface[] | null> {
    return this.http.get<RecruitmentApplicantApprovalStageHistoryInterface[]>(`${environment.apiUrl}/v1/hr/recruitment/get-all-recruitment-approval-stage-histories/${applicant}/${vacant}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all recruitment approval stage histories', error);
          this._recruitmentApprovalStages.set(null);
          return of(null);
        }),
        tap((data) => {
          this._recruitmentApprovalStagesHistories.set(data);
        })
      );
  }

  getRecruitmentLatestStageHistory(applicant: any, vacant: number): Observable<RecruitmentApplicantApprovalStageHistoryInterface | null>{
    return this.http.get<RecruitmentApplicantApprovalStageHistoryInterface>(`${environment.apiUrl}/v1/hr/recruitment/get-applicant-vacant-latest-stage-history/${applicant}/${vacant}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all recruitment approval stage latest history', error);
          // this._recruitmentApprovalStages.set(null);
          return of(null);
        }),
        tap((data) => {
          console.log(data)
          //this._recruitmentApprovalStagesHistories.set(data);
        })
      );
  }

  deactivateRecruitmentApprovalStage(id: number, status: boolean): Observable<RecruitmentApplicantApprovalStageInterface | null> {
    return this.http.get<RecruitmentApplicantApprovalStageInterface>(`${environment.apiUrl}/v1/hr/recruitment/activate-recruitment-approval-stage/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating recruitment approval stage with id', id, error);
          return of(null);
        }),
        tap((recruitmentApprovalStages) => {
          const currentRecruitmentApprovalStages = this._recruitmentApprovalStages();
          if(currentRecruitmentApprovalStages && recruitmentApprovalStages){
            this._recruitmentApprovalStages.set(currentRecruitmentApprovalStages.map(g => g.id === id ? recruitmentApprovalStages : g))
          }
        })
      );
  }

  deleteRecruitmentApprovalStage(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/recruitment/soft-delete-job-category/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting job category with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentRecruitmentApprovalStages = this._recruitmentApprovalStages();
          if(currentRecruitmentApprovalStages){
            this._recruitmentApprovalStages.set(currentRecruitmentApprovalStages.filter((recruitmentApprovalStage) => recruitmentApprovalStage.id !== id))
          }
        })
      );
  }

  recruitApplicant(applicantId: any, vacantId : number): Observable<EmployeeInterface | null>{
    return this.http.get<EmployeeInterface>(`${environment.apiUrl}/v1/hr/recruitment/add-applicant-to-employee-database/${applicantId}/${vacantId}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return throwError(()=>error);
        })
      );
  }
}
