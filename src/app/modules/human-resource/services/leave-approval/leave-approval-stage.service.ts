import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {
  RecruitmentApplicantApprovalStageHistoryInterface
} from "../../recruitment/interfaces/RecruitmentApplicantApprovalStageHistoryInterface";
import {
  LeaveApprovalStageHistoryInterface,
  LeaveApprovalStageInterface,
  LeaveStageApproverInterface
} from "../../leave/interfaces";
import {
  ApplicantJobVacantStageHistoryInterface,
  RecruitmentApplicantApprovalStageInterface, RecruitmentApplicantApproverInterface
} from "../../recruitment/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {EmployeeInterface} from "../../hr/interfaces";
import {LeaveApplicationStageHistoryInterface} from "../../leave/interfaces/LeaveApplicationStageHistoryInterface";
import {BaseCrudService} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class LeaveApprovalStageService extends BaseCrudService<LeaveApprovalStageInterface, { }, {}>{

  protected override endpoint= '/v1/hr/leave';

  private _leaveApprovalStages: WritableSignal<LeaveApprovalStageInterface[] | null> = signal(null);
  private _leaveApprovalStagesHistories: WritableSignal<LeaveApprovalStageHistoryInterface[] | null> = signal(null);

  constructor() {
    super();
  }

  get recruitmentApprovalStages(): WritableSignal<LeaveApprovalStageInterface[] | null> {
    return this._leaveApprovalStages;
  }

  createLeaveApprovalStage(leaveApprovalStages:{}): Observable<RecruitmentApplicantApprovalStageInterface | HttpErrorResponse> {
    return this.http.post<LeaveApprovalStageInterface>(`${environment.apiUrl}/v1/hr/leave/create-leave-approval-stage`, leaveApprovalStages)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating leave approval stage', error);
          return throwError(()=>error)
        })
      );
  }

  createLeaveApprovalStageHistory(leaveApprovalStagesHistory:{}): Observable<LeaveApprovalStageHistoryInterface | HttpErrorResponse> {
    return this.http.post<LeaveApprovalStageHistoryInterface>(`${environment.apiUrl}/v1/hr/leave/create-leave-approval-stage-history`, leaveApprovalStagesHistory)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating leave approval stage history', error);
          return throwError(()=>error)
        })
      );
  }

  getLeaveTypeApplicationStageAndHistories(parameter: { leaveId: any; applicantId: number | null | undefined }){
    return this.http.get<LeaveApplicationStageHistoryInterface>(`${environment.apiUrl}/v1/hr/leave/get-applicant-vacant-stage-and-histories/${parameter.applicantId}/${parameter.leaveId}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all leave approval stage histories', error);
          this._leaveApprovalStages.set(null);
          return of(null);
        }),
        tap((data) => {
          console.log(data)
          //this._recruitmentApprovalStagesHistories.set(data);
        })
      );
  }

  getLeaveFinalStage(){
    return this.http.get<RecruitmentApplicantApprovalStageInterface>(`${environment.apiUrl}/v1/hr/leave/get-final-leave-stage-by-priority`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching leave approval stage', error);
          return of(null);
        }),
        tap((data) => {
          console.log(data)
        })
      );
  }

  addStageApprovers(approvers: LeaveStageApproverInterface[]): Observable<any>{
    console.log(approvers)
    return this.http.post<LeaveApprovalStageInterface>(`${environment.apiUrl}/v1/hr/leave/create-leave-stage-approver`, approvers)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error adding leave approver to the stage', error);
          return throwError(()=>error)
        })
      );
  }

  removeStageApprover(data:{approver: number, stageId: number}): Observable<any>{
    console.log(data)
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/leave/remove-leave-stage-approver/${data.stageId}/${data.approver}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting approver from stage', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllLeaveApprovalStages(): Observable<RecruitmentApplicantApprovalStageInterface[] | null> {
    return this.http.get<LeaveApprovalStageInterface[]>(`${environment.apiUrl}/v1/hr/leave/get-all-leave-approval-stages`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all leave approval stages', error);
          this._leaveApprovalStages.set(null);
          return of(null);
        }),
        tap((data) => {
          this._leaveApprovalStages.set(data);
        })
      );
  }

  loadAllLeaveApprovalStagesHistory(applicant: number, leave: number): Observable<LeaveApprovalStageHistoryInterface[] | null> {
    return this.http.get<LeaveApprovalStageHistoryInterface[]>(`${environment.apiUrl}/v1/hr/leave/get-all-leave-approval-stage-histories/${applicant}/${leave}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all leave approval stage histories', error);
          this._leaveApprovalStagesHistories.set(null);
          return of(null);
        }),
        tap((data) => {
          this._leaveApprovalStagesHistories.set(data);
        })
      );
  }

  getRecruitmentLatestStageHistory(applicant: any, vacant: number): Observable<RecruitmentApplicantApprovalStageHistoryInterface | null>{
    return this.http.get<RecruitmentApplicantApprovalStageHistoryInterface>(`${environment.apiUrl}/v1/hr/leave/get-applicant-vacant-latest-stage-history/${applicant}/${vacant}`)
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

  deactivateLeaveApprovalStage(id: number, status: boolean): Observable<LeaveApprovalStageInterface | null> {
    return this.http.get<LeaveApprovalStageInterface>(`${environment.apiUrl}/v1/hr/leave/activate-leave-approval-stage/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating leave approval stage with id', id, error);
          return of(null);
        }),
        tap((leaveApprovalStages) => {
          const currentLeaveApprovalStages = this._leaveApprovalStages();
          if(currentLeaveApprovalStages && leaveApprovalStages){
            this._leaveApprovalStages.set(currentLeaveApprovalStages.map(g => g.id === id ? leaveApprovalStages : g))
          }
        })
      );
  }

  deleteLeaveApprovalStage(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/leave/soft-delete-leave-approval-stage/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting leave approval stage with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentLeaveApprovalStages = this._leaveApprovalStages();
          if(currentLeaveApprovalStages){
            this._leaveApprovalStages.set(currentLeaveApprovalStages.filter((recruitmentApprovalStage) => recruitmentApprovalStage.id !== id))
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
