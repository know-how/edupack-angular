import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import { JobVacantInterface } from "../../recruitment/interfaces";
import { ApplicantDetailsInterface } from "../../recruitment/interfaces/applicant-details-interface";
import { Observable, of, tap } from "rxjs";
import { environment } from "../../../../../environments/environment.development";
import { catchError } from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class VacancyApplicantService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _applicants: WritableSignal<ApplicantDetailsInterface[] | null> = signal(null);

  constructor() { }

  get applicants(): WritableSignal<ApplicantDetailsInterface[] | null> {
    return this._applicants;
  }

  loadAllApplicants(): Observable<ApplicantDetailsInterface[] | null> {
    return this.http.get<ApplicantDetailsInterface[]>(`${environment.apiUrl}/v1/hr/recruitment/all-applicants`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all vacancy applicant', error);
          this._applicants.set(null);
          return of(null);
        }),
        tap((data) => {
          this._applicants.set(data);
        })
      );
  }

  deleteApplicant(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/recruitment/soft-delete-job-category/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting applicant with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentApplicants = this._applicants();
          if (currentApplicants) {
            this._applicants.set(currentApplicants.filter((applicant) => applicant.id !== id))
          }
        })
      );
  }

}
