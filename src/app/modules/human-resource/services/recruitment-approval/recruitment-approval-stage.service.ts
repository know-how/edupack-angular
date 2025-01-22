import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {RecruitmentApplicantApprovalStageInterface} from "../../recruitment/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {RecruitmentApplicantApprover} from "../../recruitment/interfaces/recruitment-applicant-approver";

@Injectable({
  providedIn: 'root'
})
export class RecruitmentApprovalStageService {

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _recruitmentApprovalStages: WritableSignal<RecruitmentApplicantApprovalStageInterface[] | null> = signal(null);

  constructor() { }

  get recruitmentApprovalStages(): WritableSignal<RecruitmentApplicantApprovalStageInterface[] | null> {
    return this._recruitmentApprovalStages;
  }

  createRecruitmentApprovalStage(recruitmentApprovalStages:{}): Observable<RecruitmentApplicantApprovalStageInterface | HttpErrorResponse> {
    return this.http.post<RecruitmentApplicantApprovalStageInterface>(`${environment.apiUrl}/v1/hr/create-applicant-approval-stage`, recruitmentApprovalStages)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating recruitment approval stage', error);
          return throwError(()=>error)
        })
      );
  }

  addStageApprovers(approvers: RecruitmentApplicantApprover[]): Observable<any>{
    console.log(approvers)
    return this.http.post<RecruitmentApplicantApprovalStageInterface>(`${environment.apiUrl}/v1/hr/create-recruitment-stage-approver`, approvers)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating recruitment approval stage', error);
          return throwError(()=>error)
        })
      );
  }


  removeStageApprover(data:{approver: number, stageId: number}): Observable<any>{
    console.log(data)
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/remove-recruitment-stage-approver/${data.stageId}/${data.approver}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting recruitment approval stage', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllRecruitmentApprovalStages(): Observable<RecruitmentApplicantApprovalStageInterface[] | null> {
    return this.http.get<RecruitmentApplicantApprovalStageInterface[]>(`${environment.apiUrl}/v1/hr/get-all-recruitment-approval-stages`)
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

  deactivateRecruitmentApprovalStage(id: number, status: boolean): Observable<RecruitmentApplicantApprovalStageInterface | null> {
    return this.http.get<RecruitmentApplicantApprovalStageInterface>(`${environment.apiUrl}/v1/hr/activate-recruitment-approval-stage/${id}/${status}`)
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
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/soft-delete-job-category/${id}`)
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
}
