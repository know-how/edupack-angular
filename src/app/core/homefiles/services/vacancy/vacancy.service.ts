import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpContext, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import {Observable, of, tap, throwError} from "rxjs";
import {JobVacantInterface} from "../../../../modules/human-resource/recruitment/interfaces";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {IS_PUBLIC} from "../../../auth/interceptors/auth.interceptor";
import {DepartmentInterface} from "../../../../modules/human-resource/hr/interfaces";
import {Vacancy} from "../../interfaces/vacancy/vacancy";

@Injectable({
  providedIn: 'root'
})
export class VacancyService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly CONTEXT = {context: new HttpContext().set(IS_PUBLIC, true)};

  private _jobVacancies: WritableSignal<JobVacantInterface[] | null> = signal(null);

  constructor() { }

  get jobVacancies(): WritableSignal<JobVacantInterface[] | null> {
    return this._jobVacancies;
  }

  loadAllJobVacancies(): Observable<JobVacantInterface[] | null> {
    return this.http.get<JobVacantInterface[]>(`${environment.apiUrl}/v1/hr/recruitment/job-vacants/all-job-vacancies`,this.CONTEXT)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all job vacancies', error);
          this._jobVacancies.set(null);
          return of(null);
        }),
        tap((data) => {
          this._jobVacancies.set(data);
        })
      );
  }

  saveApplicantDetails(applicantDetails:FormData): Observable<Vacancy | HttpErrorResponse> {
    console.log(applicantDetails)
    console.log(applicantDetails)
    const headers = new HttpHeaders();
    return this.http.post<Vacancy>(`${environment.apiUrl}/v1/hr/recruitment/create-applicant-details`, applicantDetails, { headers: headers, ...this.CONTEXT })
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating applicant', error);
          return throwError(()=>error)
        })
      );
  }

}
