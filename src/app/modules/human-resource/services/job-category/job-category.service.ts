import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import {JobCategoryInterface} from "../../recruitment/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class JobCategoryService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _jobCategories: WritableSignal<JobCategoryInterface[] | null> = signal(null);

  constructor() { }

  get jobCategories(): WritableSignal<JobCategoryInterface[] | null> {
    return this._jobCategories;
  }

  createJobCategory(jobCategory:{}): Observable<JobCategoryInterface | HttpErrorResponse> {

    return this.http.post<JobCategoryInterface>(`${environment.apiUrl}/v1/hr/recruitment/create-job-category`, jobCategory)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating job category', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllJobCategories(): Observable<JobCategoryInterface[] | null> {
    return this.http.get<JobCategoryInterface[]>(`${environment.apiUrl}/v1/hr/recruitment/all-job-categories`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all job categories', error);
          this._jobCategories.set(null);
          return of(null);
        }),
        tap((data) => {
          this._jobCategories.set(data);
        })
      );
  }

  deactivateJobCategory(id: number, status: boolean): Observable<JobCategoryInterface | null> {
    return this.http.get<JobCategoryInterface>(`${environment.apiUrl}/v1/hr/recruitment/activate-job-category/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating job category with id', id, error);
          return of(null);
        }),
        tap((jobCategory) => {
          const currentJobCategory = this._jobCategories();
          if(currentJobCategory && jobCategory){
            this._jobCategories.set(currentJobCategory.map(g => g.id === id ? jobCategory : g))
          }
        })
      );
  }

  deleteJobCategory(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/recruitment/recruitment/soft-delete-job-category/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._jobCategories();
          if(currentGroups){
            this._jobCategories.set(currentGroups.filter((jobCategory) => jobCategory.id !== id))
          }
        })
      );
  }
}
