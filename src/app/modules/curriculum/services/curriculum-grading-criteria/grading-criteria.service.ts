import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumGradingCriteriaInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class GradingCriteriaService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _gradingCriteria: WritableSignal<CurriculumGradingCriteriaInterface[] | null> = signal(null);

  get gradingCriteria(): WritableSignal<CurriculumGradingCriteriaInterface[] | null> {
    return this._gradingCriteria;
  }

  createGradingCriteria(gradingCriteria:{}): Observable<CurriculumGradingCriteriaInterface | HttpErrorResponse> {
    return this.http.post<CurriculumGradingCriteriaInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-create-grading-criteria`, gradingCriteria)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  updateGradingCriteria(gradingCriteria: CurriculumGradingCriteriaInterface) : Observable<CurriculumGradingCriteriaInterface | HttpErrorResponse> {
    return this.http.put<CurriculumGradingCriteriaInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-update-grading-criteria/${gradingCriteria.id}`, gradingCriteria)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllGradingCriteria(): Observable<CurriculumGradingCriteriaInterface[] | null> {
    return this.http.get<CurriculumGradingCriteriaInterface[]>(`${environment.apiUrl}/v1/curriculum/all-curriculum-grading-criteria`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._gradingCriteria.set(null);
          return of(null);
        }),
        tap((data) => {
          this._gradingCriteria.set(data);
        })
      );
  }

  deactivateGradingCriteria(id: number, status: boolean): Observable<CurriculumGradingCriteriaInterface | null> {
    return this.http.get<CurriculumGradingCriteriaInterface>(`${environment.apiUrl}/v1/curriculum/activate-grading-criteria/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating grading-criteria with id', id, error);
          return of(null);
        }),
        tap((gradingCriteria) => {
          const currentGradingCriteria = this._gradingCriteria();
          if(currentGradingCriteria && gradingCriteria){
            this._gradingCriteria.set(currentGradingCriteria.map(g => g.id === id ? gradingCriteria : g))
          }
        })
      );
  }

  deleteGradingCriteria(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/curriculum/soft-delete-grading-criteria/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting grading-criteria with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._gradingCriteria();
          if(currentGroups){
            this._gradingCriteria.set(currentGroups.filter((gradingCriteria) => gradingCriteria.id !== id))
          }
        })
      );
  }
}
