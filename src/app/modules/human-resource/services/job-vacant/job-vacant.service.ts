import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {JobVacantInterface} from "../../recruitment/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class JobVacantService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _jobVacancies: WritableSignal<JobVacantInterface[] | null> = signal(null);

  constructor() { }

  get jobVacancies(): WritableSignal<JobVacantInterface[] | null> {
    return this._jobVacancies;
  }

  createJobVacant(jobVacant:{}): Observable<JobVacantInterface | HttpErrorResponse> {

    return this.http.post<JobVacantInterface>(`${environment.apiUrl}/v1/hr/recruitment/create-job-vacant`, jobVacant)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating job vacant', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllJobVacancies(): Observable<JobVacantInterface[] | null> {
    return this.http.get<JobVacantInterface[]>(`${environment.apiUrl}/v1/hr/recruitment/all-job-vacancies`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all job vacancies', error);
          this._jobVacancies.set(null);
          return of(null);
        }),
        tap((data) => {
          console.log(data)
          this._jobVacancies.set(data);
        })
      );
  }

  deactivateJobVacant(id: number, status: boolean): Observable<JobVacantInterface | null> {
    return this.http.get<JobVacantInterface>(`${environment.apiUrl}/v1/hr/recruitment/activate-job-vacant/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating job vacant with id', id, error);
          return of(null);
        }),
        tap((jobVacant) => {
          const currentJobVacant = this._jobVacancies();
          if(currentJobVacant && jobVacant){
            this._jobVacancies.set(currentJobVacant.map(g => g.id === id ? jobVacant : g))
          }
        })
      );
  }

  deleteJobVacant(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/recruitment/soft-delete-job-vacant/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._jobVacancies();
          if(currentGroups){
            this._jobVacancies.set(currentGroups.filter((jobVacant) => jobVacant.id !== id))
          }
        })
      );
  }
}
