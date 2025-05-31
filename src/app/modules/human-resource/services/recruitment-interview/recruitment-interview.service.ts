import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {RecruitmentApplicantApprovalStageInterface} from "../../recruitment/interfaces";
import {
  RecruitmentApplicantApprovalStageHistoryInterface
} from "../../recruitment/interfaces/RecruitmentApplicantApprovalStageHistoryInterface";
import {ApplicantInterviewInterface} from "../../recruitment/interfaces/applicant-interview-inerface";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {error} from "@angular/compiler-cli/src/transformers/util";

@Injectable({
  providedIn: 'root'
})
export class RecruitmentInterviewService {

  private readonly http = inject(HttpClient);

  private _recruitmentApplicantInterviews: WritableSignal<ApplicantInterviewInterface[] | null> = signal(null);

  constructor() { }

  // get recruitmentApplicantInterviews(): WritableSignal<ApplicantInterview[] | null> {
  //   return this._recruitmentApplicantInterviews;
  // }

  loadAllRecruitmentApplicantInterviews(applicantId: any, vacantId: number): Observable<ApplicantInterviewInterface[] | null> {
    return this.http.get<ApplicantInterviewInterface[]>(`${environment.apiUrl}/v1/hr/recruitment/get-applicant-interview/${applicantId}/${vacantId}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all recruitment applicant interviews', error);
          this._recruitmentApplicantInterviews.set(null);
          return of(null);
        }),
        tap((data) => {
          this._recruitmentApplicantInterviews.set(data);
        })
      );
  }

  createRecruitmentApplicantInterview(review: {}) : Observable<ApplicantInterviewInterface | HttpErrorResponse> {
    console.log(review)
    return this.http.post<ApplicantInterviewInterface>(`${environment.apiUrl}/v1/hr/recruitment/create-applicant-interview`, review)
      .pipe(
        catchError((error: HttpErrorResponse) =>{
          return throwError(()=>error);
        })
      )
  }

}
